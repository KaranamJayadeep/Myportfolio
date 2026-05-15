const containerE = document.querySelector(".container");

// Broaden the list to show versatility
const names = ["HTML", "CSS","JAVASCRIPT", "Blender 3D "];       
let nameid = 0;
let letterid = 0;
let isDeleting = false;

function movename() {
    const currentName = names[nameid];
    
    if (isDeleting) {
        letterid--;
    } else {
        letterid++;
    }

    containerE.innerHTML = `<h3>${currentName.slice(0, letterid)}|</h3>`;

    // Logic for pausing at the end of a word
    let typeSpeed = 150;
    if (isDeleting) typeSpeed /= 2;

    if (!isDeleting && letterid === currentName.length) {
        isDeleting = true;
        typeSpeed = 2000; // Pause at the end
    } else if (isDeleting && letterid === 0) {
        isDeleting = false;
        nameid = (nameid + 1) % names.length;
        typeSpeed = 500;
    }

    setTimeout(movename, typeSpeed);
}

document.addEventListener("DOMContentLoaded", movename);