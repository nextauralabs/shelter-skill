const fs = require('fs');
const os = require('os');
const path = require('path');

const SKILL_NAME = 'shelter';

// The project this package is installed in, or null for a global install or a repo checkout.
//
// This goes by where the package sits, because npm runs scripts from the package's own folder:
// under `npm explore`, process.cwd() and INIT_CWD are both that folder, not the project.
function findProjectDir() {
  const parts = __dirname.split(path.sep);
  const nodeModules = parts.indexOf('node_modules');
  if (nodeModules === -1) return null;

  // `npm explore -g` sets this for the scripts it runs.
  if (process.env.npm_config_global === 'true') return null;

  // The outermost node_modules belongs to the project, even when this package is nested deeper.
  // npm's global node_modules has no package.json beside it; a project's does.
  const dir = parts.slice(0, nodeModules).join(path.sep) + path.sep;
  return fs.existsSync(path.join(dir, 'package.json')) ? dir : null;
}

// The folder Claude Code reads this skill from. install-skill.js and uninstall-skill.js both use
// it, so the skill is always removed from where it was installed.
function getSkillDir() {
  return path.join(findProjectDir() || os.homedir(), '.claude', 'skills', SKILL_NAME);
}

module.exports = { getSkillDir };
