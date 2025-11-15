
const box  = document.querySelector('.box');
const btn = document.querySelector('.btn');

const colorCode = document.querySelector('.colorcode');


btn.addEventListener('click', () => {
    const red = Math.floor(Math.random() * 256);
    const green = Math.floor(Math.random() * 256);
    const blue = Math.floor(Math.random() * 256);   
    const rgb = `rgb(${red}, ${green}, ${blue})`;

    box.style.backgroundColor = rgb;
    colorCode.textContent = rgb;
});
