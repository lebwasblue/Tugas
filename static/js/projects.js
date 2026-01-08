// Buka modal saat card diklik
document.querySelectorAll(".project-card").forEach(card => {
    card.addEventListener("click", () => {
        let target = card.getAttribute("data-target");
        document.getElementById(target).classList.add("active");
    });
});

// Tutup modal kalau klik tombol close
document.querySelectorAll(".modal .close").forEach(btn => {
    btn.addEventListener("click", () => {
        btn.parentElement.parentElement.classList.remove("active");
    });
});

// Tutup modal kalau klik area luar
document.querySelectorAll(".modal").forEach(modal => {
    modal.addEventListener("click", e => {
        if (e.target === modal) modal.classList.remove("active");
    });
});
