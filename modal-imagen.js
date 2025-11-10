document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll('.proyecto-item img').forEach(img => {
    img.addEventListener('click', function () {
      const modal = document.getElementById('fullscreen-modal');
      const modalImg = document.getElementById('fullscreen-img');
      const modalTitle = document.getElementById('modal-title');
      const modalDesc = document.getElementById('modal-description');

      modal.style.display = 'block';
      modalImg.src = this.src;
      modalImg.alt = this.alt;

      // Asignar título y descripción
      modalTitle.textContent = this.getAttribute('data-title') || '';
      modalDesc.textContent = this.getAttribute('data-description') || '';
    });
  });

  window.closeModal = function () {
    document.getElementById('fullscreen-modal').style.display = 'none';
  }

  window.addEventListener('click', function (e) {
    const modal = document.getElementById('fullscreen-modal');
    if (e.target === modal) {
      closeModal();
    }
  });
});
