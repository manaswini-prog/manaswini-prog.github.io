
// Welcome message
console.log("Welcome to Manaswini's Portfolio!");

// Smooth navigation
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function() {
        console.log("Navigating to " + this.textContent);
    });
});

// Welcome greeting
window.addEventListener('load', function() {
    console.log("Portfolio loaded successfully!");
});
