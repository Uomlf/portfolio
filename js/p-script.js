const artbtn = document.querySelectorAll('.art-btn');
const space = document.querySelectorAll('.space');

artbtn.forEach((btn) => {
    btn.addEventListener('click', () => {
        artbtn.forEach((b) => b.classList.remove('active'));
        space.forEach((p) => p.classList.remove('active'));


        btn.classList.add('active');


        const target = document.querySelector('#' + btn.dataset.tab);
        target.classList.add('active');
    });
});

const swiper = new Swiper('.swiper', {
    loop: true,                               // 끝에서 처음으로
    autoplay: { delay: 3000 },                // 3초마다
    pagination: { el: '.swiper-pagination', clickable: true },
    navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
});
