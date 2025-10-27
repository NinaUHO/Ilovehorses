document.addEventListener('DOMContentLoaded', ()=>{
  // Year in footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // Mobile menu toggle
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');
  menuToggle.addEventListener('click', ()=>{
    nav.style.display = nav.style.display === 'flex' ? '' : 'flex';
    if(window.innerWidth <= 800){
      nav.style.flexDirection = 'column';
    }
  });

  // Simple carousel
  const slides = document.querySelector('.slides');
  const imgs = slides.querySelectorAll('img');
  let index = 0;
  const prevBtn = document.querySelector('.prev');
  const nextBtn = document.querySelector('.next');

  function showSlide(i){
    index = (i + imgs.length) % imgs.length;
    slides.style.transform = `translateX(${ -index * 100 }%)`;
  }
  prevBtn.addEventListener('click', ()=> showSlide(index-1));
  nextBtn.addEventListener('click', ()=> showSlide(index+1));

  // Auto-rotate
  let auto = setInterval(()=> showSlide(index+1), 5000);
  [prevBtn,nextBtn,slides].forEach(el => el.addEventListener('mouseover', ()=> clearInterval(auto)));
  [prevBtn,nextBtn,slides].forEach(el => el.addEventListener('mouseout', ()=> auto = setInterval(()=> showSlide(index+1), 5000)));

  // Contact form validation
  const form = document.getElementById('contactForm');
  const formMessage = document.getElementById('formMessage');
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const msg = form.message.value.trim();
    if(!name || !email || !msg){
      formMessage.textContent = 'Vänligen fyll i alla fält.';
      return;
    }
    formMessage.textContent = 'Tack! Ditt meddelande har tagits emot (exempel - ingen backend).';
    form.reset();
  });

  // Ensure nav layout on resize
  window.addEventListener('resize', ()=>{
    if(window.innerWidth > 800){
      nav.style.display = 'flex';
      nav.style.flexDirection = 'row';
    } else {
      nav.style.display = '';
    }
  });
});
