 document.querySelectorAll('.title-reveal, .text-reveal, .img-reveal')
    .forEach(el => el.classList.add('reveal'));

  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('show');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

//   teachers section
 document.querySelectorAll('.teachers-title, .teacher-card')
          .forEach(el => el.classList.add('reveal'));

  const i1 = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.classList.add('show');
        io.unobserve(e.target);
      }
    });
  }, { threshold: .18 });

  document.querySelectorAll('.reveal').forEach(el=>i1.observe(el));