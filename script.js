// ===============================
// Loading Screen
// ===============================

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    loader.style.opacity = "0";

    loader.style.transition = "0.8s";

    setTimeout(() => {

        loader.style.display = "none";

    }, 800);

});

// ===============================
// Typing Animation
// ===============================

const titles = [

    "Computer Science Student",
    "Web Developer",
    "Python Programmer",
    "Future AI Engineer"

];

let index = 0;
let charIndex = 0;

const typingElement = document.querySelector(".text h2");

function typeText() {

    if (charIndex < titles[index].length) {

        typingElement.textContent += titles[index].charAt(charIndex);

        charIndex++;

        setTimeout(typeText, 100);

    } else {

        setTimeout(eraseText, 1800);

    }

}

function eraseText() {

    if (charIndex > 0) {

        typingElement.textContent = titles[index].substring(0, charIndex - 1);

        charIndex--;

        setTimeout(eraseText, 60);

    } else {

        index++;

        if (index >= titles.length) {

            index = 0;

        }

        setTimeout(typeText, 300);

    }

}

typingElement.textContent = "";

typeText();

// ===============================
// Fade Animation While Scrolling
// ===============================

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {

    threshold: 0.25

});

sections.forEach(section => {

    section.classList.add("hidden");

    observer.observe(section);

});

// ===============================
// Active Navigation
// ===============================

const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const top = section.offsetTop;

        const height = section.clientHeight;

        if (pageYOffset >= top - 150) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

// ===============================
// Navbar Scroll Effect
// ===============================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        header.style.background = "rgba(0,0,0,0.8)";

        header.style.backdropFilter = "blur(18px)";

    } else {

        header.style.background = "rgba(255,255,255,0.08)";

    }

});

// ===============================
// Scroll To Top Button
// ===============================

const topButton = document.createElement("button");

topButton.innerHTML = "↑";

topButton.id = "topButton";

document.body.appendChild(topButton);

topButton.style.position = "fixed";
topButton.style.bottom = "30px";
topButton.style.right = "30px";
topButton.style.width = "55px";
topButton.style.height = "55px";
topButton.style.borderRadius = "50%";
topButton.style.border = "none";
topButton.style.cursor = "pointer";
topButton.style.fontSize = "22px";
topButton.style.background = "cyan";
topButton.style.color = "#000";
topButton.style.display = "none";
topButton.style.boxShadow = "0 0 20px cyan";
topButton.style.transition = "0.3s";
topButton.style.zIndex = "1000";

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        topButton.style.display = "block";

    } else {

        topButton.style.display = "none";

    }

});

topButton.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

// ===============================
// Contact Form
// ===============================

const form = document.querySelector("form");

form.addEventListener("submit", function(e){

    e.preventDefault();

    alert("Thank you! Your message has been received.");

    form.reset();

});