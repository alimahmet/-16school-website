// Создаёт favicon, иконки и картинку для соцсетей (Open Graph) из логотипа src/assets/theonly.png.
// Логотип только уменьшается — без перерисовки и искажений.
// Запуск (нужен один раз или после замены логотипа): npm run icons
import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';

const LOGO = 'src/assets/theonly.png';
const OUT = 'public';
const BRAND_BG = '#0f2440'; // тёмно-синий, близкий к фону логотипа

async function png(size, file) {
  await sharp(LOGO).resize(size, size, { fit: 'contain' }).png({ compressionLevel: 9 }).toFile(`${OUT}/${file}`);
}

await png(180, 'apple-touch-icon.png');
await png(192, 'icon-192.png');
await png(512, 'icon-512.png');

// favicon.ico: контейнер ICO с одной PNG-картинкой 32×32 внутри
const fav = await sharp(LOGO).resize(32, 32).png().toBuffer();
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0); // reserved
header.writeUInt16LE(1, 2); // type: icon
header.writeUInt16LE(1, 4); // count
const entry = Buffer.alloc(16);
entry.writeUInt8(32, 0); // width
entry.writeUInt8(32, 1); // height
entry.writeUInt8(0, 2); // palette
entry.writeUInt8(0, 3); // reserved
entry.writeUInt16LE(1, 4); // color planes
entry.writeUInt16LE(32, 6); // bits per pixel
entry.writeUInt32LE(fav.length, 8); // size of PNG
entry.writeUInt32LE(22, 12); // offset (6 + 16)
await writeFile(`${OUT}/favicon.ico`, Buffer.concat([header, entry, fav]));

// Картинка для соцсетей 1200×630: логотип по центру на фирменном синем фоне
const logo = await sharp(LOGO).resize(560, 560).toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 3, background: BRAND_BG } })
  .composite([{ input: logo, left: 320, top: 35 }])
  .png({ compressionLevel: 9 })
  .toFile(`${OUT}/og-image.png`);

console.log('Готово: favicon.ico, apple-touch-icon.png, icon-192.png, icon-512.png, og-image.png');
