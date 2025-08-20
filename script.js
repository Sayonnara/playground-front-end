// Efeito de clique nos cards
const cards = document.querySelectorAll(".card");

cards.forEach(card => {
  card.addEventListener("click", () => {
    card.classList.toggle("active");
  });

  // Seguir o movimento do mouse
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.transform = `
      perspective(1000px) 
      rotateY(${(x / rect.width - 0.5) * 20}deg) 
      rotateX(${-(y / rect.height - 0.5) * 20}deg) 
      scale(1.05)
    `;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "perspective(1000px) rotateY(0deg) rotateX(0deg) scale(1)";
  });
});
