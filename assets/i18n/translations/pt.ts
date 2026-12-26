export const pt = {
  translation: {
    common: {
      cancel: "Cancelar",
      close: "Fechar",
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
      title: "Astuto",
      subtitle: "{{count}} questões de lógica, padrões visuais e vocabulário.",
      start: "Começar teste",
      resume: {
        button: "Continuar teste",
      },
      tagline: "Descubra seu QI",
      newTest: "Fazer novo teste",
      newQuestions: "Questões novas a cada rodada.",
      hello: "Oi, eu sou o Astuto! Topa o desafio?",
      challenge: "Questões novas a cada rodada. Vamos passar dos {{best}}?",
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
        cheer: "Que bom que voltou! Vamos terminar?",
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
        rapido: {
          label: "Rápido",
          description: "{{count}} questões. Uma primeira ideia do seu QI.",
          a11y: "Rápido, {{count}} questões",
        },
        normal: {
          label: "Normal",
          description: "{{count}} questões. Mais preciso, com teste de velocidade opcional.",
          a11y: "Normal, {{count}} questões",
        },
        detalhado: {
          label: "Detalhado",
          description: "{{count}} questões. O mais preciso, com notas de Raciocínio e Verbal.",
          a11y: "Detalhado, {{count}} questões",
        },
      },
    },
    test: {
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
      cta: "Busque Astuto no Google Play",
    },
    finishing: {
      title: "Teste concluído!",
      adNotice: "Um anúncio rápido e já mostramos seu resultado.",
    },
    results: {
      title: "Seu resultado",
      overline: "Seu QI estimado",
      betterThan: "Você foi melhor que {{percentile}}% das pessoas",
      strongest: "Seu ponto forte: {{area}} ({{correct}}\u00a0de\u00a0{{total}})",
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
      shareScore: "Fiz {{score}} no Astuto, o teste de QI.",
      shareScoreBand: "Fiz {{score}} (faixa {{lower}}–{{upper}}) no Astuto, o teste de QI.",
      sharePercentile: "Melhor que {{percentile}}% das pessoas.",
      shareDare: "Consegue mais?",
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
      explain: "Ver explicação",
      explanation: "Por que esta é a certa",
      explainAd: "Um anúncio curto libera a explicação de todas as questões deste teste.",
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
      intro: "O Astuto é um teste de raciocínio inspirado em provas clássicas de inteligência, com questões de padrões visuais, lógica numérica, vocabulário e compreensão.",
      bullets: [
        "As questões são sorteadas a cada teste, então nenhuma rodada é igual.",
        "Sua pontuação é comparada a uma curva normal com média 100 e desvio 15.",
        "Suas respostas e resultados ficam no seu aparelho. Os anúncios são do Google AdMob, que coleta dados próprios.",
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
            explanation: "Os dois são animais. Rugir e viver na savana valem só para o leão, e ser doméstico, só para o cachorro.",
          },
          q2: {
            question: "O que têm em comum água e gelo?",
            options: ["São feitos da mesma substância", "Mantêm uma forma própria e fixa", "Escorrem quando são derramados", "São compostos de carbono"],
            explanation: "Gelo é água congelada: os dois são a mesma substância, em estados diferentes. Só o gelo tem forma fixa, só a água escorre, e nenhum dos dois tem carbono.",
          },
          q3: {
            question: "Qual a semelhança entre um livro e um jornal?",
            options: ["Ambos contêm informações", "Ambos saem todos os dias", "Ambos têm capa dura", "Ambos são escritos à mão"],
            explanation: "Os dois existem para passar informações a quem lê. Só o jornal sai todo dia, e jornal não tem capa dura.",
          },
          q4: {
            question: "O que têm em comum uma bicicleta e um carro?",
            options: ["São meios de transporte", "Precisam de combustível", "Têm quatro rodas", "São movidos a pedal"],
            explanation: "Os dois levam pessoas de um lugar a outro: são meios de transporte. A bicicleta não usa combustível nem tem quatro rodas, e o carro não anda a pedal.",
          },
          q5: {
            question: "Qual a semelhança entre o sol e uma lâmpada?",
            options: ["Ambos são fontes de luz", "Ambos são estrelas", "Ambos podem ser desligados", "Ambos usam eletricidade"],
            explanation: "Os dois iluminam: são fontes de luz. Só o sol é uma estrela, e só a lâmpada usa eletricidade e pode ser desligada.",
          },
          q6: {
            question: "O que têm em comum a memória humana e um computador?",
            options: ["Ambos armazenam informações", "Ambos são feitos de silício", "Ambos se cansam depois de muito uso", "Ambos são vendidos em lojas"],
            explanation: "Os dois guardam informações para usar depois. Só o computador é feito de silício e vendido em lojas.",
          },
          q7: {
            question: "Qual a semelhança entre ansiedade e medo?",
            options: ["Ambos são estados emocionais", "Ambos são doenças", "Ambos são escolhas conscientes", "Ambos são exclusivos dos humanos"],
            explanation: "Os dois são estados emocionais. O medo não é doença nem escolha consciente, e animais também sentem medo, então as outras alternativas não valem para os dois.",
          },
          q8: {
            question: "O que têm em comum música e pintura?",
            options: ["São formas de expressão artística", "Precisam de tela e pincel para existir", "São percebidas pelos ouvidos", "Dependem de instrumentos de sopro"],
            explanation: "As duas são formas de arte, maneiras de expressar ideias e sentimentos. Tela e pincel são coisas da pintura, só a música se percebe pelo ouvido, e nem toda música usa instrumentos de sopro.",
          },
          q9: {
            question: "Qual a semelhança entre sabedoria e experiência?",
            options: ["Ambas se adquirem com o tempo", "Ambas já nascem com a pessoa", "Ambas se aprendem só nos livros", "Ambas se perdem quando usadas"],
            explanation: "As duas vêm com o tempo, conforme vivemos e aprendemos. Ninguém nasce com elas, elas não vêm só dos livros e não se gastam com o uso.",
          },
          q10: {
            question: "O que têm em comum liberdade e responsabilidade?",
            options: ["São interdependentes", "Uma exclui a outra", "Têm exatamente o mesmo sentido", "Só se aplicam a adultos"],
            explanation: "Uma depende da outra: quem tem liberdade de escolher responde pelo que escolhe. Por isso uma não exclui a outra, e as duas não querem dizer a mesma coisa.",
          },
          q11: {
            question: "Qual a semelhança entre democracia e justiça?",
            options: ["Ambas visam ao bem comum", "Ambas têm dono", "Ambas surgiram no século XX", "Ambas dependem de um só governante"],
            explanation: "As duas buscam o bem de todos, e não o de uma pessoa só. Não têm dono, não dependem de um governante único e são ideias muito mais antigas que o século XX.",
          },
          q12: {
            question: "O que têm em comum intuição e razão?",
            options: ["São formas de conhecimento", "São órgãos do corpo humano", "Seguem passos lógicos explícitos", "Só funcionam ao dormir"],
            explanation: "As duas são maneiras de conhecer e de chegar a conclusões. Só a razão segue passos lógicos explícitos, e nenhuma das duas é órgão do corpo.",
          },
          q13: {
            question: "O que elogio e castigo têm em comum?",
            options: ["São formas de influenciar o comportamento", "Causam dor em quem os recebe", "Só podem ser dados por pais ou por professores", "Deixam a pessoa mais confiante"],
            explanation: "Os dois servem para mudar o comportamento de alguém: o elogio incentiva, o castigo desestimula. O elogio não causa dor, e o castigo não deixa ninguém mais confiante.",
          },
          q14: {
            question: "Qual a semelhança entre um eco e um espelho?",
            options: ["Ambos devolvem o que chega até eles", "Ambos são feitos de vidro polido", "Ambos só existem perto de montanhas", "Ambos produzem luz e som por conta própria"],
            explanation: "Os dois devolvem o que chega até eles: o eco devolve o som, e o espelho, a luz. O eco não é de vidro, e nenhum dos dois produz luz ou som por conta própria.",
          },
          q15: {
            question: "O que um vírus e um boato têm em comum?",
            options: ["Ambos podem passar de pessoa para pessoa", "Ambos podem ser vistos a olho nu por qualquer um", "Ambos são curados com antibióticos", "Ambos só circulam pela internet"],
            explanation: "Os dois podem passar de pessoa para pessoa. Vírus não se vê a olho nu, antibiótico não cura vírus nem boato, e boato também corre fora da internet.",
          },
          q16: {
            question: "Qual a semelhança entre uma ponte e um intérprete?",
            options: ["Ambos ligam dois lados que estariam separados", "Ambos são construídos com concreto, ferro e aço", "Ambos falam mais de uma língua", "Ambos cobram pedágio de quem passa por eles"],
            explanation: "Os dois ligam lados que ficariam separados: a ponte liga margens, e o intérprete, pessoas que falam línguas diferentes. Só o intérprete fala línguas, e só a ponte é de concreto e aço.",
          },
          q17: {
            question: "O que um mapa e uma bússola têm em comum?",
            options: ["Ambos ajudam a encontrar o caminho", "Ambos mostram os nomes das ruas", "Ambos têm uma agulha que aponta o norte", "Ambos precisam de bateria para funcionar"],
            explanation: "Os dois ajudam a se orientar e achar o caminho. Só o mapa mostra nomes de ruas, e só a bússola tem uma agulha que aponta o norte.",
          },
          q18: {
            question: "O que a lua e o sol têm em comum?",
            options: ["Ambos são corpos celestes", "Ambos são planetas", "Ambos emitem luz própria", "Ambos giram em torno da Terra"],
            explanation: "Os dois são corpos celestes, objetos do espaço. Nenhum é planeta, só o sol tem luz própria, e só a lua gira em torno da Terra.",
          },
          q19: {
            question: "O que uma guitarra e um piano têm em comum?",
            options: ["Ambos são instrumentos musicais", "Ambos se tocam soprando", "Ambos têm teclas pretas e brancas", "Ambos são tocados com arco"],
            explanation: "Os dois são instrumentos musicais. Nenhum é tocado soprando ou com arco, e só o piano tem teclas pretas e brancas.",
          },
          q20: {
            question: "O que uma escola e uma biblioteca têm em comum?",
            options: ["Ambas são lugares de aprendizado", "Ambas vendem livros ao público", "Ambas têm professores dando aula", "Ambas cobram ingresso na entrada"],
            explanation: "As duas são lugares de aprendizado. A biblioteca empresta livros em vez de vendê-los e não tem aulas, e a escola não vende livros ao público.",
          },
          q21: {
            question: "O que uma maçã e uma laranja têm em comum?",
            options: ["Ambas têm a mesma cor", "Ambas são frutas", "Ambas crescem debaixo da terra", "Ambas são amargas"],
            explanation: "As duas são frutas. Costumam ter cores diferentes, crescem em árvores e, em geral, não são amargas.",
          },
          q22: {
            question: "Qual a semelhança entre um martelo e um serrote?",
            options: ["Ambos cortam madeira", "Ambos têm uma lâmina", "Ambos são ferramentas", "Ambos são feitos de plástico"],
            explanation: "Os dois são ferramentas. Só o serrote corta madeira e tem lâmina, e os dois costumam ser de metal e madeira, não de plástico.",
          },
          q23: {
            question: "O que uma camisa e uma calça têm em comum?",
            options: ["Ambas são peças de roupa", "Ambas têm bolsos", "Ambas cobrem as pernas", "Ambas são de couro"],
            explanation: "As duas são peças de roupa. Só a calça cobre as pernas, e nem toda camisa ou calça tem bolso.",
          },
          q24: {
            question: "Qual a semelhança entre leite e suco?",
            options: ["Ambos contêm cafeína", "Ambos vêm de frutas", "Ambos são doces", "Ambos são bebidas"],
            explanation: "Os dois são bebidas. O leite não vem de fruta, nenhum dos dois tem cafeína, e nem todo suco é doce, como o de limão.",
          },
          q25: {
            question: "O que uma colher e um garfo têm em comum?",
            options: ["Ambos servem para cortar", "Ambos são talheres", "Ambos são afiados", "Ambos são de madeira"],
            explanation: "Os dois são talheres, usados para comer. Nenhum dos dois é afiado nem serve para cortar: esse é o papel da faca.",
          },
          q26: {
            question: "Qual a semelhança entre segunda-feira e sexta-feira?",
            options: ["Ambas são dias de fim de semana", "Ambas vêm logo depois do domingo", "Ambas são feriados", "Ambas são dias úteis"],
            explanation: "As duas são dias úteis, de trabalho e de aula. Nenhuma é fim de semana, e só a segunda vem logo depois do domingo.",
          },
          q27: {
            question: "O que o olho e o ouvido têm em comum?",
            options: ["Ambos captam os sons do ambiente", "Ambos são ossos do crânio", "Ambos são órgãos dos sentidos", "Ambos produzem lágrimas"],
            explanation: "Os dois são órgãos dos sentidos: o olho capta a luz, e o ouvido, os sons. Só o ouvido capta sons, só os olhos têm lágrimas, e nenhum dos dois é osso.",
          },
          q28: {
            question: "Qual a semelhança entre um relógio e um calendário?",
            options: ["Ambos mostram os doze meses do ano", "Ambos servem para marcar a passagem do tempo", "Ambos têm ponteiros que giram em volta do mostrador", "Ambos mostram a temperatura do ambiente"],
            explanation: "Os dois servem para acompanhar a passagem do tempo: o relógio marca as horas, e o calendário, os dias e os meses. Só o calendário mostra os meses, e calendário não tem ponteiros.",
          },
          q29: {
            question: "O que uma semente e um ovo têm em comum?",
            options: ["Ambos têm gema e clara por dentro", "Ambos precisam ser enterrados na terra para brotar", "Ambos vêm de plantas que dão flores", "Ambos dão origem a um novo ser vivo"],
            explanation: "Dos dois nasce um novo ser vivo: da semente, uma planta, e do ovo, um animal. Só o ovo tem gema e clara, e só a semente brota da terra.",
          },
          q30: {
            question: "Qual a semelhança entre um termômetro e uma régua?",
            options: ["Ambos são instrumentos de medição", "Ambos servem para traçar linhas retas", "Ambos medem o peso de um objeto", "Ambos medem a febre"],
            explanation: "Os dois são instrumentos de medição: o termômetro mede a temperatura, e a régua, o comprimento. Nenhum dos dois mede peso, e só a régua traça linhas retas.",
          },
        },
        vocabulary: {
          q1: {
            question: 'O que significa a palavra "resiliente"?',
            options: ["Que resiste a qualquer mudança", "Que se recupera das adversidades", "Que fala pouco e observa muito", "Que evita o conflito a todo custo"],
            explanation: "Resiliente é quem se recupera das dificuldades e volta a ficar bem depois delas. Não é resistir a toda mudança: o resiliente se adapta.",
          },
          q2: {
            question: 'Qual o significado de "pragmático"?',
            options: ["Que segue as regras à risca", "Que pensa muito antes de agir", "Que age de modo prático e objetivo", "Que muda de humor com facilidade"],
            explanation: "Pragmático é quem age de modo prático, de olho no resultado. Seguir regras à risca ou pensar muito antes de agir são outras coisas.",
          },
          q3: {
            question: 'O que significa a palavra "empático"?',
            options: ["Que concorda com tudo o que ouve", "Que organiza bem o próprio tempo", "Que entende o que os outros sentem", "Que conversa com qualquer um com facilidade"],
            explanation: "Empático é quem entende o que os outros sentem, como se estivesse no lugar deles. Concordar com tudo ou conversar com facilidade não é o mesmo.",
          },
          q4: {
            question: 'Qual o significado de "perspicaz"?',
            options: ["Que fala de forma clara e direta", "Que decora tudo com facilidade", "Que se preocupa demais com o futuro", "Que percebe as coisas rapidamente"],
            explanation: "Perspicaz é quem percebe as coisas rápido, inclusive o que não está óbvio. Não tem a ver com falar claro nem com decorar.",
          },
          q5: {
            question: 'O que significa a palavra "altruísta"?',
            options: ["Que só pensa no próprio interesse", "Que gosta de estar sempre acompanhado", "Que se preocupa com o bem dos outros", "Que planeja tudo com antecedência"],
            explanation: "Altruísta é quem se preocupa com o bem dos outros. Pensar só no próprio interesse é o contrário: ser egoísta.",
          },
          q6: {
            question: 'Qual o significado de "paradoxal"?',
            options: ["Que serve de exemplo a seguir", "Que parece contradizer a si mesmo", "Que acontece de forma repentina", "Que foi copiado de outra obra"],
            explanation: "Paradoxal é o que parece contradizer a si mesmo, como dizer que menos é mais. Não tem a ver com servir de exemplo, acontecer de repente ou ser cópia.",
          },
          q7: {
            question: 'O que significa a palavra "efêmero"?',
            options: ["Que nunca chega ao fim", "Que dura pouco tempo", "Que volta de tempos em tempos", "Que custa muito caro"],
            explanation: "Efêmero é o que dura pouco tempo, como uma bolha de sabão. O que nunca chega ao fim é eterno, o contrário.",
          },
          q8: {
            question: 'Qual o significado de "dicotomia"?',
            options: ["Conversa entre duas pessoas", "Divisão em duas partes", "Repetição de palavras", "Mistura de conceitos"],
            explanation: "Dicotomia é a divisão em duas partes, em geral opostas, como corpo e mente. A palavra vem do grego: dico-, em dois, e -tomia, corte.",
          },
          q9: {
            question: 'O que significa a palavra "ubíquo"?',
            options: ["Que muda de lugar com frequência", "Que não tem forma definida", "Que está presente em toda parte", "Que existe há muito tempo"],
            explanation: "Ubíquo é o que está presente em toda parte. Mudar de lugar com frequência não é o mesmo que estar em todos os lugares.",
          },
          q10: {
            question: 'Qual o significado de "paradigma"?',
            options: ["Afirmação contraditória", "Modelo a ser seguido", "Discurso de abertura", "Doença contagiosa"],
            explanation: "Paradigma é um modelo, um padrão a ser seguido. A afirmação contraditória é um paradoxo, palavra parecida mas de outro sentido.",
          },
          q11: {
            question: 'O que significa a palavra "axioma"?',
            options: ["Afirmação que ainda precisa de prova", "Verdade evidente por si mesma", "Ponto mais alto de uma montanha", "Figura de linguagem exagerada"],
            explanation: "Axioma é uma verdade tão evidente que se aceita sem prova e serve de ponto de partida. A afirmação que ainda precisa de prova é uma hipótese.",
          },
          q12: {
            question: 'Qual o significado de "idiossincrasia"?',
            options: ["Palavra que só existe em uma língua", "Conjunto de regras de um jogo", "Traço peculiar de um indivíduo", "Crença compartilhada por um povo"],
            explanation: "Idiossincrasia é o jeito de ser próprio e peculiar de alguém, seus traços ou sua forma de reagir. Uma crença, mesmo que compartilhada por um povo, não é um traço de caráter, e regras de jogo não têm nada a ver.",
          },
          q13: {
            question: "O que significa 'tenaz'?",
            options: ["Que se irrita com facilidade", "Que insiste até conseguir", "Que faz amigos com facilidade", "Que muda de opinião a toda hora"],
            explanation: "Tenaz é quem não desiste e insiste até conseguir. Mudar de opinião a toda hora é justamente o contrário.",
          },
          q14: {
            question: "O que significa 'meticuloso'?",
            options: ["Que faz tudo de qualquer jeito", "Que cuida de cada detalhe", "Que termina tudo com rapidez", "Que gosta de dar ordens"],
            explanation: "Meticuloso é quem cuida de cada detalhe. Fazer tudo de qualquer jeito é o contrário.",
          },
          q15: {
            question: "O que significa 'veemente'?",
            options: ["Que se irrita por qualquer motivo", "Que se expressa com força e intensidade", "Que fala sempre de forma calma e pausada", "Que tem pressa em tudo o que faz"],
            explanation: "Veemente é quem se expressa com força e intensidade, como num protesto veemente. Não quer dizer irritado: dá para defender algo com veemência sem raiva.",
          },
          q16: {
            question: "O que significa 'prolífico'?",
            options: ["Que produz em grande quantidade", "Que fala por muito tempo", "Que vive longe da cidade", "Que ganha dinheiro com facilidade"],
            explanation: "Prolífico é quem produz muito, como um autor que escreve muitos livros. Não tem a ver com falar muito nem com ganhar dinheiro.",
          },
          q17: {
            question: "O que significa 'antagônico'?",
            options: ["Que está em oposição a algo", "Que é o personagem principal", "Que vem de tempos antigos", "Que foi feito à mão"],
            explanation: "Antagônico é o que está em oposição a algo, como interesses antagônicos. O personagem principal é o protagonista; o antagonista é quem se opõe a ele.",
          },
          q18: {
            question: 'O que significa "resignado"?',
            options: ["Que aceita a situação sem lutar", "Que se mantém calmo diante de tudo", "Que foi nomeado para um cargo", "Que escreve com a mão esquerda"],
            explanation: "Resignado é quem aceita uma situação ruim sem lutar contra ela. Manter a calma diante de tudo é ser sereno, e ser nomeado para um cargo é ser designado.",
          },
          q19: {
            question: 'O que significa "indócil"?',
            options: ["Que não se deixa domar nem controlar", "Que nasceu e cresceu em outro país", "Que fica doente com frequência", "Que não suporta ficar sozinho em casa"],
            explanation: "Indócil é o contrário de dócil: quem não se deixa domar nem controlar. O prefixo in- nega a palavra dócil.",
          },
          q20: {
            question: 'O que significa "esotérico"?',
            options: ["Que só é compreendido por poucos", "Que vem de um país estrangeiro", "Que provoca medo nas pessoas", "Que foi escrito há muitos séculos"],
            explanation: "Esotérico é o que só um grupo pequeno, de iniciados, entende. Vir de outro país é ser estrangeiro, e dar medo é ser assustador.",
          },
          q21: {
            question: 'O que significa a palavra "generoso"?',
            options: ["Que gasta sem pensar no amanhã", "Que dá e ajuda de boa vontade", "Que conversa e sorri com todo mundo", "Que gosta de receber presentes"],
            explanation: "Generoso é quem dá e ajuda de boa vontade. Gastar sem pensar no amanhã é ser esbanjador, e gostar de receber presentes não é dar.",
          },
          q22: {
            question: 'Qual o significado de "veloz"?',
            options: ["Lento", "Pesado", "Rápido", "Forte"],
            explanation: "Veloz quer dizer rápido, como na palavra velocidade. Lento é o contrário.",
          },
          q23: {
            question: 'O que significa a palavra "sincero"?',
            options: ["Que confia em todo mundo", "Que é bem-educado", "Que fala mais do que escuta", "Que fala a verdade"],
            explanation: "Sincero é quem fala a verdade, sem fingir. Confiar em todos ou ser educado não é a mesma coisa.",
          },
          q24: {
            question: 'Qual o significado de "enorme"?',
            options: ["Muito grande", "Muito pequeno", "Muito leve", "Muito antigo"],
            explanation: "Enorme quer dizer muito grande. Muito pequeno é o contrário.",
          },
          q25: {
            question: 'O que significa a palavra "corajoso"?',
            options: ["Que gosta de aventuras e viagens", "Que enfrenta o perigo", "Que fala alto demais", "Que se atrapalha com facilidade"],
            explanation: "Corajoso é quem enfrenta o perigo, mesmo com medo. Gostar de aventura ou falar alto não é o mesmo que ter coragem.",
          },
          q26: {
            question: 'Qual o significado de "frágil"?',
            options: ["Que é feito de vidro", "Que pesa mais do que parece", "Que se quebra facilmente", "Que custa pouco dinheiro"],
            explanation: "Frágil é o que se quebra facilmente. O vidro é frágil, mas a palavra vale para qualquer material que se quebra fácil.",
          },
          q27: {
            question: 'O que significa a palavra "raro"?',
            options: ["Famoso", "Valioso", "Antigo", "Incomum"],
            explanation: "Raro é o que é incomum, que aparece pouco. Uma coisa rara pode até ser valiosa, mas não é isso que a palavra quer dizer.",
          },
          q28: {
            question: 'Qual o significado de "humilde"?',
            options: ["Que obedece sem questionar nada", "Que não se acha superior aos outros", "Que tem vergonha de falar em público", "Que evita qualquer tipo de esforço"],
            explanation: "Humilde é quem não se acha superior aos outros. Obedecer sem questionar e ter vergonha de falar em público são outras coisas.",
          },
          q29: {
            question: 'O que significa a palavra "cauteloso"?',
            options: ["Que tem medo de quase tudo", "Que planeja cada detalhe com antecedência", "Que age com cuidado e evita riscos", "Que demora e adia tudo o que pode"],
            explanation: "Cauteloso é quem age com cuidado para evitar riscos. Ter medo de tudo já é exagero, e adiar as coisas é outra coisa: é procrastinar.",
          },
          q30: {
            question: 'Qual o significado de "ingênuo"?',
            options: ["Que é bondoso com todo mundo", "Que acredita em tudo com facilidade", "Que resolve qualquer problema com esperteza", "Que trata os outros com grosseria"],
            explanation: "Ingênuo é quem acredita em tudo com facilidade, sem desconfiar. Ser bondoso com todos não é a mesma coisa.",
          },
          q31: {
            question: 'O que significa a palavra "cético"?',
            options: ["Que duvida e exige provas", "Que critica tudo o que vê pela frente", "Que espera o melhor e confia no futuro", "Que nunca muda de ideia"],
            explanation: "Cético é quem duvida e só acredita diante de provas. Criticar tudo é ser crítico, e esperar o melhor é ser otimista.",
          },
          q32: {
            question: 'Qual o significado de "ambíguo"?',
            options: ["Que usa palavras difíceis de entender", "Que afirma algo que não é verdade", "Que se estende mais do que o necessário", "Que pode ter mais de um sentido"],
            explanation: "Ambíguo é o que pode ter mais de um sentido, como uma frase que se entende de dois jeitos. Usar palavras difíceis ou se estender demais são outros problemas.",
          },
          q33: {
            question: 'O que significa a palavra "obsoleto"?',
            options: ["Moderno", "Quebrado", "Ultrapassado", "Caríssimo"],
            explanation: "Obsoleto é o que ficou ultrapassado e caiu em desuso, como a máquina de escrever. Moderno é o contrário.",
          },
          q34: {
            question: 'Qual o significado de "conciso"?',
            options: ["Simples e fácil de ler", "Confuso e difícil de acompanhar", "Formal e cheio de cerimônia", "Breve e direto ao ponto"],
            explanation: "Conciso é o que é breve e vai direto ao ponto. Um texto pode ser simples e ainda assim longo, mas o conciso é sempre curto.",
          },
          q35: {
            question: 'O que significa a palavra "hostil"?',
            options: ["Amigável", "Agressivo", "Indiferente", "Tímido"],
            explanation: "Hostil é quem age de forma agressiva, como um inimigo. Amigável é o contrário.",
          },
          q36: {
            question: 'Qual o significado de "árduo"?',
            options: ["Fácil", "Demorado", "Difícil", "Perigoso"],
            explanation: "Árduo é o que é difícil e exige esforço, como um trabalho árduo. Demorado não é o mesmo: uma tarefa pode ser longa e fácil.",
          },
          q37: {
            question: 'O que significa a palavra "sereno"?',
            options: ["Tranquilo", "Agitado", "Triste", "Barulhento"],
            explanation: "Sereno é quem está tranquilo e calmo. Agitado é o contrário.",
          },
          q38: {
            question: 'O que significa a palavra "nocivo"?',
            options: ["Prejudicial", "Barulhento", "Amargo", "Inútil"],
            explanation: "Nocivo é o que faz mal, que prejudica, como o cigarro para a saúde. Não tem a ver com barulho, gosto ou utilidade.",
          },
        },
        matrix: {
          q1: {
            question: "Qual número completa a sequência: 1, 3, 6, 11, 18, 29, __?",
            options: ["40", "42", "39", "47"],
            explanation: "As diferenças entre os números são os primos: +2, +3, +5, +7, +11. A próxima é +13, e 29 + 13 = 42.",
          },
          q2: {
            question: "Complete a sequência: 3, 6, 12, 24, __",
            options: ["30", "36", "42", "48"],
            explanation: "Cada número é o dobro do anterior. 24 × 2 = 48.",
          },
          q3: {
            question: "Complete a sequência: 1, 3, 6, 10, __",
            options: ["13", "15", "16", "18"],
            explanation: "A cada passo soma-se um a mais: +2, +3, +4. Agora vem +5, e 10 + 5 = 15.",
          },
          q4: {
            question: "Qual número completa o padrão: 2, 6, 3, 9, 6, 18, __?",
            options: ["12", "9", "15", "21"],
            explanation: "As operações se alternam: ×3, −3, ×3, −3, ×3. Agora vem −3, e 18 − 3 = 15.",
          },
          q5: {
            question: "Complete a sequência: 2, 6, 12, 20, __",
            options: ["26", "28", "30", "32"],
            explanation: "As diferenças crescem de 2 em 2: +4, +6, +8. Agora vem +10, e 20 + 10 = 30.",
          },
          q6: {
            question: "Qual número completa o padrão: 1, 4, 13, 40, __?",
            options: ["80", "120", "121", "160"],
            explanation: "Cada número é o anterior vezes 3, mais 1: 1 × 3 + 1 = 4, 4 × 3 + 1 = 13. Então 40 × 3 + 1 = 121.",
          },
          q7: {
            question: "Complete a sequência: 5, 10, 20, 35, __",
            options: ["45", "50", "55", "60"],
            explanation: "As diferenças crescem de 5 em 5: +5, +10, +15. Agora vem +20, e 35 + 20 = 55.",
          },
          q8: {
            question: "Complete a sequência: 1, 1, 2, 4, 7, 13, __",
            options: ["20", "22", "24", "26"],
            explanation: "Do quarto número em diante, cada um é a soma dos três anteriores: 1 + 2 + 4 = 7, 2 + 4 + 7 = 13. Então 4 + 7 + 13 = 24.",
          },
          q9: {
            question: "Complete a sequência: 1, 8, 27, 64, __",
            options: ["96", "100", "128", "125"],
            explanation: "São os cubos: 1 × 1 × 1, 2 × 2 × 2, 3 × 3 × 3, 4 × 4 × 4. O próximo é 5 × 5 × 5 = 125.",
          },
          q10: {
            question: "Complete: 13, 21, 34, 55, __",
            options: ["76", "84", "89", "91"],
            explanation: "Cada número é a soma dos dois anteriores: 13 + 21 = 34, 21 + 34 = 55. Então 34 + 55 = 89.",
          },
          q11: {
            question: "Qual número completa a sequência: 3, 4, 8, 17, 33, __?",
            options: ["49", "58", "66", "54"],
            explanation: "As diferenças são os quadrados: +1, +4, +9, +16. Agora vem +25, e 33 + 25 = 58.",
          },
          q12: {
            question: "Complete a sequência: 8, 11, 15, 20, 26, __",
            options: ["31", "32", "33", "35"],
            explanation: "As diferenças crescem de 1 em 1: +3, +4, +5, +6. Agora vem +7, e 26 + 7 = 33.",
          },
          q13: {
            question: "Complete a sequência: 1, 4, 16, 64, __",
            options: ["256", "128", "192", "320"],
            explanation: "Cada número é o anterior vezes 4. 64 × 4 = 256.",
          },
          q14: {
            question: "Qual número completa o padrão: 2, 5, 10, 17, 26, __?",
            options: ["35", "36", "37", "39"],
            explanation: "Cada número é um quadrado mais 1: 1 + 1, 4 + 1, 9 + 1, 16 + 1, 25 + 1. O próximo é 36 + 1 = 37.",
          },
          q15: {
            question: "Complete a sequência: 3, 6, 9, 12, __",
            options: ["15", "18", "21", "24"],
            explanation: "A cada passo soma-se 3. 12 + 3 = 15.",
          },
          q16: {
            question: "Qual número completa o padrão: 1, 1, 2, 3, 5, __?",
            options: ["8", "7", "9", "6"],
            explanation: "Cada número é a soma dos dois anteriores: 1 + 1 = 2, 1 + 2 = 3, 2 + 3 = 5. Então 3 + 5 = 8.",
          },
          q17: {
            question: "Complete a sequência: 2, 4, 8, 16, __",
            options: ["32", "20", "24", "40"],
            explanation: "Cada número é o dobro do anterior. 16 × 2 = 32.",
          },
          q18: {
            question: "Complete a sequência: 1, 2, 3, 4, __",
            options: ["5", "6", "7", "8"],
            explanation: "A cada passo soma-se 1. 4 + 1 = 5.",
          },
          q19: {
            question: "Complete a sequência: 4, 8, 12, 16, __",
            options: ["20", "24", "18", "32"],
            explanation: "A cada passo soma-se 4. 16 + 4 = 20.",
          },
          q20: {
            question: "Qual número completa a sequência: 2, 5, 8, 11, __?",
            options: ["14", "12", "13", "15"],
            explanation: "A cada passo soma-se 3. 11 + 3 = 14.",
          },
          q21: {
            question: "Complete a sequência: 30, 25, 20, 15, __",
            options: ["5", "10", "12", "14"],
            explanation: "A cada passo tira-se 5. 15 − 5 = 10.",
          },
          q22: {
            question: "Qual número completa a sequência: 80, 40, 20, 10, __?",
            options: ["0", "2", "5", "8"],
            explanation: "Cada número é a metade do anterior. 10 ÷ 2 = 5.",
          },
          q23: {
            question: "Complete a sequência: 1, 10, 100, 1000, __",
            options: ["1900", "2000", "11000", "10000"],
            explanation: "Cada número é o anterior vezes 10. 1000 × 10 = 10000.",
          },
          q24: {
            question: "Qual número completa a sequência: 1, 3, 5, 7, 9, __?",
            options: ["11", "10", "12", "13"],
            explanation: "São os números ímpares: a cada passo soma-se 2. 9 + 2 = 11.",
          },
          q25: {
            question: "Complete a sequência: 2, 7, 2, 7, 2, __",
            options: ["2", "5", "7", "9"],
            explanation: "Os números 2 e 7 se revezam. Depois de um 2 vem um 7.",
          },
          q26: {
            question: "Qual número completa a sequência: 1, 1, 2, 2, 3, 3, 4, __?",
            options: ["3", "4", "5", "6"],
            explanation: "Cada número aparece duas vezes seguidas. O 4 apareceu uma vez só, então vem outro 4.",
          },
          q27: {
            question: "Complete a sequência: 7, 14, 21, 28, __",
            options: ["35", "30", "32", "42"],
            explanation: "A cada passo soma-se 7, como na tabuada do 7. 28 + 7 = 35.",
          },
          q28: {
            question: "Qual número completa a sequência: 2, 6, 18, 54, __?",
            options: ["108", "144", "150", "162"],
            explanation: "Cada número é o anterior vezes 3. 54 × 3 = 162.",
          },
          q29: {
            question: "Complete a sequência: 3, 5, 10, 12, 24, __",
            options: ["26", "28", "36", "48"],
            explanation: "As operações se alternam: +2, ×2, +2, ×2. Agora vem +2, e 24 + 2 = 26.",
          },
          q30: {
            question: "Qual número completa a sequência: 2, 50, 4, 40, 6, 30, 8, __?",
            options: ["10", "20", "25", "28"],
            explanation: "São duas sequências intercaladas: 2, 4, 6, 8 sobe de 2 em 2, e 50, 40, 30 desce de 10 em 10. A vez é da segunda, então 30 − 10 = 20.",
          },
          q31: {
            question: "Complete a sequência: 50, 49, 47, 44, 40, __",
            options: ["30", "34", "35", "36"],
            explanation: "A cada passo tira-se um a mais: −1, −2, −3, −4. Agora vem −5, e 40 − 5 = 35.",
          },
          q32: {
            question: "Qual número completa a sequência: 1, 2, 6, 24, __?",
            options: ["48", "72", "96", "120"],
            explanation: "A cada passo, o multiplicador aumenta 1: ×2, ×3, ×4. Agora vem ×5, e 24 × 5 = 120.",
          },
          q33: {
            question: "Complete a sequência: 2, 3, 5, 7, 11, 13, __",
            options: ["14", "15", "16", "17"],
            explanation: "São os números primos, que só são divisíveis por 1 e por eles mesmos. Depois do 13, o próximo primo é 17.",
          },
          q34: {
            question: "Qual número completa a sequência: 1, 3, 7, 15, 31, __?",
            options: ["63", "62", "64", "47"],
            explanation: "Cada número é o dobro do anterior, mais 1: 1 × 2 + 1 = 3, 3 × 2 + 1 = 7. Então 31 × 2 + 1 = 63.",
          },
          q35: {
            question: "Complete a sequência: 5, 9, 8, 12, 11, 15, __",
            options: ["12", "13", "14", "16"],
            explanation: "As operações se alternam: +4, −1, +4, −1, +4. Agora vem −1, e 15 − 1 = 14.",
          },
          q36: {
            question: "Qual número completa a sequência: 4, 9, 25, 49, 121, __?",
            options: ["144", "169", "196", "225"],
            explanation: "São os quadrados dos números primos: 2², 3², 5², 7², 11². O próximo primo é 13, e 13² = 169.",
          },
        },
        comprehension: {
          q1: {
            question: "Por que é importante lavar as mãos antes de comer?",
            options: ["Para não levar à boca os germes das mãos", "Para demonstrar respeito por quem preparou a comida", "Para tirar das mãos o cheiro de tempero", "Para manter a pele das mãos macia e bonita"],
            explanation: "As mãos pegam germes de tudo o que tocam, e eles chegam à boca junto com a comida. Lavá-las antes de comer ajuda a evitar doenças.",
          },
          q2: {
            question: "Por que devemos economizar água?",
            options: ["Porque a água parada nos canos se estraga", "Porque a água própria para consumo é limitada", "Para que a água das torneiras saia com mais pressão", "Porque a água que usamos nunca mais volta à natureza"],
            explanation: "A água própria para beber é limitada e precisa dar para todos. A água usada volta à natureza pelo ciclo da água, mas não volta pronta para o consumo.",
          },
          q3: {
            question: "Por que é importante estudar?",
            options: ["Para aprender e ampliar nossas capacidades", "Para que as escolas não fiquem sem alunos", "Para manter a mente ocupada e longe de problemas", "Para provar aos outros que somos capazes"],
            explanation: "Estudar serve para aprender e ganhar capacidades novas, que valem para a vida toda. Ocupar a mente ou provar algo aos outros não é o objetivo.",
          },
          q4: {
            question: "Por que devemos respeitar as leis?",
            options: ["Para haver ordem e segurança na vida em sociedade", "Porque as leis sempre refletem o que é justo", "Porque quem escreveu as leis sabe mais do que nós", "Para preservar a tradição jurídica do nosso país"],
            explanation: "As leis organizam a convivência: com regras que valem para todos, há ordem e segurança. Isso vale mesmo que nem toda lei seja justa.",
          },
          q5: {
            question: "Por que é importante fazer exercícios físicos?",
            options: ["Para manter o corpo e a mente saudáveis", "Para poder comer de tudo sem engordar", "Para cansar o corpo e dormir mais cedo à noite", "Para ficar com a aparência que a moda valoriza"],
            explanation: "O exercício faz bem ao corpo e à mente: fortalece o coração e os músculos e melhora o humor. Comer sem engordar ou seguir a moda não é o objetivo.",
          },
          q6: {
            question: "Por que devemos preservar o meio ambiente?",
            options: ["Para que as cidades parem de crescer e de se espalhar", "Porque dependemos dele para viver, hoje e no futuro", "Para que o país tenha uma boa imagem no exterior", "Para que o clima do planeta volte a ser como era antes"],
            explanation: "É do meio ambiente que tiramos a água, o ar e a comida de que precisamos para viver, hoje e no futuro. Os outros motivos são secundários ou não são resultados que a preservação traz.",
          },
          q7: {
            question: "Por que é importante dormir bem?",
            options: ["Para o corpo e a mente se recuperarem do cansaço", "Para gastar menos energia elétrica durante a noite", "Para sonhar e entender o que o inconsciente quer dizer", "Para não incomodar quem divide a casa conosco"],
            explanation: "No sono, o corpo e a mente se recuperam do cansaço do dia. Sem ele, a atenção, a memória e a saúde pioram.",
          },
          q8: {
            question: "Por que devemos respeitar as diferenças entre as pessoas?",
            options: ["Porque ninguém vale menos por ser diferente de nós", "Porque quem é diferente de nós costuma ter razão", "Porque as diferenças desaparecem quando são respeitadas", "Para não sermos acusados de preconceito"],
            explanation: "Ser diferente não faz ninguém valer menos: todos merecem o mesmo respeito. Ser diferente não dá razão a ninguém, e as diferenças não somem por serem respeitadas.",
          },
          q9: {
            question: "Por que é importante desenvolver pensamento crítico?",
            options: ["Para avaliar uma informação antes de aceitá-la", "Para ter sempre uma opinião diferente da maioria", "Para memorizar mais conteúdo em menos tempo", "Para defender nossas opiniões sem precisar mudá-las"],
            explanation: "Pensar criticamente é avaliar uma informação, de onde ela vem e se faz sentido, antes de aceitá-la. Isso inclui mudar de opinião diante de boas razões.",
          },
          q10: {
            question: "Por que a diversidade cultural é importante?",
            options: ["Porque garante que as tradições nunca mudem com o tempo", "Porque culturas diferentes geram ideias e soluções novas", "Porque facilita a venda de produtos em outros países", "Porque povos de culturas diferentes nunca entram em conflito"],
            explanation: "Culturas diferentes enxergam os problemas de jeitos diferentes, e essa mistura gera ideias e soluções novas. A diversidade não congela as tradições nem impede conflitos.",
          },
          q11: {
            question: "Por que é importante desenvolver empatia?",
            options: ["Para entender o que o outro sente e tratá-lo melhor", "Para convencer as pessoas com mais facilidade", "Para carregar os problemas dos outros como se fossem nossos", "Para ser lembrado como alguém gentil e agradável"],
            explanation: "Com empatia, entendemos o que o outro sente e podemos tratá-lo melhor. Empatia não é carregar os problemas dos outros nem uma técnica para convencer.",
          },
          q12: {
            question: "Por que a educação é fundamental para a sociedade?",
            options: ["Porque ocupa as crianças enquanto os pais trabalham", "Porque forma pessoas que pensam e melhoram a sociedade", "Porque sem diplomas as empresas não saberiam quem contratar", "Porque assim o país sobe nos rankings internacionais"],
            explanation: "A educação forma pessoas capazes de pensar por si e de melhorar a sociedade em que vivem. Os outros motivos são secundários.",
          },
          q13: {
            question: "Por que devemos reciclar o lixo?",
            options: ["Para que menos lixo vá parar nos aterros e nos rios", "Para que o lixo da casa pare de cheirar mal", "Para que a prefeitura cobre uma taxa de lixo menor", "Para dar o exemplo de consciência ambiental aos vizinhos"],
            explanation: "Na reciclagem o material volta a ser usado, então menos lixo acaba em aterros e rios, poluindo o ambiente. Os outros efeitos não são o motivo.",
          },
          q14: {
            question: "Por que o sono é importante?",
            options: ["Porque o corpo se repara e a memória se fixa no sono", "Porque a noite é escura demais para fazer qualquer coisa", "Para que os dias não pareçam tão longos", "Porque passamos cerca de um terço da vida dormindo"],
            explanation: "Durante o sono, o corpo se repara e o cérebro fixa o que aprendemos. Passarmos um terço da vida dormindo é um fato, mas não explica por que o sono importa.",
          },
          q15: {
            question: "Por que é importante economizar água?",
            options: ["Para que não falte água nos períodos de seca", "Porque a água da torneira custa mais a cada ano", "Para que o nível do mar não continue subindo", "Para que as chuvas voltem a cair com regularidade"],
            explanation: "Economizar hoje ajuda a ter água nos períodos de seca, quando ela falta. Economizar não muda o nível do mar nem faz chover.",
          },
          q16: {
            question: "Por que devemos praticar exercícios físicos?",
            options: ["Para fortalecer o coração, os músculos e os ossos", "Para ter um motivo para sair de casa no fim de semana", "Para que o médico não nos chame a atenção na consulta", "Para ganhar medalhas e troféus em competições"],
            explanation: "O exercício fortalece o coração, os músculos e os ossos, o que protege a saúde. Medalhas ou passeios podem vir junto, mas não são o motivo.",
          },
          q17: {
            question: "Por que os insetos são importantes para o meio ambiente?",
            options: ["Porque polinizam plantas e são comida de muitos animais", "Porque regulam a temperatura e o regime de chuvas", "Porque afastam animais maiores das plantações", "Porque servem de modelo para a engenharia e para a robótica"],
            explanation: "Os insetos polinizam muitas plantas, inclusive as que nos dão alimento, e servem de comida para muitos animais. Sem eles, muitas plantas não dariam fruto e muitos animais ficariam sem comida.",
          },
          q18: {
            question: "Por que as plantas precisam de luz solar?",
            options: ["Porque usam a luz para fabricar o próprio alimento", "Para se aquecerem e não congelarem nas noites frias", "Para absorverem pelas folhas a água de que precisam", "Para que as flores ganhem cores mais vivas"],
            explanation: "As plantas usam a luz do sol para fabricar o próprio alimento, na fotossíntese. Já a água, elas absorvem principalmente pelas raízes.",
          },
          q19: {
            question: "Por que devemos separar o lixo reciclável?",
            options: ["Para que esses materiais possam ser reaproveitados", "Para que o caminhão de lixo passe com menos frequência", "Para que as sacolas de lixo fiquem mais leves", "Para que a prefeitura saiba quanto cada casa consome"],
            explanation: "Separado, o material reciclável não se mistura com o lixo comum e pode ser reaproveitado. Misturado, ele se suja e acaba no aterro.",
          },
          q20: {
            question: "Por que é importante respeitar as diferenças entre as pessoas?",
            options: ["Para que pessoas diferentes consigam conviver em paz", "Para que todos acabem pensando da mesma forma", "Para parecer uma pessoa moderna e bem informada", "Porque discordar de alguém é sempre falta de educação"],
            explanation: "Respeitar as diferenças permite que pessoas que pensam e vivem de jeitos diferentes convivam em paz. Respeitar não é fazer todos pensarem igual.",
          },
          q21: {
            question: "Por que devemos olhar para os dois lados antes de atravessar a rua?",
            options: ["Porque é uma regra", "Para ver se vem algum veículo", "Para dar o exemplo a quem está por perto", "Para escolher o melhor ponto para atravessar"],
            explanation: "Olhamos para os dois lados para ver se vem algum carro, moto ou bicicleta e não sermos atropelados. A regra existe por causa disso.",
          },
          q22: {
            question: "Por que guardamos alimentos perecíveis na geladeira?",
            options: ["Para ficarem com mais sabor", "Para ocuparem menos espaço na cozinha", "Para demorarem mais a estragar", "Porque é o costume na maioria das casas"],
            explanation: "O frio deixa mais lento o crescimento dos micróbios que estragam a comida, então ela dura mais. A geladeira não melhora o sabor nem economiza espaço.",
          },
          q23: {
            question: "Por que é útil fazer uma lista antes de ir ao mercado?",
            options: ["Para não esquecer o que precisa comprar", "Para ganhar desconto no caixa por levar a lista", "Para o mercado repor os produtos que estão faltando", "Para que o mercado entregue a compra em casa"],
            explanation: "Com a lista, você não esquece o que precisa comprar e não precisa voltar ao mercado. O mercado não dá desconto nem repõe produtos por causa da sua lista.",
          },
          q24: {
            question: "Por que usamos cinto de segurança no carro?",
            options: ["Para poder dirigir com mais velocidade", "Porque o carro não liga sem o cinto afivelado", "Porque o banco fica mais confortável", "Para reduzir ferimentos em caso de acidente"],
            explanation: "Numa batida, o cinto segura o corpo no banco e reduz os ferimentos. Ele não serve para correr mais, e o carro liga sem ele.",
          },
          q25: {
            question: "Por que é importante chegar no horário a um compromisso?",
            options: ["Para parecer uma pessoa importante", "Para respeitar o tempo das outras pessoas", "Para poder ir embora mais cedo do compromisso", "Porque o relógio determina o que fazemos"],
            explanation: "Chegar no horário mostra respeito por quem está esperando. Quando nos atrasamos, os outros perdem tempo por nossa causa.",
          },
          q26: {
            question: "Por que vale a pena guardar o comprovante de uma compra?",
            options: ["Para guardar como lembrança da compra", "Porque a loja exige que todo cliente guarde o papel", "Para poder trocar o produto se houver problema", "Para mostrar aos amigos o que comprou"],
            explanation: "O comprovante mostra que você comprou o produto naquela loja, e é com ele que se pede a troca de um produto com defeito. Por isso vale guardá-lo.",
          },
          q27: {
            question: "Por que devemos ler as instruções antes de montar um móvel?",
            options: ["Para montar corretamente e evitar erros", "Para descobrir de que madeira o móvel é feito", "Porque o manual vem junto na caixa do produto", "Para descobrir quanto o móvel custou na loja"],
            explanation: "As instruções mostram a ordem certa de montar, o que evita erros e peças no lugar errado. Saber a madeira ou o preço não ajuda a montar.",
          },
          q28: {
            question: "Por que devemos pedir desculpas quando erramos?",
            options: ["Para encerrar logo uma conversa desagradável", "Para transferir a culpa do erro para a outra pessoa", "Para parecer bem-educado e ser elogiado", "Para assumir o que fizemos e preservar a relação"],
            explanation: "Pedir desculpas é assumir o próprio erro e mostrar que a outra pessoa importa, o que preserva a relação. Não serve para passar a culpa adiante nem só para ser elogiado.",
          },
          q29: {
            question: "Por que as promessas devem ser cumpridas?",
            options: ["Porque cumprir promessas deixa as pessoas mais inteligentes", "Porque a confiança entre as pessoas depende disso", "Porque é o que os pais ensinam desde cedo", "Porque quem não cumpre o que prometeu acaba indo preso"],
            explanation: "Quem cumpre o que promete ganha a confiança dos outros, e a convivência depende dessa confiança. Ninguém vai preso por quebrar uma promessa comum.",
          },
          q30: {
            question: "Por que o trabalho em equipe costuma render mais do que o trabalho isolado?",
            options: ["Porque combina habilidades diferentes e divide o esforço", "Porque em grupo ninguém precisa se esforçar de verdade", "Porque em grupo todos pensam exatamente da mesma forma", "Porque em grupo cada um faz só a parte de que gosta"],
            explanation: "Em equipe, cada pessoa traz uma habilidade diferente e o esforço é dividido, então o grupo consegue mais. Funciona justamente porque as pessoas não pensam todas igual.",
          },
        },
        patterns: {
          p1: {
            explanation: "O fundo alterna tracinhos deitados e em pé, sempre com o mesmo espaçamento. A peça certa continua esse padrão sem quebrar o desenho.",
          },
          p2: {
            explanation: "O fundo é uma trama cruzada em diagonal, fina e regular. A peça certa tem as mesmas linhas, com a mesma espessura e o mesmo espaçamento.",
          },
          p3: {
            explanation: "O fundo é uma grade preta com quadradinhos brancos, que cobre tudo. A peça certa continua a grade inteira, sem partes vazias nem listras.",
          },
          p4: {
            explanation: "O fundo é uma grade de bolinhas pretas em linhas e colunas regulares. A peça certa continua as bolinhas com o mesmo tamanho e espaçamento.",
          },
          p5: {
            explanation: "O fundo repete a mesma estrela de quatro pontas, em linhas e colunas com o mesmo espaçamento. A peça certa continua essa repetição.",
          },
          p6: {
            explanation: "O fundo tem listras pretas horizontais, todas da mesma espessura e à mesma distância. A peça certa continua essas listras sem mudar a espessura.",
          },
          p7: {
            explanation: "O buraco fica onde a faixa vertical da direita cruza a faixa horizontal de baixo. Por isso a peça certa mostra uma cruz com as duas faixas.",
          },
          p8: {
            explanation: "O buraco fica onde a faixa vertical dupla cruza a faixa horizontal dupla. Por isso a peça certa tem duas linhas em pé e duas deitadas se cruzando.",
          },
          p9: {
            explanation: "As listras brancas ficam cada vez mais finas da esquerda para a direita. Na altura do buraco elas já são bem finas, e a peça certa continua as que aparecem acima e abaixo dele.",
          },
          p10: {
            explanation: "As cunhas pretas nascem finas à esquerda e se alargam para a direita. A peça certa continua cada cunha de onde ela chega ao buraco, cada vez mais larga para a direita.",
          },
          p11: {
            explanation: "Onde dois leques de linhas se cruzam, a área do cruzamento fica preta. O buraco cobre o cruzamento do leque que desce à direita com o leque de baixo, então a peça certa tem esse quadrilátero preto, com linhas da mesma espessura das outras.",
          },
          p12: {
            explanation: "Na metade de baixo do desenho, as faixas grossas verticais se afastam no meio; na metade da direita, as linhas horizontais duplas se aproximam no meio. A peça certa junta essas duas coisas.",
          },
          p13: {
            explanation: "As três figuras são a mesma flor-de-lis, do mesmo tamanho. A que falta é igual a elas.",
          },
          p14: {
            explanation: "As três figuras são o mesmo retângulo com uma cruz preta. A que falta é igual a elas, no mesmo tamanho e formato.",
          },
          p15: {
            explanation: "Na coluna da esquerda o triângulo aponta para a esquerda, e na da direita, para a direita. A que falta é o triângulo preto apontando para a direita, do mesmo tamanho.",
          },
          p16: {
            explanation: "Da esquerda para a direita a figura é espelhada, e de cima para baixo também. Por isso a que falta tem o quarto de círculo preto no canto de cima, à esquerda.",
          },
          p17: {
            explanation: "Na coluna da direita a faixa é espelhada e ganha um canto reto; na linha de baixo ela fica de cabeça para baixo. A que falta é a faixa de canto reto que vem da esquerda e sobe pela direita.",
          },
          p18: {
            explanation: "Da esquerda para a direita o triângulo é espelhado e passa de preto a listrado; de cima para baixo ele fica de cabeça para baixo. Por isso a que falta é listrada, no canto de baixo à direita.",
          },
          p19: {
            explanation: "Da esquerda para a direita o triângulo é espelhado; de cima para baixo ele fica de cabeça para baixo e listrado. A que falta é o triângulo listrado com o ângulo reto no canto de cima, à esquerda.",
          },
          p20: {
            explanation: "A coluna da esquerda tem círculos, e a da direita, quadrados; em todas as figuras a metade de cima é branca e a de baixo, preta. A que falta é o quadrado branco em cima e preto embaixo.",
          },
          p21: {
            explanation: "Na linha de cima as figuras são losangos, e na de baixo, quadrados; a coluna da esquerda é listrada, e a da direita, preta. A que falta é o quadrado todo preto.",
          },
          p22: {
            explanation: "A coluna da direita troca o losango pela estrela de quatro pontas, e a linha de baixo acrescenta um ponto no meio. A que falta é a estrela com o ponto.",
          },
          p23: {
            explanation: "A linha de cima tem losangos, e a de baixo, quadrados; na coluna da direita, a cruz de dentro some. A que falta é o quadrado vazio.",
          },
          p24: {
            explanation: "Indo para a direita, o círculo some; indo para baixo, o losango some. Na que falta somem os dois, e sobra só o quadrado.",
          },
          p25: {
            explanation: "O número de círculos, um dentro do outro, é o número da linha: um na primeira, dois na segunda, três na terceira. A que falta tem três círculos.",
          },
          p26: {
            explanation: "A cruz cresce a cada passo para a direita e a cada passo para baixo. A que falta é a maior de todas, ainda com quatro braços.",
          },
          p27: {
            explanation: "O número de colunas de bolinhas acompanha a coluna da figura, e o número de fileiras acompanha a linha. Na última posição são 3 por 3, ou seja, 9 bolinhas.",
          },
          p28: {
            explanation: "O número de traços horizontais é o número da coluna, e o de traços verticais é o número da linha. A que falta tem três de cada.",
          },
          p29: {
            explanation: "A cada passo para a direita ou para baixo, a flor ganha uma pétala. A que falta tem cinco pétalas, uma a mais que as vizinhas.",
          },
          p30: {
            explanation: "Indo para a direita, o braço horizontal perde um quadrado a cada passo; indo para baixo, o braço vertical também. Na última posição sobra só o quadrado do canto.",
          },
          p31: {
            explanation: "Em cada linha, a seta gira um quarto de volta no sentido horário de uma figura para a outra. Na última linha ela aponta para baixo, depois para a esquerda, e por fim para cima.",
          },
          p32: {
            explanation: "Em cada linha, o T gira um oitavo de volta (45°) no sentido horário de uma figura para a outra. A que falta é a vizinha da esquerda girada mais 45°.",
          },
          p33: {
            explanation: "Cada linha e cada coluna têm uma, duas e três setas, e em cada linha as setas giram um quarto de volta no sentido horário. A que falta tem uma seta só, apontando na diagonal para baixo e para a esquerda.",
          },
          p34: {
            explanation: "Em cada linha, a bolinha anda um quarto de volta no sentido horário ao redor do quadrado. Na última linha ela passa da direita para baixo e chega à esquerda.",
          },
          p35: {
            explanation: "Em cada linha, a bolinha anda um quarto de volta no sentido anti-horário ao redor do círculo. Na última linha ela passa de embaixo à esquerda para embaixo à direita e chega em cima, à direita.",
          },
          p36: {
            explanation: "Cada linha e cada coluna têm um triângulo, uma cruz e uma estrela, e uma moldura quadrada, uma hexagonal e uma redonda. Na última linha faltam o triângulo e o hexágono.",
          },
          p37: {
            explanation: "Em cada linha, a terceira figura tem só os traços que aparecem em uma das duas primeiras; os que aparecem nas duas somem. Na última linha sobram o traço da esquerda e a diagonal que desce da esquerda para a direita.",
          },
          p38: {
            explanation: "Em cada linha, a terceira figura junta todos os traços das duas primeiras. Na última linha ela tem os traços de cima, da esquerda e de baixo e a diagonal que sobe da esquerda para a direita.",
          },
          p39: {
            explanation: "Em cada linha, a terceira figura tem só as bolinhas que aparecem em uma das duas primeiras; as que aparecem nas duas somem. Na última linha sobram a do centro e as duas de cima.",
          },
          p40: {
            explanation: "Em cada linha, a terceira figura junta as bolinhas das duas primeiras. Na última linha ela tem a do centro, a de cima à direita e a de baixo à esquerda.",
          },
          p41: {
            explanation: "Em cada linha o número de figuras aumenta de um em um, e cada linha e cada coluna têm um círculo, um quadrado e um losango. A que falta tem quatro círculos.",
          },
          p42: {
            explanation: "Em cada coluna o número de triângulos aumenta de um em um para baixo, e cada linha e cada coluna têm triângulos vazios, com ponto e pretos. A que falta tem três triângulos com um ponto no meio.",
          },
          p43: {
            explanation: "Cada linha e cada coluna têm um hexágono, um quadrado e um losango, e uma figura listrada, uma vazia e uma preta. A que falta é o quadrado listrado.",
          },
          p44: {
            explanation: "Em cada linha o número de setas aumenta de um em um, e de uma linha para a outra as setas giram um quarto de volta no sentido horário. A que falta tem três setas apontando para cima e para a esquerda, como as outras da sua linha.",
          },
          p45: {
            explanation: "Em cada linha o número de círculos aumenta de um em um, e cada linha e cada coluna têm círculos pretos, vazios e com ponto. A que falta tem quatro círculos vazios.",
          },
          p46: {
            explanation: "Cada linha e cada coluna têm losangos, quadrados e triângulos, e figuras com ponto, vazias e pretas. A que falta tem dois losangos vazios.",
          },
          p47: {
            explanation: "Em cada linha a seta gira um quarto de volta no sentido horário, e cada linha e cada coluna têm uma seta listrada, uma preta e uma vazia. A que falta é listrada e aponta para cima e para a esquerda.",
          },
          p48: {
            explanation: "Em cada linha a seta gira um quarto de volta no sentido horário, e cada linha e cada coluna têm uma moldura redonda, uma hexagonal e uma quadrada. A que falta tem moldura redonda e a seta apontando para a esquerda.",
          },
          p49: {
            explanation: "Em cada linha, a terceira figura tem só as bolinhas que aparecem em uma das duas primeiras, e cada linha e cada coluna têm uma moldura de cada tipo. A que falta tem moldura quadrada e as duas bolinhas da direita.",
          },
          p50: {
            explanation: "Em cada linha a bolinha anda um quarto de volta no sentido horário ao redor da moldura, e cada linha e cada coluna têm uma moldura quadrada, uma redonda e uma em losango. A que falta tem moldura redonda e a bolinha à direita.",
          },
          p51: {
            explanation: "Em cada linha o número de setas aumenta de um em um, e elas giram um quarto de volta no sentido anti-horário. A que falta tem três setas apontando para a esquerda.",
          },
          p52: {
            explanation: "Cada linha e cada coluna têm uma seta, um T e um círculo sem uma fatia, e uma figura listrada, uma preta e uma vazia. Em cada linha as figuras giram um quarto de volta no sentido horário, então a que falta é a seta preta apontando para cima e para a direita.",
          },
          p53: {
            explanation: "Em cada linha, a terceira figura junta as bolinhas das duas primeiras, e cada linha e cada coluna têm uma moldura de cada tipo. A que falta tem moldura redonda e as bolinhas do centro, de cima à direita e de baixo à esquerda.",
          },
          p54: {
            explanation: "Em cada linha o T gira um oitavo de volta (45°) no sentido horário, e cada linha e cada coluna têm um T preto, um vazio e um listrado. A que falta é o T vazio, em pé, com a barra em cima.",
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
