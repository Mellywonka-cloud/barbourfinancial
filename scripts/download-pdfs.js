const age = process.argv[2] || '30';
const url = `https://barbourfinancial.com/docs/age${age}.pdf`;

async function main() {
  const response = await fetch(url);
  if (!response.ok) {
    console.log(`FAILED: HTTP ${response.status}`);
    return;
  }
  const blob = await response.blob();
  const blobUrl = URL.createObjectURL(blob);
  console.log(`AGE:${age}`);
  console.log(`SIZE:${blob.size}`);
  console.log(`BLOB:${blobUrl}`);
}

main();
