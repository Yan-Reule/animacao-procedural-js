/**
 * 🖼️ GERENCIAMENTO DO CANVAS
 * Responsável pelo canvas, contexto e redimensionamento
 */

const CanvasManager = {
  canvas: null,
  ctx: null,

  /**
   * Inicializa o canvas
   */
  init() {
    this.canvas = document.getElementById('scene');
    this.ctx = this.canvas.getContext('2d');
    
    this.fitToWindow();
    window.addEventListener('resize', () => this.handleResize());
    
    return { canvas: this.canvas, ctx: this.ctx };
  },

  /**
   * Ajusta canvas para telas HiDPI/Retina
   */
  fitToWindow() {
    const dpr = window.devicePixelRatio || 1;
    const cssW = window.innerWidth;
    const cssH = window.innerHeight;

    this.canvas.style.width = cssW + 'px';
    this.canvas.style.height = cssH + 'px';
    this.canvas.width = Math.floor(cssW * dpr);
    this.canvas.height = Math.floor(cssH * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  },

  /**
   * Manipula redimensionamento da janela
   */
  handleResize() {
    const prevCssW = this.canvas.width / (window.devicePixelRatio || 1);
    const prevCssH = this.canvas.height / (window.devicePixelRatio || 1);

    this.fitToWindow();

    const currCssW = window.innerWidth;
    const currCssH = window.innerHeight;

    // Notifica outros módulos sobre o redimensionamento
    if (window.Animation && prevCssW > 0 && prevCssH > 0) {
      const scaleX = currCssW / prevCssW;
      const scaleY = currCssH / prevCssH;
      window.Animation.handleResize(scaleX, scaleY);
    }
  },

  /**
   * Limpa o canvas
   */
  clear() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
  },

  /**
   * Obtém dimensões CSS do canvas
   */
  getCSSSize() {
    const dpr = window.devicePixelRatio || 1;
    return {
      width: this.canvas.width / dpr,
      height: this.canvas.height / dpr
    };
  }
};