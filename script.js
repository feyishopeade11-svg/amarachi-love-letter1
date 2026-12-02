
const chessboard = document.getElementById("chessboard");

const pieces = [];

const whiteMessages = [
    "Moments with you are ever so precious babe.",
    "Your smile is a bliss to behold.",
    "Come here already this girl.",
    "Well, someone once said I should'nt always be serious...hehe!",
    "I find new reasons to appreciate you every day my love.",
    "Your presence makes life a little brighter each day.",
    "You deserve all the beautiful things life can offer my Queen.",
    "Even the smallest moments with you matter to me.",
    "Just imagine how beautiful our life together would be.",
    "I admire the person you are becoming!",
    "You make happiness feel wonderfully simple.",
    "A moment to appreciate the sexiest lips!",
    "I hope you never forget how special you are my dove.",
    "We are still going to the moon baby...hehe!",
    "I am grateful for the little things that make you, you.",
    "I love you so much more than words can express my girl."
];

const blackMessages = [
    "You are a beautiful chapter in my story Amarachi baby.",
    "I love the way your presence changes my world.",
    "You are worth every thoughtful effort baby.",
    "There is no ordinary day when you are part of it.",
    "You make distance feel less important...I want you close to me already though.",
    "Your laughter is a sound I could never tire of ever babe.",
    "I hope life is always gentle with your heart baby.",
    "You are appreciated more than words can explain.",
    "I love discovering new things about you Nkem.",
    "You make even quiet moments meaningful.",
    "I want to see you achieve all your dreams babygirl.",
    "You are a wonderful person, inside and out.",
    "I am glad our paths crossed Obim.",
    "You make the future feel more exciting.",
    "I wanna see you smile every day of my life babe.",
    "Come here!!!."
];

// Add a piece to the board's data.
function addPiece(name, type, symbol, row, col, side, message) {
    pieces.push({
        name,
        type,
        symbol,
        row,
        col,
        side,
        message
    });
}

// The order of pieces on the back row.
const whiteBackRow = [
    ["Rook", "♖"],
    ["Knight", "♘"],
    ["Bishop", "♗"],
    ["Queen", "♕"],
    ["King", "♔"],
    ["Bishop", "♗"],
    ["Knight", "♘"],
    ["Rook", "♖"]
];

const blackBackRow = [
    ["Rook", "♜"],
    ["Knight", "♞"],
    ["Bishop", "♝"],
    ["Queen", "♛"],
    ["King", "♚"],
    ["Bishop", "♝"],
    ["Knight", "♞"],
    ["Rook", "♜"]
];

// Create the 16 white pieces.
whiteBackRow.forEach((piece, col) => {
    addPiece(
        `White ${piece[0]} ${col + 1}`,
        piece[0],
        piece[1],
        7,
        col,
        "white",
        whiteMessages[col]
    );
});

for (let col = 0; col < 8; col++) {
    addPiece(
        `White Pawn ${col + 1}`,
        "Pawn",
        "♙",
        6,
        col,
        "white",
        whiteMessages[col + 8]
    );
}

// Create the 16 black pieces.
blackBackRow.forEach((piece, col) => {
    addPiece(
        `Black ${piece[0]} ${col + 1}`,
        piece[0],
        piece[1],
        0,
        col,
        "black",
        blackMessages[col]
    );
});

for (let col = 0; col < 8; col++) {
    addPiece(
        `Black Pawn ${col + 1}`,
        "Pawn",
        "♟",
        1,
        col,
        "black",
        blackMessages[col + 8]
    );
}



function createPieceSVG(piece) {

    const artwork = {

        Pawn: `
            <circle cx="50" cy="24" r="10"/>
            <path d="M43 37 Q50 32 57 37 L61 48
                     Q67 55 68 70 L32 70
                     Q33 55 39 48 Z"/>
        `,

        Rook: `
            <path d="M27 15 H39 V25 H47 V15 H59 V25
                     H73 V36 H27 Z"/>
            <path d="M32 37 H68 L64 70 H36 Z"/>
        `,

        Knight: `
            <path d="M29 70 L35 53 L28 39
                     Q36 20 62 17 L75 31
                     L66 39 L70 53 L77 70 Z"/>
            <path d="M36 39 Q48 30 62 31"
                  fill="none" stroke="var(--piece-accent)"
                  stroke-width="3"/>
            <circle cx="57" cy="25" r="2.5"
                    fill="var(--piece-accent)" stroke="none"/>
        `,

        Bishop: `
            <path d="M50 12
                     C35 22 38 36 45 43
                     Q32 54 34 70 H66
                     Q68 54 55 43
                     C62 36 65 22 50 12 Z"/>
            <path d="M58 22 L42 39"
                  fill="none" stroke="var(--piece-accent)"
                  stroke-width="3"/>
        `,

        Queen: `
            <path d="M29 36 L36 51 L31 70 H69
                     L64 51 L71 36 L59 43
                     L50 23 L41 43 Z"/>
            <circle cx="29" cy="32" r="5"/>
            <circle cx="50" cy="18" r="6"/>
            <circle cx="71" cy="32" r="5"/>
        `,

        King: `
            <path d="M43 13 H57 V27 H70 V39 H30
                     V27 H43 Z"/>
            <path d="M36 41 H64 L68 70 H32 Z"/>
        `
    };

    return `
        <svg class="piece-art"
             viewBox="0 0 100 100"
             xmlns="http://www.w3.org/2000/svg"
             aria-hidden="true">

            <g fill="currentColor"
               stroke="var(--piece-accent)"
               stroke-width="2.5"
               stroke-linejoin="round">

                ${artwork[piece.type]}

                <path d="M27 72 H73 L77 80
                         Q50 89 23 80 Z"/>

                <path d="M23 82 Q50 91 77 82"
                      fill="none"
                      stroke="var(--piece-accent)"
                      stroke-width="2"/>
            </g>

        </svg>
    `;
}



// Find a piece at a particular board position.
function findPiece(row, col) {
    return pieces.find(piece =>
        piece.row === row && piece.col === col
    );
}

// Build all 64 squares.
let selectedSquare = null;

for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {

        const square = document.createElement("button");

        square.classList.add("square");

        // Alternate between light and dark squares.
        if ((row + col) % 2 === 0) {
            square.classList.add("light-square");
        } else {
            square.classList.add("dark-square");
        }

        const piece = findPiece(row, col);

        // Place a piece if this square has one.
        if (piece) {
            square.innerHTML = createPieceSVG(piece);
            square.classList.add("has-piece");
            square.classList.add(`${piece.side}-piece`);
            square.setAttribute("aria-label", piece.name);

            square.addEventListener("click", () => {

                // Remove the previous selection.
                if (selectedSquare) {
                    selectedSquare.classList.remove("selected-piece");
                }

                // Highlight the newly selected piece.
                square.classList.add("selected-piece");
                selectedSquare = square;

                  document.getElementById("messageTitle").textContent =
      `For Amarachi`;

  document.getElementById("messageText").textContent =
      piece.message;

  document.getElementById("messageOverlay").classList.add("show");
              });

          } else {
              square.setAttribute("aria-label", "Empty square");
              square.disabled = true;
          }

        chessboard.appendChild(square);
    }
}

console.log("Chessboard created successfully!");
console.log(`Total pieces: ${pieces.length}`);


// Close the message card.
const messageOverlay = document.getElementById("messageOverlay");
const closeMessage = document.getElementById("closeMessage");

closeMessage.addEventListener("click", () => {
    messageOverlay.classList.remove("show");
});

// Close when the background is clicked.
messageOverlay.addEventListener("click", (event) => {
    if (event.target === messageOverlay) {
        messageOverlay.classList.remove("show");
    }
});

// Close when Escape is pressed.
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        messageOverlay.classList.remove("show");
    }
});