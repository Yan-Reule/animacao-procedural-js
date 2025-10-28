/**
 * 🔧 FUNÇÕES UTILITÁRIAS
 * Funções auxiliares e matemáticas reutilizáveis
 */

const Utils = {
  /**
   * Oscilador senoidal personalizado
   */
  osc(t, freq = 1, amp = 1, phase = 0) {
    return Math.sin(t * freq + phase) * amp;
  },

  /**
   * Limita um valor entre min e max
   */
  clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  },

  /**
   * Calcula distância entre dois pontos
   */
  distance(x1, y1, x2, y2) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    return Math.sqrt(dx * dx + dy * dy);
  },

  /**
   * Normaliza um vetor
   */
  normalize(x, y) {
    const len = Math.sqrt(x * x + y * y);
    if (len === 0) return { x: 0, y: 0 };
    return { x: x / len, y: y / len };
  },

  /**
   * Validação de entrada numérica
   */
  parseNumberArray(input, min = 5, max = 80) {
    if (!input || input.trim() === '') return null;
    
    try {
      const numbers = input
        .split(',')
        .map(s => parseInt(s.trim()))
        .filter(n => !isNaN(n) && n > 0)
        .map(size => this.clamp(size, min, max));
      
      return numbers.length > 0 ? numbers : null;
    } catch (error) {
      console.error('Erro ao processar array numérico:', error);
      return null;
    }
  }
};