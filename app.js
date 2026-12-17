const slides= document.querySelectorAll('#imageninicio1, #imageninicio2, #imageninicio3');
let actual=0

setInterval(() => {
  slides[actual].classList.add('hidden');
  actual = (actual + 1) % slides.length;
  slides[actual].classList.remove('hidden');
}, 6000);