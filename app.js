// 1. MULTI-CITY HOSPITALS DATA (Mysore, Bangalore, Nanjangud, Dharwad, Gadag)
// 1. Typing animation
const heading = document.querySelector(".hero h1");

const message = "WELCOME TO THE FUTURE";
let index = 0;

heading.textContent = "";

function typingEffect() {
    if (index < message.length) {
        heading.textContent += message.charAt(index);
        index++;
        setTimeout(typingEffect, 90);
    }
}

typingEffect();


// 2. Scroll reveal animation
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
});

document.querySelectorAll(".card, .about").forEach(element => {
    element.classList.add("reveal");
    observer.observe(element);
});


// 3. 3D card animation
document.querySelectorAll(".card").forEach(card => {

    card.addEventListener("mousemove", (event) => {
        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const rotateX = (y - rect.height / 2) / 15;
        const rotateY = (rect.width / 2 - x) / 15;

        card.style.transform =
            `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "perspective(800px) rotateX(0) rotateY(0)";
    });

});


// 4. Mouse glow effect
document.addEventListener("mousemove", (event) => {
    document.body.style.setProperty(
        "--mouse-x", event.clientX + "px"
    );

    document.body.style.setProperty(
        "--mouse-y", event.clientY + "px"
    );
});


// 5. Button animation
document.querySelectorAll(".btn, .card button").forEach(button => {
    button.addEventListener("click", () => {
        button.style.transform = "scale(0.92)";

        setTimeout(() => {
            button.style.transform = "scale(1)";
        }, 150);
    });
});
