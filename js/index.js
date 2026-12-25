const hbbutton = document.querySelector('.bwaaaButton');
const body = document.body;

function hbchange() {
    var elem = document.querySelector('.bwaaaButton');
    if (elem.textContent == "Close Curtain") elem.textContent = "Open Curtain";
    else elem.textContent = "Close Curtain";
}


const navButton = document.querySelector('.nav_icon_button');
const nav = document.querySelector('.nav');

navButton.addEventListener('click', () => {
  nav.classList.toggle('active');
});
