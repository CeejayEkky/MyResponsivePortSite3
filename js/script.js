
let mIcon = document.querySelector('#menu-icon');
let navb = document.querySelector('.nbar');

mIcon.onclick = () => {
  mIcon.classList.toggle('bx-x');
  navb.classList.toggle('active')
}


const sects = document.querySelectorAll('section');
const navlinks = document.querySelectorAll('header .nbar a');

window.onscroll = () => {
  sects.forEach(s => {
    let top = window.scrollY;
    let offset = s.offsetTop - 150;
    let height = s.offsetHeight;
    let id = s.getAttribute('id');

    if(top >= offset && top < offset + height){
      navlinks.forEach(links => {
        links.classList.remove('active');
        document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
      })
    }
  });

  const header = document.querySelector('.header');

  header.classList.toggle('sticky', window.scrollY > 100);

  mIcon.classList.remove('bx-x');
  navb.classList.remove('active')

}


var serveSwiper = new Swiper(".testim-swiper", {
  slidesPerView: 1,
  spaceBetween: 32,
  loop: true,
  grabCursor: true,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});

let dMode = document.querySelector('#dMode-icon');

dMode.onclick = () => {
  dMode.classList.toggle('bx-sun');
  document.body.classList.toggle('d-mode');
};


ScrollReveal({ 
  reset: true,
  distance: '80px',
  duration: 2000,
  delay: 200
});

ScrollReveal().reveal('.h-tent', '.heading', {origin: 'top'});
ScrollReveal().reveal('.h-img img', '.serve-box', '.p-box', '.test-wrapper', '.cont-form', {origin: 'bottom'});
ScrollReveal().reveal('.h-tent h1', '.a-img img', {origin: 'left'});
ScrollReveal().reveal('.h-tent h3', '.h-tent p', '.abt-tent', {origin: 'right'});