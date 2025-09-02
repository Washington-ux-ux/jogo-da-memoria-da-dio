const emojis = ["👍",
                "👍",
                "👎",
                "👎",
                "✔",
                "✔",
                "🎁",
                "🎁",
                "💕",
                "💕",
                "😘",
                "😘",
                "🎂",
                "🎂",
                "🎉",
                "🎉"]; 

let openCards = [];


function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

let shuffleEmojis = shuffleArray([...emojis]);

for (let i=0; i<shuffleEmojis.length; i++) {
    let box = document.createElement("div");
    box.className = "item";
    box.innerHTML = shuffleEmojis[i];
    box.onclick = handleClick;
        
    document.querySelector(".game").appendChild(box);
} 


function animateCards() {
    const cards = document.querySelectorAll('.item');
    cards.forEach((card, index) => {
      
        card.style.opacity = '0';
        card.style.transform = 'rotateY(180deg) rotateX(90deg)';
        
       
        setTimeout(() => {
            card.style.transition = 'all 0.5s ease-out';
            card.style.opacity = '1';
            card.style.transform = 'rotateY(180deg)';
        }, 100 * index);
    });
}

// Inicializa o jogo
function initGame() {
    const gameContainer = document.querySelector('.game');
    gameContainer.innerHTML = ''; // Limpa o jogo
    openCards = [];
    shuffleEmojis = shuffleArray([...emojis]);
    
    // Cria as cartas
    for (let i = 0; i < shuffleEmojis.length; i++) {
        let box = document.createElement("div");
        box.className = "item";
        box.innerHTML = shuffleEmojis[i];
        box.onclick = handleClick;
        gameContainer.appendChild(box);
    }
    
   
    setTimeout(animateCards, 300);
}

function handleClick() {
    if (openCards.length < 2 && !this.classList.contains('boxOpen') && !this.classList.contains('boxMatch')) {
        this.classList.add("boxOpen");
        openCards.push(this);
        
        if (openCards.length === 2) {
            setTimeout(checkMatch, 500);
        }
    }
}


window.onload = initGame;

function checkMatch() {
    if(openCards[0].innerHTML === openCards[1].innerHTML) {
        openCards[0].classList.add("boxMatch");
        openCards[1].classList.add("boxMatch");
    
    } else {
        openCards[0].classList.remove("boxOpen");
        openCards[1].classList.remove("boxOpen");
        
    }
    openCards = [];

    if(document.querySelectorAll(".boxMatch").length === emojis.length) {
        setTimeout(() => {
            alert("Parabéns! Você venceu!");
        }, 500);
    }
}

