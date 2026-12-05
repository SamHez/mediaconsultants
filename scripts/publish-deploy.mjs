// Builds the site and publishes the result to the `deploy` branch.
//
// Why: the cPanel host is a Git checkout of this repository and has no Node,
// so it cannot build the site. The `deploy` branch holds only the built files
// (the contents of build/client, including .htaccess) at its root, so
// checking it out in cPanel's Git Version Control gives a working site.
//
// Run: npm run publish:site
// Then in cPanel: Git Version Control > Manage > Update from Remote
// (the checked-out branch there must be `deploy`).
//
// It builds from your working tree, replaces the branch contents with the new
// build, commits only if something changed, and pushes. It never rewrites
// history on `deploy`.

import { execSync } from "node:child_process"
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync } from "node:fs"
import { join, resolve } from "node:path"

const root = resolve(import.meta.dirname, "..")
const buildDir = join(root, "build", "client")
const workDir = join(root, "release", "deploy-worktree")
const branch = "deploy"

const run = (cmd, cwd = root) =>
  execSync(cmd, { cwd, stdio: "pipe", encoding: "utf8" }).trim()
const show = (cmd, cwd = root) => {
  console.log(`> ${cmd}`)
  execSync(cmd, { cwd, stdio: "inherit" })
}

// 1. Build.
show("npm run build")
if (!existsSync(join(buildDir, "index.html"))) {
  throw new Error("build/client/index.html is missing: the build failed")
}
if (!existsSync(join(buildDir, ".htaccess"))) {
  throw new Error(
    "build/client/.htaccess is missing: it must ship with the site"
  )
}

show("npm run seo")

const source = run("git rev-parse --short HEAD")
const sourceBranch = run("git rev-parse --abbrev-ref HEAD")

// 2. Check out the deploy branch in a throwaway worktree.
run("git worktree prune")
if (existsSync(workDir)) rmSync(workDir, { recursive: true, force: true })
mkdirSync(join(root, "release"), { recursive: true })

run("git fetch origin")
let remoteHasBranch = true
try {
  run(`git rev-parse --verify origin/${branch}`)
} catch {
  remoteHasBranch = false
}

if (remoteHasBranch) {
  run(`git worktree add -B ${branch} "${workDir}" origin/${branch}`)
} else {
  // First time: start the branch with no history from main.
  run(`git worktree add --detach "${workDir}"`)
  run(`git checkout --orphan ${branch}`, workDir)
  try {
    run("git rm -rf --quiet .", workDir)
  } catch {
    // nothing to remove
  }
}

try {
  // 3. Replace everything except Git's own files with the new build.
  for (const entry of readdirSync(workDir)) {
    if (entry === ".git") continue
    rmSync(join(workDir, entry), { recursive: true, force: true })
  }
  cpSync(buildDir, workDir, { recursive: true })

  // 4. Commit if anything changed, then push.
  run("git add -A", workDir)
  const changes = run("git status --porcelain", workDir)
  if (!changes) {
    console.log(
      "The deploy branch already has this exact build. Nothing to do."
    )
  } else {
    run(
      `git commit -q -m "deploy: build of ${sourceBranch} at ${source}"`,
      workDir
    )
    show(`git push -u origin ${branch}`, workDir)
    console.log(
      `\nPublished to ${branch}. In cPanel: Git Version Control > Manage > Update from Remote.`
    )
  }
} finally {
  run(`git worktree remove --force "${workDir}"`)
  run("git worktree prune")
}
