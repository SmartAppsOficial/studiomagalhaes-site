/* Demonstração · Encanador e Hidráulica 24h */
window.NEGOCIO = {
  "id": "encanador",
  "ramo": "Encanador e hidráulica 24h",
  "fluxo": "orcamento",
  "rotuloEquipe": "Profissionais qualificados",
  "rotuloGaleria": "Serviços e acabamentos",
  "obsPlaceholder": "Ex.: vazamento embaixo da pia da cozinha, registro pingando, caixa d'água…",
  "visual": {
    "nome": "HidroPrime 24h",
    "segmento": "Encanador profissional e serviços hidráulicos",
    "sigla": "HP",
    "cena": "chavegrifo",
    "atendimentoModo": "domicilio",
    "cores": {
      "p": "#0284c7",
      "d": "#38bdf8",
      "escuro": "#081b2d",
      "fundo": "#f3f9ff"
    },
    "fontes": {
      "t": "'Bricolage Grotesque', system-ui, sans-serif",
      "c": "'Inter', system-ui, sans-serif"
    }
  },
  "textos": {
    "selo": "ATENDIMENTO 24 HORAS · 20 ANOS DE EXPERIÊNCIA",
    "titulo": "Vazamento ou entupimento? Resolvido 24h.",
    "sub": "Encanador qualificado com atendimento 24 horas para residências, comércios e condomínios. Chame direto no WhatsApp e receba visita técnica com garantia.",
    "botao": "Ver serviços"
  },
  "camposSolicitacao": [
    {
      "id": "urgencia",
      "rotulo": "Nível de urgência",
      "tipo": "select",
      "obrig": true,
      "opcoes": [
        "Emergência agora (Plantão 24h)",
        "Hoje ainda (no decorrer do dia)",
        "Agendar para outro dia / orçamento"
      ]
    },
    {
      "id": "imovel",
      "rotulo": "Tipo de imóvel",
      "tipo": "select",
      "obrig": false,
      "opcoes": [
        "Casa",
        "Apartamento / Condomínio",
        "Comércio / Empresa"
      ]
    },
    {
      "id": "problema",
      "rotulo": "Descreva rapidamente o problema",
      "tipo": "text",
      "obrig": true,
      "placeholder": "Ex.: cano vazando na parede, pia entupida, troca de registro Hydra"
    }
  ],
  "dados": {
    "negocio": {
      "whats": "(21) 99999-0011",
      "endereco": "Atendimento móvel em toda a região",
      "cidade": "Sua Cidade e Região",
      "bairros": [
        "Centro",
        "Zona Sul",
        "Zona Norte",
        "Zona Oeste",
        "Bairros litorâneos",
        "Condomínios e empresas"
      ],
      "horario": {
        "0": [["00:00", "23:59"]],
        "1": [["00:00", "23:59"]],
        "2": [["00:00", "23:59"]],
        "3": [["00:00", "23:59"]],
        "4": [["00:00", "23:59"]],
        "5": [["00:00", "23:59"]],
        "6": [["00:00", "23:59"]]
      },
      "intervaloMin": 60,
      "pagamentos": [
        "Pix",
        "Cartão de crédito (até 6x)",
        "Cartão de débito",
        "Dinheiro"
      ],
      "avisoFechada": "Plantão em atendimento no momento. Envie seu chamado no WhatsApp que respondemos em minutos!"
    },
    "diferenciais": [
      {
        "icone": "relogio",
        "titulo": "Plantão 24 horas",
        "texto": "Atendimento dia, noite, fins de semana e feriados para emergências hidráulicas."
      },
      {
        "icone": "sv-escudo",
        "titulo": "20 anos de experiência",
        "texto": "Profissional qualificado, ferramentas modernas, serviço limpo e garantia."
      },
      {
        "icone": "sv-gota",
        "titulo": "Sem quebra-quebra",
        "texto": "Diagnóstico preciso de vazamentos ocultos para economizar tempo e obra."
      }
    ],
    "categorias": [
      {
        "id": "emergencia",
        "nome": "Emergências 24h",
        "icone": "sv-gota"
      },
      {
        "id": "reparos",
        "nome": "Instalações e reparos",
        "icone": "sv-chave"
      },
      {
        "id": "caixas",
        "nome": "Caixa d'água e predial",
        "icone": "sv-escudo"
      }
    ],
    "servicos": [
      {
        "id": "caca-vazamento",
        "cat": "emergencia",
        "nome": "Caça-vazamentos eletrônico (sem quebra-quebra)",
        "desc": "Detecção precisa de vazamentos ocultos em paredes, pisos e tubulações para baixar sua conta de água.",
        "preco": 180,
        "precoTipo": "apartir",
        "duracao": 60,
        "foto": "fotos/hidraulica.jpg",
        "destaque": true
      },
      {
        "id": "desentupimento",
        "cat": "emergencia",
        "nome": "Desentupimento de pias, ralos, tanques e vasos",
        "desc": "Desobstrução limpa e rápida sem danificar a tubulação, com teste completo de escoamento.",
        "preco": 150,
        "precoTipo": "apartir",
        "duracao": 45,
        "foto": "fotos/torneira.jpg",
        "destaque": true
      },
      {
        "id": "cano-estourado",
        "cat": "emergencia",
        "nome": "Conserto emergencial de cano estourado 24h",
        "desc": "Estancamento imediato, substituição de trecho danificado e vedação reforçada sob pressão.",
        "preco": 0,
        "precoTipo": "orcamento",
        "duracao": 60,
        "foto": "fotos/tubulacao.jpg",
        "destaque": true
      },
      {
        "id": "torneira-registro",
        "cat": "reparos",
        "nome": "Troca de torneiras, registros e válvulas (Hydra / Docol)",
        "desc": "Substituição de reparos de registro, válvulas de descarga, misturadores e torneiras gourmet.",
        "preco": 120,
        "precoTipo": "apartir",
        "duracao": 40,
        "foto": "fotos/torneira.jpg"
      },
      {
        "id": "caixa-acoplada",
        "cat": "reparos",
        "nome": "Reparo de caixa acoplada e descarga vazando",
        "desc": "Troca de mecanismo de entrada/saída, boia e vedação para eliminar o desperdício de água.",
        "preco": 110,
        "precoTipo": "apartir",
        "duracao": 40,
        "foto": "fotos/hidraulica.jpg"
      },
      {
        "id": "chuveiro-ducha",
        "cat": "reparos",
        "nome": "Instalação de chuveiros, duchas higiênicas e aquecedores",
        "desc": "Instalação segura com vedação correta, verificação de pressão e testes finais.",
        "preco": 130,
        "precoTipo": "apartir",
        "duracao": 45,
        "foto": "fotos/tubulacao.jpg"
      },
      {
        "id": "limpeza-caixa",
        "cat": "caixas",
        "nome": "Limpeza e higienização de caixa d'água",
        "desc": "Lavagem completa, desinfecção segura, checagem da boia e vedação da tampa.",
        "preco": 220,
        "precoTipo": "apartir",
        "duracao": 90,
        "foto": "fotos/tubulacao.jpg"
      },
      {
        "id": "manutencao-predial",
        "cat": "caixas",
        "nome": "Manutenção hidráulica residencial e condominial",
        "desc": "Revisão de bombas, prumadas, registros gerais, boias automáticas e pressurizadores.",
        "preco": 0,
        "precoTipo": "orcamento",
        "duracao": 90,
        "foto": "fotos/hidraulica.jpg"
      }
    ],
    "profissionais": [
      {
        "nome": "Técnico Responsável",
        "cargo": "Encanador Profissional · 20 anos de atuação",
        "registro": "Plantão 24h",
        "bio": "Especialista em caça-vazamentos, reparos emergenciais, válvulas Hydra/Docol e manutenção hidráulica completa."
      }
    ],
    "galeria": [
      {
        "foto": "fotos/hidraulica.jpg",
        "legenda": "Reparo preciso em conexões hidráulicas sob bancada"
      },
      {
        "foto": "fotos/torneira.jpg",
        "legenda": "Instalação e vedação de torneiras e misturadores"
      },
      {
        "foto": "fotos/tubulacao.jpg",
        "legenda": "Tubulação, registros e pressurização padrão técnico"
      }
    ],
    "depoimentos": [
      {
        "autor": "Carlos M.",
        "detalhe": "Emergência 24h",
        "texto": "Estourou um cano à noite no apartamento e ele chegou super rápido. Resolveu limpo e com preço justo."
      },
      {
        "autor": "Patrícia L.",
        "detalhe": "Caça-vazamentos",
        "texto": "Minha conta de água tinha triplicado. Achou o vazamento sem quebrar a casa toda. Recomendo demais!"
      },
      {
        "autor": "Roberto S.",
        "detalhe": "Síndico · Condomínio",
        "texto": "Profissional pontual e muito experiente. Agora faz todas as manutenções hidráulicas do prédio."
      }
    ],
    "faq": [
      {
        "p": "Vocês realmente atendem 24 horas, inclusive domingo e feriado?",
        "r": "Sim! Temos plantão 24 horas para vazamentos urgentes, canos estourados e entupimentos."
      },
      {
        "p": "Como funciona o orçamento pelo WhatsApp?",
        "r": "Você escolhe o serviço aqui no site, informa o bairro e o problema (pode mandar foto ou vídeo no WhatsApp) e já passamos a estimativa e o tempo de chegada."
      },
      {
        "p": "O serviço tem garantia?",
        "r": "Sim, todos os reparos e instalações seguem padrão técnico e contam com garantia de serviço."
      }
    ],
    "cupons": [
      {
        "codigo": "HIDRO10",
        "tipo": "pct",
        "valor": 10,
        "minimo": 150,
        "usoUnico": true,
        "ativo": true
      }
    ],
    "equipe": [
      {
        "id": "f1",
        "nome": "Plantão 24h",
        "pin": "1111",
        "ativo": true,
        "permissoes": {
          "agenda": true,
          "situacao": true
        }
      }
    ]
  },
  "cenas": [
    "chavegrifo",
    "gota",
    "torneira",
    "cano",
    "relogio24",
    "chuveiro",
    "caixadagua",
    "manometro",
    "desentupidor",
    "selo"
  ],
  "demo": true,
  "senhaDemo": "1234",
  "limiteEquipe": 3
};
