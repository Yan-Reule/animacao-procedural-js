/**
 * 🎬 SISTEMA DE ANIMAÇÃO
 * Gerencia pontos, movimento e renderização
 */

const Animation = {
  points: [],
  pointSizes: [30, 35, 25, 30, 40, 50, 50, 40, 35, 25, 15, 15, 15, 15],
  time: 0,
  isRunning: false,

  /**
   * Inicializa o sistema de animação
   */
  init() {
    this.createPoints();
    this.start();
  },

  /**
   * Cria pontos baseados na lista de tamanhos
   */
  createPoints() {
    const cssSize = window.CanvasManager.getCSSSize();
    const centerX = cssSize.width / 2;
    const centerY = cssSize.height / 2;

    this.points = this.pointSizes.map((size, index) => ({
      x: centerX,
      y: centerY,
      size,
      index,
      isLeader: index === 0
    }));
  },

  /**
   * Atualiza lista de tamanhos e recria pontos
   */
  updateSizes(newSizes) {
    this.pointSizes = [...newSizes];
    this.createPoints();
  },

  /**
   * Atualiza posições dos pontos
   */
  updatePositions() {
    const mouse = window.MouseManager.getPosition();

    for (let i = 0; i < this.points.length; i++) {
      const point = this.points[i];

      if (point.isLeader) {
        // Líder segue o mouse
        const speed = 0.10;
        const dx = mouse.x - point.x;
        const dy = mouse.y - point.y;
        point.x += dx * speed;
        point.y += dy * speed;

      } else {
        // Seguidores seguem o anterior com distância mínima
        const target = this.points[i - 1];
        const speed = Math.max(0.05, 0.8 - i * 0.01);
        const desiredDistance = (point.size + target.size) / 2 + 0.5;
        
        const dx = target.x - point.x;
        const dy = target.y - point.y;
        const currentDistance = Utils.distance(point.x, point.y, target.x, target.y);
        
        if (currentDistance > desiredDistance) {
          const normalized = Utils.normalize(dx, dy);
          const moveAmount = (currentDistance - desiredDistance) * speed;
          point.x += normalized.x * moveAmount;
          point.y += normalized.y * moveAmount;
        }
      }
    }
  },

  /**
   * Renderiza todos os elementos
   */
  render() {
    const ctx = window.CanvasManager.ctx;
    const cssSize = window.CanvasManager.getCSSSize();
    
    // Limpa tela
    window.CanvasManager.clear();

    // Desenha linhas conectoras
    this.drawConnections(ctx);
    
    // Desenha pontos
    this.drawPoints(ctx);
    
    // Desenha HUD
    this.drawHUD(ctx, cssSize);
  },

  /**
   * Desenha linhas conectando os pontos
   */
  drawConnections(ctx) {
    if (this.points.length < 2) return;
    
    ctx.strokeStyle = '#ddd';
    ctx.lineWidth = 2;
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.moveTo(this.points[0].x, this.points[0].y);
    
    for (let i = 1; i < this.points.length; i++) {
      ctx.lineTo(this.points[i].x, this.points[i].y);
    }
    ctx.stroke();
  },

  /**
   * Desenha todos os pontos
   */
  drawPoints(ctx) {
    this.points.forEach((point, index) => {
      // Cor baseada na posição
      if (point.isLeader) {
        ctx.fillStyle = '#2196F3';
      } else {
        const hue = (index * 30) % 360;
        ctx.fillStyle = `hsl(${hue}, 70%, 50%)`;
      }

      // Círculo principal
      ctx.beginPath();
      ctx.arc(point.x, point.y, point.size / 2, 0, Math.PI * 2);
      ctx.fill();

      // Borda branca
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Número do índice
      ctx.fillStyle = '#fff';
      ctx.font = `${Math.max(8, point.size / 3)}px Arial`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(index, point.x, point.y);
    });
  },

  /**
   * Desenha informações na tela
   */
  drawHUD(ctx, cssSize) {
    const mouse = window.MouseManager.getPosition();
    
    ctx.fillStyle = '#333';
    ctx.font = '12px monospace';
    ctx.textAlign = 'left';
    
    ctx.fillText(`Mouse: (${Math.round(mouse.x)}, ${Math.round(mouse.y)})`, 10, cssSize.height - 60);
    ctx.fillText(`Tela: ${Math.round(cssSize.width)} × ${Math.round(cssSize.height)}`, 10, cssSize.height - 40);
    ctx.fillText(`Pontos: ${this.points.length} | Tamanhos: [${this.pointSizes.join(', ')}]`, 10, cssSize.height - 20);
  },

  /**
   * Loop principal de animação
   */
  loop() {
    if (!this.isRunning) return;
    
    this.updatePositions();
    this.render();
    this.time += 0.05;
    
    requestAnimationFrame(() => this.loop());
  },

  /**
   * Inicia a animação
   */
  start() {
    this.isRunning = true;
    this.loop();
  },

  /**
   * Para a animação
   */
  stop() {
    this.isRunning = false;
  },

  /**
   * Manipula redimensionamento
   */
  handleResize(scaleX, scaleY) {
    this.points.forEach(point => {
      point.x *= scaleX;
      point.y *= scaleY;
    });
    
    window.MouseManager.updatePosition(scaleX, scaleY);
  }
};