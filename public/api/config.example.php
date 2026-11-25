<?php
/**
 * Example configuration for contact.php.
 *
 * Do NOT put the real file inside public_html. Copy this to
 *   /home/<account>/mcl-contact-config.php
 * (one level above the web root) and fill in the values. contact.php looks
 * there first. For local testing, point the MCL_CONTACT_CONFIG environment
 * variable at any file path.
 */

return [
    // Where enquiries are delivered (open question Q2).
    'to' => 'info@mediaconsultants.co.ug',

    // Must be a mailbox on this domain so the message passes SPF and DKIM.
    'from' => 'noreply@mediaconsultants.co.ug',

    // Browsers send an Origin header on form posts. Only these are accepted.
    'allowed_origins' => [
        'https://mediaconsultants.co.ug',
        'https://www.mediaconsultants.co.ug',
    ],

    // 'mail' sends through the server's mail system. 'file' writes to
    // file_path instead (development only).
    'transport' => 'mail',
];
