let homeOutput = document.getElementById("homeOutput");
let guestOutput = document.getElementById("guestOutput");


let homeCount = 0;
function homeAdd1(){
    homeCount++;
    homeOutput.textContent = homeCount;
}

function homeAdd2(){
    homeCount += 2;
    homeOutput.textContent = homeCount;
}

function homeAdd3(){
    homeCount += 3;
    homeOutput.textContent = homeCount;
}


let guestCount = 0;
function guestAdd1(){
    guestCount++;
    guestOutput.textContent = guestCount;
}

function guestAdd2(){
    guestCount += 2;
    guestOutput.textContent = guestCount;
}

function guestAdd3(){
    guestCount += 3;
    guestOutput.textContent = guestCount;
}