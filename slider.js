class ImageSlider {
  constructor(root) {
    this.track = root.querySelector('.track');
    this.dotsBox = root.querySelector('.dots');
    const slides = [...this.track.children];
    this.total = slides.length;
    this.index = 1;          // position 0 will hold a clone
    this.moving = false;     // blocks rapid double clicks

    // Clones for seamless looping
    this.track.append(slides[0].cloneNode(true));
    this.track.prepend(slides[this.total - 1].cloneNode(true));

    // One dot for each real slide
    this.dots = slides.map((_, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'dot';
      dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
      dot.addEventListener('click', () => this.goTo(i + 1));
      this.dotsBox.append(dot);
      return dot;
    });

    root.querySelector('.next').addEventListener('click', () => this.goTo(this.index + 1));
    root.querySelector('.prev').addEventListener('click', () => this.goTo(this.index - 1));
    this.track.addEventListener('transitionend', (e) => {
      if (e.target === this.track) this.finish();
    });

    this.render(false);
  }

  goTo(newIndex) {
    if (this.moving || newIndex === this.index) return;
    this.moving = true;
    this.index = newIndex;
    this.render(true);
  }

  render(animate) {
    this.track.style.transition = animate ? '' : 'none';
    this.track.style.transform = `translateX(-${this.index * 100}%)`;
    const active = (this.index - 1 + this.total) % this.total;
    this.dots.forEach((dot, i) => dot.classList.toggle('active', i === active));
  }

  finish() {
    this.moving = false;
    if (this.index === 0) this.index = this.total;
    else if (this.index === this.total + 1) this.index = 1;
    else return;
    this.render(false);       // silent jump from clone to real slide
    this.track.offsetHeight;  // force the browser to apply it
  }
}

new ImageSlider(document.querySelector('.slider'));