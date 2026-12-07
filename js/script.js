const hamburgerbtn = document.getElementById('hamburger-btn');
const menu = document.getElementById('menu');

hamburgerbtn.addEventListener('click', () => {
    menu.classList.toggle('active');
});

$(document).ready(function () {
            $(".co-mg").bxSlider({
                minSlides: 2,
                maxSlides: 2,
                slideWidth: 2000,    
                slideMargin: 20,     
                moveSlides: 1,      
                auto: true,          
                pause: 3000,        
                speed: 800,         
                controls: false,
                pager : false,
            });
        });

const buttons = document.querySelectorAll('.tab-btn');
const panels = document.querySelectorAll('.panel');

buttons.forEach((btn) => {
    btn.addEventListener('mouseenter', () => {

        buttons.forEach((b) => b.classList.remove('active'));
        panels.forEach((p) => p.classList.remove('active'));

        btn.classList.add('active');

        const target = document.querySelector('#' + btn.dataset.tab);
        target.classList.add('active');
    });
});

const probtns = document.querySelectorAll('.pro-btn');
const proimgs = document.querySelectorAll('.pro-img');

probtns.forEach((btn) => {
    btn.addEventListener('mouseenter', () => {

        probtns.forEach((b) => b.classList.remove('active'));
        proimgs.forEach((p) => p.classList.remove('active'));

        btn.classList.add('active');

        const target = document.querySelector('#' + btn.dataset.tab);
        target.classList.add('active');
    });
});

const header = document.querySelector('.header');
const hero = document.querySelector('.hero');
const about = document.querySelector('.about');

const headerobserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.target === hero) {
            herosee = entry.isIntersecting;
        }
        if (entry.target === about) {
            aboutsee = entry.isIntersecting;
        }
    })
    header.classList.toggle('onbu', !herosee && aboutsee );
});
if (hero&&about) {
headerobserver.observe(hero);
headerobserver.observe(about);
}

