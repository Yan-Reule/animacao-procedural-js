/**
 * 🖱️ GERENCIAMENTO DO MOUSE
 * Captura e processa eventos do mouse
 */

const MouseManager = {
  x: 0,
  y: 0,
  canvas: null,

  /**
   * Inicializa o sistema de mouse
   */
  init(canvas) {
    this.canvas = canvas;
    this.x = window.innerWidth / 2;
    this.y = window.innerHeight / 2;
    
    document.addEventListener('mousemove', (e) => this.handleMouseMove(e));
  },

  /**
   * Processa movimento do mouse
   */
  handleMouseMove(event) {
    const rect = this.canvas.getBoundingClientRect();
    let canvasX = event.clientX - rect.left;
    let canvasY = event.clientY - rect.top;
    
    // Limita as coordenadas dentro do canvas
    const cssSize = window.CanvasManager.getCSSSize();
    this.x = Utils.clamp(canvasX, 0, cssSize.width);
    this.y = Utils.clamp(canvasY, 0, cssSize.height);
  },

  /**
   * Obtém posição atual do mouse
   */
  getPosition() {
    return { x: this.x, y: this.y };
  },

  /**
   * Atualiza posição do mouse (usado no redimensionamento)
   */
  updatePosition(scaleX, scaleY) {
    this.x *= scaleX;
    this.y *= scaleY;
  }
};