import type { Dictionary } from "./types";

const pt: Dictionary = {
  role: "Programador Full Stack e DevSecOps",
  welcome: ["Bem-vindo", "sou o"],
  nav: {
    hero: "Início",
    work: "Projetos",
    experience: "Experiência",
    about: "Sobre mim",
    skills: "Stack",
    contact: "Contato",
  },
  titles: {
    work: "os meus {projetos}",
    github: "Atividade recente",
    experience: "{Experiência}",
    about: "Para lá do {código}",
    skills: "{Tecnologias} que domino",
    contact: "Vamos falar",
  },
  cta: {
    work: "Ver projetos",
    contact: "Contacto",
    cv: "Ver currículo",
  },
  projects: {
    explore: "Explorar projeto",
    details: "Detalhes",
    code: "Ver código",
    demo: "Ver a demo",
    prev: "Projeto anterior",
    next: "Próximo projeto",
    all: "Todos os projetos",
    problem: "O problema",
    madeWith: "Feito com",
    personal: "Projeto pessoal",
    university: "Projeto da universidade",
    client: "Projeto para cliente",
    loading: "A carregar…",
    waking: "O servidor adormece quando ninguém joga. Pode demorar um minuto a acordar.",
  },
  repos: {
    open: "Ver repositório",
    live: "Ver site",
    empty: "Ainda sem descrição.",
    updated: "Atualizado",
    more: "Mais no GitHub",
    error: "Não foi possível carregar a atividade. Está toda no GitHub.",
  },
  experience: {
    role: "Desenvolvedor Full Stack · Estágio",
    text: "Uma startup de software de gestão para estúdios de música. A equipa técnica éramos o meu orientador e eu, por isso trabalhei em todas as camadas: frontend em React, backend em Supabase e base de dados PostgreSQL, onde desenhei tabelas e consultas para novas funcionalidades.",
    clients: "Projetos para clientes",
  },
  about: {
    text: "Termino Engenharia Informática na UPV/EHU em março de 2027. Entretanto passei por uma startup, fiz sites para cinco clientes e construí a app com que organizo o meu dia.",
    ci: "Cada alteração em Recordatorios passa por aqui",
    steps: [
      "Testes da lógica",
      "Testes num navegador real",
      "Análise de segurança do código",
      "Procura de chaves expostas",
      "Dependências com falhas conhecidas",
    ],
    spoken: ["Basco C1", "Espanhol nativo", "Inglês C1"],
    certificates: "Certificados a pedido",
    sand: "A areia e as letras da capa são uma cena 3D que programei de raiz, sem motor 3D.",
    play: "Brincar com a areia",
  },
  skills: {
    areas: ["Backend", "Frontend", "DevSecOps e sistemas", "Dados e Ferramentas", "IA e Agentes LLM"],
    hint: "Arraste para explorar · roda ou setas ← →",
  },
  contact: {
    line: "Disponível para uma posição júnior a partir de março de 2027 · Donostia ou remoto",
    write: "Escreva-me",
    connect: "Estabelecer ligação",
    profile: "Ver perfil",
    copy: "Copiar endereço de e-mail",
    copied: "Endereço de e-mail copiado.",
    copyFailed: "Não foi possível copiar. Selecione o endereço para o copiar.",
  },
  ui: {
    skip: "Saltar para o conteúdo principal",
    navigation: "Navegação principal",
    openMenu: "Abrir menu",
    close: "Fechar",
    back: "Voltar",
    newTab: "Abrir num novo separador",
    siteCode: "Código deste site",
    search: "Pesquisar",
    searchPlaceholder: "Pesquisar…",
    searchKeys: "Usa ↑ ↓ e Enter para navegar",
    searchTouch: "Seleciona uma opção",
    options: "opções",
    noResults: "Sem resultados",
    retry: "Tenta outra pesquisa ou prime Esc para fechar.",
    goTo: "NAVEGAR",
    language: "Idioma",
    searchLanguage: "Pesquisar idioma",
    noLanguages: "Nenhum idioma encontrado",
    theme: "Mudar tema",
    motionPause: "Pausar animações",
    motionResume: "Ativar animações",
    tiltEnable: "Ativar inclinação",
    tiltEnabled: "Inclinação ativada",
    tiltTouch: "Use o gesto tátil",
  },
  cv: {
    unavailable: "Não foi possível apresentar o currículo",
    fallback: "Use o botão acima para abrir o currículo num novo separador.",
  },
  lost: {
    title: "Esta página saiu do mapa.",
    text: "Vamos voltar ao portfólio para continuar a explorar.",
    home: "Voltar ao início",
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
        text: "Instala-se como qualquer outra app. Cada alteração passa pelos testes, pelos testes no navegador e por uma análise de segurança com CodeQL e Gitleaks.",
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
        text: "A parte criptográfica tem os seus próprios testes com Vitest, e os fluxos principais são testados de ponta a ponta com Playwright.",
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
        "Backend de um jogo diário de adivinhar o futebolista: a API que o frontend chama, mais um painel para manter jogadores, equipas e ligas atualizados.",
      how: {
        title: "Um painel de administração protegido",
        text: "Painel renderizado no servidor com EJS para corrigir transferências e retiradas e gerir administradores. O acesso é por sessão (express-session) e as palavras-passe guardam-se com bcrypt. Um script de seed carrega o conjunto de jogadores a partir de JSON.",
      },
      detail: {
        title: "Modelo de dados e filtros",
        text: "Jogadores, equipas e ligas são coleções MongoDB relacionadas, modeladas com Mongoose. A API filtra por nome, equipa, posição, número da camisola ou nacionalidade e devolve cada jogador com a equipa e a liga já resolvidas através de populate.",
      },
      result: {
        title: "Publicado no Render",
        text: "API em Express 5 publicada no Render, com testes no runner nativo do Node e CI no GitHub Actions a cada push.",
      },
    },
    tabs: {
      line: "Tocar com banda, cantar e afinar, também sem ligação",
      problem:
        "Queria uma ferramenta de ensaio para guitarra, baixo e voz, sem anúncios nem dependência da rede: abrir uma canção, tocá-la com uma banda que segue os acordes, cantá-la com um guia de entoação e afinar o instrumento, tudo no navegador e também numa sala de ensaio sem cobertura.",
      how: {
        title: "Uma banda que não se dessincroniza",
        text: "O modo Play Along agenda cada batida com antecedência no relógio do Web Audio. Se o navegador abrandar os temporizadores, salta as batidas que chegam atrasadas em vez de as tocar todas de uma vez; se o iOS interromper o áudio, faz pausa; e compensa a latência dos auscultadores Bluetooth. Um treinador de tempo aumenta a velocidade 5 % em cada volta do ciclo.",
      },
      detail: {
        title: "Afinador, guia de canto e acordes verificados",
        text: "O afinador obtém a frequência do microfone por autocorrelação e o guia de canto usa o método McLeod (Pitchy). O AlphaTab reproduz ficheiros Guitar Pro e MusicXML. Cada canção do catálogo passa uma verificação harmónica que estima a tonalidade, e as folhas de acordes importam-se e exportam-se em ChordPro.",
      },
      result: {
        title: "Publicado e com testes",
        text: "PWA na Vercel que funciona sem ligação graças a um Service Worker, e aplicação de secretária com Tauri. Tem mais de 60 testes unitários e mais de 400 de Playwright, com auditorias de acessibilidade com axe-core.",
      },
    },
    rides24ofiziala: {
      line: "Boleias partilhadas em Java",
      problem:
        "App de desktop onde os condutores publicam viagens e os passageiros reservam lugares, com a lógica de negócio separada da interface.",
      how: {
        title: "Uma fachada, dois modos",
        text: "A interface Swing só fala com a fachada de negócio (BLFacade). A mesma app corre em local com ObjectDB ou em cliente–servidor, com a fachada publicada como serviço web SOAP através de JAX-WS.",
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
        text: "Cada marcação corre numa transação do Firestore que bloqueia o dia, volta a ler as marcações confirmadas e verifica o horário. Se duas pessoas marcam no mesmo instante, só uma entra. As marcações sincronizam nos dois sentidos com o Google Calendar e a cliente recebe confirmação por email (Resend).",
      },
      result: {
        title: "Entregue",
        text: "Um painel para a dona: marcações, horários bloqueados, férias, horários especiais e stock. A lógica de horários e o serviço de marcações têm testes. Entregue à cliente, que ainda não o pôs em funcionamento.",
      },
    },
    nutricion: {
      line: "O site de uma nutricionista, com painel de administração e pagamentos Stripe",
      problem:
        "Uma nutricionista queria que o seu site lhe trouxesse clientes, vendesse os seus planos online e lhe permitisse mudar textos, serviços e testemunhos sem pedir a ninguém.",
      how: {
        title: "Painel de administração",
        text: "Um painel protegido para editar conteúdos, serviços e testemunhos e tratar os contactos que chegam pelos formulários. Next.js com rotas de servidor, Firebase e validação com Zod.",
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
        text: "Artigos, números, eventos e galerias são esquemas do Sanity com os estados rascunho, em revisão e publicado. O estúdio está integrado no site. Os leitores podem enviar contributos, que chegam ao Sanity à espera de revisão.",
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
      line: "O portfólio visual de uma designer gráfica",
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
      result: {
        title: "Entregue",
        text: "Portfólio entregue à cliente para apresentar o seu trabalho.",
      },
    },
  },
};

export default pt;
