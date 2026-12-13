// =============================================================
//  SEU CONTEÚDO FICA TODO AQUI.
//  Edite este arquivo para mudar o site — não precisa mexer no resto.
// =============================================================

const SITE = {
  nome: "Gustavo Morais",
  titulo: "Oi, eu sou Gustavo!",            // aparece digitando na tela do console
  subtitulo: "Caminhoneiro 12h por dia → futuro dev. Aprendendo a programar do zero.",
  nivel: 23,                                // o "LV" do HUD (sua idade)

  // Classe do personagem (aparece embaixo do cavaleiro na ficha do player)
  classe: "Caminhoneiro → Dev",

  // Ficha do player (rótulo → valor)
  stats: [
    { rotulo: "TURNO",        valor: "12h por dia na estrada" },
    { rotulo: "PRÓXIMA FASE", valor: "Ciência da Computação · FIAP · fev/2027" },
    { rotulo: "SKILLS",       valor: "Arduino · HTML · CSS · JS" },
  ],

  // Frases curtas. Use **texto** para destacar.
  bio: [
    "Aprendendo a programar **do zero** aos 23 anos.",
    "Começo **Ciência da Computação** na FIAP em fev/2027,",
    "e documento essa jornada no YouTube.",
  ],
};

// -------------------------------------------------------------
//  MISSÃO PRINCIPAL — a barra de "loading" do topo.
//  Marque feita: true quando conquistar uma etapa.
//  A porcentagem é calculada sozinha. Em 100% aparece o troféu.
//  (Para ver a animação do troféu antes da hora: abra o site com ?100 no fim do link)
// -------------------------------------------------------------
const MISSAO = {
  objetivo: "Primeiro emprego como programador",
  etapas: [
    { texto: "Começar a estudar programação",   feita: true  },
    { texto: "Primeiro projeto com Arduino",    feita: true  },
    { texto: "Criar meu próprio portfólio",     feita: true  },
    { texto: "Começar Ciência da Computação",   feita: false },
    { texto: "Primeiro projeto com JavaScript", feita: false },
    { texto: "Primeiro projeto Full Stack",     feita: false },
    { texto: "Publicar uma aplicação funcional", feita: false },
    { texto: "Começar a aplicar para vagas",    feita: false },
    { texto: "Primeira entrevista técnica",     feita: false },
    { texto: "Primeiro emprego como programador", feita: false },
  ],
  final: {
    titulo: "MISSION COMPLETE!",
    mensagem: "De caminhoneiro a programador.",
  },
};

// -------------------------------------------------------------
//  REDES SOCIAIS
//  Deixe url: "" para esconder uma rede.
// -------------------------------------------------------------
const REDES = [
  { nome: "YouTube",   url: "https://www.youtube.com/@Uguinha5" },
  { nome: "Instagram", url: "https://www.instagram.com/itsguu_00/" },
  { nome: "TikTok",    url: "" }, // ex: "https://tiktok.com/@seu_usuario"
  { nome: "GitHub",    url: "" }, // ex: "https://github.com/seu_usuario"
  { nome: "LinkedIn",  url: "" }, // ex: "https://linkedin.com/in/seu_usuario"
];

// -------------------------------------------------------------
//  VÍDEOS DO YOUTUBE — só os que VOCÊ escolher.
//  O "id" é o código depois de "watch?v=" no link do vídeo.
//  ex: youtube.com/watch?v=s-BU_xZaQ1Q  →  id: "s-BU_xZaQ1Q"
//  O primeiro da lista vira o destaque na ficha do player.
// -------------------------------------------------------------
const VIDEOS = [
  { id: "s-BU_xZaQ1Q", titulo: "Aprendendo a PROGRAMAR do zero aos 23 anos: meu 1º projeto com Arduino" },
  { id: "p0XpfWMaJ1U", titulo: "Eu escolhi a pior época pra virar programador." },
  { id: "peUya7iqj4U", titulo: "Vou começar uma faculdade trabalhando 12hrs por dia" },
];

// -------------------------------------------------------------
//  PROJETOS (as "fases")
//  status: "pronto" | "fazendo" | "ideia"
//  imagem: opcional (ex: "img/arduino.jpg") — sem imagem, aparece um desenho em pixel art
//  icone:  opcional, quando não tem imagem: "arduino" | "site" | "jogo" | "app"
//  links:  opcional — código, vídeo, demo...
// -------------------------------------------------------------
const PROJETOS = [
  {
    titulo: "Semáforo com Arduino",
    descricao: "Meu primeiro contato com programação e eletrônica: do LED piscando ao projeto funcionando.",
    status: "pronto",
    tags: ["Arduino", "C++"],
    imagem: "",
    icone: "arduino",
    links: [{ nome: "Vídeo", url: "https://www.youtube.com/watch?v=s-BU_xZaQ1Q" }],
  },
  {
    titulo: "Este portfólio",
    descricao: "Site feito com HTML, CSS e JavaScript puro, com cara de jogo em pixel art.",
    status: "fazendo",
    tags: ["HTML", "CSS", "JS"],
    imagem: "",
    icone: "site",
    links: [],
  },
  {
    titulo: "Meu primeiro jogo",
    descricao: "Um joguinho em pixel art feito do zero. Em breve!",
    status: "ideia",
    tags: ["em breve"],
    imagem: "",
    icone: "jogo",
    links: [],
  },
];
