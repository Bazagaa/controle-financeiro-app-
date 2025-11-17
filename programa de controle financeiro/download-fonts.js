const https = require('https');
const fs = require('fs');
const path = require('path');

// Criar pasta assets/fonts se não existir
const fontsDir = path.join(__dirname, 'assets', 'fonts');
if (!fs.existsSync(fontsDir)) {
    fs.mkdirSync(fontsDir, { recursive: true });
}

// URLs dos arquivos WOFF2 do Raleway (pesos: 300, 400, 600, 700) - Latin charset
const fontUrls = [
    'https://fonts.gstatic.com/s/raleway/v34/1Ptxg8zYS_SKggPN4iEgvnHyvveLxVvaorCIPrE.woff2', // 300
    'https://fonts.gstatic.com/s/raleway/v34/1Ptxg8zYS_SKggPN4iEgvnHyvveLxVvaorCGPrE.woff2', // 400
    'https://fonts.gstatic.com/s/raleway/v34/1Ptxg8zYS_SKggPN4iEgvnHyvveLxVvaorCMPbE.woff2', // 600
    'https://fonts.gstatic.com/s/raleway/v34/1Ptxg8zYS_SKggPN4iEgvnHyvveLxVvaorCFPbE.woff2'  // 700
];

const fileNames = [
    'Raleway-Light.woff2',
    'Raleway-Regular.woff2',
    'Raleway-SemiBold.woff2',
    'Raleway-Bold.woff2'
];

let completed = 0;
const total = fontUrls.length;

console.log(`Baixando ${total} arquivos de fonte Raleway...`);

fontUrls.forEach((url, index) => {
    const filePath = path.join(fontsDir, fileNames[index]);
    
    if (fs.existsSync(filePath)) {
        console.log(`✓ Já existe: ${fileNames[index]}`);
        completed++;
        if (completed === total) finish();
        return;
    }
    
    const file = fs.createWriteStream(filePath);
    
    https.get(url, (response) => {
        response.pipe(file);
        
        file.on('finish', () => {
            file.close();
            console.log(`✓ Baixado: ${fileNames[index]}`);
            completed++;
            if (completed === total) finish();
        });
    }).on('error', (err) => {
        fs.unlink(filePath, () => {});
        console.error(`✗ Erro ao baixar ${fileNames[index]}:`, err.message);
        completed++;
        if (completed === total) finish();
    });
});

function finish() {
    console.log('\n✓ Download concluído!');
    console.log(`Arquivos salvos em: ${fontsDir}`);
}
