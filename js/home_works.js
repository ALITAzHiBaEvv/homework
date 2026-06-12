// 1-ВАЛИДАТОР ПОЧТЫ 
const gmailInput = document.querySelector('#gmail_input');
const gmailButton = document.querySelector('#gmail_button');
const gmailResult = document.querySelector('#gmail_result');

const regExp = /^(?=.*[a-zA-Z])[a-zA-Z0-9._%+-]{4,}@gmail\.com$/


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

const maxParentWidth = parentBlock.clientWidth; 
const childWidth = childBlock.clientWidth;

const maxDistance = maxParentWidth - childWidth - 2;

const moveChildBlock = () => {
    if (positionX < maxDistance) {
        positionX++; 
        childBlock.style.left = `${positionX}px`; 
        
        requestAnimationFrame(moveChildBlock);
    }
};

moveChildBlock();