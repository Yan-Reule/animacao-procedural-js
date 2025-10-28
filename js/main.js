/**
 * 🚀 ARQUIVO PRINCIPAL
 * Orquestra a inicialização de todos os módulos
 */

// Garantir que todos os módulos estejam disponíveis globalmente
window.CanvasManager = CanvasManager;
window.MouseManager = MouseManager;
window.Animation = Animation;
window.Controls = Controls;
window.Utils = Utils;

/**
 * Inicialização da aplicação
 */
document.addEventListener('DOMContentLoaded', () => {
  console.log('🎬 Iniciando aplicação...');
  
  try {
    // 1. Inicializa o canvas
    console.log('📺 Configurando canvas...');
    const { canvas, ctx } = CanvasManager.init();
    
    // 2. Inicializa o sistema de mouse
    console.log('🖱️ Configurando mouse...');
    MouseManager.init(canvas);
    
    // 3. Inicializa os controles
    console.log('🎛️ Configurando controles...');
    Controls.init();
    
    // 4. Inicializa e inicia a animação
    console.log('🎨 Iniciando animação...');
    Animation.init();
    
    console.log('✅ Aplicação iniciada com sucesso!');
    
  } catch (error) {
    console.error('❌ Erro durante a inicialização:', error);
    alert('Erro ao inicializar a aplicação. Verifique o console para mais detalhes.');
  }
});

/**
 * Tratamento de erros globais
 */
window.addEventListener('error', (event) => {
  console.error('❌ Erro global capturado:', event.error);
});