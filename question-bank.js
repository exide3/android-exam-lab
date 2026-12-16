// Банк формируется из расширенных конспектов, но вопросы проверяют разные навыки.
// Для каждой темы: применение, понимание, сравнение, поиск ловушки и экзаменационный ориентир.
const examQuestionBank = topics.map((topic, index) => {
  const guide = studyGuides[index] || {};
  const fields = [
    { type: "Сценарий", answer: guide.core || topic[1], prompt: "В практической задаче требуется: " + topic[4] + " Какой принцип должен лежать в основе решения?", explain: "Сценарий проверяет применение основной идеи темы. " + (guide.details || topic[1]) },
    { type: "Понимание", answer: guide.details || guide.core || topic[1], prompt: "Какое объяснение точнее всего раскрывает механизм работы этой темы?", explain: guide.details || guide.core || topic[1] },
    { type: "Сравнение", answer: guide.compare || topic[3], prompt: "Как правильно отличить эту технологию от похожих механизмов?", explain: guide.compare || topic[3] },
    { type: "Поиск ошибки", answer: guide.pitfalls || "Необходимо учитывать назначение и ограничения технологии.", prompt: "Разработчик реализует эту часть приложения. Какую ошибку или неверное допущение важно предотвратить?", explain: guide.pitfalls || "Сверяй решение с назначением технологии и ограничениями Android." },
    { type: "Экзаменационный ориентир", answer: guide.exam || topic[3], prompt: "В вопросе экзамена описана эта тема. На какой признак прежде всего стоит обратить внимание?", explain: guide.exam || topic[3] }
  ];
  return fields.map((item, qIndex) => {
    const pool = [];
    for (let step = 1; step < studyGuides.length && pool.length < 3; step++) {
      const other = studyGuides[(index + step * (qIndex + 3)) % studyGuides.length] || {};
      const candidate = [other.core, other.details, other.compare, other.pitfalls, other.exam][qIndex] || other.core;
      if (candidate && candidate !== item.answer && !pool.includes(candidate)) pool.push(candidate);
    }
    const options = [item.answer, ...pool].slice(0, 4);
    // Стабильный порядок вариантов: ответы не прыгают при каждом открытии темы.
    const shift = (index * 3 + qIndex * 2) % options.length;
    const ordered = options.slice(shift).concat(options.slice(0, shift));
    return {
      type: item.type,
      q: item.prompt,
      a: item.answer,
      opts: ordered,
      why: item.explain,
      topic: topic[0]
    };
  });
});
