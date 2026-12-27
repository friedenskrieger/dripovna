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
