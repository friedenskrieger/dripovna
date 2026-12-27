const message = "i love u my dripovna";

const output = document.getElementById("message");

let index = 0;

const typing = setInterval(() => {
    if (index < message.length) {
        output.textContent += message[index];
        index++;
    } else {
        clearInterval(typing);
    }
}, 110);
const surpriseButton = document.getElementById("surpriseButton");

surpriseButton.addEventListener("click", () => {
    // Создаём 25 сердечек
    for (let i = 0; i < 25; i++) {
        const heart = document.createElement("span");

        heart.classList.add("floating-heart");
        heart.textContent = Math.random() > 0.5 ? "♡" : "♥";

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.top = Math.random() * 100 + "vh";
        heart.style.animationDelay = Math.random() * 0.5 + "s";

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 2500);
    }
    output.textContent = "твой раф уже оплачен ♡";

    surpriseButton.textContent = "МИССИЯ ВЫПОЛНЕНА";
    surpriseButton.disabled = true;
});