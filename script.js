const headlines = [
    "Welcome to our Sunday service!",
    "Join us every Sunday at 1 PM.",
    "Join a serve team",
    "Give @ lighthousechurch@houseofdavid.org",
    "Follow us on Instagram @lighthousechurch_yyc",
    "Topic for the month: The History of Jesus",
    "Thank you for worshipping with us!"    
];

const headline = document.getElementById("headline");

let currentIndex = 0;

headline.textContent = headlines[currentIndex];

function changeHeadline() {

    // Flip the current headline out
    headline.classList.add("flip-out");

    setTimeout(() => {

        // Move to the next headline
        currentIndex = (currentIndex + 1) % headlines.length;

        // Temporarily disable the transition
        headline.style.transition = "none";

        headline.classList.remove("flip-out");
        headline.classList.add("flip-in");

        // Replace the text
        headline.textContent = headlines[currentIndex];

        // Force the browser to apply the changes
        void headline.offsetWidth;

        // Restore the transition
        headline.style.transition = "";

        // Flip the new headline into view
        headline.classList.remove("flip-in");

    }, 400);
}

// Change headline every 5 seconds
setInterval(changeHeadline, 5000);
