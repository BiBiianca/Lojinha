// Efeito leve de névoa piscante no fundo
document.body.style.transition = "background 3s ease-in-out";

setInterval(() => {
  document.body.style.backgroundPosition = `${Math.random() * 100}% ${Math.random() * 100}%`;
}, 5000);
