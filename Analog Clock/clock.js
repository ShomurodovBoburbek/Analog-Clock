const hourHand = document.getElementById('hour');
const minuteHand = document.getElementById('minute');
const secondHand = document.getElementById('second');
const face = document.getElementById('face');

for (let i = 0; i < 12; i++) {
    const marker = document.createElement('div');
    marker.className = 'marker';
    if (i % 3 === 0) {
        marker.classList.add('is-quarter');
    }
    marker.style.transform = `rotate(${i * 30}deg)`;
    face.appendChild(marker);
}

function updateClock() {
    const now = new Date();
    const seconds = now.getSeconds();
    const milliseconds = now.getMilliseconds();
    const minutes = now.getMinutes();
    const hours = now.getHours();
    
    const secondsDegrees = ((seconds + (milliseconds / 1000)) / 60) * 360;
    const minutesDegrees = ((minutes + seconds / 60) / 60) * 360;
    const hoursDegrees = ((hours % 12 + minutes / 60) / 12) * 360;
    
    secondHand.style.transform = `rotate(${secondsDegrees}deg)`;
    minuteHand.style.transform = `rotate(${minutesDegrees}deg)`;
    hourHand.style.transform = `rotate(${hoursDegrees}deg)`;
    
    requestAnimationFrame(updateClock);
}

requestAnimationFrame(updateClock);
