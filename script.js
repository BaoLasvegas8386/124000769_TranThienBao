// Hiệu ứng tiêu đề khi di chuột
const header = document.querySelector('.header h1');
header.addEventListener('mouseenter', () => {
  header.style.transition = 'transform 0.3s ease';
  header.style.transform = 'scale(1.07)';
});
header.addEventListener('mouseleave', () => {
  header.style.transform = 'scale(1)';
});

// Hiệu ứng mờ dần khi cuộn
const sections = document.querySelectorAll('.section');
window.addEventListener('scroll', () => {
  const triggerBottom = window.innerHeight * 0.85;
  sections.forEach(sec => {
    const boxTop = sec.getBoundingClientRect().top;
    if (boxTop < triggerBottom) {
      sec.style.opacity = '1';
      sec.style.transform = 'translateY(0)';
    } else {
      sec.style.opacity = '0';
      sec.style.transform = 'translateY(40px)';
      sec.style.transition = 'all 0.6s ease';
    }
  });
});
