/* Catálogo Accacio Percussão — base: Lista de Preços Carnaval 2026 + Adesivos e Peles 2027.
   price: número em reais | null = sob consulta
   img: nome da foto em assets/img (null = ainda sem foto)
   opts: variações. Cada uma pode ter price, p10 (preço por unidade a partir de 10 un.) e img próprios.
   p10 no produto: preço a partir de 10 unidades quando não há variação. */
window.CATS = [
  { id: 'surdos', nome: 'Surdos' },
  { id: 'caixas', nome: 'Caixas' },
  { id: 'repiniques', nome: 'Repiniques' },
  { id: 'tamborins', nome: 'Tamborins e frigideira' },
  { id: 'cuicas', nome: 'Cuícas' },
  { id: 'metais', nome: 'Agogôs, chocalhos e timbal' },
  { id: 'baquetas', nome: 'Baquetas e macetas' },
  { id: 'talabartes', nome: 'Talabartes' },
  { id: 'aros', nome: 'Aros' },
  { id: 'acessorios', nome: 'Acessórios e peças' },
  { id: 'personalizacao', nome: 'Peles e adesivos' },
  { id: 'peles', nome: 'Peles de reposição' }
];

window.PRODUTOS = [
  /* SURDOS — aro tipo bola, porca latão, alumínio, 50 cm */
  { id: 'surdo-cn', cat: 'surdos', nome: 'Surdo de Alumínio · Couro e Nylon', desc: 'Alumínio, 50 cm de altura, aro tipo bola, uma pele de couro e uma de nylon, porcas em latão. O 28" vem com as duas peles de couro e porcas altas.', price: 450, img: 'surdo-cn-22', fotos: ['surdo-cn-18', 'surdo-cn-20', 'surdo-cn-22', 'surdo-cn-24', 'surdo-cn-26', 'surdo-cn-28'], destaque: true,
    opts: { nome: 'Medida', itens: [{ l: '16" · 6 afinações', price: 450 }, { l: '18" · 8 afinações', price: 600, img: 'surdo-cn-18' }, { l: '20" · 8 afinações', price: 630, img: 'surdo-cn-20' }, { l: '22" · 10 afinações', price: 690, img: 'surdo-cn-22' }, { l: '24" · 10 afinações', price: 760, img: 'surdo-cn-24' }, { l: '26" · 10 afinações', price: 800, img: 'surdo-cn-26' }, { l: '28" · 12 afinações · 2 couros', price: 1050, img: 'surdo-cn-28' }] } },
  { id: 'surdo-nn', cat: 'surdos', nome: 'Surdo de Alumínio · Nylon e Nylon', desc: 'Alumínio, 50 cm de altura, aro tipo bola, as duas peles de nylon, porcas em latão.', price: 410, img: 'surdo-nn-16', ilustrativa: true,
    opts: { nome: 'Medida', itens: [{ l: '16" · 6 afinações', price: 410 }, { l: '18" · 8 afinações', price: 550 }, { l: '20" · 8 afinações', price: 570 }, { l: '22" · 10 afinações', price: 620 }, { l: '24" · 10 afinações', price: 680 }, { l: '26" · 10 afinações', price: 710 }] } },

  /* CAIXAS — aro tipo bola, pele leitosa, porca latão */
  { id: 'caixa-mala', cat: 'caixas', nome: 'Caixa Malacacheta 12"x20 cm', desc: 'Aro tipo bola, pele leitosa, porcas em latão, 6 linhas de bordão, terminal especial e puxador especial.', price: 260, img: 'w46', destaque: true },
  { id: 'caixa-mala-15', cat: 'caixas', nome: 'Caixa Malacacheta 12"x15 cm', desc: 'Aro tipo bola, pele leitosa, porcas em latão, 6 linhas de bordão, terminal especial e puxador especial.', price: 260, img: 'w46' },
  { id: 'caixa-mala-10', cat: 'caixas', nome: 'Caixa Malacacheta 10"x20 cm', desc: 'Aro tipo bola, pele leitosa, porcas em latão, 4 linhas de bordão.', price: 240, img: 'w46' },
  { id: 'caixa-tarol', cat: 'caixas', nome: 'Caixa Tarol 12"x10 cm', desc: 'Aro tipo bola, pele leitosa, porcas em latão, 6 linhas de bordão, terminal especial e puxador especial.', price: 220, img: 'w16' },
  { id: 'caixa-vazada', cat: 'caixas', nome: 'Caixa Vazada 12"x20 cm', desc: 'Aro tipo bola, pele leitosa, porcas em latão, 6 linhas de bordão, terminal especial e puxador especial.', price: 270, img: 'p04-024', cut: true },
  { id: 'caixa-guerra', cat: 'caixas', nome: 'Caixa de Guerra 14"x20 cm', desc: 'Aro tipo bola, pele leitosa, porcas em latão, 6 linhas de bordão, terminal especial e puxador especial.', price: 280, img: 'p04-023', cut: true },

  /* REPINIQUES — aro tipo bola, pele leitosa, porca latão */
  { id: 'repi-12', cat: 'repiniques', nome: 'Repinique 12"x30 cm', desc: 'Aro tipo bola, pele leitosa, 8 afinações, porcas em latão.', price: 260, img: 'w27', destaque: true },
  { id: 'repi-10', cat: 'repiniques', nome: 'Repinique 10"x30 cm', desc: 'Aro tipo bola, pele leitosa, 6 afinações, porcas em latão.', price: 230, img: 'p05-027', cut: true },
  { id: 'bacurinha', cat: 'repiniques', nome: 'Repinique Bacurinha', desc: 'Aro tipo bola, pele leitosa, porcas em latão. 30 cm de altura.', price: 200, img: 'p05-026', cut: true,
    opts: { nome: 'Medida', itens: [{ l: '6"x30 cm' }, { l: '8"x30 cm' }] } },
  { id: 'repi-mor', cat: 'repiniques', nome: 'Repinique Mor', desc: 'Aro tipo bola, pele leitosa, 6 afinações, porcas em latão, 50 cm de altura.', price: 390, img: 'p05-028', cut: true,
    opts: { nome: 'Medida', itens: [{ l: '14"x50 cm', price: 390, img: 'p05-028' }, { l: '16"x50 cm', price: 410, img: 'p05-029' }, { l: '18"x50 cm', price: 550 }] } },

  /* TAMBORINS E FRIGIDEIRA */
  { id: 'tamb-color', cat: 'tamborins', nome: 'Tamborim Aço Inox Colorido 6 cm', desc: 'Aço inox colorido, 6 cm de altura, ganchos achatados.', price: 200, img: 'w39', fotos: ['w39', 'w20', 'w21', 'w22'], destaque: true,
    opts: { nome: 'Cor', itens: [{ l: 'Preto', img: 'w39' }, { l: 'Vinho', img: 'w20' }, { l: 'Branco', img: 'w21' }, { l: 'Azul', img: 'w22' }] } },
  { id: 'tamb-inox', cat: 'tamborins', nome: 'Tamborim Aço Inox', desc: 'Aço inox, ganchos achatados. Tem na versão alta, de 6 cm, e na baixa, de 5 cm.', price: 160, img: 'tamb-inox-6', fotos: ['tamb-inox-6', 'tamb-inox-5', 'w06'],
    opts: { nome: 'Altura', itens: [{ l: 'Alto · 6 cm', img: 'tamb-inox-6' }, { l: 'Baixo · 5 cm', img: 'tamb-inox-5' }] } },
  { id: 'tamb-madeira', cat: 'tamborins', nome: 'Tamborim de Madeira', desc: 'Casco de madeira.', price: 126, img: 'p03-020', cut: true },
  { id: 'tamb-abs', cat: 'tamborins', nome: 'Tamborim ABS', desc: 'Casco em ABS, cores variadas. Bom pra começar e pra oficina.', price: 75, img: 'w18',
    opts: { nome: 'Cor', itens: [{ l: 'Verde' }, { l: 'Amarelo' }, { l: 'Azul' }, { l: 'Vermelho' }, { l: 'Branco' }, { l: 'Preto' }] } },
  { id: 'tamb-alu5', cat: 'tamborins', nome: 'Tamborim Alumínio 5 cm', desc: 'Alumínio liso, sem emenda, 5 cm de altura.', price: 140, img: 'w19' },
  { id: 'frigideira', cat: 'tamborins', nome: 'Frigideira Aço Inox com Baqueta', desc: 'Frigideira em aço inox, acompanha baqueta.', price: 199, img: 'w41' },

  /* CUÍCAS — peles empachadas no aro de madeira e gambito maciço */
  { id: 'cuica-zinc', cat: 'cuicas', nome: 'Cuíca Aço Inox · Aros Zincados', desc: '10"x30 cm em aço inox, 8 afinações, aros zincados, pele no aro de madeira com gambito maciço, porcas baixas em latão.', price: 420, img: 'cuica-zinc', fotos: ['cuica-zinc', 'w11'], destaque: true },
  { id: 'cuica-crom', cat: 'cuicas', nome: 'Cuíca Aço Inox · Aros Cromados', desc: '10"x30 cm em aço inox, 8 afinações, aros cromados, pele no aro de madeira com gambito maciço, porcas altas em latão.', price: 550, img: 'cuica-crom' },
  { id: 'cuica-acrilico', cat: 'cuicas', nome: 'Cuíca de Acrílico 10"', desc: 'Corpo em acrílico, 10", 8 afinações, aros cromados, pele empachada no aro de madeira e gambito maciço, porcas altas em latão.', price: 820, img: 'cuica-acrilico-1', fotos: ['cuica-acrilico-1', 'cuica-acrilico-2'] },
  { id: 'cuica-vazada', cat: 'cuicas', nome: 'Cuíca Vazada 10"x30 cm', desc: 'Vazada, 8 afinações, ferragens cromadas, pele de couro no aro de madeira e gambito maciço, porcas altas em latão.', price: 620, img: 'cuica-vazada' },
  { id: 'cuica-alu8', cat: 'cuicas', nome: 'Cuíca de Alumínio 8"x30 cm', desc: 'Alumínio, 6 afinações, pele no aro de madeira com gambito maciço, porcas baixas em latão.', price: 285, img: 'cuica-alu8' },

  /* AGOGÔS, CHOCALHOS E TIMBAL */
  { id: 'agogo-inox', cat: 'metais', nome: 'Agogô 4 Copos Aço Inox', desc: 'Quatro copos em aço inox.', price: 450, img: 'w47', destaque: true },
  { id: 'agogo-niq', cat: 'metais', nome: 'Agogô 4 Copos Niquelado', desc: 'Quatro copos, acabamento niquelado.', price: 350, img: 'w48' },
  { id: 'choc-inox', cat: 'metais', nome: 'Chocalho de Madeira · Platinelas Inox', desc: 'Corpo de madeira com proteção em alumínio e platinelas de aço inox.', price: 225, img: 'w37', destaque: true },
  { id: 'choc-galv', cat: 'metais', nome: 'Chocalho de Madeira · Platinelas Galvanizadas', desc: 'Corpo de madeira com platinelas de aço galvanizado.', price: 195, img: 'w38' },
  { id: 'choc-inf', cat: 'metais', nome: 'Chocalho Infantil', desc: 'Madeira com platinelas de aço galvanizado, tamanho infantil.', price: 185, img: null },
  { id: 'timbal', cat: 'metais', nome: 'Timbal 14"x90 cm', desc: 'Alumínio, 16 afinações.', price: 850, img: null },

  /* BAQUETAS E MACETAS */
  { id: 'baq-surdo', cat: 'baquetas', nome: 'Baqueta de Surdo Cabo de Madeira', desc: 'Para surdo de 1ª, 2ª e 3ª. Preço por unidade.', price: 23, img: 'w23',
    opts: { nome: 'Surdo', itens: [{ l: '1ª' }, { l: '2ª' }, { l: '3ª' }] } },
  { id: 'maceta-12', cat: 'baquetas', nome: 'Maceta de Surdo 1ª e 2ª', desc: 'Dupla camada de espuma. Preço por unidade.', price: 28, img: 'w35',
    opts: { nome: 'Surdo', itens: [{ l: '1ª' }, { l: '2ª' }] } },
  { id: 'maceta-coq', cat: 'baquetas', nome: 'Maceta Coquinho de Surdo 3ª', desc: 'Preço por unidade.', price: 28, img: 'w15', fotos: ['w15', 'w50'] },
  { id: 'baquetao', cat: 'baquetas', nome: 'Baquetão de 1ª', desc: 'Cabo de madeira, 10 camadas de espuma. Preço por unidade.', price: 30, img: null },
  { id: 'macetao', cat: 'baquetas', nome: 'Macetão de 1ª', desc: '10 camadas de espuma. Preço por unidade.', price: 38, img: 'w36' },
  { id: 'baq-caixa', cat: 'baquetas', nome: 'Baqueta de Caixa', desc: 'Baqueta de madeira para caixa.', price: 9.5, img: 'w34',
    opts: { nome: 'Quantidade', itens: [{ l: 'Par', price: 9.5 }, { l: 'Unidade', price: 4.75 }] } },
  { id: 'baq-bacurinha', cat: 'baquetas', nome: 'Par de Baquetas de Bacurinha', desc: 'Baqueta de nylon, o par.', price: 20, img: null },
  { id: 'baq-repi', cat: 'baquetas', nome: 'Baqueta de Repinique', desc: 'Preço por unidade.', price: 7.5, img: 'w33',
    opts: { nome: 'Modelo', itens: [{ l: 'Jatobá reta', price: 7.5 }, { l: 'Jatobá cônica', price: 13 }, { l: 'Marfim', price: 5 }] } },
  { id: 'baq-tamb-simples', cat: 'baquetas', nome: 'Baqueta de Tamborim Simples', desc: 'Injetada, 3 pontas. Preço por unidade.', price: 10, img: null },
  { id: 'baq-tamb-esp', cat: 'baquetas', nome: 'Baqueta de Tamborim Especial', desc: 'Três pontas.', price: 26, img: 'w24' },
  { id: 'baq-tamb-reg', cat: 'baquetas', nome: 'Baqueta de Tamborim com Regulagem', desc: 'Três pontas, cabo anatômico com regulagem. Preço por unidade.', price: 35, img: 'w43' },
  { id: 'baq-cot-3', cat: 'baquetas', nome: 'Baqueta Cotonete 3 Pontas', desc: 'Para tamborim. Preço por unidade.', price: 42, img: 'w44' },
  { id: 'baq-cot-5', cat: 'baquetas', nome: 'Baqueta Cotonete 5 Pontas', desc: 'Para tamborim. Preço por unidade.', price: 45, img: 'w42' },

  /* TALABARTES */
  { id: 'tala-surdo', cat: 'talabartes', nome: 'Talabarte de Surdo com Ombreira', desc: '7 cm de largura, ombreira e regulagem de altura em fivela. Só na cor preta.', price: 38, img: 'w28', fotos: ['w28', 'w29', 'w49'] },
  { id: 'tala-caixa', cat: 'talabartes', nome: 'Talabarte de Caixa e Repinique', desc: 'Dente de coelho, 5 cm de largura, regulagem em fivela.', price: 20, img: 'w31', fotos: ['w31', 'w32'],
    opts: { nome: 'Cor', itens: [{ l: 'Preto' }, { l: 'Branco' }, { l: 'Vermelho' }, { l: 'Laranja' }, { l: 'Amarelo' }, { l: 'Azul' }, { l: 'Verde' }] } },
  { id: 'tala-2g', cat: 'talabartes', nome: 'Talabarte 2 Ganchos Dente de Coelho', desc: '5 cm de largura, dois ganchos dente de coelho.', price: 26, img: 'w17', fotos: ['w17', 'w30'] },
  { id: 'tala-mosq', cat: 'talabartes', nome: 'Talabarte com Mosquetão Simples', desc: 'Mosquetão simples.', price: 18, img: null,
    opts: { nome: 'Ganchos', itens: [{ l: '1 gancho' }, { l: '2 ganchos' }] } },

  /* AROS */
  { id: 'aros', cat: 'aros', nome: 'Par de Aros Tipo Bola', desc: 'Par de aros tipo bola para reposição.', price: 80, img: null,
    opts: { nome: 'Medida', itens: [{ l: '8" (4 af.) e 10" (6 af.)', price: 80 }, { l: '12" repinique 8 af. / caixa 6 af.', price: 85 }, { l: '14" · 6 afinações', price: 90 }, { l: '16" · 6 afinações', price: 100 }, { l: '18" · 8 afinações', price: 115 }, { l: '20" · 8 afinações', price: 125 }, { l: '22" · 10 afinações', price: 130 }, { l: '24" · 10 afinações', price: 140 }, { l: '26" · 10 afinações', price: 155 }, { l: '28" · 12 afinações', price: 185 }] } },

  /* ACESSÓRIOS E PEÇAS */
  { id: 'chave-t', cat: 'acessorios', nome: 'Chave de Afinação Especial "T"', desc: 'Chave de afinação formato T.', price: 32, img: 'w05' },
  { id: 'chave-l', cat: 'acessorios', nome: 'Chave de Afinação Especial "L"', desc: 'Chave de afinação formato L.', price: 32, img: 'w03' },
  { id: 'chave-man', cat: 'acessorios', nome: 'Chave Manivela Torneada', desc: 'Chave de afinação especial, manivela torneada.', price: 38, img: 'w04' },
  { id: 'chave-tamb', cat: 'acessorios', nome: 'Chave para Tamborim', desc: 'Chave de afinação de tamborim.', price: 10, img: null,
    opts: { nome: 'Modelo', itens: [{ l: 'Simples', price: 10 }, { l: 'Especial', price: 20 }] } },
  { id: 'tirante', cat: 'acessorios', nome: 'Tirante', desc: 'Tirante de reposição. O de surdo tem rosca dupla e acabamento tipo unha.', price: 9, img: 'tirante-surdo-1', fotos: ['tirante-surdo-1', 'tirante-surdo-2', 'w14'],
    opts: { nome: 'Para', itens: [{ l: 'Surdo 47 cm', price: 9 }, { l: 'Surdo 52 cm', price: 9 }, { l: 'Surdo 62 cm', price: 9 }, { l: 'Repinique 32 cm', price: 5, img: 'w14' }, { l: 'Caixa', price: 4, img: 'w14' }] } },
  { id: 'puxador', cat: 'acessorios', nome: 'Puxador de Bordão', desc: 'Puxador de bordão para caixa.', price: 11, img: 'w00',
    opts: { nome: 'Modelo', itens: [{ l: 'Especial', price: 11 }, { l: 'Simples', price: 4 }] } },
  { id: 'bordao', cat: 'acessorios', nome: 'Bordão Especial', desc: 'Preço por unidade.', price: 6.5, img: null },
  { id: 'gancho-tamb', cat: 'acessorios', nome: 'Gancho com Porca para Tamborim', desc: 'Preço por unidade.', price: 6, img: 'w09' },
  { id: 'base-tamb', cat: 'acessorios', nome: 'Base para Tamborim', desc: 'Preço por unidade.', price: 4, img: null },
  { id: 'porca', cat: 'acessorios', nome: 'Porca em Latão', desc: 'Preço por unidade.', price: 4, img: 'w01', fotos: ['w01', 'w02'],
    opts: { nome: 'Modelo', itens: [{ l: 'Alta', price: 4, img: 'w01' }, { l: 'Baixa', price: 3, img: 'w02' }] } },
  { id: 'bala-aro', cat: 'acessorios', nome: 'Bala para Aro', desc: 'Preço por unidade.', price: 9, img: null },
  { id: 'gambito', cat: 'acessorios', nome: 'Gambito Maciço para Cuíca', desc: 'Gambito maciço de reposição.', price: 10, img: null },
  { id: 'arquilho', cat: 'acessorios', nome: 'Arquilho', desc: 'Arquilho de reposição.', price: 22, img: null,
    opts: { nome: 'Para', itens: [{ l: 'Cuíca 8" ou 10"', price: 22 }, { l: 'Surdo', price: 28 }] } },
  { id: 'apito-sharx', cat: 'acessorios', nome: 'Apito Fox 40 Sharx', desc: 'Apito de mestre de bateria.', price: 120, img: 'p15-072', cut: true },
  { id: 'apito-classic', cat: 'acessorios', nome: 'Apito Fox 40 Classic', desc: 'Apito de mestre de bateria.', price: 70, img: 'p15-073', cut: true },

  /* PELES (fora da lista de 2026: confirmar com o Accacio) */
  { id: 'pele-cuica', cat: 'peles', nome: 'Pele de Cuíca Empachada', desc: 'Empachada no aro de madeira, gambito maciço.', price: 85, img: 'w40', foraLista: true,
    opts: { nome: 'Medida', itens: [{ l: '8"', price: 85 }, { l: '9.1/2"', price: 90 }, { l: '10"', price: 90 }] } },
  { id: 'pele-leitosa', cat: 'peles', nome: 'Pele Leitosa', desc: 'Pele leitosa de 6" a 28". Diz a medida e o valor é confirmado no WhatsApp.', price: null, img: 'w10', fotos: ['w10', 'w13', 'w08'], foraLista: true,
    opts: { nome: 'Medida', itens: ['6"', '8"', '10"', '12"', '13"', '14"', '16"', '18"', '20"', '22"', '24"', '26"', '28"'].map(l => ({ l })) } },
  { id: 'pele-couro', cat: 'peles', nome: 'Pele de Couro Prensada', desc: 'Pele de couro prensada de 6" a 26".', price: null, img: 'w12', foraLista: true,
    opts: { nome: 'Medida', itens: ['6"', '8"', '10"', '12"', '14"', '16"', '18"', '20"', '22"', '24"', '26"'].map(l => ({ l })) } },

  /* PERSONALIZAÇÃO — Adesivos e Peles 2027 */
  { id: 'pele-sublimada', cat: 'personalizacao', nome: 'Pele Sublimada', ilustrativa: true, desc: 'Pele com a arte do seu grupo, escola ou bloco. Até 9 peles vale o preço de balcão. A partir de 10 peles sublimadas no pedido, todas saem pelo preço de quantidade.', somaVariacoes: true, price: 37, img: 'arte-pele', destaque: true,
    opts: { nome: 'Medida', itens: [
      { l: '6"', price: 37, p10: 17 }, { l: '8"', price: 39, p10: 19 }, { l: '10"', price: 40, p10: 20 }, { l: '11"', price: 42, p10: 22 },
      { l: '12"', price: 43, p10: 23 }, { l: '12" alta', price: 48, p10: 28 }, { l: '13"', price: 44, p10: 24 }, { l: '14"', price: 45, p10: 25 },
      { l: '16"', price: 63, p10: 46 }, { l: '16" perfil largo', price: 79, p10: 59 }, { l: '18"', price: 88, p10: 68 }, { l: '20"', price: 93, p10: 73 },
      { l: '22"', price: 98, p10: 78 }, { l: '24"', price: 102, p10: 82 }, { l: '26"', price: 106, p10: 86 }] } },
  { id: 'adesivo-lateral', cat: 'personalizacao', nome: 'Adesivo para Lateral do Instrumento', desc: 'Adesivo personalizado para a lateral do instrumento.', price: 7, img: 'arte-lateral', ilustrativa: true,
    opts: { nome: 'Instrumento', itens: [
      { l: 'Tamborim', price: 7 }, { l: 'Chocalho (par)', price: 10 }, { l: 'Caixa 10" ou 12"', price: 18 }, { l: 'Caixa 14"', price: 20 },
      { l: 'Repinique 8" ou 10"', price: 19 }, { l: 'Repinique 12"', price: 22 }, { l: 'Repinique mor 14"', price: 40 },
      { l: 'Surdo 16"', price: 45 }, { l: 'Surdo 18"', price: 49 }, { l: 'Surdo 20"', price: 54 }, { l: 'Surdo 22"', price: 58 },
      { l: 'Surdo 24"', price: 63 }, { l: 'Surdo 26"', price: 68 }, { l: 'Surdo 29"', price: 78 },
      { l: 'Rebolo', price: 45 }, { l: 'Repique de mão', price: 23 }, { l: 'Tantan', price: 53 }, { l: 'Timbal', price: 86 }, { l: 'Pandeiro', price: 23 }] } },
  { id: 'plastico-sub', cat: 'personalizacao', nome: 'Plástico Sublimado', desc: 'Plástico com a arte do seu grupo, de 16" a 29". Mesmo valor em todas as medidas.', price: 40, img: 'arte-pele', ilustrativa: true,
    opts: { nome: 'Medida', itens: ['16"', '18"', '20"', '22"', '24"', '26"', '28"', '29"'].map(l => ({ l })) } },
  { id: 'pelicula-sub', cat: 'personalizacao', nome: 'Película Sublimada', desc: 'Película com a arte do seu grupo, de 16" a 29". Mesmo valor em todas as medidas.', price: 30, img: 'arte-pele', ilustrativa: true,
    opts: { nome: 'Medida', itens: ['16"', '18"', '20"', '22"', '24"', '26"', '28"', '29"'].map(l => ({ l })) } },
  { id: 'pelicula-cob', cat: 'personalizacao', nome: 'Película de Cobertura sem Arte', desc: 'Película de cobertura lisa, sem arte, de 16" a 29". Mesmo valor em todas as medidas.', price: 15, img: null,
    opts: { nome: 'Medida', itens: ['16"', '18"', '20"', '22"', '24"', '26"', '28"', '29"'].map(l => ({ l })) } }
];

/* Monte sua bateria: modelos no formato 'id' ou 'id:variação' (a variação começa em 0) */
window.NAIPES = [
  { id: 'surdo1', nome: 'Surdo de primeira', cut: 'c45', modelos: ['surdo-cn:3', 'surdo-cn:4', 'surdo-cn:5', 'surdo-cn:6', 'surdo-nn:3', 'surdo-nn:4'], acess: [['tala-surdo', 1], ['macetao', 1]] },
  { id: 'surdo3', nome: 'Surdo de terceira', cut: 'c45', modelos: ['surdo-cn:1', 'surdo-cn:0', 'surdo-cn:2', 'surdo-nn:1', 'surdo-nn:0'], acess: [['tala-surdo', 1], ['maceta-coq', 2]] },
  { id: 'caixa', nome: 'Caixa', cut: 'c46', modelos: ['caixa-mala', 'caixa-mala-15', 'caixa-mala-10', 'caixa-tarol', 'caixa-vazada', 'caixa-guerra'], acess: [['tala-caixa', 1], ['baq-caixa', 1]] },
  { id: 'repinique', nome: 'Repinique', cut: 'c46', modelos: ['repi-12', 'repi-10', 'bacurinha:1', 'repi-mor:0'], acess: [['tala-caixa', 1], ['baq-repi', 2]] },
  { id: 'tamborim', nome: 'Tamborim', cut: 'c39', modelos: ['tamb-inox', 'tamb-color', 'tamb-madeira', 'tamb-abs'], acess: [['baq-tamb-esp', 1]] },
  { id: 'chocalho', nome: 'Chocalho', cut: 'c37', modelos: ['choc-inox', 'choc-galv'], acess: [] },
  { id: 'agogo', nome: 'Agogô', cut: 'c47', modelos: ['agogo-inox', 'agogo-niq'], acess: [] },
  { id: 'cuica', nome: 'Cuíca', cut: 'c11', modelos: ['cuica-zinc', 'cuica-crom', 'cuica-alu8'], acess: [] }
];
