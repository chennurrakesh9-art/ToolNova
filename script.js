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

// ===============================
// PNG TO JPG CONVERTER
// ===============================

function convertPNGtoJPG() {

const file = document.getElementById("pngFile").files[0];
const preview = document.getElementById("pngPreview");
const canvas = document.getElementById("pngCanvas");
const downloadBtn = document.getElementById("downloadJPG");

if (!file) {
    alert("Please select a PNG image.");
    return;
}

const reader = new FileReader();

reader.onload = function(e) {

    const img = new Image();

    img.onload = function() {

        canvas.width = img.width;
        canvas.height = img.height;

        const ctx = canvas.getContext("2d");

        // White background for JPG
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.drawImage(img, 0, 0);

        const jpgData = canvas.toDataURL("image/jpeg", 0.95);

        preview.src = jpgData;
        preview.style.display = "block";

        downloadBtn.style.display = "block";

        downloadBtn.onclick = function() {

            const link = document.createElement("a");
            link.href = jpgData;
            link.download = "ToolNova-Converted.jpg";
            link.click();

        };

    };

    img.src = e.target.result;

};

reader.readAsDataURL(file);

}

// ===============================
// WEBP CONVERTER
// ===============================

function convertToWebP() {

const file = document.getElementById("webpFile").files[0];
const preview = document.getElementById("webpPreview");
const canvas = document.getElementById("webpCanvas");
const downloadBtn = document.getElementById("downloadWebP");

if (!file) {
    alert("Please select a JPG or PNG image.");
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

        const webpData = canvas.toDataURL("image/webp", 0.9);

        preview.src = webpData;
        preview.style.display = "block";

        downloadBtn.style.display = "block";

        downloadBtn.onclick = function() {

            const link = document.createElement("a");
            link.href = webpData;
            link.download = "ToolNova-Converted.webp";
            link.click();

        };

    };

    img.src = e.target.result;

};

reader.readAsDataURL(file);

}

// ===============================
// IMAGE CROPPER
// ===============================

function cropImage() {

const file = document.getElementById("cropFile").files[0];
const preview = document.getElementById("cropPreview");
const canvas = document.getElementById("cropCanvas");
const downloadBtn = document.getElementById("downloadCrop");

if (!file) {
    alert("Please select an image.");
    return;
}

const reader = new FileReader();

reader.onload = function(e) {

    const img = new Image();

    img.onload = function() {

        const size = Math.min(img.width, img.height);

        canvas.width = size;
        canvas.height = size;

        const ctx = canvas.getContext("2d");

        ctx.drawImage(
            img,
            (img.width - size) / 2,
            (img.height - size) / 2,
            size,
            size,
            0,
            0,
            size,
            size
        );

        const croppedData = canvas.toDataURL("image/png");

        preview.src = croppedData;
        preview.style.display = "block";

        downloadBtn.style.display = "block";

        downloadBtn.onclick = function() {
            const link = document.createElement("a");
            link.href = croppedData;
            link.download = "ToolNova-Cropped.png";
            link.click();
        };

    };

    img.src = e.target.result;

};

reader.readAsDataURL(file);

}

// ===============================
// IMAGE ROTATOR
// ===============================

function rotateImage() {

const file = document.getElementById("rotateFile").files[0];
const preview = document.getElementById("rotatePreview");
const canvas = document.getElementById("rotateCanvas");
const downloadBtn = document.getElementById("downloadRotate");

if (!file) {
    alert("Please select an image.");
    return;
}

const reader = new FileReader();

reader.onload = function(e) {

    const img = new Image();

    img.onload = function() {

        canvas.width = img.height;
        canvas.height = img.width;

        const ctx = canvas.getContext("2d");

        ctx.translate(canvas.width / 2, canvas.height / 2);
        ctx.rotate(90 * Math.PI / 180);

        ctx.drawImage(
            img,
            -img.width / 2,
            -img.height / 2
        );

        const rotatedData = canvas.toDataURL("image/png");

        preview.src = rotatedData;
        preview.style.display = "block";

        downloadBtn.style.display = "block";

        downloadBtn.onclick = function() {

            const link = document.createElement("a");
            link.href = rotatedData;
            link.download = "ToolNova-Rotated.png";
            link.click();

        };

    };

    img.src = e.target.result;

};

reader.readAsDataURL(file);

}

// ===============================
// PDF TO JPG
// ===============================

function convertPDFtoJPG() {

const file = document.getElementById("pdfToJpgFile").files[0];
const result = document.getElementById("pdfToJpgResult");

if (!result) return;

if (!file) {
    result.style.display = "block";
    result.innerHTML = "⚠️ Please select a PDF file.";
    return;
}

result.style.display = "block";
result.innerHTML = `
✅ PDF Selected Successfully.<br><br>
📄 File: <b>${file.name}</b><br>
📦 Size: <b>${(file.size / 1024).toFixed(2)} KB</b><br><br>
🚀 Real PDF to JPG conversion feature will be added in the next update.
`;

}

// ===============================
// JPG TO PDF
// ===============================

function convertJPGtoPDF() {

const file = document.getElementById("jpgToPdfFile").files[0];
const result = document.getElementById("jpgToPdfResult");

if (!result) return;

if (!file) {
    result.style.display = "block";
    result.innerHTML = "⚠️ Please select a JPG image.";
    return;
}

result.style.display = "block";
result.innerHTML = `
✅ JPG Selected Successfully.<br><br>
🖼️ File: <b>${file.name}</b><br>
📦 Size: <b>${(file.size / 1024).toFixed(2)} KB</b><br><br>
🚀 Real JPG to PDF conversion feature will be added in the next update.
`;

}

// ===============================
// PDF COMPRESSOR
// ===============================

function compressPDF() {

const file = document.getElementById("pdfCompressFile").files[0];
const result = document.getElementById("pdfCompressResult");

if (!result) return;

if (!file) {
    result.style.display = "block";
    result.innerHTML = "⚠️ Please select a PDF file.";
    return;
}

const originalKB = (file.size / 1024).toFixed(2);
const estimatedKB = (file.size * 0.7 / 1024).toFixed(2);

result.style.display = "block";
result.innerHTML = `
✅ PDF Selected Successfully.<br><br>
📄 File: <b>${file.name}</b><br>
📦 Original Size: <b>${originalKB} KB</b><br>
🗜️ Estimated Compressed Size: <b>${estimatedKB} KB</b><br><br>
🚀 Real PDF compression feature will be added in the next update.
`;

}

// ===============================
// PDF LOCK
// ===============================

function lockPDF() {

const file = document.getElementById("pdfLockFile").files[0];
const password = document.getElementById("pdfPassword").value;
const result = document.getElementById("pdfLockResult");

if (!result) return;

if (!file) {
    result.style.display = "block";
    result.innerHTML = "⚠️ Please select a PDF file.";
    return;
}

if (password.trim() === "") {
    result.style.display = "block";
    result.innerHTML = "⚠️ Please enter a password.";
    return;
}

result.style.display = "block";
result.innerHTML = `
✅ PDF Selected Successfully.<br><br>
📄 File: <b>${file.name}</b><br>
🔒 Password: <b>${password}</b><br><br>
🚀 Real PDF Lock feature will be added in the next update.
`;

}

// ===============================
// PDF UNLOCK
// ===============================

function unlockPDF() {

const file = document.getElementById("pdfUnlockFile").files[0];
const password = document.getElementById("unlockPassword").value;
const result = document.getElementById("pdfUnlockResult");

if (!result) return;

if (!file) {
    result.style.display = "block";
    result.innerHTML = "⚠️ Please select a PDF file.";
    return;
}

if (password.trim() === "") {
    result.style.display = "block";
    result.innerHTML = "⚠️ Please enter the PDF password.";
    return;
}

result.style.display = "block";
result.innerHTML = `
✅ PDF Selected Successfully.<br><br>
📄 File: <b>${file.name}</b><br>
🔓 Password Entered Successfully<br><br>
🚀 Real PDF Unlock feature will be added in the next update.
`;

}

// ===============================
// SEARCH TOOLS
// ===============================

function searchTools() {

const input = document.getElementById("searchInput");
const filter = input.value.toLowerCase();

const cards = document.querySelectorAll(".card");

cards.forEach(card => {

const title = card.querySelector("h3").textContent.toLowerCase();

if (title.includes(filter)) {
    card.style.display = "block";
} else {
    card.style.display = "none";
}

});

}

// ===============================
// FILTER TOOLS
// ===============================

function filterTools(category){

alert(category + " category filter will be added in the next update.");

}

// ===============================
// DARK / LIGHT MODE
// ===============================

function toggleTheme() {

document.body.classList.toggle("light-mode");

const btn = document.getElementById("themeToggle");

if(document.body.classList.contains("light-mode")){

btn.innerHTML = "☀️";
localStorage.setItem("theme","light");

}else{

btn.innerHTML = "🌙";
localStorage.setItem("theme","dark");

}

}

// Load saved theme

window.addEventListener("load",function(){

const savedTheme = localStorage.getItem("theme");
const btn = document.getElementById("themeToggle");

if(savedTheme==="light"){

document.body.classList.add("light-mode");

if(btn){
btn.innerHTML="☀️";
}

}

});

// ===============================
// FAVORITE TOOLS
// ===============================

function addFavorite(toolName){

const favoriteBox = document.getElementById("favoriteTools");

if(!favoriteBox) return;

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

if(!favorites.includes(toolName)){
    favorites.push(toolName);
    localStorage.setItem("favorites", JSON.stringify(favorites));
}

showFavorites();

}

function showFavorites(){

const favoriteBox = document.getElementById("favoriteTools");

if(!favoriteBox) return;

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

if(favorites.length === 0){
    favoriteBox.innerHTML = "<p>No favorite tools yet.</p>";
    return;
}

favoriteBox.innerHTML = favorites.map(tool => `⭐ ${tool}`).join("<br>");

}

window.addEventListener("load", showFavorites);

// ===============================
// PASSWORD GENERATOR
// ===============================

function generatePassword() {

const length = parseInt(document.getElementById("length").value);

const chars =
"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+";

let password = "";

for(let i = 0; i < length; i++){

password += chars.charAt(
Math.floor(Math.random() * chars.length)
);

}

document.getElementById("password").value = password;

}

function copyPassword(){

const password = document.getElementById("password");

password.select();
password.setSelectionRange(0, 99999);

navigator.clipboard.writeText(password.value);

alert("✅ Password Copied!");

}

function calculateAge(){
   // already unna age calculator code
}


// Password Generator
function generatePassword() {

const length = parseInt(document.getElementById("length").value);

let chars = "";

if(document.getElementById("uppercase").checked){
chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
}

if(document.getElementById("lowercase").checked){
chars += "abcdefghijklmnopqrstuvwxyz";
}

if(document.getElementById("numbers").checked){
chars += "0123456789";
}

if(document.getElementById("symbols").checked){
chars += "!@#$%^&*()_+-=[]{}|;:,.<>?";
}

if(chars === ""){
alert("Please select at least one option.");
return;
}

let password = "";

for(let i = 0; i < length; i++){
password += chars.charAt(Math.floor(Math.random() * chars.length));
}

document.getElementById("password").value = password;

}

function calculateBMI(){

const weight = parseFloat(document.getElementById("weight").value);
const height = parseFloat(document.getElementById("height").value);

if(weight === "" || height === ""){
alert("Please enter weight and height");
return;
}

const heightMeter = height / 100;

const bmi = weight / (heightMeter * heightMeter);

let category = "";

if(bmi < 18.5){
category = "Underweight";
}
else if(bmi < 25){
category = "Normal Weight";
}
else if(bmi < 30){
category = "Overweight";
}
else{
category = "Obese";
}

document.getElementById("result").innerHTML =
"BMI: " + bmi.toFixed(2) + "<br>" + category;

}

function checkPDF(){

const file = document.getElementById("pdfFile").files[0];
const status = document.getElementById("status");

if(!file){
status.innerHTML = "❌ Please select a PDF file.";
return;
}

status.innerHTML =
"✅ PDF Selected: " + file.name +
"<br>📄 Size: " + (file.size/1024).toFixed(2) + " KB";

}

async function imageToPDF(){

const file = document.getElementById("imageFile").files[0];
const status = document.getElementById("status");

if(!file){
status.innerHTML = "❌ Please select an image.";
return;
}

const { jsPDF } = window.jspdf;

const reader = new FileReader();

reader.onload = function(e){

const pdf = new jsPDF();

const img = new Image();

img.onload = function(){

pdf.addImage(img,"JPEG",10,10,190,0);

pdf.save("ToolNova_Image.pdf");

status.innerHTML = "✅ PDF downloaded successfully!";

}

img.src = e.target.result;

}

reader.readAsDataURL(file);

}

async function mergePDF(){

const files = document.getElementById("mergeFiles").files;

const status = document.getElementById("status");

if(files.length < 2){
status.innerHTML = "❌ Please select at least 2 PDF files.";
return;
}

const mergedPdf = await PDFLib.PDFDocument.create();

for (const file of files){

const bytes = await file.arrayBuffer();

const pdf = await PDFLib.PDFDocument.load(bytes);

const pages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());

pages.forEach(page => mergedPdf.addPage(page));

}

const mergedBytes = await mergedPdf.save();

const blob = new Blob([mergedBytes], { type: "application/pdf" });

const url = URL.createObjectURL(blob);

const link = document.createElement("a");

link.href = url;
link.download = "Merged_ToolNova.pdf";
link.click();

URL.revokeObjectURL(url);

status.innerHTML = "✅ PDFs merged successfully!";

}

// ===============================
// PDF TOOLS
// ===============================

const { jsPDF } = window.jspdf;

async function imageToPDF(){

const file = document.getElementById("imageFile").files[0];
const status = document.getElementById("status");

if(!file){
status.innerHTML = "❌ Please select an image.";
return;
}

const reader = new FileReader();

reader.onload = function(e){

const img = new Image();

img.onload = function(){

const pdf = new jsPDF();

const pageWidth = pdf.internal.pageSize.getWidth();

const pageHeight = (img.height * pageWidth) / img.width;

pdf.addImage(img,"JPEG",0,0,pageWidth,pageHeight);

pdf.save("ToolNova_Image.pdf");

status.innerHTML = "✅ Image converted to PDF successfully.";

}

img.src = e.target.result;

}

reader.readAsDataURL(file);

}

async function mergePDF(){

const files = document.getElementById("mergeFiles").files;
const status = document.getElementById("status");

if(files.length < 2){
status.innerHTML = "❌ Please select at least 2 PDF files.";
return;
}

const mergedPdf = await PDFLib.PDFDocument.create();

for(const file of files){

const bytes = await file.arrayBuffer();

const pdf = await PDFLib.PDFDocument.load(bytes);

const pages = await mergedPdf.copyPages(pdf,pdf.getPageIndices());

pages.forEach(page=>mergedPdf.addPage(page));

}

const mergedBytes = await mergedPdf.save();

const blob = new Blob([mergedBytes],{type:"application/pdf"});

const url = URL.createObjectURL(blob);

const link = document.createElement("a");

link.href = url;
link.download = "Merged_ToolNova.pdf";
link.click();

URL.revokeObjectURL(url);

status.innerHTML = "✅ PDFs merged successfully.";

}

async function splitPDF(){

const file = document.getElementById("splitFile").files[0];

const pageNumber = parseInt(document.getElementById("pageNumber").value);

const status = document.getElementById("status");

if(!file){

status.innerHTML = "❌ Please select a PDF file.";

return;

}

if(!pageNumber || pageNumber < 1){

status.innerHTML = "❌ Enter a valid page number.";

return;

}

const bytes = await file.arrayBuffer();

const pdf = await PDFLib.PDFDocument.load(bytes);

const totalPages = pdf.getPageCount();

if(pageNumber >= totalPages){

status.innerHTML =
"❌ Page number must be less than total pages (" + totalPages + ").";

return;

}

const firstPDF = await PDFLib.PDFDocument.create();

const secondPDF = await PDFLib.PDFDocument.create();

for(let i = 0; i < pageNumber; i++){

const [page] = await firstPDF.copyPages(pdf,[i]);

firstPDF.addPage(page);

}

for(let i = pageNumber; i < totalPages; i++){

const [page] = await secondPDF.copyPages(pdf,[i]);

secondPDF.addPage(page);

}

const firstBytes = await firstPDF.save();

const secondBytes = await secondPDF.save();

const blob1 = new Blob([firstBytes], { type: "application/pdf" });

const blob2 = new Blob([secondBytes], { type: "application/pdf" });

const link1 = document.createElement("a");

link1.href = URL.createObjectURL(blob1);

link1.download = "Split_Part_1.pdf";

link1.click();

const link2 = document.createElement("a");

link2.href = URL.createObjectURL(blob2);

link2.download = "Split_Part_2.pdf";

link2.click();

status.innerHTML = "✅ PDF split successfully.";

}