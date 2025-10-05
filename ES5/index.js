function Circles(count) {
  this.count = count || 100;
  this.container = null;
  this.items = [];
  this._rafId = null;

  this._rand = function (min, max) {
    return Math.random() * (max - min) + min;
  };
  this._randInt = function (min, max) {
    return Math.floor(this._rand(min, max));
  };
  this._randColor = function () {
    var h = this._randInt(0, 360);
    var s = this._randInt(60, 90);
    var l = this._randInt(45, 70);
    return "hsl(" + h + "," + s + "%," + l + "%)";
  };

  this._makeCircle = function (w, h) {
    var el = document.createElement("div");
    var size = this._rand(4, 16);
    var maxSize = this._rand(40, 140);
    var grow = this._rand(0.4, 1.6);
    var cx = this._rand(size, w - size);
    var cy = this._rand(size, h - size);

    el.style.position = "absolute";
    el.style.left = cx + "px";
    el.style.top = cy + "px";
    el.style.width = size + "px";
    el.style.height = size + "px";
    el.style.marginLeft = -size / 2 + "px";
    el.style.marginTop = -size / 2 + "px";
    el.style.borderRadius = "50%";
    el.style.background = this._randColor();
    el.style.opacity = "0.9";

    this.container.appendChild(el);

    return { el: el, size: size, maxSize: maxSize, grow: grow, alive: true };
  };

  this._tickCircle = function (c) {
    if (!c.alive) return;
    c.size += c.grow;
    if (c.size >= c.maxSize) {
      c.alive = false;
      c.el.remove();
      return;
    }
    c.el.style.width = c.size + "px";
    c.el.style.height = c.size + "px";
    c.el.style.marginLeft = -c.size / 2 + "px";
    c.el.style.marginTop = -c.size / 2 + "px";

    var fadeStart = c.maxSize * 0.75;
    if (c.size > fadeStart) {
      var t = (c.size - fadeStart) / (c.maxSize - fadeStart);
      c.el.style.opacity = String(0.9 * (1 - t));
    }
  };

  this._loop = function () {
    var self = this;
    this.items.forEach(function (c) { self._tickCircle(c); });
    if (this.items.some(function (c) { return c.alive; })) {
      this._rafId = requestAnimationFrame(function () { self._loop(); });
    }
  };

  this.draw_circles = function (containerId) {
    this.container = document.getElementById(containerId);
    if (!this.container) throw new Error("Container not found");

    if (getComputedStyle(this.container).position === "static") {
      this.container.style.position = "relative";
    }
    this.container.style.overflow = "hidden";

    var w = this.container.clientWidth || 800;
    var h = this.container.clientHeight || 450;

    for (var i = 0; i < this.count; i++) {
      this.items.push(this._makeCircle(w, h));
    }
    this._loop();
  };
}
