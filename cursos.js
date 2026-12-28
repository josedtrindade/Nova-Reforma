// Para adicionar um curso, inclua a capa no repositório e uma entrada abaixo.
(() => {
  const cursos = [
  {
    "title": "Teologia no Desenvolvimento Pessoal",
    "image": "curso-teologia.jpg",
    "description": "Até que ponto o medo de decepcionar alguém influencia suas metas? À luz da fé cristã, aprenda a reconhecer a busca por aprovação e os hábitos que alimentam a autossabotagem.",
    "url": "https://www.udemy.com/course/teologia-no-desenvolvimento-pessoal/?referralCode=5D74743DC37D57CAAC90"
  },
  {
    "title": "Estoicismo na Prática para Pessoas Comuns",
    "image": "curso-estoicismo.jpg",
    "description": "Como manter a calma diante de uma crítica ou de um imprevisto? Pratique a distinção entre o que depende de você e o que está fora do seu controle antes de escolher como agir.",
    "url": "https://www.udemy.com/course/estoicismo-na-pratica-para-pessoas-comuns/?referralCode=4CACB3A151F3AD034CE1"
  }
];
  const vitrine = document.getElementById('catalogo');
  const modelo = document.getElementById('curso');
  const cards = document.createDocumentFragment();
  for (const curso of cursos) {
    const card = modelo.content.cloneNode(true);
    card.querySelector('img').src = curso.image;
    card.querySelector('h3').textContent = curso.title;
    card.querySelector('p').textContent = curso.description;
    const link = card.querySelector('a');
    link.href = curso.url;
    link.setAttribute('aria-label','Conheça o curso '+curso.title+' na Udemy');
    cards.append(card);
  }
  vitrine.replaceChildren(cards);
})();
