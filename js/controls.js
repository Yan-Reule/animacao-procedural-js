/**
 * 🎛️ SISTEMA DE CONTROLES
 * Interface para customizar a animação
 */

const Controls = {
  /**
   * Inicializa os controles
   */
  init() {
    const input = document.getElementById('sizeInput');
    input.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        this.updatePoints();
      }
    });
  },

  /**
   * Atualiza pontos baseado no input
   */
  updatePoints() {
    const input = document.getElementById('sizeInput');
    const inputValue = input.value.trim();
    
    if (!inputValue) {
      alert('❌ Digite alguns números separados por vírgula!');
      return;
    }
    
    const newSizes = Utils.parseNumberArray(inputValue, 5, 80);
    
    if (!newSizes) {
      alert('❌ Nenhum número válido encontrado!\nUse apenas números maiores que 0.');
      return;
    }
    
    // Atualiza a animação
    window.Animation.updateSizes(newSizes);
    
    // Feedback visual
    console.log('✅ Pontos atualizados:', newSizes);
    
    // Atualiza o input com valores "limpos"
    input.value = newSizes.join(',');
  },

  /**
   * Carrega um preset predefinido
   */
  loadPreset(preset) {
    const input = document.getElementById('sizeInput');
    input.value = preset;
    this.updatePoints();
  }
};