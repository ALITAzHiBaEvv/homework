// 1-ВАЛИДАТОР ПОЧТЫ 
const gmailInput = document.querySelector('#gmail_input');
const gmailButton = document.querySelector('#gmail_button');
const gmailResult = document.querySelector('#gmail_result');

const regExp = /^(?=.*[a-zA-Z])[a-zA-Z0-9._%+-]{4,}@gmail\.com$/;

gmailButton.onclick = () => {
    if (regExp.test(gmailInput.value.trim())) {
        gmailResult.innerHTML = 'OK';
        gmailResult.style.color = 'green';
    } else {
        gmailResult.innerHTML = 'ERROR';
        gmailResult.style.color = 'red';
    }
};

// 2-КРАСНЫЙ КВАДРАТ 
const parentBlock = document.querySelector('.parent_block');
const childBlock = document.querySelector('.child_block');

let positionX = 0;
let positionY = 0;

const totalWayWidth = parentBlock.clientWidth - childBlock.offsetWidth;
const totalWayHeight = parentBlock.clientHeight - childBlock.offsetHeight;

const moveBlockFunction = () => {
    if (positionX < totalWayWidth && positionY === 0) {
        positionX++;
        childBlock.style.left = `${positionX}px`;
    } else if (positionX === totalWayWidth && positionY < totalWayHeight) {
        positionY++;
        childBlock.style.top = `${positionY}px`;
    } else if (positionX > 0 && positionY === totalWayHeight) {
        positionX--;
        childBlock.style.left = `${positionX}px`;
    } else if (positionX === 0 && positionY > 0) {
        positionY--;
        childBlock.style.top = `${positionY}px`;
    }

    requestAnimationFrame(moveBlockFunction);
};

moveBlockFunction();

// 3-СЕКУНДОМЕР
const secondsBlock = document.querySelector('#seconds');
const startButton = document.querySelector('#start');
const stopButton = document.querySelector('#stop');
const resetButton = document.querySelector('#reset');

let timer = null;
let count = 0;

startButton.onclick = () => {
    if (timer === null) {
        timer = setInterval(() => {
            count++;
            secondsBlock.innerHTML = count;
        }, 1000);
    }
};

stopButton.onclick = () => {
    clearInterval(timer);
    timer = null; 
};

resetButton.onclick = () => {
    clearInterval(timer);
    timer = null;
    count = 0;
    secondsBlock.innerHTML = count; 
};


const charactersList = document.querySelector('.characters-list');

//Запрос на characters.json и создание карточек 
function getCharacters() {
    const request = new XMLHttpRequest();
    request.open('GET', '../data/characters.json');
    request.setRequestHeader('Content-type', 'application/json');
    request.send();

    request.addEventListener('load', () => {
        if (request.status === 200) {
            const data = JSON.parse(request.response);

            charactersList.innerHTML = '';
            data.forEach(character => {
                const card = document.createElement('div');
                card.classList.add('character-card');

                card.innerHTML = `
                    <div class="character-photo">
                        <img src="${character.photo}" alt="${character.name}">
                    </div>
                    <h4>${character.name}</h4>
                    <p>Возраст: ${character.age}</p>
                `;
                charactersList.append(card);
            });
        }
    });
}

//Запрос на bio.json
function getBioData() {
    const request = new XMLHttpRequest();
    request.open('GET', '../data/bio.json');
    request.setRequestHeader('Content-type', 'application/json');
    request.send();

    request.addEventListener('load', () => {
        if (request.status === 200) {
            const data = JSON.parse(request.response);
            console.log(data); 
        }
    });
}

getCharacters();
getBioData();