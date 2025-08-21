document.addEventListener("DOMContentLoaded", () => {
  const openMenu = document.getElementById("openMenu");
  const closeMenu = document.getElementById("closeMenu");
  const menuPanel = document.getElementById("menuPanel");

  openMenu.addEventListener("click", () => {
    menuPanel.classList.add("active");
  });

  closeMenu.addEventListener("click", () => {
    menuPanel.classList.remove("active");
  });
});


 document.addEventListener('DOMContentLoaded', () => {
    const io12 = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('show'); io12.unobserve(e.target); } });
    }, {threshold:.12});
    document.querySelectorAll('.dp-footer .reveal').forEach(el=>io12.observe(el));
  });