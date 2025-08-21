
document.addEventListener("DOMContentLoaded", () => {
  const counters = document.querySelectorAll(".counter");
  const speed = 200; // smaller = faster

  const animateCounters = () => {
    counters.forEach(counter => {
      const updateCount = () => {
        const target = +counter.getAttribute("data-target");
        const count = +counter.innerText;
        const increment = Math.ceil(target / speed);

        if (count < target) {
          counter.innerText = count + increment;
          setTimeout(updateCount, 20);
        } else {
          counter.innerText = target.toLocaleString();
        }
      };
      updateCount();
    });
  };

  // Trigger only when visible
  const section = document.querySelector("#stats");
  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      animateCounters();
      observer.unobserve(section);
    }
  }, { threshold: 0.5 });

  observer.observe(section);
});

// // testimonials section
//  const slides = [
//     {
//       text: "“Headspace helped me slow down, breathe, and feel like myself again. The daily check-ins are the perfect reset between a busy day and a calm evening.”",
//       avatar: "{% static 'images/user1.PNG' %}"
//     },
//     {
//       text: "“The meditations are short, approachable, and surprisingly powerful. I feel calmer at work and more present at home with my family.”",
//       avatar: "{% static 'images/user2.PNG' %}"
//     },
//     {
//       text: "“After a few weeks, my sleep improved and my anxiety softened. Loved the gentle guidance and practical tools.”",
//       avatar: "{% static 'images/user3.PNG' %}"
//     },
//     {
//       text: "“I use Dee Plus before big presentations. It grounds me in minutes. The streaks keep me consistent.”",
//       avatar: "{% static 'images/user4.PNG' %}"
//     }
//   ];

//   const quoteEl = document.getElementById('tsQuote');
//   const avatarEl = document.getElementById('tsAvatar');
//   const dots = Array.from(document.querySelectorAll('.ts-dot'));
//   const prevBtn = document.querySelector('.ts-prev');
//   const nextBtn = document.querySelector('.ts-next');

//   let idx = 0;

//   function render(i){
//     // update dots
//     dots.forEach((d,di)=>d.classList.toggle('active', di===i));
//     // animate quote out -> in
//     quoteEl.classList.remove('fade-in');
//     quoteEl.classList.add('fade-out');
//     setTimeout(()=>{
//       quoteEl.textContent = slides[i].text;
//       avatarEl && (avatarEl.src = slides[i].avatar);
//       quoteEl.classList.remove('fade-out');
//       quoteEl.classList.add('fade-in');
//     }, 200);
//   }

//   prevBtn.addEventListener('click', ()=>{
//     idx = (idx - 1 + slides.length) % slides.length;
//     render(idx);
//   });
//   nextBtn.addEventListener('click', ()=>{
//     idx = (idx + 1) % slides.length;
//     render(idx);
//   });

//   // dots clickable
//   dots.forEach((dot, i)=>{
//     dot.addEventListener('click', ()=>{ idx = i; render(idx); });
//   });

//   // initial
//   render(idx);

//   // scroll reveal
//   const i2 = new IntersectionObserver((entries)=>{
//     entries.forEach(e=>{
//       if(e.isIntersecting){ e.target.classList.add('show'); io.unobserve(e.target); }
//     });
//   }, {threshold: .15});
//   document.querySelectorAll('.reveal').forEach(el=>i2.observe(el));


//   team section
const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('show'); io.unobserve(e.target); } });
  }, {threshold:.15});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

  // --- Carousel logic
  const track = document.querySelector('.team-track');
  const cards = Array.from(document.querySelectorAll('.team-card'));
  const prev = document.querySelector('.team-prev');
  const next = document.querySelector('.team-next');
  const bars = Array.from(document.querySelectorAll('.tbar'));
  let index = 0;

  function visibleCount(){
    const w = window.innerWidth;
    if (w >= 992) return 4;       // desktop: 4
    if (w >= 768) return 2;       // tablet: 2
    return 1;                     // mobile: 1
  }

  function slideTo(i){
    const card = cards[0];
    const style = getComputedStyle(track);
    const gap = parseFloat(style.getPropertyValue('--gap')) || 46;
    const cardWidth = card.getBoundingClientRect().width;
    const step = cardWidth + gap;
    track.style.transform = `translateX(${-i * step}px)`;

    // progress bars (always 4 bars like screenshot)
    const active = i % bars.length;
    bars.forEach((b,bi)=>b.classList.toggle('active', bi===active));
  }

  function clampIndex(i){
    const vis = visibleCount();
    const max = Math.max(0, cards.length - vis);
    return Math.min(Math.max(i, 0), max);
  }

  prev.addEventListener('click', ()=>{
    index = clampIndex(index - 1);
    slideTo(index);
  });
  next.addEventListener('click', ()=>{
    index = clampIndex(index + 1);
    slideTo(index);
  });

  // Recompute on resize
  window.addEventListener('resize', ()=>slideTo(index));

  // Init
  slideTo(index);
  const io5 = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('show'); io5.unobserve(e.target); } });
  }, {threshold:.15});
  document.querySelectorAll('.reveal').forEach(el=>io5.observe(el));

// Toggle open/close with +/− and ARIA
  document.querySelectorAll('.faq-item .faq-q').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  });

  // Optional: reveal animation on scroll
  const reveal = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){ e.target.classList.add('show'); reveal.unobserve(e.target); }
    });
  }, {threshold:.15});
  document.querySelectorAll('.faq-title, .faq-item').forEach(el=>{
    el.classList.add('reveal');
    reveal.observe(el);
  });

   document.addEventListener('DOMContentLoaded', () => {
    const io8 = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{
        if(e.isIntersecting){ e.target.classList.add('show'); io8.unobserve(e.target); }
      });
    }, { threshold: .15 });

    document.querySelectorAll('.dp-stands .reveal').forEach(el => io8.observe(el));
  });

    document.addEventListener('DOMContentLoaded', () => {
    const io9 = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{
        if(e.isIntersecting){ e.target.classList.add('show'); io9.unobserve(e.target); }
      });
    }, {threshold:.15});
    document.querySelectorAll('.dp-services .reveal').forEach(el=>io9.observe(el));
  });