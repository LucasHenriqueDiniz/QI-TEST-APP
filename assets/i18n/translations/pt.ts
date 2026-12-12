export const pt = {
  translation: {
    common: {
      cancel: "Cancelar",
      close: "Fechar",
      share: "Compartilhar",
      home: "Início",
      tapToClose: "Toque para fechar",
    },
    categories: {
      similarities: "Semelhanças",
      vocabulary: "Vocabulário",
      matrix: "Lógica numérica",
      comprehension: "Compreensão",
      patterns: "Raciocínio visual",
    },
    classifications: {
      veryHigh: "Muito superior",
      high: "Superior",
      aboveAverage: "Acima da média",
      average: "Média",
      belowAverage: "Média baixa",
      borderline: "Abaixo da média",
      veryLow: "Bem abaixo da média",
    },
    home: {
      title: "Teste de QI",
      subtitle: "{{count}} questões de lógica, padrões visuais e vocabulário.",
      start: "Começar teste",
      resume: {
        title: "Teste em andamento",
        message: "Você deixou um teste pela metade. Quer continuar de onde parou?",
        continue: "Continuar",
        restart: "Começar de novo",
        button: "Continuar teste",
      },
      tagline: "Descubra seu QI",
      newTest: "Fazer novo teste",
      newQuestions: "Questões novas a cada rodada",
      howItWorks: "Como funciona",
      trust: {
        complete: "Resultado completo, sem bloqueio",
        noSignup: "Sem cadastro",
        untimed: "Sem cronômetro",
      },
      record: {
        overline: "Seu recorde",
        summary: "Último: {{last}} · Testes feitos: {{count}}",
      },
      progress: {
        label: "Teste em andamento — continue de onde parou",
        a11y: "{{done}} de {{total}} questões respondidas",
        restart: "Recomeçar",
        confirm: {
          title: "Recomeçar o teste?",
          message: "As respostas do teste em andamento serão descartadas.",
          confirm: "Recomeçar",
          cancel: "Continuar o teste",
        },
      },
      modes: {
        count: "{{count}} questões",
        rapido: {
          label: "Rápido",
          description: "Uma estimativa rápida, com a faixa mais larga.",
          a11y: "Rápido, {{count}} questões",
        },
        normal: {
          label: "Normal",
          description: "Equilíbrio entre tempo e precisão. Inclui um teste de velocidade opcional.",
          a11y: "Normal, {{count}} questões",
        },
        detalhado: {
          label: "Detalhado",
          description: "A faixa mais estreita e os índices Verbal e Raciocínio. Inclui um teste de velocidade opcional.",
          a11y: "Detalhado, {{count}} questões",
        },
      },
    },
    test: {
      title: "Teste de QI",
      counter: "{{current}}/{{total}}",
      counterA11y: "Questão {{current}} de {{total}}",
      progressA11y: "Progresso do teste",
      remaining: "faltam {{count}}",
      remainingOne: "falta 1",
      lastQuestion: "última",
      confirm: "Confirmar",
      finish: "Ver meu resultado",
      error: "Não foi possível carregar esta questão.",
      pause: {
        open: "Pausar o teste",
        title: "Pausar o teste?",
        message: "Seu progresso fica salvo.",
        resume: "Continuar o teste",
        leave: "Sair e continuar depois",
      },
      milestones: {
        start: "Bom começo!",
        blockOne: "1 de {{total}} blocos concluído",
        block: "{{done}} de {{total}} blocos concluídos",
        blockLast: "{{done}} de {{total}} — falta pouco",
      },
    },
    speed: {
      overline: "Opcional · 90 segundos",
      offer: {
        title: "Teste de velocidade",
        body: "Diga, o mais rápido que conseguir, se as duas sequências de símbolos são iguais ou diferentes. Conta à parte e não muda o seu QI.",
        start: "Fazer o teste de velocidade",
      },
      ready: {
        title: "Agora valendo",
        body: "São 90 segundos. Responda rápido, mas sem chutar: cada erro desconta um acerto.",
        start: "Começar",
      },
      skip: "Pular",
      restarted: "O app saiu da tela durante a contagem, então o bloco recomeçou.",
      practice: "Treino {{current}} de {{total}}",
      timeLeft: "{{seconds}} s",
      question: "As sequências são iguais?",
      same: "Iguais",
      different: "Diferentes",
      right: "Isso!",
      wrong: "Não era essa",
    },
    share: {
      overline: "Meu QI estimado",
      betterThan: "Melhor que {{percentile}}% das pessoas",
      strength: "Ponto forte: {{area}}",
      cta: "Faça o seu grátis no Google Play",
    },
    finishing: {
      title: "Teste concluído!",
      adNotice: "Um anúncio rápido e já mostramos seu resultado.",
    },
    results: {
      title: "Seu resultado",
      overline: "Seu QI estimado",
      betterThan: "Você foi melhor que {{percentile}}% das pessoas",
      strongest: "Seu ponto forte: {{area}} ({{correct}} de {{total}})",
      strip: {
        correct: "{{correct}}/{{total}} acertos",
        minutes: "{{count}} min",
        seconds: "{{count}} s",
        areas: "{{count}} áreas",
      },
      whereYouAre: "Onde você está",
      you: "Você · {{score}}",
      populationMean: "Média da população: 100",
      share: "Compartilhar resultado",
      retake: "Refazer com novas questões",
      profile: "Seu perfil",
      strength: "Ponto forte",
      skipReveal: "Pular a animação",
      shareMessage: "Fiz {{score}} no teste de QI — acima de {{percentile}}% das pessoas. Tenta bater!",
      band: "Faixa provável: {{lower}}–{{upper}}",
      indices: {
        title: "Índices",
        reasoning: "Raciocínio",
        verbal: "Verbal",
        value: "faixa {{lower}}–{{upper}}",
      },
      speed: {
        title: "Velocidade (experimental)",
        counts: "{{correct}} acertos e {{wrong}} erros em {{seconds}} s",
        note: "Fica fora do QI: ainda não há uma referência de população para ela.",
      },
      shareMessageBand: "Fiz {{score}} no teste de QI (faixa {{lower}}–{{upper}}) — acima de {{percentile}}% das pessoas. Tenta bater!",
      missing: "Não encontramos este resultado.",
    },
    review: {
      title: "Suas respostas",
      open: "Revisar respostas",
      summary: "{{correct}} de {{total}} certas. Toque numa questão para ver a resposta.",
      question: "Questão {{number}}",
      right: "Acertou",
      see: "Ver resposta",
      yours: "Sua resposta",
      correct: "Resposta certa",
      yoursCorrect: "Sua resposta, certa",
      unknown: "A alternativa que você marcou não foi guardada: esta questão é de antes da atualização do app.",
      previous: "Anterior",
      next: "Próxima",
      missing: "As respostas deste teste não foram guardadas.",
    },
    history: {
      title: "Histórico",
      average: "Média",
      count: "Testes",
      allTests: "Todos os testes",
      itemDetail: "{{correct}}/{{total}} acertos · melhor que {{percentile}}%",
      empty: {
        title: "Nenhum teste ainda",
        message: "Faça seu primeiro teste para começar a acompanhar sua evolução.",
      },
      mean: "média",
      oneTest: "Faça outro teste para ver sua evolução.",
      averageTime: "Tempo médio",
      rowA11y: "QI {{score}}, {{date}}, {{detail}}",
    },
    settings: {
      title: "Ajustes",
      section: {
        test: "Teste",
        appearance: "Aparência",
        language: "Idioma",
        about: "Sobre",
      },
      age: {
        label: "Idade",
        value: "{{age}} anos",
        unset: "Não informada",
        hint: "Usada para ajustar levemente o cálculo. Fica só no seu aparelho.",
      },
      theme: {
        system: "Sistema",
        light: "Claro",
        dark: "Escuro",
      },
      haptics: {
        label: "Vibração",
        hint: "Um toque leve ao escolher e confirmar respostas.",
      },
      rate: "Avaliar na Play Store",
      privacyOptions: "Opções de privacidade dos anúncios",
      clear: {
        button: "Apagar histórico",
        title: "Apagar o histórico?",
        message: "Todos os resultados salvos serão removidos. Isso não pode ser desfeito.",
        confirm: "Apagar",
        done: "Histórico apagado.",
      },
      version: "Versão {{version}}",
    },
    about: {
      title: "Sobre o teste",
      intro: "Um teste de raciocínio inspirado em provas clássicas de inteligência, com questões de padrões visuais, lógica numérica, vocabulário e compreensão.",
      bullets: [
        "As questões são sorteadas a cada teste, então nenhuma rodada é igual.",
        "Sua pontuação é comparada a uma curva normal com média 100 e desvio 15.",
        "Nada é enviado para servidores — os resultados ficam no seu aparelho.",
      ],
      disclaimerTitle: "Isto é entretenimento",
      disclaimerFull: "Este app não é um instrumento psicométrico validado e não substitui uma avaliação profissional. Para um laudo real, procure um psicólogo.",
      disclaimerShort: "Apenas entretenimento — não é avaliação psicológica.",
      privacy: "Política de privacidade",
      terms: "Termos de serviço",
      measures: "O que o teste mede",
      areas: {
        patterns: "Achar a regra de uma matriz de figuras.",
        matrix: "Descobrir o próximo número de uma sequência.",
        similarities: "Dizer o que duas coisas têm em comum.",
        vocabulary: "Saber o que uma palavra quer dizer.",
        comprehension: "Explicar por que fazemos certas coisas.",
      },
    },
    questions: {
      patterns: {
        prompt: "Complete a sequência",
        zoom: "Ampliar",
        option: "Alternativa {{number}}",
      },
      items: {
        similarities: {
          q1: {
            question: "Em que são parecidos um cachorro e um leão?",
            options: ["Ambos são animais", "Ambos rugem", "Ambos são domésticos", "Ambos vivem na savana"],
          },
          q2: {
            question: "O que têm em comum água e gelo?",
            options: ["São feitos da mesma substância", "Mantêm uma forma própria e fixa", "Escorrem quando são derramados", "São compostos de carbono"],
          },
          q3: {
            question: "Qual a semelhança entre um livro e um jornal?",
            options: ["Ambos contêm informações", "Ambos saem todos os dias", "Ambos têm capa dura", "Ambos são escritos à mão"],
          },
          q4: {
            question: "O que têm em comum uma bicicleta e um carro?",
            options: ["São meios de transporte", "Precisam de combustível", "Têm quatro rodas", "São movidos a pedal"],
          },
          q5: {
            question: "Qual a semelhança entre o sol e uma lâmpada?",
            options: ["Ambos são fontes de luz", "Ambos são estrelas", "Ambos podem ser desligados", "Ambos usam eletricidade"],
          },
          q6: {
            question: "O que têm em comum a memória humana e um computador?",
            options: ["Ambos armazenam informações", "Ambos são feitos de silício", "Ambos se cansam depois de muito uso", "Ambos são vendidos em lojas"],
          },
          q7: {
            question: "Qual a semelhança entre ansiedade e medo?",
            options: ["Ambos são estados emocionais", "Ambos são doenças", "Ambos são escolhas conscientes", "Ambos são exclusivos dos humanos"],
          },
          q8: {
            question: "O que têm em comum música e pintura?",
            options: ["São formas de expressão artística", "Precisam de tela e pincel para existir", "São percebidas pelos ouvidos", "Dependem de instrumentos de sopro"],
          },
          q9: {
            question: "Qual a semelhança entre sabedoria e experiência?",
            options: ["Ambas se adquirem com o tempo", "Ambas já nascem com a pessoa", "Ambas se aprendem só nos livros", "Ambas se perdem quando usadas"],
          },
          q10: {
            question: "O que têm em comum liberdade e responsabilidade?",
            options: ["São interdependentes", "Uma exclui a outra", "Têm exatamente o mesmo sentido", "Só se aplicam a adultos"],
          },
          q11: {
            question: "Qual a semelhança entre democracia e justiça?",
            options: ["Ambas visam ao bem comum", "Ambas têm dono", "Ambas surgiram no século XX", "Ambas dependem de um só governante"],
          },
          q12: {
            question: "O que têm em comum intuição e razão?",
            options: ["São formas de conhecimento", "São órgãos do corpo humano", "Seguem passos lógicos explícitos", "Só funcionam ao dormir"],
          },
          q13: {
            question: "O que elogio e castigo têm em comum?",
            options: ["São formas de influenciar o comportamento", "Causam dor em quem os recebe", "Só podem ser dados por pais ou por professores", "Deixam a pessoa mais confiante"],
          },
          q14: {
            question: "Qual a semelhança entre um eco e um espelho?",
            options: ["Ambos devolvem o que chega até eles", "Ambos são feitos de vidro polido", "Ambos só existem perto de montanhas", "Ambos produzem luz e som por conta própria"],
          },
          q15: {
            question: "O que um vírus e um boato têm em comum?",
            options: ["Ambos podem passar de pessoa para pessoa", "Ambos podem ser vistos a olho nu por qualquer um", "Ambos são curados com antibióticos", "Ambos só circulam pela internet"],
          },
          q16: {
            question: "Qual a semelhança entre uma ponte e um intérprete?",
            options: ["Ambos ligam dois lados que estariam separados", "Ambos são construídos com concreto, ferro e aço", "Ambos falam mais de uma língua", "Ambos cobram pedágio de quem passa por eles"],
          },
          q17: {
            question: "O que um mapa e uma bússola têm em comum?",
            options: ["Ambos ajudam a encontrar o caminho", "Ambos mostram os nomes das ruas", "Ambos têm uma agulha que aponta o norte", "Ambos precisam de bateria para funcionar"],
          },
          q18: {
            question: "O que a lua e o sol têm em comum?",
            options: ["Ambos são corpos celestes", "Ambos são planetas", "Ambos emitem luz própria", "Ambos giram em torno da Terra"],
          },
          q19: {
            question: "O que uma guitarra e um piano têm em comum?",
            options: ["Ambos são instrumentos musicais", "Ambos se tocam soprando", "Ambos têm teclas pretas e brancas", "Ambos são tocados com arco"],
          },
          q20: {
            question: "O que uma escola e uma biblioteca têm em comum?",
            options: ["Ambas são lugares de aprendizado", "Ambas vendem livros ao público", "Ambas têm professores dando aula", "Ambas cobram ingresso na entrada"],
          },
          q21: {
            question: "O que uma maçã e uma laranja têm em comum?",
            options: ["Ambas têm a mesma cor", "Ambas são frutas", "Ambas crescem debaixo da terra", "Ambas são amargas"],
          },
          q22: {
            question: "Qual a semelhança entre um martelo e um serrote?",
            options: ["Ambos cortam madeira", "Ambos têm uma lâmina", "Ambos são ferramentas", "Ambos são feitos de plástico"],
          },
          q23: {
            question: "O que uma camisa e uma calça têm em comum?",
            options: ["Ambas são peças de roupa", "Ambas têm bolsos", "Ambas cobrem as pernas", "Ambas são de couro"],
          },
          q24: {
            question: "Qual a semelhança entre leite e suco?",
            options: ["Ambos contêm cafeína", "Ambos vêm de frutas", "Ambos são doces", "Ambos são bebidas"],
          },
          q25: {
            question: "O que uma colher e um garfo têm em comum?",
            options: ["Ambos servem para cortar", "Ambos são talheres", "Ambos são afiados", "Ambos são de madeira"],
          },
          q26: {
            question: "Qual a semelhança entre segunda-feira e sexta-feira?",
            options: ["Ambas são dias de fim de semana", "Ambas vêm logo depois do domingo", "Ambas são feriados", "Ambas são dias úteis"],
          },
          q27: {
            question: "O que o olho e o ouvido têm em comum?",
            options: ["Ambos captam os sons do ambiente", "Ambos são ossos do crânio", "Ambos são órgãos dos sentidos", "Ambos produzem lágrimas"],
          },
          q28: {
            question: "Qual a semelhança entre um relógio e um calendário?",
            options: ["Ambos mostram os doze meses do ano", "Ambos servem para marcar a passagem do tempo", "Ambos têm ponteiros que giram em volta do mostrador", "Ambos mostram a temperatura do ambiente"],
          },
          q29: {
            question: "O que uma semente e um ovo têm em comum?",
            options: ["Ambos têm gema e clara por dentro", "Ambos precisam ser enterrados na terra para brotar", "Ambos vêm de plantas que dão flores", "Ambos dão origem a um novo ser vivo"],
          },
          q30: {
            question: "Qual a semelhança entre um termômetro e uma régua?",
            options: ["Ambos são instrumentos de medição", "Ambos servem para traçar linhas retas", "Ambos medem o peso de um objeto", "Ambos medem a febre"],
          },
        },
        vocabulary: {
          q1: {
            question: 'O que significa a palavra "resiliente"?',
            options: ["Que resiste a qualquer mudança", "Que se recupera das adversidades", "Que fala pouco e observa muito", "Que evita o conflito a todo custo"],
          },
          q2: {
            question: 'Qual o significado de "pragmático"?',
            options: ["Que segue as regras à risca", "Que pensa muito antes de agir", "Que age de modo prático e objetivo", "Que muda de humor com facilidade"],
          },
          q3: {
            question: 'O que significa a palavra "empático"?',
            options: ["Que concorda com tudo o que ouve", "Que organiza bem o próprio tempo", "Que entende o que os outros sentem", "Que conversa com qualquer um com facilidade"],
          },
          q4: {
            question: 'Qual o significado de "perspicaz"?',
            options: ["Que fala de forma clara e direta", "Que decora tudo com facilidade", "Que se preocupa demais com o futuro", "Que percebe as coisas rapidamente"],
          },
          q5: {
            question: 'O que significa a palavra "altruísta"?',
            options: ["Que só pensa no próprio interesse", "Que gosta de estar sempre acompanhado", "Que se preocupa com o bem dos outros", "Que planeja tudo com antecedência"],
          },
          q6: {
            question: 'Qual o significado de "paradoxal"?',
            options: ["Que serve de exemplo a seguir", "Que parece contradizer a si mesmo", "Que acontece de forma repentina", "Que foi copiado de outra obra"],
          },
          q7: {
            question: 'O que significa a palavra "efêmero"?',
            options: ["Que nunca chega ao fim", "Que dura pouco tempo", "Que volta de tempos em tempos", "Que custa muito caro"],
          },
          q8: {
            question: 'Qual o significado de "dicotomia"?',
            options: ["Conversa entre duas pessoas", "Divisão em duas partes", "Repetição de palavras", "Mistura de conceitos"],
          },
          q9: {
            question: 'O que significa a palavra "ubíquo"?',
            options: ["Que muda de lugar com frequência", "Que não tem forma definida", "Que está presente em toda parte", "Que existe há muito tempo"],
          },
          q10: {
            question: 'Qual o significado de "paradigma"?',
            options: ["Afirmação contraditória", "Modelo a ser seguido", "Discurso de abertura", "Doença contagiosa"],
          },
          q11: {
            question: 'O que significa a palavra "axioma"?',
            options: ["Afirmação que ainda precisa de prova", "Verdade evidente por si mesma", "Ponto mais alto de uma montanha", "Figura de linguagem exagerada"],
          },
          q12: {
            question: 'Qual o significado de "idiossincrasia"?',
            options: ["Palavra que só existe em uma língua", "Conjunto de regras de um jogo", "Traço peculiar de um indivíduo", "Crença compartilhada por um povo"],
          },
          q13: {
            question: "O que significa 'tenaz'?",
            options: ["Que se irrita com facilidade", "Que insiste até conseguir", "Que faz amigos com facilidade", "Que muda de opinião a toda hora"],
          },
          q14: {
            question: "O que significa 'meticuloso'?",
            options: ["Que faz tudo de qualquer jeito", "Que cuida de cada detalhe", "Que termina tudo com rapidez", "Que gosta de dar ordens"],
          },
          q15: {
            question: "O que significa 'veemente'?",
            options: ["Que se irrita por qualquer motivo", "Que se expressa com força e intensidade", "Que fala sempre de forma calma e pausada", "Que tem pressa em tudo o que faz"],
          },
          q16: {
            question: "O que significa 'prolífico'?",
            options: ["Que produz em grande quantidade", "Que fala por muito tempo", "Que vive longe da cidade", "Que ganha dinheiro com facilidade"],
          },
          q17: {
            question: "O que significa 'antagônico'?",
            options: ["Que está em oposição a algo", "Que é o personagem principal", "Que vem de tempos antigos", "Que foi feito à mão"],
          },
          q18: {
            question: 'O que significa "resignado"?',
            options: ["Que aceita a situação sem lutar", "Que se mantém calmo diante de tudo", "Que foi nomeado para um cargo", "Que escreve com a mão esquerda"],
          },
          q19: {
            question: 'O que significa "indócil"?',
            options: ["Que não se deixa domar nem controlar", "Que nasceu e cresceu em outro país", "Que fica doente com frequência", "Que não suporta ficar sozinho em casa"],
          },
          q20: {
            question: 'O que significa "esotérico"?',
            options: ["Que só é compreendido por poucos", "Que vem de um país estrangeiro", "Que provoca medo nas pessoas", "Que foi escrito há muitos séculos"],
          },
          q21: {
            question: 'O que significa a palavra "generoso"?',
            options: ["Que gasta sem pensar no amanhã", "Que dá e ajuda de boa vontade", "Que conversa e sorri com todo mundo", "Que gosta de receber presentes"],
          },
          q22: {
            question: 'Qual o significado de "veloz"?',
            options: ["Lento", "Pesado", "Rápido", "Forte"],
          },
          q23: {
            question: 'O que significa a palavra "sincero"?',
            options: ["Que confia em todo mundo", "Que é bem-educado", "Que fala mais do que escuta", "Que fala a verdade"],
          },
          q24: {
            question: 'Qual o significado de "enorme"?',
            options: ["Muito grande", "Muito pequeno", "Muito leve", "Muito antigo"],
          },
          q25: {
            question: 'O que significa a palavra "corajoso"?',
            options: ["Que gosta de aventuras e viagens", "Que enfrenta o perigo", "Que fala alto demais", "Que se atrapalha com facilidade"],
          },
          q26: {
            question: 'Qual o significado de "frágil"?',
            options: ["Que é feito de vidro", "Que pesa mais do que parece", "Que se quebra facilmente", "Que custa pouco dinheiro"],
          },
          q27: {
            question: 'O que significa a palavra "raro"?',
            options: ["Famoso", "Valioso", "Antigo", "Incomum"],
          },
          q28: {
            question: 'Qual o significado de "humilde"?',
            options: ["Que obedece sem questionar nada", "Que não se acha superior aos outros", "Que tem vergonha de falar em público", "Que evita qualquer tipo de esforço"],
          },
          q29: {
            question: 'O que significa a palavra "cauteloso"?',
            options: ["Que tem medo de quase tudo", "Que planeja cada detalhe com antecedência", "Que age com cuidado e evita riscos", "Que demora e adia tudo o que pode"],
          },
          q30: {
            question: 'Qual o significado de "ingênuo"?',
            options: ["Que é bondoso com todo mundo", "Que acredita em tudo com facilidade", "Que resolve qualquer problema com esperteza", "Que trata os outros com grosseria"],
          },
          q31: {
            question: 'O que significa a palavra "cético"?',
            options: ["Que duvida e exige provas", "Que critica tudo o que vê pela frente", "Que espera o melhor e confia no futuro", "Que nunca muda de ideia"],
          },
          q32: {
            question: 'Qual o significado de "ambíguo"?',
            options: ["Que usa palavras difíceis de entender", "Que afirma algo que não é verdade", "Que se estende mais do que o necessário", "Que pode ter mais de um sentido"],
          },
          q33: {
            question: 'O que significa a palavra "obsoleto"?',
            options: ["Moderno", "Quebrado", "Ultrapassado", "Caríssimo"],
          },
          q34: {
            question: 'Qual o significado de "conciso"?',
            options: ["Simples e fácil de ler", "Confuso e difícil de acompanhar", "Formal e cheio de cerimônia", "Breve e direto ao ponto"],
          },
          q35: {
            question: 'O que significa a palavra "hostil"?',
            options: ["Amigável", "Agressivo", "Indiferente", "Tímido"],
          },
          q36: {
            question: 'Qual o significado de "árduo"?',
            options: ["Fácil", "Demorado", "Difícil", "Perigoso"],
          },
          q37: {
            question: 'O que significa a palavra "sereno"?',
            options: ["Tranquilo", "Agitado", "Triste", "Barulhento"],
          },
          q38: {
            question: 'O que significa a palavra "nocivo"?',
            options: ["Prejudicial", "Barulhento", "Amargo", "Inútil"],
          },
        },
        matrix: {
          q1: {
            question: "Qual número completa a sequência: 1, 3, 6, 11, 18, 29, __?",
            options: ["40", "42", "39", "47"],
          },
          q2: {
            question: "Complete a sequência: 3, 6, 12, 24, __",
            options: ["30", "36", "42", "48"],
          },
          q3: {
            question: "Complete a sequência: 1, 3, 6, 10, __",
            options: ["13", "15", "16", "18"],
          },
          q4: {
            question: "Qual número completa o padrão: 2, 6, 3, 9, 6, 18, __?",
            options: ["12", "9", "15", "21"],
          },
          q5: {
            question: "Complete a sequência: 2, 6, 12, 20, __",
            options: ["26", "28", "30", "32"],
          },
          q6: {
            question: "Qual número completa o padrão: 1, 4, 13, 40, __?",
            options: ["80", "120", "121", "160"],
          },
          q7: {
            question: "Complete a sequência: 5, 10, 20, 35, __",
            options: ["45", "50", "55", "60"],
          },
          q8: {
            question: "Complete a sequência: 1, 1, 2, 4, 7, 13, __",
            options: ["20", "22", "24", "26"],
          },
          q9: {
            question: "Complete a sequência: 1, 8, 27, 64, __",
            options: ["96", "100", "128", "125"],
          },
          q10: {
            question: "Complete: 13, 21, 34, 55, __",
            options: ["76", "84", "89", "91"],
          },
          q11: {
            question: "Qual número completa a sequência: 3, 4, 8, 17, 33, __?",
            options: ["49", "58", "66", "54"],
          },
          q12: {
            question: "Complete a sequência: 8, 11, 15, 20, 26, __",
            options: ["31", "32", "33", "35"],
          },
          q13: {
            question: "Complete a sequência: 1, 4, 16, 64, __",
            options: ["256", "128", "192", "320"],
          },
          q14: {
            question: "Qual número completa o padrão: 2, 5, 10, 17, 26, __?",
            options: ["35", "36", "37", "39"],
          },
          q15: {
            question: "Complete a sequência: 3, 6, 9, 12, __",
            options: ["15", "18", "21", "24"],
          },
          q16: {
            question: "Qual número completa o padrão: 1, 1, 2, 3, 5, __?",
            options: ["8", "7", "9", "6"],
          },
          q17: {
            question: "Complete a sequência: 2, 4, 8, 16, __",
            options: ["32", "20", "24", "40"],
          },
          q18: {
            question: "Complete a sequência: 1, 2, 3, 4, __",
            options: ["5", "6", "7", "8"],
          },
          q19: {
            question: "Complete a sequência: 4, 8, 12, 16, __",
            options: ["20", "24", "18", "32"],
          },
          q20: {
            question: "Qual número completa a sequência: 2, 5, 8, 11, __?",
            options: ["14", "12", "13", "15"],
          },
          q21: {
            question: "Complete a sequência: 30, 25, 20, 15, __",
            options: ["5", "10", "12", "14"],
          },
          q22: {
            question: "Qual número completa a sequência: 80, 40, 20, 10, __?",
            options: ["0", "2", "5", "8"],
          },
          q23: {
            question: "Complete a sequência: 1, 10, 100, 1000, __",
            options: ["1900", "2000", "11000", "10000"],
          },
          q24: {
            question: "Qual número completa a sequência: 1, 3, 5, 7, 9, __?",
            options: ["11", "10", "12", "13"],
          },
          q25: {
            question: "Complete a sequência: 2, 7, 2, 7, 2, __",
            options: ["2", "5", "7", "9"],
          },
          q26: {
            question: "Qual número completa a sequência: 1, 1, 2, 2, 3, 3, 4, __?",
            options: ["3", "4", "5", "6"],
          },
          q27: {
            question: "Complete a sequência: 7, 14, 21, 28, __",
            options: ["35", "30", "32", "42"],
          },
          q28: {
            question: "Qual número completa a sequência: 2, 6, 18, 54, __?",
            options: ["108", "144", "150", "162"],
          },
          q29: {
            question: "Complete a sequência: 3, 5, 10, 12, 24, __",
            options: ["26", "28", "36", "48"],
          },
          q30: {
            question: "Qual número completa a sequência: 2, 50, 4, 40, 6, 30, 8, __?",
            options: ["10", "20", "25", "28"],
          },
          q31: {
            question: "Complete a sequência: 50, 49, 47, 44, 40, __",
            options: ["30", "34", "35", "36"],
          },
          q32: {
            question: "Qual número completa a sequência: 1, 2, 6, 24, __?",
            options: ["48", "72", "96", "120"],
          },
          q33: {
            question: "Complete a sequência: 2, 3, 5, 7, 11, 13, __",
            options: ["14", "15", "16", "17"],
          },
          q34: {
            question: "Qual número completa a sequência: 1, 3, 7, 15, 31, __?",
            options: ["63", "62", "64", "47"],
          },
          q35: {
            question: "Complete a sequência: 5, 9, 8, 12, 11, 15, __",
            options: ["12", "13", "14", "16"],
          },
          q36: {
            question: "Qual número completa a sequência: 4, 9, 25, 49, 121, __?",
            options: ["144", "169", "196", "225"],
          },
        },
        comprehension: {
          q1: {
            question: "Por que é importante lavar as mãos antes de comer?",
            options: ["Para não levar à boca os germes das mãos", "Para demonstrar respeito por quem preparou a comida", "Para tirar das mãos o cheiro de tempero", "Para manter a pele das mãos macia e bonita"],
          },
          q2: {
            question: "Por que devemos economizar água?",
            options: ["Porque a água parada nos canos se estraga", "Porque a água própria para consumo é limitada", "Para que a água das torneiras saia com mais pressão", "Porque a água que usamos nunca mais volta à natureza"],
          },
          q3: {
            question: "Por que é importante estudar?",
            options: ["Para aprender e ampliar nossas capacidades", "Para que as escolas não fiquem sem alunos", "Para manter a mente ocupada e longe de problemas", "Para provar aos outros que somos capazes"],
          },
          q4: {
            question: "Por que devemos respeitar as leis?",
            options: ["Para haver ordem e segurança na vida em sociedade", "Porque as leis sempre refletem o que é justo", "Porque quem escreveu as leis sabe mais do que nós", "Para preservar a tradição jurídica do nosso país"],
          },
          q5: {
            question: "Por que é importante fazer exercícios físicos?",
            options: ["Para manter o corpo e a mente saudáveis", "Para poder comer de tudo sem engordar", "Para cansar o corpo e dormir mais cedo à noite", "Para ficar com a aparência que a moda valoriza"],
          },
          q6: {
            question: "Por que devemos preservar o meio ambiente?",
            options: ["Para que as cidades parem de crescer e de se espalhar", "Porque dependemos dele para viver, hoje e no futuro", "Para que o país tenha uma boa imagem no exterior", "Para que o clima do planeta volte a ser como era antes"],
          },
          q7: {
            question: "Por que é importante dormir bem?",
            options: ["Para o corpo e a mente se recuperarem do cansaço", "Para gastar menos energia elétrica durante a noite", "Para sonhar e entender o que o inconsciente quer dizer", "Para não incomodar quem divide a casa conosco"],
          },
          q8: {
            question: "Por que devemos respeitar as diferenças entre as pessoas?",
            options: ["Porque ninguém vale menos por ser diferente de nós", "Porque quem é diferente de nós costuma ter razão", "Porque as diferenças desaparecem quando são respeitadas", "Para não sermos acusados de preconceito"],
          },
          q9: {
            question: "Por que é importante desenvolver pensamento crítico?",
            options: ["Para avaliar uma informação antes de aceitá-la", "Para ter sempre uma opinião diferente da maioria", "Para memorizar mais conteúdo em menos tempo", "Para defender nossas opiniões sem precisar mudá-las"],
          },
          q10: {
            question: "Por que a diversidade cultural é importante?",
            options: ["Porque garante que as tradições nunca mudem com o tempo", "Porque culturas diferentes geram ideias e soluções novas", "Porque facilita a venda de produtos em outros países", "Porque povos de culturas diferentes nunca entram em conflito"],
          },
          q11: {
            question: "Por que é importante desenvolver empatia?",
            options: ["Para entender o que o outro sente e tratá-lo melhor", "Para convencer as pessoas com mais facilidade", "Para carregar os problemas dos outros como se fossem nossos", "Para ser lembrado como alguém gentil e agradável"],
          },
          q12: {
            question: "Por que a educação é fundamental para a sociedade?",
            options: ["Porque ocupa as crianças enquanto os pais trabalham", "Porque forma pessoas que pensam e melhoram a sociedade", "Porque sem diplomas as empresas não saberiam quem contratar", "Porque assim o país sobe nos rankings internacionais"],
          },
          q13: {
            question: "Por que devemos reciclar o lixo?",
            options: ["Para que menos lixo vá parar nos aterros e nos rios", "Para que o lixo da casa pare de cheirar mal", "Para que a prefeitura cobre uma taxa de lixo menor", "Para dar o exemplo de consciência ambiental aos vizinhos"],
          },
          q14: {
            question: "Por que o sono é importante?",
            options: ["Porque o corpo se repara e a memória se fixa no sono", "Porque a noite é escura demais para fazer qualquer coisa", "Para que os dias não pareçam tão longos", "Porque passamos cerca de um terço da vida dormindo"],
          },
          q15: {
            question: "Por que é importante economizar água?",
            options: ["Para que não falte água nos períodos de seca", "Porque a água da torneira custa mais a cada ano", "Para que o nível do mar não continue subindo", "Para que as chuvas voltem a cair com regularidade"],
          },
          q16: {
            question: "Por que devemos praticar exercícios físicos?",
            options: ["Para fortalecer o coração, os músculos e os ossos", "Para ter um motivo para sair de casa no fim de semana", "Para que o médico não nos chame a atenção na consulta", "Para ganhar medalhas e troféus em competições"],
          },
          q17: {
            question: "Por que os insetos são importantes para o meio ambiente?",
            options: ["Porque polinizam plantas e são comida de muitos animais", "Porque regulam a temperatura e o regime de chuvas", "Porque afastam animais maiores das plantações", "Porque servem de modelo para a engenharia e para a robótica"],
          },
          q18: {
            question: "Por que as plantas precisam de luz solar?",
            options: ["Porque usam a luz para fabricar o próprio alimento", "Para se aquecerem e não congelarem nas noites frias", "Para absorverem pelas folhas a água de que precisam", "Para que as flores ganhem cores mais vivas"],
          },
          q19: {
            question: "Por que devemos separar o lixo reciclável?",
            options: ["Para que esses materiais possam ser reaproveitados", "Para que o caminhão de lixo passe com menos frequência", "Para que as sacolas de lixo fiquem mais leves", "Para que a prefeitura saiba quanto cada casa consome"],
          },
          q20: {
            question: "Por que é importante respeitar as diferenças entre as pessoas?",
            options: ["Para que pessoas diferentes consigam conviver em paz", "Para que todos acabem pensando da mesma forma", "Para parecer uma pessoa moderna e bem informada", "Porque discordar de alguém é sempre falta de educação"],
          },
          q21: {
            question: "Por que devemos olhar para os dois lados antes de atravessar a rua?",
            options: ["Porque é uma regra", "Para ver se vem algum veículo", "Para dar o exemplo a quem está por perto", "Para escolher o melhor ponto para atravessar"],
          },
          q22: {
            question: "Por que guardamos alimentos perecíveis na geladeira?",
            options: ["Para ficarem com mais sabor", "Para ocuparem menos espaço na cozinha", "Para demorarem mais a estragar", "Porque é o costume na maioria das casas"],
          },
          q23: {
            question: "Por que é útil fazer uma lista antes de ir ao mercado?",
            options: ["Para não esquecer o que precisa comprar", "Para ganhar desconto no caixa por levar a lista", "Para o mercado repor os produtos que estão faltando", "Para que o mercado entregue a compra em casa"],
          },
          q24: {
            question: "Por que usamos cinto de segurança no carro?",
            options: ["Para poder dirigir com mais velocidade", "Porque o carro não liga sem o cinto afivelado", "Porque o banco fica mais confortável", "Para reduzir ferimentos em caso de acidente"],
          },
          q25: {
            question: "Por que é importante chegar no horário a um compromisso?",
            options: ["Para parecer uma pessoa importante", "Para respeitar o tempo das outras pessoas", "Para poder ir embora mais cedo do compromisso", "Porque o relógio determina o que fazemos"],
          },
          q26: {
            question: "Por que vale a pena guardar o comprovante de uma compra?",
            options: ["Para guardar como lembrança da compra", "Porque a loja exige que todo cliente guarde o papel", "Para poder trocar o produto se houver problema", "Para mostrar aos amigos o que comprou"],
          },
          q27: {
            question: "Por que devemos ler as instruções antes de montar um móvel?",
            options: ["Para montar corretamente e evitar erros", "Para descobrir de que madeira o móvel é feito", "Porque o manual vem junto na caixa do produto", "Para descobrir quanto o móvel custou na loja"],
          },
          q28: {
            question: "Por que devemos pedir desculpas quando erramos?",
            options: ["Para encerrar logo uma conversa desagradável", "Para transferir a culpa do erro para a outra pessoa", "Para parecer bem-educado e ser elogiado", "Para assumir o que fizemos e preservar a relação"],
          },
          q29: {
            question: "Por que as promessas devem ser cumpridas?",
            options: ["Porque cumprir promessas deixa as pessoas mais inteligentes", "Porque a confiança entre as pessoas depende disso", "Porque é o que os pais ensinam desde cedo", "Porque quem não cumpre o que prometeu acaba indo preso"],
          },
          q30: {
            question: "Por que o trabalho em equipe costuma render mais do que o trabalho isolado?",
            options: ["Porque combina habilidades diferentes e divide o esforço", "Porque em grupo ninguém precisa se esforçar de verdade", "Porque em grupo todos pensam exatamente da mesma forma", "Porque em grupo cada um faz só a parte de que gosta"],
          },
        },
      },
    },
    notFound: {
      title: "Página não encontrada",
      message: "Esta tela não existe.",
    },
  },
};
