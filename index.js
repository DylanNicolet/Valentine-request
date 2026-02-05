const ctaNoPerimeter = document.querySelector('.cta-no-perimeter');
const threatPopin = document.querySelector('.threat-popin');
const threatYes = document.querySelector('.threat-yes');
const threat = document.querySelector('.threat');
const success = document.querySelector('.success');

let attempCounter = 0;

function moveButton() {

    if (attempCounter < 4) {
        // 1. Get the width and height of the actual visible screen
        const screenWidth = window.innerWidth;
        const screenHeight = window.innerHeight;
    
        // 2. Get the size of the button div
        const buttonWidth = ctaNoPerimeter.offsetWidth;
        const buttonHeight = ctaNoPerimeter.offsetHeight;
    
        // 3. Calculate max available coordinates (with a small 20px safety buffer)
        const maxX = screenWidth - buttonWidth - 20;
        const maxY = screenHeight - buttonHeight - 20;
    
        // 4. Generate random numbers, ensuring they stay above 20px (left/top)
        const randomX = Math.floor(Math.random() * (maxX - 20) + 20);
        const randomY = Math.floor(Math.random() * (maxY - 20) + 20);
    
        // 5. Apply the new position
        ctaNoPerimeter.style.left = `${randomX}px`;
        ctaNoPerimeter.style.top = `${randomY}px`;

        // increase the attemp counter
        attempCounter = attempCounter + 1;
    } else {
        threatPopin.style.display = 'flex';
        
    }
}

ctaNoPerimeter.addEventListener('mouseenter', moveButton);

threatYes.addEventListener('click', function() {
    threat.style.display = 'none';
    success.style.display = 'block';
})