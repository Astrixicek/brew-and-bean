
const menuButton = document.querySelector(".main-button");

if (menuButton) {
    menuButton.addEventListener("click", function() {
        document.querySelector("#menu").scrollIntoView({
            behavior: "smooth"
        });
    });
}

const animatedElements = document.querySelectorAll(
    ".hero-content, .hero-image, .about, .menu, .contact"
);

animatedElements.forEach((element, index) => {
    element.style.opacity = "0";
    element.style.transform = "translateY(25px)";
    element.style.transition = "opacity 0.8s ease, transform 0.8s ease";

    setTimeout(() => {
        element.style.opacity = "1";
        element.style.transform = "translateY(0)";
    }, 200 + index * 200);
});

const menuToggle = document.querySelector("#menuToggle");
const navigation = document.querySelector("#navigation");

menuToggle.addEventListener("click", function() {
    navigation.classList.toggle("active");
});

const contactForm = document.querySelector("#contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    document.querySelector("#formMessage").textContent =
        "Děkujeme! Formulář je připraven k napojení na email.";

    contactForm.reset();
});
