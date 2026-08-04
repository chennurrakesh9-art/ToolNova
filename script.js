function calculateAge(){

const dob = document.getElementById("dob").value;
const result = document.getElementById("result");

if(dob==""){
    result.innerHTML="Please select your Date of Birth";
    return;
}

const birthDate = new Date(dob);
const today = new Date();

let age = today.getFullYear() - birthDate.getFullYear();

const month = today.getMonth() - birthDate.getMonth();

if(month < 0 || (month === 0 && today.getDate() < birthDate.getDate())){
    age--;
}

result.innerHTML = `🎉 Your Age is <b>${age}</b> Years`;
}