const box = document.getElementById('pages');
try {
    const { createClient } = await import("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm");
    const client = createClient("https://ehhgeqbrjaalrheeeayy.supabase.co", "sb_publishable_gpHLmAIj7m_wipbWma34HQ_DdWPqbGs");

    const file = new URLSearchParams(location.search).get("file");
    if (!(await client.auth.getSession()).data.session) location.replace("signup.html?file=" + encodeURIComponent(file));
    const { data, error } = await client.storage.from('books').createSignedUrl(file, 3600);
    if (error) throw new Error("Please log in on the sign-up page to read this book.");

    const pdfjsLib = await import('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.10.38/pdf.min.mjs');
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.10.38/pdf.worker.min.mjs';

    const pdf = await pdfjsLib.getDocument(data.signedUrl).promise;
    box.textContent = "";

    for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({ scale: 1.5 });
        const canvas = document.createElement('canvas');
        canvas.height = viewport.height;
        canvas.width = viewport.width;
        box.appendChild(canvas);
        await page.render({ canvasContext: canvas.getContext('2d'), viewport: viewport }).promise;
    }
} catch (error) {
    box.textContent = "Error: " + error.message;
}