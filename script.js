let quotes = [
    "You are stronger than you think.",
    "Believe in yourself and all that you are.",
    "Every day is a second chance.",
    "Difficult roads often lead to beautiful destinations.",
    "You can and you will.",
    "Push yourself, because no one else is going to do it for you.",
    "Stay positive, work hard, make it happen.",
    "Don’t stop until you’re proud.",
    "Small steps every day lead to big results."
];

function generateQuote() {
    let quoteText = document.getElementById("quote");
    quoteText.style.opacity = 0; // fade out

    setTimeout(() => {
        let randomIndex = Math.floor(Math.random() * quotes.length);
        quoteText.innerText = quotes[randomIndex];
        quoteText.style.opacity = 1; // fade in
    }, 300);
}