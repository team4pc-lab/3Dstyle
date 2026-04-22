// تفعيل تأثيرات التمرير (Scroll Reveal)
document.addEventListener("DOMContentLoaded", function () {
  const sections = document.querySelectorAll("section");

  const revealSection = () => {
    const windowHeight = window.innerHeight;
    sections.forEach((section) => {
      const sectionTop = section.getBoundingClientRect().top;
      if (sectionTop < windowHeight - 50) {
        section.classList.add("visible");
      }
    });
  };

  // تفعيل عند التحميل
  revealSection();

  // تفعيل عند التمرير
  window.addEventListener("scroll", revealSection);
});

// تحسين التنقل الداخلي مع مراعاة الهيدر الثابت
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      const offsetTop = targetElement.offsetTop - 80; // تعويض ارتفاع الهيدر
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  });
});