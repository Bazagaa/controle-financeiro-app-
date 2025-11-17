const sharp = require('sharp');
const fs = require('fs');
const path = require('path');
const toIco = require('to-ico');

// Converter SVG para PNG em diferentes tamanhos
const sizes = [16, 32, 48, 64, 128, 256, 512, 1024];
const svgPath = path.join(__dirname, 'assets', 'icon.svg');
const outputDir = path.join(__dirname, 'assets');

console.log('Convertendo ícone SVG para PNG...');

Promise.all(
    sizes.map(size => {
        const outputPath = path.join(outputDir, `icon-${size}.png`);
        return sharp(svgPath)
            .resize(size, size)
            .png()
            .toFile(outputPath)
            .then(() => console.log(`✓ Criado: icon-${size}.png`));
    })
).then(() => {
    // Criar também o icon.png padrão (256x256)
    return sharp(svgPath)
        .resize(256, 256)
        .png()
        .toFile(path.join(outputDir, 'icon.png'))
        .then(() => console.log('✓ Criado: icon.png (padrão)'));
}).then(async () => {
    console.log('\n📦 Criando arquivo .ico...');
    // Criar .ico com múltiplos tamanhos
    const pngBuffers = await Promise.all([
        fs.promises.readFile(path.join(outputDir, 'icon-16.png')),
        fs.promises.readFile(path.join(outputDir, 'icon-32.png')),
        fs.promises.readFile(path.join(outputDir, 'icon-48.png')),
        fs.promises.readFile(path.join(outputDir, 'icon-256.png'))
    ]);
    
    const buf = await toIco(pngBuffers);
    fs.writeFileSync(path.join(outputDir, 'icon.ico'), buf);
    console.log('✓ Criado: icon.ico');
}).then(() => {
    console.log('\n✅ Conversão concluída!');
}).catch(err => {
    console.error('❌ Erro:', err);
});

