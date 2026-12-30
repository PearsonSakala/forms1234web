const box = document.getElementById('pages');

try {
    const pdfjsLib = await import('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.10.38/pdf.min.mjs');
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.10.38/pdf.worker.min.mjs';
    
    const file = new URLSearchParams(location.search).get("file");
    const pdf = await pdfjsLib.getDocument('books/' + file).promise;
    
    box.textContent = "";
    
    for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({ scale: 1.5 });
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        canvas.height = viewport.height;
        canvas.width = viewport.width;
        box.appendChild(canvas);
        await page.render({ canvasContext: context, viewport: viewport }).promise;
    }
} catch (error) {
    box.textContent = "Error: " + error.message;
}