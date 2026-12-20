// Makes the web icons in public/ from the app icons (app/assets/icon), with Windows' own picture tools.
//   cd web && npm.cmd run icons
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const icon = fileURLToPath(new URL('../../app/assets/icon/', import.meta.url));
const pub = fileURLToPath(new URL('../public/', import.meta.url));
const jobs = [
  ['icon.png', 'icon-192.png', 192],
  ['icon.png', 'icon-512.png', 512],
  ['adaptive.png', 'maskable-512.png', 512],
  ['icon.png', 'apple-touch-icon.png', 180],
  ['icon.png', 'favicon.png', 64],
];
const ps = jobs
  .map(
    ([from, to, size]) => `
$img = [System.Drawing.Image]::FromFile('${icon}${from}')
$bmp = New-Object System.Drawing.Bitmap(${size}, ${size})
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g.DrawImage($img, 0, 0, ${size}, ${size})
$bmp.Save('${pub}${to}', [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose(); $bmp.Dispose(); $img.Dispose()
'${to}'`,
  )
  .join('\n');
console.log(execFileSync('powershell.exe', ['-NoProfile', '-Command', 'Add-Type -AssemblyName System.Drawing;' + ps]).toString());
