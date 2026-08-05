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
