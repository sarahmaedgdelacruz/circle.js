class Circles {
  constructor(count = 100) {
    this.count = count;
    this.container = null;
    this.items = [];
    this._rafId = null;
    this._boundLoop = () => this._loop();
  }
  
  _rand(min, max) {
    return Math.random() * (max - min) + min;
  }
  _randInt(min, max) {
    return Math.floor(this._rand(min, max));
  }
  _randColor() {
    const h = this._randInt(0, 360);
    const s = this._randInt(60, 90);
    const l = this._randInt(45, 70);
    return `hsl(${h},${s}%,${l}%)`;
  }

  _makeCircle(w, h) {
    const el = document.createElement("div");
    const size = this._rand(4, 16);
    const maxSize = this._rand(40, 140);
    const grow = this._rand(0.4, 1.6);
    const cx = this._rand(size, w - size);
    const cy = this._rand(size, h - size);

    Object.assign(el.style, {
      position: "absolute",
      left: `${cx}px`,
      top: `${cy}px`,
      width: `${size}px`,
      height: `${size}px`,
      marginLeft: `${-size / 2}px`,
      marginTop: `${-size / 2}px`,
      borderRadius: "50%",
      background: this._randColor(),
      opacity: "0.9",
      pointerEvents: "none"
    });

    this.container.appendChild(el);

    return { el, size, maxSize, grow, alive: true };
  }

  _tickCircle(c) {
    if (!c.alive) return;
    c.size += c.grow;
    if (c.size >= c.maxSize) {
      c.alive = false;
      c.el.remove();
      return;
    }
    c.el.style.width = `${c.size}px`;
    c.el.style.height = `${c.size}px`;
    c.el.style.marginLeft = `${-c.size / 2}px`;
    c.el.style.marginTop = `${-c.size / 2}px`;

    const fadeStart = c.maxSize * 0.75;
    if (c.size > fadeStart) {
      const t = (c.size - fadeStart) / (c.maxSize - fadeStart);
      c.el.style.opacity = String(0.9 * (1 - t));
    }
  }

  _loop() {
    this.items.forEach(c => this._tickCircle(c));
    if (this.items.some(c => c.alive)) {
      this._rafId = requestAnimationFrame(this._boundLoop);
    } else {
      this._rafId = null;
    }
  }

  draw_circles(containerId) {
    this.container = document.getElementById(containerId);
    if (!this.container) throw new Error("Container not found");

    if (getComputedStyle(this.container).position === "static") {
      this.container.style.position = "relative";
    }
    this.container.style.overflow = "hidden";

    const w = this.container.clientWidth || 800;
    const h = this.container.clientHeight || 450;

    for (let i = 0; i < this.count; i++) {
      this.items.push(this._makeCircle(w, h));
    }
    if (!this._rafId) this._loop();
  }

  stop() {
    if (this._rafId) {
      cancelAnimationFrame(this._rafId);
      this._rafId = null;
    }
  }

  clear() {
    this.stop();
    this.items.forEach(c => c.el.remove());
    this.items = [];
  }
}

if (typeof window !== "undefined") {
  window.Circles = Circles;
}
