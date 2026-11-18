const { createCanvas, loadImage } = require('@napi-rs/canvas');
const fs = require('fs');
const path = require('path');

async function generateSignature() {
  const origPath = 'C:/Users/ByronDelRosario/.gemini/antigravity/brain/f2e3c018-bb2d-493b-b44f-8bfa36e6cb48/.user_uploaded/media_1793072359855_b90a22b9.png';
  const img = await loadImage(origPath);

  const canvas = createCanvas(img.width, img.height);
  const ctx = canvas.getContext('2d');

  // Draw original image
  ctx.drawImage(img, 0, 0);

  // Clear name area (x: 375 to 1020, y: 25 to 78)
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(375, 25, 645, 53);

  // Clear email area:
  // The envelope icon ends at x: 395. Gap is x: 396 to 399.
  // The previous email text started at x: 400.
  // Clearing from x: 398 removes the entire previous email text cleanly.
  ctx.fillRect(398, 138, 350, 29);

  // Render Name: BYRON JOSEPH G. DEL ROSARIO
  // Using Microsoft Sans Serif Bold, 37px
  // Color: #003d60
  ctx.fillStyle = '#003d60';
  ctx.textBaseline = 'alphabetic';
  ctx.font = 'bold 37px "Microsoft Sans Serif", "Segoe UI", Arial, sans-serif';
  ctx.fillText('BYRON JOSEPH G. DEL ROSARIO', 381, 66);

  // Render Email: byron.delrosario@motolite.com
  // Starts at x: 400 (matching website and address lines below)
  // Baseline: y = 157
  // Color: #000000
  ctx.fillStyle = '#000000';
  ctx.font = '19px "Microsoft Sans Serif", "Segoe UI", Arial, sans-serif';
  ctx.fillText('byron.delrosario@motolite.com', 400, 157);

  // Save to workspace
  const outWorkspace = path.join(__dirname, 'byron_del_rosario_signature.png');
  const buffer = canvas.toBuffer('image/png');
  fs.writeFileSync(outWorkspace, buffer);
  console.log('Saved to workspace:', outWorkspace);

  // Save to brain directory
  const outBrain = 'C:/Users/ByronDelRosario/.gemini/antigravity/brain/f2e3c018-bb2d-493b-b44f-8bfa36e6cb48/byron_del_rosario_signature.png';
  fs.writeFileSync(outBrain, buffer);
  console.log('Saved to brain artifacts:', outBrain);
}

generateSignature();

