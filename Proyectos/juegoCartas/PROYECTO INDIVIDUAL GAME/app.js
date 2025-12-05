let level = 2;

function menu() {
    let menuDiv = document.createElement('div');
    menuDiv.className = 'menuWindow';
    document.querySelector('#game').appendChild(menuDiv);

    let title = document.createElement('h1');
    title.className = 'gameTitle';
    title.textContent = 'MEMORAMA';
    menuDiv.appendChild(title);

    let levelinf = document.createElement('div');
    levelinf.className = 'levelinf';
    menuDiv.appendChild(levelinf);

    let difficult = document.createElement('h2');
    difficult.className = 'difficult';
    levelinf.appendChild(difficult);

    let buttonLvless = document.createElement('button');
    buttonLvless.className = 'buttonLv';
    buttonLvless.textContent = '-';
    levelinf.appendChild(buttonLvless);

    let levelDisplay = document.createElement('span');
    levelDisplay.className = 'levelDisplay';
    levelinf.appendChild(levelDisplay);

    let buttonLvplus = document.createElement('button');
    buttonLvplus.className = 'buttonLv';
    buttonLvplus.textContent = '+';
    levelinf.appendChild(buttonLvplus);

    function updateDisplay() {
        levelDisplay.textContent = `${level} cartas`;
        
        if (level <= 4) {
            difficult.textContent = 'FÁCIL';
            difficult.style.color = '#4ade80';
        } else if (level <= 8) {
            difficult.textContent = 'MEDIO';
            difficult.style.color = '#fbbf24';
        } else if (level <= 16) {
            difficult.textContent = 'DIFÍCIL';
            difficult.style.color = '#f97316';
        } else {
            difficult.textContent = 'EXPERTO';
            difficult.style.color = '#ef4444';
        }

        buttonLvless.disabled = level <= 2;
        buttonLvplus.disabled = level >= 24;
    }

    buttonLvplus.addEventListener("click", function(){
        if (level < 24) {
            level += 2;
            updateDisplay();
            levelDisplay.classList.add('pulse');
            setTimeout(() => levelDisplay.classList.remove('pulse'), 300);
        }
    });

    buttonLvless.addEventListener("click", function(){
        if (level > 2) {
            level -= 2;
            updateDisplay();
            levelDisplay.classList.add('pulse');
            setTimeout(() => levelDisplay.classList.remove('pulse'), 300);
        }
    });

    let buttonGame = document.createElement('button');
    buttonGame.id = 'playbutton';
    buttonGame.textContent = 'JUGAR';
    menuDiv.appendChild(buttonGame);
    
    buttonGame.addEventListener("click", function(){
        menuDiv.classList.add('fadeOut');
        setTimeout(() => {
            game();
            menuDiv.remove();
        }, 300);
    });

    updateDisplay();

    setTimeout(() => {
        menuDiv.classList.add('show');
    }, 10);
}

function game(){
    const totalcards = level;
    let cards = [];
    let selectCards = [];
    let valueUsed = [];
    let currenMove = 0;

    let cardTemplate = '<div class="card"><div class="face"></div><div class="back"></div></div>';

    function activate(e){
        if(currenMove < 2){
            e.target.classList.add('active');

            if(!selectCards[0] || selectCards[0] !== e.target){
                selectCards.push(e.target);
                if (++currenMove == 2){
                    if (selectCards[0].querySelectorAll('.face')[0].innerHTML == selectCards[1].querySelectorAll('.face')[0].innerHTML){
                        selectCards = [];
                        currenMove = 0;
                    }
                    else{
                        setTimeout(() => {
                            selectCards[0].classList.remove('active');
                            selectCards[1].classList.remove('active');
                            selectCards = [];
                            currenMove = 0;
                        }, 600);
                    }
                }
            }
        }
    }

    function randomValue(){
        let rnd = Math.floor(Math.random() * totalcards * 0.5);
        let values = valueUsed.filter(value => value === rnd);
        if (values.length < 2){
            valueUsed.push(rnd);
        }
        else{
            randomValue();    
        }
    }

    for (let i = 0; i < totalcards; i++){
        let div = document.createElement('div');
        div.innerHTML = cardTemplate;
        cards.push(div);
        document.querySelector('#game').append(cards[i]);
        randomValue();
        cards[i].querySelectorAll('.face')[0].innerHTML = valueUsed[i];
        cards[i].querySelectorAll('.card')[0].addEventListener('click', activate);
    }
}

menu();