pdfjsLib.GlobalWorkerOptions.workerSrc =
    "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";

async function convertPDF() {
    const file = document.getElementById('pdfFile').files[0];
    const loading = document.getElementById('loading');
    const result = document.getElementById('result');

    if (!file) {
        alert('Pilih file PDF terlebih dahulu');
        return;
    }

    loading.classList.remove('hidden');
    result.innerHTML = '';

    const pdf = await pdfjsLib.getDocument(URL.createObjectURL(file)).promise;

    for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
        const page = await pdf.getPage(pageNum);
        const viewport = page.getViewport({ scale: 2 });

        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        canvas.width = viewport.width;
        canvas.height = viewport.height;

        await page.render({
            canvasContext: ctx,
            viewport: viewport
        }).promise;

        const imageData = canvas.toDataURL('image/png');

        // Preview image
        const img = document.createElement('img');
        img.src = imageData;
        img.className = "rounded-lg shadow border border-slate-800";
        result.appendChild(img);

        // Save image to server
        await saveImage(imageData, pageNum);
    }

    loading.classList.add('hidden');
}

async function saveImage(base64Image, page) {
    await fetch('save.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            image: base64Image,
            page: page
        })
    });
}
