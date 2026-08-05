// ===============================
// AGE CALCULATOR
// ===============================

function calculateAge() {

const dob = document.getElementById("dob").value;
const result = document.getElementById("result");

if (!result) return;

if (dob === "") {
    result.innerHTML = "Please select your Date of Birth";
    return;
}

const birthDate = new Date(dob);
const today = new Date();

let age = today.getFullYear() - birthDate.getFullYear();

const month = today.getMonth() - birthDate.getMonth();

if (month < 0 || (month === 0 && today.getDate() < birthDate.getDate())) {
    age--;
}

result.innerHTML = `🎉 Your Age is <b>${age}</b> Years`;

}


// ===============================
// PDF MERGE TOOL
// ===============================

const pdfInput = document.getElementById("pdfFiles");
const pdfList = document.getElementById("pdfList");

if (pdfInput && pdfList) {

pdfInput.addEventListener("change", function () {

pdfList.innerHTML = "";

Array.from(this.files).forEach((file, index) => {

const li = document.createElement("li");
li.textContent = `${index + 1}. ${file.name}`;
pdfList.appendChild(li);

});

});

}

function mergePDFs() {

alert("🚧 PDF Merge feature is under development.");

}

// ===============================
// IMAGE COMPRESSOR
// ===============================

function compressImage() {

const file = document.getElementById("imageFile").files[0];
const result = document.getElementById("result");

if (!result) return;

if (!file) {
    result.innerHTML = "⚠️ Please select an image.";
    return;
}

const originalKB = (file.size / 1024).toFixed(2);
const estimatedKB = (file.size * 0.7 / 1024).toFixed(2);

result.innerHTML = `
✅ Image selected successfully.<br><br>
📁 Original Size: <b>${originalKB} KB</b><br>
🗜️ Estimated Compressed Size: <b>${estimatedKB} KB</b><br><br>
🚀 Real compression feature will be added in the next update.
`;

}


// ===============================
// IMAGE RESIZER
// ===============================

function resizeImage() {

const file = document.getElementById("imageInput").files[0];
const width = parseInt(document.getElementById("width").value);
const height = parseInt(document.getElementById("height").value);

const preview = document.getElementById("preview");
const canvas = document.getElementById("canvas");
const downloadBtn = document.getElementById("downloadBtn");

if (!file || !width || !height) {
    alert("Please select an image and enter width & height.");
    return;
}

const reader = new FileReader();

reader.onload = function(e) {

    const img = new Image();

    img.onload = function() {

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);

        const imageData = canvas.toDataURL("image/png");

        preview.src = imageData;
        preview.style.display = "block";

        downloadBtn.style.display = "block";

        downloadBtn.onclick = function() {
            const link = document.createElement("a");
            link.href = imageData;
            link.download = "ToolNova-Resized.png";
            link.click();
        };

    };

    img.src = e.target.result;

};

reader.readAsDataURL(file);

}

// ===============================
// PDF SPLITTER
// ===============================

function splitPDF() {

const file = document.getElementById("pdfSplitFile").files[0];
const result = document.getElementById("splitResult");

if (!result) return;

if (!file) {
    result.innerHTML = "⚠️ Please select a PDF file.";
    return;
}

result.innerHTML = `
✅ PDF Selected Successfully.<br><br>
📄 File: <b>${file.name}</b><br>
📦 Size: <b>${(file.size / 1024).toFixed(2)} KB</b><br><br>
🚀 PDF Split feature will be added in the next update.
`;

}

// ===============================
// JPG TO PNG CONVERTER
// ===============================

function convertJPGtoPNG() {

const file = document.getElementById("jpgFile").files[0];
const preview = document.getElementById("jpgPreview");
const canvas = document.getElementById("jpgCanvas");
const downloadBtn = document.getElementById("downloadPNG");

if (!file) {
    alert("Please select a JPG image.");
    return;
}

const reader = new FileReader();

reader.onload = function(e) {

    const img = new Image();

    img.onload = function() {

        canvas.width = img.width;
        canvas.height = img.height;

        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0);

        const pngData = canvas.toDataURL("image/png");

        preview.src = pngData;
        preview.style.display = "block";

        downloadBtn.style.display = "block";

        downloadBtn.onclick = function() {

            const link = document.createElement("a");
            link.href = pngData;
            link.download = "ToolNova-Converted.png";
            link.click();

        };

    };

    img.src = e.target.result;

};

reader.readAsDataURL(file);

}