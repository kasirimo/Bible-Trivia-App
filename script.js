// Check Git branch second for slideshow code

const num = document.getElementById("number");

window.addEventListener("load", () => {
    let count = 0;

    let myInter = setInterval(() => {
        count++;
        num.innerHTML = count;

        if (count == 600) {
            clearInterval(myInter);
        }

    }, 1)

    
})