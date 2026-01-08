const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // kalau elemen masuk layar
      entry.target.classList.add("show");
    } else {
      // kalau elemen keluar lagi dari layar
      entry.target.classList.remove("show");
    }
  });
});

// cari semua elemen yang mau dianimasikan
document.querySelectorAll('.fade').forEach(el => observer.observe(el));