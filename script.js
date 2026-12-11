document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.timeline-card');
  const modal = document.getElementById('modal');
  const closeModal = document.getElementById('closeModal')
  const modalImg = document.getElementById('modalImg');
  const modalImg2 = document.getElementById('modalImg2');
  const modalImg3 = document.getElementById('modalImg3');
  const modalTitle = document.getElementById('modalTitle');
  const modalDate = document.getElementById('modalDate');
  const modalText = document.getElementById('modalText');

  const updateImage = (imgElement, src, title = '') => {
    if (src && src.trim() !== '') {
      imgElement.src = src;
      imgElement.title = title || '';
      imgElement.style.display = 'block';
    } else {
      imgElement.removeAttribute('src');
      imgElement.title = '';
      imgElement.style.display = 'none';
    }
  };

  cards.forEach(card => {
    card.addEventListener('click', function() {
      const parent = this.closest('.timeline-item');
      
      modalTitle.textContent = parent.getAttribute('data-title');
      modalDate.textContent = parent.getAttribute('data-date');
      updateImage(modalImg, parent.getAttribute('data-img'));
      updateImage(modalImg2, parent.getAttribute('data-img2'), parent.getAttribute('img2title'));
      updateImage(modalImg3, parent.getAttribute('data-img3'), parent.getAttribute('img3title'));
      modalText.textContent = parent.getAttribute('data-full');
      modal.classList.add('active');
      document.body.classList.add('noscroll');
    });
  });
  closeModal.addEventListener('click', () => {
      modal.classList.remove('active');
      document.body.classList.remove('noscroll');
  });
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
      document.body.classList.remove('noscroll');
    }
  });
});