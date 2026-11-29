<?php
/**
 * Contact form endpoint for mediaconsultants.co.ug.
 *
 * Receives JSON from the site's contact form, validates it on the server
 * (never trust the browser), and emails it to the team. Rules mirror
 * app/lib/contact-schema.ts. Design notes: docs/02_tech-stack/06_deployment.md.
 *
 * Configuration lives OUTSIDE the web root. See config.example.php.
 */

declare(strict_types=1);

// Never print PHP errors into the response. They go to the server log instead.
ini_set('display_errors', '0');

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

const MAX_BODY_BYTES = 20000;
const RATE_LIMIT_PER_HOUR = 5;
const MIN_FILL_MS = 3000;

/** Keep in step with serviceOptions in app/lib/contact-schema.ts. */
const SERVICES = [
    'media-placement-pr' => 'Media placement and PR',
    'research-opinion-polls' => 'Research and opinion polls',
    'website-digital' => 'Website and digital',
    'branding-design' => 'Branding and design',
    'video-events' => 'Video and events',
    'general' => 'General enquiry',
];

function respond(int $status, array $body): never
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_UNICODE);
    exit;
}

function fail(int $status, string $message): never
{
    respond($status, ['ok' => false, 'error' => $message]);
}

/** Removes control characters and anything that could break a mail header. */
function clean_line(string $value): string
{
    return trim(preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $value) ?? '');
}

function load_config(): array
{
    $candidates = array_filter([
        getenv('MCL_CONTACT_CONFIG') ?: null,
        dirname($_SERVER['DOCUMENT_ROOT'] ?? __DIR__) . '/mcl-contact-config.php',
    ]);
    foreach ($candidates as $path) {
        if (is_file($path)) {
            $config = require $path;
            if (is_array($config)) {
                return $config;
            }
        }
    }
    error_log('contact.php: configuration file not found');
    fail(500, 'The form is not set up yet.');
}

function client_ip(): string
{
    return $_SERVER['REMOTE_ADDR'] ?? 'unknown';
}

/** At most RATE_LIMIT_PER_HOUR accepted submissions per IP per hour. */
function within_rate_limit(string $ip): bool
{
    $file = sys_get_temp_dir() . '/mcl-contact-' . hash('sha256', $ip) . '.json';
    $handle = fopen($file, 'c+');
    if ($handle === false) {
        return true; // do not block real visitors because of a disk problem
    }
    flock($handle, LOCK_EX);
    $raw = stream_get_contents($handle);
    $times = $raw ? (json_decode($raw, true) ?: []) : [];
    $cutoff = time() - 3600;
    $times = array_values(array_filter($times, fn ($t) => is_int($t) && $t > $cutoff));
    $allowed = count($times) < RATE_LIMIT_PER_HOUR;
    if ($allowed) {
        $times[] = time();
    }
    ftruncate($handle, 0);
    rewind($handle);
    fwrite($handle, json_encode($times));
    flock($handle, LOCK_UN);
    fclose($handle);
    return $allowed;
}

// ---- 1. Method and origin ---------------------------------------------------

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    fail(405, 'Method not allowed.');
}

$config = load_config();

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && !in_array($origin, $config['allowed_origins'] ?? [], true)) {
    fail(403, 'Request not allowed.');
}

// ---- 2. Read and decode the body -------------------------------------------

$raw = file_get_contents('php://input', false, null, 0, MAX_BODY_BYTES + 1);
if ($raw === false || strlen($raw) > MAX_BODY_BYTES) {
    fail(413, 'Your message is too large.');
}
$input = json_decode($raw, true);
if (!is_array($input)) {
    fail(400, 'Invalid request.');
}

// ---- 3. Spam checks (answer "success" so bots learn nothing) -----------------

$honeypot = (string) ($input['website'] ?? '');
$elapsed = (int) ($input['elapsed'] ?? 0);
if ($honeypot !== '' || ($elapsed > 0 && $elapsed < MIN_FILL_MS)) {
    respond(200, ['ok' => true]);
}

if (!within_rate_limit(client_ip())) {
    fail(429, 'Too many messages. Please try again later.');
}

// ---- 4. Validate -------------------------------------------------------------

$name = clean_line((string) ($input['name'] ?? ''));
$organisation = clean_line((string) ($input['organisation'] ?? ''));
$email = clean_line((string) ($input['email'] ?? ''));
$phone = clean_line((string) ($input['phone'] ?? ''));
$service = (string) ($input['service'] ?? '');
// The message may keep line breaks, but not other control characters.
$message = trim(preg_replace('/[^\P{C}\n]+/u', '', str_replace("\r\n", "\n", (string) ($input['message'] ?? ''))) ?? '');

$errors = [];
if (mb_strlen($name) < 2 || mb_strlen($name) > 100) {
    $errors[] = 'name';
}
if (mb_strlen($organisation) > 150) {
    $errors[] = 'organisation';
}
if ($email === '' || mb_strlen($email) > 150 || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'email';
}
if (mb_strlen($phone) > 30 || !preg_match('/^[+0-9()\s-]*$/', $phone)) {
    $errors[] = 'phone';
}
if (!array_key_exists($service, SERVICES)) {
    $errors[] = 'service';
}
if (mb_strlen($message) < 20 || mb_strlen($message) > 2000) {
    $errors[] = 'message';
}
if ($errors) {
    respond(400, ['ok' => false, 'error' => 'Please check the form.', 'fields' => $errors]);
}

// ---- 5. Build and send the email --------------------------------------------

$subject = 'New website enquiry: ' . SERVICES[$service] . ' (' . $name . ')';
$lines = [
    'A new enquiry was sent through mediaconsultants.co.ug.',
    '',
    'Name: ' . $name,
    'Organisation: ' . ($organisation !== '' ? $organisation : '-'),
    'Email: ' . $email,
    'Phone: ' . ($phone !== '' ? $phone : '-'),
    'Service of interest: ' . SERVICES[$service],
    '',
    'Message:',
    $message,
    '',
    '---',
    'Sent ' . gmdate('Y-m-d H:i') . ' UTC from IP ' . client_ip(),
];
$body = implode("\r\n", $lines);

$from = $config['from'];
$to = $config['to'];

$headers = [
    'From' => 'MCL website <' . $from . '>',
    // The visitor's address goes in Reply-To only, never in From.
    'Reply-To' => mb_encode_mimeheader($name, 'UTF-8') . ' <' . $email . '>',
    'MIME-Version' => '1.0',
    'Content-Type' => 'text/plain; charset=UTF-8',
    'X-Mailer' => 'mcl-contact-form',
];

if (($config['transport'] ?? 'mail') === 'file') {
    // Development only: write the message to a file instead of sending it.
    $sent = file_put_contents(
        $config['file_path'] ?? (sys_get_temp_dir() . '/mcl-contact-outbox.txt'),
        "To: $to\r\nSubject: $subject\r\n" . implode("\r\n", array_map(
            fn ($k, $v) => "$k: $v",
            array_keys($headers),
            $headers
        )) . "\r\n\r\n$body\r\n\r\n=====\r\n",
        FILE_APPEND
    ) !== false;
} else {
    $sent = mail(
        $to,
        mb_encode_mimeheader($subject, 'UTF-8'),
        $body,
        $headers,
        '-f' . $from
    );
}

if (!$sent) {
    error_log('contact.php: mail delivery failed for an enquiry from ' . client_ip());
    fail(500, 'Your message could not be sent.');
}

respond(200, ['ok' => true]);
