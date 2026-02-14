// Envelope open animation + page switch
function openEnvelope() {
    document.querySelector(".flap").style.transform = "rotateX(180deg)";
    
    setTimeout(() => {
        document.getElementById("page1").classList.remove("active");
        document.getElementById("page2").classList.add("active");
    }, 800);
}

// Floating hearts generator
const heartsContainer = document.querySelector(".hearts");

function createHeart() {
    const heart = document.createElement("span");
    heart.innerHTML = "💖";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = Math.random() * 15 + 15 + "px";
    heart.style.animationDuration = Math.random() * 5 + 5 + "s";
    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);
}

setInterval(createHeart, 700);