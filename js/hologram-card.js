/**
 * Holographic 3D Card Tilt & Specular Light Engine
 * Applies realistic perspective tilt and dynamic iridescent rainbow coordinates
 */

class HologramCardEngine {
  constructor() {
    this.cards = [];
    this.init();
  }

  init() {
    this.bindCards();
  }

  bindCards() {
    const cardWrappers = document.querySelectorAll('.holo-card-wrapper');
    cardWrappers.forEach((wrapper) => {
      // Remove any existing listeners by cloning or checking
      wrapper.addEventListener('mousemove', (e) => this.handleMouseMove(e, wrapper));
      wrapper.addEventListener('mouseleave', () => this.handleMouseLeave(wrapper));
    });
  }

  handleMouseMove(e, wrapper) {
    const card = wrapper.querySelector('.holo-card');
    if (!card) return;

    const rect = wrapper.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Calculate rotation limits (-12deg to +12deg)
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;

    // Set dynamic CSS properties for specular foil shader
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);

    wrapper.style.transform = `perspective(1200px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`;
  }

  handleMouseLeave(wrapper) {
    wrapper.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  }
}

window.HologramCardEngine = HologramCardEngine;
