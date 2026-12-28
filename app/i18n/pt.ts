import type { Dictionary } from "./types";

const pt: Dictionary = {
  role: "Programador Full Stack e DevSecOps",
  bio: "Termino Engenharia Informática na UPV/EHU em março de 2027. Entretanto passei por uma startup, fiz sites para cinco clientes e construí a app com que organizo o meu dia.",
  welcome: ["Bem-vindo", "sou o"],
  nav: {
    hero: "Início",
    work: "Projetos",
    experience: "Experiência",
    skills: "Stack",
    contact: "Contato",
  },
  titles: {
    work: "os meus {projetos}",
    github: "Atividade recente",
    experience: "{Experiência}",
    skills: "{Tecnologias} que domino",
    contact: "Vamos falar",
  },
  cta: { work: "Ver projetos", contact: "Contacto", cv: "Ver currículo" },
  projects: {
    explore: "Explorar projeto",
    details: "Detalhes",
    code: "Ver código",
    demo: "Ver a demo",
    prev: "Projeto anterior",
    next: "Próximo projeto",
    problem: "O problema",
    personal: "Projeto pessoal",
    university: "Projeto universitário, em equipa",
    client: "Projeto para cliente",
    loading: "A carregar…",
    waking: "O servidor adormece quando ninguém joga. Pode demorar um minuto a acordar.",
  },
  repos: {
    open: "Ver repositório",
    live: "Ver site",
    empty: "Ainda sem descrição.",
    more: "Mais no GitHub",
    error: "Não foi possível carregar a atividade. Está toda no GitHub.",
  },
  experience: {
    role: "Desenvolvedor Full Stack · Estágio",
    when: "maio–agosto de 2026",
    text: "Uma startup de software de gestão para estúdios de música. A equipa técnica éramos o meu orientador e eu, por isso trabalhei em todas as camadas: frontend em React, backend em Supabase e base de dados PostgreSQL, onde desenhei tabelas e consultas para novas funcionalidades.",
    degree: {
      title: "Licenciatura em Engenharia Informática",
      when: "até março de 2027",
      text: "Universidade do País Basco. Especialização em Engenharia de Software.",
    },
    clients: "Projetos para clientes",
    clientsWhen: "abril–agosto de 2026",
  },
  strings: {
    title: "Experimente tocar",
    text: "Passe o dedo ou o rato pelas cordas, ou escolha um acorde. Tem som.",
  },
  redesign: {
    title: "O mesmo cofre, refeito por fora",
    text: "O Contras foi um dos meus primeiros projetos. Em dezembro de 2026 refiz toda a interface como uma carteira: cada conta é um cartão que se forma com o logótipo da sua marca. Por dentro nada muda: os mesmos dados, a mesma cifragem e a mesma palavra-passe mestra.",
    before: "Antes",
    now: "Agora",
  },
  cipher: {
    title: "Cifre alguma coisa",
    text: "Escreva o que quiser. É cifrado aqui, no seu navegador, e não sai desta página.",
    label: "O seu segredo",
  },
  checks: {
    title: "Cada alteração passa por aqui",
    steps: [
      "Testes da lógica",
      "Testes num navegador real",
      "Análise de segurança do código",
      "Procura de chaves expostas",
      "Dependências com falhas conhecidas",
    ],
    turn: "Virar a ampulheta",
  },
  skills: {
    areas: ["Backend", "Frontend", "DevSecOps e sistemas", "IA e Agentes LLM"],
    hint: "Arraste para explorar · ← →",
  },
  contact: {
    line: "Disponível para uma posição júnior a partir de março de 2027 · Donostia ou remoto",
    spoken: ["Espanhol nativo", "Basco C1", "Inglês C1"],
    write: "Escreva-me",
    copy: "Copiar endereço de e-mail",
    copied: "Endereço de e-mail copiado.",
    copyFailed: "Não foi possível copiar. Selecione o endereço para o copiar.",
  },
  ui: {
    skip: "Saltar para o conteúdo principal",
    skipIntro: "Pular",
    navigation: "Navegação principal",
    openMenu: "Abrir menu",
    close: "Fechar",
    back: "Voltar",
    newTab: "Abrir num novo separador",
    siteCode: "Código deste site",
    search: "Pesquisar",
    noResults: "Sem resultados",
    language: "Idioma",
    theme: "Mudar tema",
    motionPause: "Pausar animações",
    motionResume: "Ativar animações",
  },
  lab: {
    title: "Brincar com a areia",
    word: "Escreva na areia",
    write: "Escrever",
    wind: "Vento",
    hint: "Arraste para abrir um sulco, toque para fazer ondas",
  },
  cv: {
    unavailable: "Não foi possível apresentar o currículo",
    fallback: "Use o botão acima para abrir o currículo num novo separador.",
  },
  lost: { title: "Esta página saiu do mapa.", home: "Voltar ao início" },
  names: {
    nutricion: "Site para nutricionista",
    disenadora: "Portfólio para designer gráfica",
  },
  cases: {
    recordatorios: {
      line: "A app com que organizo o meu dia, com ou sem ligação",
      problem:
        "Queria um só sítio para as compras, o ginásio, as limpezas e os objetivos do ano, que abrisse logo e funcionasse também sem rede.",
      how: {
        title: "Primeiro no telemóvel, depois na nuvem",
        text: "Cada alteração fica logo guardada no dispositivo e espera numa fila. Quando há ligação, a app envia só o que mudou e avisa os outros dispositivos em tempo real.",
      },
      detail: {
        title: "Dizes-lhe e ela aponta",
        text: "Percebe frases como «dentista na terça às cinco» e tem um servidor MCP, por isso um assistente de IA pode consultar e arrumar as tarefas por ti. As listas partilham-se com um link.",
      },
      result: {
        title: "Uso-a eu",
        text: "É onde aponto tudo no dia a dia. Instala-se no telemóvel e no computador como qualquer outra app.",
      },
    },
    passwordmanager: {
      line: "Um gestor de palavras-passe que cifra tudo no teu navegador",
      problem:
        "Deixar as palavras-passe nas mãos de outra pessoa é pedir muito. Aqui são cifradas no teu navegador antes de serem guardadas, e o que chega à nuvem só tu o podes ler.",
      how: {
        title: "A palavra-passe mestra não fica guardada em lado nenhum",
        text: "Dela nasce a chave, com PBKDF2 e 600 000 iterações, para que adivinhá-la por tentativas saia caríssimo. Cada entrada é cifrada com AES-256-GCM e o seu próprio vetor de inicialização.",
      },
      detail: {
        title: "Abre-se com a impressão digital ou o rosto",
        text: "Com WebAuthn PRF, a passkey do dispositivo desbloqueia o cofre sem escrever a palavra-passe mestra. Também gera os códigos de verificação em dois passos.",
      },
      result: {
        title: "Testado onde mais importa",
        text: "A parte criptográfica e a carteira têm os seus próprios testes com Vitest, e o acesso é testado de ponta a ponta com Playwright.",
      },
    },
    helen: {
      line: "A minha assistente pessoal: digo-lhe e ela faz",
      problem:
        "Marcar uma consulta, apontar uma despesa, responder a um email ou dar uma tarefa a uma IA são quatro apps diferentes. Queria dizê-lo numa frase, no telemóvel ou numa coluna, e que ficasse feito.",
      how: {
        title: "Nada sai sem a minha autorização",
        text: "Um modelo de linguagem percebe a frase e escolhe as ferramentas; o servidor verifica o que ele pede e executa-as. Se algo vai sair para outra pessoa, fica numa proposta assinada até eu dizer que sim a esse texto exato.",
      },
      detail: {
        title: "Não diz «feito» se não estiver",
        text: "Os modelos às vezes garantem ter feito algo que não fizeram. Antes de mostrar a resposta, o servidor vê se ela se gaba de uma ação que nenhuma ferramenta concluiu. Se for o caso, a frase não sai e o modelo tem de o fazer a sério.",
      },
      result: {
        title: "Em produção, com o código à vista",
        text: "Lá dentro estão as minhas coisas, por isso não há demo aberta; o código, esse, é público. Tem mais de 400 testes automáticos e um avatar 3D feito com WebGL, sem bibliotecas.",
      },
    },
    regla: {
      line: "Acompanhamento do ciclo menstrual, privado por defeito",
      problem:
        "Os dados do ciclo são do mais íntimo que um telemóvel guarda. Aqui ficam no teu: não é preciso conta e funciona sem ligação.",
      how: {
        title: "Prevê também quando o ciclo é irregular",
        text: "Os ciclos recentes pesam mais e os atípicos, menos. Assim, a previsão continua a servir com ciclos irregulares ou síndrome dos ovários poliquísticos (SOP).",
      },
      detail: {
        title: "Sincroniza sem que o servidor leia nada",
        text: "Para usar em vários dispositivos, os registos são cifrados de ponta a ponta antes de sair: na API só há texto cifrado. A interface é React, com projetos iOS e Android preparados com Capacitor.",
      },
      result: {
        title: "Um relatório para a consulta",
        text: "Resume os ciclos num PDF para levar à consulta médica.",
      },
    },
    "who-are-ya-backend": {
      line: "O backend de um jogo de adivinhar futebolistas",
      problem:
        "Por trás do jogo são precisas duas coisas: uma API com os dados de cada futebolista e uma forma cómoda de os manter em dia quando há transferências.",
      how: {
        title: "Um painel só para administradores",
        text: "No painel acrescentam-se, corrigem-se e apagam-se jogadores sem tocar na base de dados. Para entrar é preciso iniciar sessão como administrador, e as palavras-passe são guardadas com bcrypt.",
      },
      detail: {
        title: "Cada jogador, com a sua equipa e a sua liga",
        text: "Jogadores, equipas e ligas são coleções de MongoDB ligadas com Mongoose. A API pesquisa por nome, equipa, posição, número ou nacionalidade, e cada jogador chega com a sua equipa e a sua liga na mesma resposta.",
      },
      result: {
        title: "Publicado no Render",
        text: "A API foi feita com Express 5. Os testes usam o executor nativo do Node e o GitHub Actions corre-os a cada alteração.",
      },
    },
    tabs: {
      line: "Tocar com banda, cantar e afinar, também sem ligação",
      problem:
        "Queria ensaiar guitarra, baixo e voz sem anúncios e sem depender da rede: abrir uma canção, tocá-la com uma banda que segue os acordes e afinar, mesmo numa sala sem cobertura.",
      how: {
        title: "Uma banda que não perde o compasso",
        text: "Cada nota é programada com antecedência no relógio do Web Audio. Se o navegador encravar, as que chegam tarde são saltadas em vez de soarem todas ao mesmo tempo, e o atraso dos auscultadores Bluetooth é compensado.",
      },
      detail: {
        title: "Ouve-o pelo microfone",
        text: "O afinador encontra a nota por autocorrelação e o guia de canto diz se está afinado. Também abre ficheiros Guitar Pro e MusicXML, e os acordes de cada canção do catálogo são verificados.",
      },
      result: {
        title: "Publicado e com testes",
        text: "Instala-se a partir do navegador e funciona sem ligação; há também uma versão para computador, feita com Tauri. Tem quase cem testes unitários e mais de 400 no navegador.",
      },
    },
    rides24ofiziala: {
      line: "Boleias partilhadas em Java",
      problem:
        "Um condutor publica a viagem e os passageiros reservam lugar. O desafio era separar a lógica da interface, para poder mudar uma sem tocar na outra.",
      how: {
        title: "Uma fachada, dois modos",
        text: "A interface Swing só fala com uma fachada de negócio. Assim, a mesma aplicação funciona em local, com ObjectDB, ou em cliente-servidor, com a fachada publicada como serviço web SOAP (JAX-WS).",
      },
      detail: {
        title: "Transações com rollback",
        text: "As operações que mexem em reservas e saldos correm dentro de uma transação JPA: se algo falha a meio, tudo é revertido e nada fica escrito pela metade.",
      },
      result: {
        title: "Testado",
        text: "Testes unitários e de integração com JUnit, testes com mocks do Mockito, cobertura com JaCoCo e análise no SonarCloud. Interface em espanhol, basco e inglês.",
      },
    },
    salon: {
      line: "Marcações online para um salão de beleza",
      problem:
        "A dona geria a agenda à mão e por telefone. Precisava que as clientes marcassem sozinhas, sem marcações duplicadas, e continuar a ver tudo no seu Google Calendar.",
      how: {
        title: "Serviços com tempo de espera",
        text: "Uma coloração tem uma fase ativa, uma espera enquanto o produto atua e uma segunda fase ativa. Modelei cada serviço nessas três fases: a espera fica livre para outra cliente e duas fases ativas nunca se sobrepõem.",
      },
      detail: {
        title: "Sem marcações duplicadas, mesmo que cheguem ao mesmo tempo",
        text: "Cada marcação corre numa transação do Firestore que bloqueia o dia, volta a ler as marcações confirmadas e verifica o horário. Se duas pessoas marcam no mesmo instante, só uma entra. As marcações sincronizam nos dois sentidos com o Google Calendar e quem marca recebe a confirmação por email (Resend).",
      },
      result: {
        title: "Entregue",
        text: "Um painel para a dona: marcações, horários bloqueados, férias, horários especiais e stock. A lógica de horários e o serviço de marcações têm testes. Entregue à cliente, que ainda não o pôs em funcionamento.",
      },
    },
    nutricion: {
      line: "Com um painel para ela própria o editar e pagamentos com Stripe",
      problem:
        "Uma nutricionista queria que o seu site lhe trouxesse clientes, vendesse os seus planos online e lhe permitisse mudar textos, serviços e testemunhos sem pedir a ninguém.",
      how: {
        title: "Painel de administração",
        text: "A partir de um painel protegido edita conteúdos, serviços e testemunhos, e gere os contactos que chegam pelos formulários. Foi feito com Next.js e Firebase, e os dados são validados com Zod.",
      },
      detail: {
        title: "Pagamentos com Stripe",
        text: "As sessões de checkout são criadas no servidor com Stripe. Um webhook verifica a assinatura de cada evento e atualiza a encomenda paga ou o estado da subscrição no Firestore. O Stripe ainda está em modo de teste.",
      },
      result: {
        title: "Pronto para cobrar",
        text: "O fluxo de pagamento funciona de ponta a ponta em modo de teste. Para cobrar a sério, só faltam as chaves live do Stripe.",
      },
    },
    deportista: {
      line: "Treino online: um site que a atleta edita sozinha",
      problem:
        "Ela muda muitas vezes programas, fotos e textos. O objetivo era que o fizesse sozinha, no próprio site, sem depender de um programador.",
      how: {
        title: "Edição na própria página",
        text: "Com sessão de administradora, o site passa a modo de edição: cada texto e imagem edita-se no sítio e guarda-se no Supabase quando o campo perde o foco, no idioma que está a ver. Pode esconder ou mostrar blocos e reordenar listas arrastando.",
      },
      detail: {
        title: "Supabase como CMS",
        text: "Os textos vivem numa tabela do Supabase com uma coluna por idioma e guardam-se com um upsert por chave. As imagens vão para o Supabase Storage. Também gere testemunhos, contactos e o acesso aos seus cursos.",
      },
      result: {
        title: "Publica sem ajuda",
        text: "Cada alteração de conteúdo faz-se no próprio site, sem código e sem novo deploy.",
      },
    },
    eventos: {
      line: "A revista digital de uma marca de eventos, com uma cena 3D",
      problem:
        "Uma marca de eventos queria a sua própria revista digital: publicar artigos, números e galerias sem pedir um deploy de cada vez, e uma página inicial que fique na memória.",
      how: {
        title: "Painel editorial no Sanity",
        text: "A equipa escreve e publica artigos, edições, eventos e galerias a partir do próprio site, com estados de rascunho, em revisão e publicado. Os leitores também podem enviar colaborações, que ficam à espera de revisão.",
      },
      detail: {
        title: "Uma cena 3D guiada pelo scroll",
        text: "A página inicial é uma cena React Three Fiber: o avião move-se com o scroll, amortecido a cada frame para que o movimento seja suave.",
      },
      result: {
        title: "A equipa publica sozinha",
        text: "O conteúdo publica-se a partir do Sanity, sem código e sem novo deploy.",
      },
    },
    disenadora: {
      line: "O trabalho dela é a primeira coisa que se vê, com uma secção por disciplina",
      problem:
        "Uma designer gráfica precisava de um portfólio onde o seu trabalho viesse primeiro: branding, packaging, editorial, fotografia, merchandising e ilustração.",
      how: {
        title: "Uma secção para cada disciplina",
        text: "Cada uma tem os seus próprios estilos em CSS Modules, sobre React e Vite com TypeScript.",
      },
      detail: {
        title: "Movimento ao serviço do trabalho",
        text: "Scroll suave com Lenis, parallax por secção e cartões que se inclinam para o cursor com molas do Framer Motion. O movimento acompanha as imagens em vez de competir com elas.",
      },
      result: { title: "Entregue", text: "Portfólio entregue à cliente para apresentar o seu trabalho." },
    },
  },
};

export default pt;
