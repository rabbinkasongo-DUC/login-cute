function pullCord() {
    const lamp = document.querySelector('.lamp-floor');
    lamp.classList.add('pulling');
    
    setTimeout(() => {
        document.body.classList.toggle('light-on');
        lamp.classList.remove('pulling');
        if (navigator.vibrate) navigator.vibrate(35);
    }, 150);
}

function initLampAnimations() {
    const eyes = document.getElementById('lampEyes');
    
    // Animation clignement
    setInterval(() => {
        eyes.style.opacity = '0';
        setTimeout(() => eyes.style.opacity = '1', 150);
    }, 4500);

    // Révélation progressive
    setTimeout(() => document.getElementById('lampSection').classList.add('reveal'), 300);
    setTimeout(() => document.getElementById('loginForm').classList.add('reveal'), 600);
}

document.addEventListener('DOMContentLoaded', initLampAnimations);
