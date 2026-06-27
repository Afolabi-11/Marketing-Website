// Sign Up Form
const signupForm = document.getElementById("signupForm");

if (signupForm) {
    signupForm.addEventListener("submit", function (e) {
        e.preventDefault();

        alert("🎉 Thank you for joining the Pulse Smartwatch waitlist!");

        signupForm.reset();
    });
}

// Contact Form
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        alert("✅ Thank you for contacting us. We'll respond as soon as possible!");

        contactForm.reset();
    });
}