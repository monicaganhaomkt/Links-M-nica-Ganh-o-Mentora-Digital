

// Animações de entrada luxuosas
document.addEventListener("DOMContentLoaded", function () {
  // Animação do perfil
  const profile = document.querySelector(".profile-section");
  profile.style.opacity = "0";
  profile.style.transform = "translateY(30px)";

  setTimeout(() => {
    profile.style.transition = "all 1s cubic-bezier(0.4, 0, 0.2, 1)";
    profile.style.opacity = "1";
    profile.style.transform = "translateY(0)";
  }, 300);

  // Animação escalonada dos links
  const elements = document.querySelectorAll(".link-item");
  elements.forEach((element, index) => {
    element.style.opacity = "0";
    element.style.transform = "translateY(30px)";

    setTimeout(() => {
      element.style.transition = "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)";
      element.style.opacity = "1";
      element.style.transform = "translateY(0)";
    }, index * 150 + 800);
  });
});

// Rastreamento avançado de analytics
document.querySelectorAll(".link-item").forEach((link) => {
  link.addEventListener("click", function (e) {
    const title = this.querySelector(".link-title").textContent;
    console.log("Link premium acessado:", title);

    // Adiciona feedback háptico luxuoso no mobile
    if (navigator.vibrate) {
      navigator.vibrate(50);
    }
  });
});

// Easter egg: Triplo clique no nome para efeito especial
let clickCount = 0;
document.querySelector(".name").addEventListener("click", function () {
  clickCount++;
  if (clickCount === 3) {
    this.style.animation = "glow 1s ease-in-out";
    setTimeout(() => {
      this.style.animation = "";
      clickCount = 0;
    }, 1000);
  }
  setTimeout(() => (clickCount = 0), 1000);
});
