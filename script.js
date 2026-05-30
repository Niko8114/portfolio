console.log("JavaScript işləyir!");
window.addEventListener("scroll", function() {
    const header = document.querySelector("header");
    if (window.scrollY > 50) {
        header.style.backgroundColor = "#e94560";
    } else {
        header.style.backgroundColor = "#1a1a2e";
    }
});

const links = document.querySelectorAll("nav a");
links.forEach(function(link) {
    link.addEventListener("click", function(e) {
        e.preventDefault();
        const hedef = this.getAttribute("href");
        document.querySelector(hedef).scrollIntoView({ behavior: "smooth" });
    });
});

const text = "Frontend developer olmaq yolundayam";
const p = document.querySelector("#hero p");
p.textContent = " ";

let i = 0;
function yaz() {
    if (i < text.length) {
    p.textContent += text.charAt(i);
    i++;
    setTimeout(yaz, 80);
    }
}
yaz();

document.querySelector("#gonder").addEventListener("click", function() {
    const ad = document.querySelector("#ad").value;
    const mesaj = document.querySelector("#mesaj").value;

    if (ad ==="" || mesaj === "") {
        document.querySelector("#netice").textContent = "Zəhmət olmasa, bütün sahələri doldurun.";
        document.querySelector("#netice").style.color = "red";
    } else {
        document.querySelector("#netice").textContent = ad + " Mesajınız uğurla göndərildi! Tesekker ederim.";
        document.querySelector("#netice").style.color = "green";
    }
});

document.querySelector("#modeBtn").addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        this.textContent = "light mode";
    } else {
        this.textContent = "dark mode";
    }
});