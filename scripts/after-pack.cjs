const fs = require('fs');
const path = require('path');

exports.default = async function (context) {
  const projectDir = context.packager.projectDir;
  const resourcesDir = path.join(context.appOutDir, 'resources');

  const jobs = [
    [path.join(projectDir, 'server'), path.join(resourcesDir, 'server')],
    [path.join(projectDir, 'runtime'), path.join(resourcesDir, 'runtime')],
  ];

  for (const [src, dest] of jobs) {
    if (!fs.existsSync(src)) {
      console.warn('  ! KHONG TON TAI:', src);
      continue;
    }
    fs.rmSync(dest, { recursive: true, force: true });
    fs.cpSync(src, dest, { recursive: true, dereference: true });
    console.log('  • copied ->', dest);
  }

  const nm = path.join(resourcesDir, 'server', 'node_modules');
  if (!fs.existsSync(nm)) throw new Error('server/node_modules van thieu!');
  console.log('  • node_modules:', fs.readdirSync(nm).length, 'muc');

  const envFile = path.join(resourcesDir, 'server', '.env');
  console.log('  • .env:', fs.existsSync(envFile) ? 'co' : 'KHONG CO');

  const nodeExe = path.join(resourcesDir, 'runtime', 'node.exe');
  console.log('  • node.exe:', fs.existsSync(nodeExe) ? 'co' : 'KHONG CO');
};