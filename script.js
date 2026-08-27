// Lógica para alternar o efeito de giro nos Flashcards em telas sensíveis ao toque (Mobile)
document.addEventListener('DOMContentLoaded', () => {
  const flashcards = document.querySelectorAll('.flashcard');

  flashcards.forEach(card => {
    card.addEventListener('click', () => {
      // Adiciona/remove a classe 'flipped' responsável pelo giro no toque
      card.classList.toggle('flipped');
    });
  });
});