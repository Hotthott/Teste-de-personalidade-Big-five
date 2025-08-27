// Questões do Teste de Personalidade Big Five
export const questions = [
  // Abertura à Experiência (Openness to Experience)
  { id: 1, text: "Tenho uma imaginação vívida.", factor: "openness", reverse: false },
  { id: 2, text: "Gosto de experimentar coisas novas e diferentes.", factor: "openness", reverse: false },
  { id: 3, text: "Sou curioso(a) sobre muitas coisas diferentes.", factor: "openness", reverse: false },
  { id: 4, text: "Gosto de refletir sobre a natureza do universo e da vida.", factor: "openness", reverse: false },
  { id: 5, text: "Prefiro a rotina à novidade.", factor: "openness", reverse: true },
  { id: 6, text: "Aprecio a arte, a música e a poesia.", factor: "openness", reverse: false },
  { id: 7, text: "Sou cético(a) em relação a novas ideias.", factor: "openness", reverse: true },
  { id: 8, text: "Tenho muitos interesses intelectuais.", factor: "openness", reverse: false },
  { id: 9, text: "Gosto de resolver problemas complexos.", factor: "openness", reverse: false },
  { id: 10, text: "Evito discussões filosóficas.", factor: "openness", reverse: true },

  // Conscienciosidade (Conscientiousness)
  { id: 11, text: "Sou sempre bem preparado(a).", factor: "conscientiousness", reverse: false },
  { id: 12, text: "Presto atenção aos detalhes.", factor: "conscientiousness", reverse: false },
  { id: 13, text: "Sempre cumpro minhas promessas.", factor: "conscientiousness", reverse: false },
  { id: 14, text: "Sou organizado(a) e metódico(a).", factor: "conscientiousness", reverse: false },
  { id: 15, text: "Deixo as coisas para a última hora.", factor: "conscientiousness", reverse: true },
  { id: 16, text: "Trabalho duro para alcançar meus objetivos.", factor: "conscientiousness", reverse: false },
  { id: 17, text: "Sou um(a) planejador(a) cuidadoso(a).", factor: "conscientiousness", reverse: false },
  { id: 18, text: "Sou impulsivo(a).", factor: "conscientiousness", reverse: true },
  { id: 19, text: "Sou eficiente e eficaz.", factor: "conscientiousness", reverse: false },
  { id: 20, text: "Tenho dificuldade em me concentrar.", factor: "conscientiousness", reverse: true },

  // Extroversão (Extraversion)
  { id: 21, text: "Sou a vida da festa.", factor: "extraversion", reverse: false },
  { id: 22, text: "Sinto-me confortável perto de outras pessoas.", factor: "extraversion", reverse: false },
  { id: 23, text: "Gosto de ser o centro das atenções.", factor: "extraversion", reverse: false },
  { id: 24, text: "Inicio conversas facilmente.", factor: "extraversion", reverse: false },
  { id: 25, text: "Sou quieto(a) perto de estranhos.", factor: "extraversion", reverse: true },
  { id: 26, text: "Gosto de conhecer novas pessoas.", factor: "extraversion", reverse: false },
  { id: 27, text: "Sou enérgico(a).", factor: "extraversion", reverse: false },
  { id: 28, text: "Prefiro passar tempo sozinho(a).", factor: "extraversion", reverse: true },
  { id: 29, text: "Expresso minhas opiniões abertamente.", factor: "extraversion", reverse: false },
  { id: 30, text: "Sou reservado(a).", factor: "extraversion", reverse: true },

  // Amabilidade (Agreeableness)
  { id: 31, text: "Sinto empatia pelos sentimentos dos outros.", factor: "agreeableness", reverse: false },
  { id: 32, text: "Faço as pessoas se sentirem à vontade.", factor: "agreeableness", reverse: false },
  { id: 33, text: "Acredito no melhor das pessoas.", factor: "agreeableness", reverse: false },
  { id: 34, text: "Sou cooperativo(a).", factor: "agreeableness", reverse: false },
  { id: 35, text: "Gosto de discutir.", factor: "agreeableness", reverse: true },
  { id: 36, text: "Ajudo os outros sempre que posso.", factor: "agreeableness", reverse: false },
  { id: 37, text: "Sou atencioso(a) e gentil.", factor: "agreeableness", reverse: false },
  { id: 38, text: "Sou teimoso(a).", factor: "agreeableness", reverse: true },
  { id: 39, text: "Perdoo facilmente.", factor: "agreeableness", reverse: false },
  { id: 40, text: "Sou crítico(a) em relação aos outros.", factor: "agreeableness", reverse: true },

  // Neuroticismo (Neuroticism)
  { id: 41, text: "Fico facilmente estressado(a).", factor: "neuroticism", reverse: false },
  { id: 42, text: "Preocupo-me com muitas coisas.", factor: "neuroticism", reverse: false },
  { id: 43, text: "Fico facilmente chateado(a).", factor: "neuroticism", reverse: false },
  { id: 44, text: "Tenho mudanças de humor frequentes.", factor: "neuroticism", reverse: false },
  { id: 45, text: "Sou calmo(a) na maioria das situações.", factor: "neuroticism", reverse: true },
  { id: 46, text: "Sinto-me ansioso(a) com frequência.", factor: "neuroticism", reverse: false },
  { id: 47, text: "Sou facilmente perturbado(a).", factor: "neuroticism", reverse: false },
  { id: 48, text: "Lido bem com o estresse.", factor: "neuroticism", reverse: true },
  { id: 49, text: "Fico deprimido(a) facilmente.", factor: "neuroticism", reverse: false },
  { id: 50, text: "Sou emocionalmente estável.", factor: "neuroticism", reverse: true }
];

// Informações sobre os fatores
export const factorInfo = {
  openness: {
    name: "Abertura à Experiência",
    description: "Avalia a imaginação, curiosidade, criatividade, preferência por variedade e intelecto.",
    highScore: "Pontuações altas indicam alta abertura, imaginação, curiosidade e apreciação por novas experiências.",
    lowScore: "Pontuações baixas indicam preferência por rotina, ceticismo a novas ideias e convencionalismos."
  },
  conscientiousness: {
    name: "Conscienciosidade",
    description: "Avalia a autodisciplina, organização, senso de dever, busca por metas e prudência.",
    highScore: "Pontuações altas indicam alta organização, disciplina, planejamento e confiabilidade.",
    lowScore: "Pontuações baixas indicam impulsividade, desorganização e tendência a procrastinar."
  },
  extraversion: {
    name: "Extroversão",
    description: "Avalia a sociabilidade, assertividade, energia, busca por excitação e emoções positivas.",
    highScore: "Pontuações altas indicam alta sociabilidade, energia, assertividade e busca por estimulação social.",
    lowScore: "Pontuações baixas indicam introversão, preferência pela solidão e reserva social."
  },
  agreeableness: {
    name: "Amabilidade",
    description: "Avalia a cooperação, empatia, altruísmo, confiança e modéstia.",
    highScore: "Pontuações altas indicam alta cooperação, empatia, altruísmo e confiança nos outros.",
    lowScore: "Pontuações baixas indicam competitividade, ceticismo e tendência a ser crítico com os outros."
  },
  neuroticism: {
    name: "Neuroticismo",
    description: "Avalia a tendência a experimentar emoções negativas como ansiedade, raiva, depressão, impulsividade e vulnerabilidade.",
    highScore: "Pontuações altas indicam alta ansiedade, instabilidade emocional e vulnerabilidade ao estresse.",
    lowScore: "Pontuações baixas indicam calma, estabilidade emocional e resiliência ao estresse."
  }
};

// Escala de resposta
export const responseScale = [
  { value: 1, label: "Discordo Totalmente" },
  { value: 2, label: "Discordo Parcialmente" },
  { value: 3, label: "Neutro" },
  { value: 4, label: "Concordo Parcialmente" },
  { value: 5, label: "Concordo Totalmente" }
];

