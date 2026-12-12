const fs = require('fs');
const { Jimp } = require('jimp');
const { Sticker } = require('wa-sticker-formatter');

async function runTests() {
    console.log("🧪 Starting Art Studio Tests...\n");
    let passed = 0, failed = 0;

    const test = async (name, fn) => {
        try {
            await fn();
            console.log(`✅ ${name}: PASSED`);
            passed++;
        } catch (e) {
            console.log(`❌ ${name}: FAILED -> ${e.message}`);
            failed++;
        }
    };

    // Create a dummy image buffer to test with
    const dummyImg = new Jimp({ width: 300, height: 300, color: 0xFFFFFFAA });
    const dummyBuf = await dummyImg.getBuffer('image/png');

    // 1. Test Blur
    await test('.blur', async () => {
        let img = await Jimp.read(dummyBuf);
        img.blur(12);
        if (typeof img.getBufferAsync === 'function') await img.getBufferAsync('image/png');
        else if (typeof img.getBuffer === 'function') await img.getBuffer('image/png');
        else throw new Error("No getBuffer method");
    });

    // 2. Test Circle
    await test('.circle', async () => {
        let img = await Jimp.read(dummyBuf);
        const s = Math.min(img.bitmap.width, img.bitmap.height);
        img.crop(0, 0, s, s);
        img.circle();
        if (typeof img.getBufferAsync === 'function') await img.getBufferAsync('image/png');
        else await img.getBuffer('image/png');
    });

    // 3. Test Crop
    await test('.crop', async () => {
        let img = await Jimp.read(dummyBuf);
        const s = Math.min(img.bitmap.width, img.bitmap.height);
        img.crop(0, 0, s, s);
        if (typeof img.getBufferAsync === 'function') await img.getBufferAsync('image/png');
        else await img.getBuffer('image/png');
    });

    // 4. Test Wasted (Text Overlay)
    await test('.wasted', async () => {
        let img = await Jimp.read(dummyBuf);
        img.greyscale().brightness(-0.3);
        const font = await Jimp.loadFont(Jimp.FONT_SANS_64_WHITE);
        await img.print({ font, x: 0, y: 50, text: 'WASTED', maxWidth: 300, alignmentX: Jimp.HORIZONTAL_ALIGN_CENTER });
        if (typeof img.getBufferAsync === 'function') await img.getBufferAsync('image/png');
        else await img.getBuffer('image/png');
    });

    // 5. Test Upscale
    await test('.upscale', async () => {
        let img = await Jimp.read(dummyBuf);
        img.scale(2);
        if (typeof img.getBufferAsync === 'function') await img.getBufferAsync('image/png');
        else await img.getBuffer('image/png');
    });

    // 6. Test RemoveBG (Flood Fill)
    await test('.removebg', async () => {
        let img = await Jimp.read(dummyBuf);
        img.rgba(true);
        const W = img.bitmap.width, H = img.bitmap.height;
        const isWhite = (x,y) => { const i = (y*W+x)*4; return img.bitmap.data[i]>230 && img.bitmap.data[i+1]>230 && img.bitmap.data[i+2]>230; };
        const seen = new Uint8Array(W*H);
        const q = [[0,0],[W-1,0],[0,H-1],[W-1,H-1]];
        for (let [sx,sy] of q) if (isWhite(sx,sy)) seen[sy*W+sx]=1;
        let qi = [...q];
        while (qi.length) {
            const [x,y] = qi.pop();
            for (let [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]) {
                const nx = x+dx, ny = y+dy;
                if (nx<0||ny<0||nx>=W||ny>=H) continue;
                const k = ny*W+nx;
                if (seen[k]) continue;
                if (isWhite(nx,ny)) { seen[k]=1; img.bitmap.data[k*4+3]=0; qi.push([nx,ny]); }
            }
        }
        if (typeof img.getBufferAsync === 'function') await img.getBufferAsync('image/png');
        else await img.getBuffer('image/png');
    });

    // 7. Test Meme
    await test('.meme', async () => {
        let bg = await Jimp.read(dummyBuf);
        bg.cover(800, 600);
        const font = await Jimp.loadFont(Jimp.FONT_SANS_32_WHITE);
        await bg.print({ font, x: 0, y: 15, text: 'TOP TEXT', maxWidth: 800, alignmentX: Jimp.HORIZONTAL_ALIGN_CENTER });
        await bg.print({ font, x: 0, y: 540, text: 'BOTTOM TEXT', maxWidth: 800, alignmentX: Jimp.HORIZONTAL_ALIGN_CENTER });
        if (typeof bg.getBufferAsync === 'function') await bg.getBufferAsync('image/png');
        else await bg.getBuffer('image/png');
    });

    // 8. Test Text Stickers (.attp / .brat)
    await test('.brat / .attp', async () => {
        const bg = new Jimp({ width: 512, height: 512, color: 0x111111FF });
        const font = await Jimp.loadFont(Jimp.FONT_SANS_64_WHITE);
        await bg.print({ font, x: 0, y: 200, text: 'NINJA', maxWidth: 512, alignmentX: Jimp.HORIZONTAL_ALIGN_CENTER });
        let out;
        if (typeof bg.getBufferAsync === 'function') out = await bg.getBufferAsync('image/png');
        else out = await bg.getBuffer('image/png');
        await new Sticker(out, { pack: 'SPENIX', author: 'NINJA' }).toBuffer();
    });

    // 9. Test Take (Sticker to Sticker)
    await test('.take', async () => {
        const stickerBuf = await new Sticker(dummyBuf, { pack: 'OLD', author: 'OLD' }).toBuffer();
        const newSticker = await new Sticker(stickerBuf, { pack: 'NEW', author: 'NEW' }).toBuffer();
        if (!newSticker || newSticker.length < 100) throw new Error("Sticker take failed");
    });

    console.log(`\n📊 Results: ${passed} Passed, ${failed} Failed.`);
}

runTests();
