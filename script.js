const slidesData = [
  {
    pergunta: "1. Essa é uma apresentação feita exclusivamente para você me ajudar a responder algumas questões sobre nós. Mas primeiro, quem é o melhor programador que você conhece?",
    opcoes: [
      "Eu",
      "João Victor",
      "João Victor vulgo Eu",
      "JV Valle Programador mais foda do mundo"
    ]
  },
  {
    pergunta: "2. Qual foi o primeiro dia que a gente ficou?",
    opcoes: [
      "10/02/2024",
      "12/02/2024",
      "08/02/2024",
      "09/02/2024"
    ],
    correta: 0
  },
  {
    pergunta: "3. Qual foi o dia que eu me declarei pra você? Dica: Opção B, eu sei que você não se lembra.",
    opcoes: [
      "23/11/2024",
      "30/11/2024",
      "24/11/2024",
      "31/11/2024"
    ],
    correta: 1
  },
  {
    pergunta: "4. O que aconteceu comigo quando fui falar que era apaixonado por você?",
    opcoes: [
      "Peidou",
      "Desmaiou",
      "Fiquei com medo de não falei",
      "Gaguejei muito"
    ],
    correta: 3
  },
  {
    pergunta: "5. Quem foi a unica mulher fora da minha familia que dei flores e ouviu meu eu te amo?",
    opcoes: [
      "Anna Vitória",
      "Gabrielle",
      "Julia",
      "Maior fã da Taylor Swift"
    ],
    correta: 3
  },
  {
    pergunta: "6. Qual foi a última vez que a gente ficou?\nDica: Baile no clube.",
    opcoes: [
      "05/04/2025",
      "20/04/2025",
      "16/02/2025",
      "09/03/2025"
    ],
    correta: 0
  },
  {
    pergunta: "7. O porque estou fazendo isso?",
    opcoes: [
      "Não sei, me diz você",
      "Porque você é um imbecil do caralho, filho da puta.",
      "Ta arrependido né seu filho da puta.",
      "Porque você é maluco e dedicou 1 dia e 1 noite inteiras pra fazer isso."
    ]
  },
  {
    pergunta: "8. Na verdade eu fiz tudo isso pra me amostrar e você ver que além de maluco eu fiquei super inteligente. To brincando, mas eu fiz isso aqui como forma de carinho e demonstrar tudo que eu senti e ainda sinto por você. Eu entendo completamente você me odiar e não me querer mais na sua vida, vou tentar te explicar tudo por aqui. Acho que a situação do carnaval a gente já conversou sobre e não tem nem mais o que eu explicar porque assumi meu erro e tentei contornar pra me reaproximar de você pra que a gente ficasse junto de novo. Consegui dar um levante na minha vida que eu nem sabia como fazer mas eu fiz, e você tem participação enorme nisso porque me dediquei pra ser o homem que eu queria ser pra você, bem sucedido, visão de futuro e com perspectiva de vida. A última vez que a gente ficou me encheu de esperança e eu tentei diversas vezes como eu podia me reaproxima de você, voltar a se falar, com o pouco tempo que eu tinha, pois estava na confecção ainda, mas eu não sei se você não ligou ou se não queria nada mais mesmo. Maria Vitória me contou na última conversa que tive com ela, que você achava que quando eu não estava com você, antes da 10 de junho, eu estava direto com quem eu prefiro nem citar o nome, e não, não estava direto com ela. Nesses 4 meses de fevereiro até junho, eu sai da confecção e vim morar sozinho pra trabalhar home office, passei dia após dia sozinho com o sentimento de não estar com você me corroendo e me torturando, mas tentando seguir porque pra mim, você estava fazendo o mesmo e me esquecendo de vez. Assumo que a outra chegou em um momento que eu tava carente e me dando tudo que eu queria ter com você, mas não era você. Algumas vezes eu me sentia mal, porque não conseguia dormir pensando em você, voltei a fumar direto pra conseguir dormir e descansar um pouco e não trabalhar virado. Depois da 10 de junho, que Maria Vitória me contou o que ocorreu com você, eu não fiz pra te fazer mal, porque pra mim você nem ligava mais pra minha existencia e achava que estava sofrendo e não conseguindo superar sozinho. Tive crise atrás de crise sozinho, dirigindo, tendo que pedir os outros pra dirigir pra mim porque se não ia bater o carro, inclusive quase bati sozinho no carro do meu pai em Alto do Micheis. No pouco tempo que fiquei com a outra, você de alguma maneira estava me assombrando ou sei lá o que era, porque da mesma forma que ainda estava no meu pensamento, você apareceu pra mim na cara dela, ela do meu lado eu vi o seu rosto, vi você. Poucas vezes fiquei tão assustado, a partir daí, em algumas situações eu fechava o olho, e torcia pra quando abrisse que fosse você ali. Finalizei tudo com ela porque não aguentava mais ficar pensando em você e deixando as coisas acontecerem contra a minha vontade. Evitei a maioria das festas de Sumidouro e nem ia pra onde você estava, porque só de ver alguem parecida com você, sentir seu perfume em algum lugar ou ouvir sua voz em algum canto, ja me dava um frio na barriga do caralho e queria fugir de você e de qualquer coisa que me fizesse lembrar de você. Quando eu te vi sábado, paralisei e não consegui dar uma palavra e nem olhar no seu olho, só sai de perto. Tudo que eu queria ser pra você quando estavamos juntos, eu só conquistei depois que a gente se afastou completamente. Eu entendo completamente se você quiser manter da forma que está, não falar mais comigo, e nem se você continua com a mesma raiva que eu sei que tinha de mim e do que aconteceu com a gente. Espero um dia a gente possa conversar e resolver tudo que temos a resolver, mas se não quiser também, eu vou entender, só não podia ficar com isso engasgado e ,e torturando por nunca falar isso com você. Se você não quiser mais contato, ok, não vou te procurar. Ainda amo você! Espero que tenha gostado, me dediquei bastante nisso aqui, essa forma de programação é um teste pois eu nunca tinha feito. Obrigado por ajudar no meu TCC. <3"
  }
];

let currentSlide = 0;
const app = document.getElementById("app");

function renderSlide() {
  const slide = slidesData[currentSlide];
  const div = document.createElement("div");
  div.className = "slide active";

  const question = document.createElement("h1");
  question.textContent = slide.pergunta;
  div.appendChild(question);

  if (slide.opcoes) {
    slide.opcoes.forEach((op, i) => {
      const btn = document.createElement("button");
      btn.textContent = op;
      btn.onclick = () => nextSlide(i);
      div.appendChild(btn);
    });
  }

  app.innerHTML = "";
  app.appendChild(div);
}

function nextSlide(index) {
  const isUltimo = currentSlide === slidesData.length - 1;
  if (!isUltimo) {
    currentSlide++;
    renderSlide();
  }
}

renderSlide();