// Funções para calcular os escores do teste
export function calculateScores(responses, questions) {
  const scores = {
    openness: 0,
    conscientiousness: 0,
    extraversion: 0,
    agreeableness: 0,
    neuroticism: 0
  };

  questions.forEach(question => {
    const response = responses[question.id];
    if (response !== undefined) {
      // Para itens reversos, inverte a pontuação
      const score = question.reverse ? (6 - response) : response;
      scores[question.factor] += score;
    }
  });

  return scores;
}

// Função para interpretar os escores
export function interpretScore(score, factor) {
  // Escores variam de 10 a 50 para cada fator
  if (score >= 40) {
    return "Alto";
  } else if (score >= 30) {
    return "Médio-Alto";
  } else if (score >= 25) {
    return "Médio";
  } else if (score >= 20) {
    return "Médio-Baixo";
  } else {
    return "Baixo";
  }
}

// Função para obter percentil aproximado
export function getPercentile(score) {
  // Aproximação baseada em distribuição normal
  // Escores variam de 10 a 50, média aproximada de 30
  const normalized = (score - 30) / 8; // Desvio padrão aproximado de 8
  
  // Conversão aproximada para percentil
  if (normalized >= 2) return 98;
  if (normalized >= 1.5) return 93;
  if (normalized >= 1) return 84;
  if (normalized >= 0.5) return 69;
  if (normalized >= 0) return 50;
  if (normalized >= -0.5) return 31;
  if (normalized >= -1) return 16;
  if (normalized >= -1.5) return 7;
  if (normalized >= -2) return 2;
  return 1;
}

// Função para embaralhar as questões
export function shuffleQuestions(questions) {
  const shuffled = [...questions];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

