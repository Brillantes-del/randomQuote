let randomQuote = [{
    quote: "The only way to do great work is to love what you do",
    author: "Steve Jobs"
},{
    quote: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt"
},{
    quote: "Don't watch the clock; do what it does. Keep going.",
    author: "Sam Levenson"
},{
    quote: "The future belongs to those who believe in the beauty of their dreams.",
    author: "Eleanor Roosevelt"
},{
    quote: "The only limit to our realization of tomorrow will be our doubts of today",
    author: "Franklin D. Roosevelt"
},{
    quote: "It always seems impossible until it's done.",
    author: "Nelson Mandela"
},{
    quote: "The best way to predict the future is to create it.",
    author: "Peter Drucker"
},{
    quote: "Your time is limited, so don't waste it living someone else's life.",
    author: "Steve Jobs"
},{
    quote: "The mind is everything. What you think you become.",
    author: "Buddha"
},{
    quote: "The secret of getting ahead is getting started.",
    author: "Mark Twain"
},
{
    quote: "What lies behind us and what lies before us are tiny matters compared to what lies within us.",
    author: "Ralph Waldo Emerson"
},
{
    quote: "Success is not final, failure is not fatal: It is the courage to continue that counts",
    author: "Winston Churchill"
},
{
    quote: "The future belongs to those who believe in the beauty of their dreams.",
    author: "Eleanor Roosevelt"
},{
    quote: "What seems to us as bitter trials are often blessings in disguise.",
    author: "Oscar Wilde"
},
{
    quote: "If you don't like something, change it. If you can't change it, change your attitude",
    author: " Maya Angelou"
},{
    quote: "The most common way people give up their power is by thinking they don't have any.",
    author: "Alice Walker"
},{
    quote: "The only thing standing between you and your goal is the story you keep telling yourself as to why you can't achieve it.",
    author: "Jordan Belfort"
},{
    quote: "What you get by achieving your goals is not as important as what you become by achieving your goals.",
    author: "Zig Ziglar"
},{
    quote: "The best and most beautiful things in the world cannot be seen or even touched - they must be felt with the heart.",
    author: "Helen Keller"
},];

let randomColor = ["Red", "Blue", "Green", "Yellow", "Orange", "Purple", "Pink", "Brown", "White", "Black", "Gray", "Teal", "Magenta", "Lavender", "Gold"]
function generateRandomQuote(){
    let getRandomColor = Math.floor(Math.random() * randomColor.length);

    let getRandomQuote = Math.floor(Math.random() * randomQuote.length);
    let quoteContainer = document.querySelector(".quote");
    quoteContainer.style.color = randomColor[getRandomColor];
    quoteContainer.innerHTML = `<h2> ${randomQuote[getRandomQuote].quote}`;

    let displayAuthor = document.createElement("h3");
    displayAuthor.style.color = "black";
    displayAuthor.innerHTML = `Author: ${randomQuote[getRandomQuote].author}`;
    quoteContainer.appendChild(displayAuthor)
}

function backgroundSlider(){
    setTimeout(() => {
        let body = document.querySelector("body");
        body.style.backgroundImage = "url(gallery/download.jpg)";
    }, 0);
    
    setTimeout(() => {
        let body = document.querySelector("body");
        body.style.backgroundImage = "url(gallery/animate\ and\ loop\ your\ artwork\,\ image\ to\ look\ alive.jpg)";
    }, 2000);
}

console.log(randomQuote.length)

backgroundSlider()