// --- script.js ---

let currentIndex = 0;
const itemsVisible = 2; // Quantas imagens aparecem por vez

// Seleciona todas as imagens (items) automaticamente
const allItems = document.querySelectorAll('.carousel-item');
const totalItems = allItems.length;

// O máximo que podemos descer
const maxIndex = totalItems - itemsVisible;

function moveCarousel(direction) {
  currentIndex += direction;

  if (currentIndex < 0) currentIndex = 0;
  if (currentIndex > maxIndex) currentIndex = maxIndex;

  const translateY = -(currentIndex * 50);
  
  const track = document.getElementById('track');
  track.style.transform = `translateY(${translateY}%)`;

  updateButtons();
}

function updateButtons() {
  document.getElementById('btn-prev').disabled = (currentIndex === 0);
  
  // Se tiver poucas imagens e não der pra rolar, desabilita o botão
  document.getElementById('btn-next').disabled = (currentIndex >= maxIndex);
}

updateButtons();