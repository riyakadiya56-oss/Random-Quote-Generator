const quotes = [
{
    quote: "Be yourself; everyone else is already taken.",
    author: "-Oscar Wilde"
},
{
    quote:"I'm selfish, impatient and a little insecure. I make mistakes, I am out of control and at times hard to handle. But if you can't handle me at my worst, then you sure as hell don't deserve me at my best.",
    author:"-Marilyn Monroe"
},
{
    quote:"So many books, so little time.",
    author:"-Frank Zapa"
},
{
    quote:"Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.",
    author:"-Albert Einstein"
},
{
    quote:"You know you're in love when you can't fall asleep because reality is finally better than your dreams.",
    author:"-Dr.Seuss"
},
{
    quote:"I've learned that people will forget what you said, people will forget what you did, but people will never forget how you made them feel.",
    author:"-Maya Angelou"
},
{
    quote:"Twenty years from now you will be more disappointed by the things that you didn't do than by the ones you did do. So throw off the bowlines. Sail away from the safe harbor. Catch the trade winds in your sails. Explore. Dream. Discover.",
    author:"-H. Jackson Brown Jr."
},
{
    quote:"I believe that everything happens for a reason. People change so that you can learn to let go, things go wrong so that you appreciate them when they're right, you believe lies so you eventually learn to trust no one but yourself, and sometimes good things fall apart so better things can fall together",
    author:"-Marilyn Monroe"
},
{
    quote:"Insanity is doing the same thing, over and over again, but expecting different results.",
    author:"-Narcotics Anonymous"

},
{
    quote:"To be yourself in a world that is constantly trying to make you something else is the greatest accomplishment.",
    author:"-Ralph Waldo Emerson"
},
{
    quote:"Live as if you were to die tomorrow. Learn as if you were to live forever.",
    author:"-ahatma Gandhi"
}
]

function generate(){
    let randomIndex = Math.floor(Math.random()* quotes.length);
    document.getElementById("quote").innerText = quotes[randomIndex].quote;
    document.getElementById("author").innerText = quotes[randomIndex].author;
}






    