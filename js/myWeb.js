const icon = document.querySelector('.theme_icon');
const body = document.body;

function theme() {
    if (icon.classList.contains('fa-moon')) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
        body.classList.remove("light");
        body.classList.add("dark");
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
        body.classList.remove("dark");
        body.classList.add("light");
    }
}

const navButton = document.querySelector('.nav_icon_button');
const nav = document.querySelector('.nav');

navButton.addEventListener('click', () => {
  nav.classList.toggle('active');
});

