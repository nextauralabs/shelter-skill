#!/usr/bin/env node
const fs = require('fs');
const { getSkillDir } = require('./skill-dir');

const skillDir = getSkillDir();

try {
  if (fs.existsSync(skillDir)) {
    fs.rmSync(skillDir, { recursive: true, force: true });
    console.log(`Shelter skill removed from ${skillDir}`);
  }
} catch (err) {
  console.error('Failed to uninstall Shelter skill:', err.message);
}
