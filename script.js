
// SELECT HTML ELEMENTS

const intro = document.getElementById("intro");
const letter = document.getElementById("letter");
const openBtn = document.getElementById("openBtn");

// OPEN THE LOVE LETTER



// SELECT THE NEW ENVELOPE ELEMENTS

const envelopeScreen = document.getElementById("envelopeScreen");
const envelope = document.getElementById("envelope");
const waxSeal = document.getElementById("waxSeal");


// FIRST CLICK: SHOW THE ENVELOPE

openBtn.addEventListener("click", function() {

    intro.style.display = "none";

    envelopeScreen.style.display = "flex";

});


// SECOND CLICK: OPEN THE ENVELOPE

waxSeal.addEventListener("click", function() {

    envelope.classList.add("open");

    setTimeout(function() {

        envelopeScreen.style.display = "none";

        letter.style.display = "block";

        typeMessage();

    }, 1500);

});



// LETTER MESSAGE

const message = `My dearest Amarachi,

Sometimes I wish I could find the perfect words to describe how much you mean to me.

But perhaps that's the beautiful thing about love. It isn't always about finding the perfect words. Sometimes, it's simply about finding someone who makes ordinary moments feel special.

I want you to know that you are appreciated, cherished and loved.

And no matter how ordinary a day may seem, I want you to never forget how special you are to me babe.

You deserve beautiful things, genuine happiness and a love that reminds you of your worth.

I'm grateful that I get to call you Nkem.

I love you so deeply, Amarachi babyyyyyyy ❤️`;


const typedMessage = document.getElementById("typed-message");

let index = 0;


function typeMessage() {

    if (index < message.length) {

        typedMessage.textContent += message.charAt(index);

        index++;

        setTimeout(typeMessage, 45);

    }

}
