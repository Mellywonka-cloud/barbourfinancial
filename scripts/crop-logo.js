import sharp from 'sharp';

const inputPath = '/vercel/share/v0-project/public/images/barbour-financial-logo.png';
const outputPath = '/vercel/share/v0-project/public/images/barbour-financial-logo-cropped.png';

async function cropLogo() {
  try {
    const metadata = await sharp(inputPath).metadata();
    console.log(`Original: ${metadata.width}x${metadata.height}`);
    
    // Crop ~20% from each side to remove white border
    const cropLeft = Math.round(metadata.width * 0.12);
    const cropTop = Math.round(metadata.height * 0.22);
    const cropWidth = Math.round(metadata.width * 0.76);
    const cropHeight = Math.round(metadata.height * 0.56);
    
    console.log(`Cropping to: left=${cropLeft}, top=${cropTop}, width=${cropWidth}, height=${cropHeight}`);
    
    await sharp(inputPath)
      .extract({ left: cropLeft, top: cropTop, width: cropWidth, height: cropHeight })
      .toFile(outputPath);
    
    const newMeta = await sharp(outputPath).metadata();
    console.log(`Cropped: ${newMeta.width}x${newMeta.height}`);
    console.log(`Saved to: ${outputPath}`);
  } catch (error) {
    console.error('Error:', error.message);
  }
}

cropLogo();
