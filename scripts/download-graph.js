const url = 'https://barbourfinancial.com/graph.2010.0128.jpg';

async function downloadImage() {
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const base64 = buffer.toString('base64');
    console.log(`SIZE:${buffer.length}`);
    console.log(`BASE64_START`);
    console.log(base64);
    console.log(`BASE64_END`);
  } catch (error) {
    console.error('Error:', error.message);
  }
}

downloadImage();
