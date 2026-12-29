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
  { id: "surdo-cn", cat: "surdos", nome: "Surdo Couro e Nylon", desc: "", price: 450, img: "surdo-cn-22", destaque: true,
    separar: true, opts: { nome: "Medida", itens: [
      { sid: "surdo-cn-16", l: "16\"", n: "Surdo 16\" Alumínio · Couro e Nylon", price: 450, d: "Surdo 16\" x 50 cm em alumínio, 6 afinações, aro tipo bola, uma pele de couro e uma de nylon, porcas em latão.", f: "SURDO 16\"X 50CM EM ALUMINIO - 06 AF. COURO E NYLON", ilus: true },
      { sid: "surdo-cn-18", l: "18\"", n: "Surdo 18\" Alumínio · Couro e Nylon", price: 600, d: "Surdo 18\" x 50 cm em alumínio, 8 afinações, aro tipo bola, uma pele de couro e uma de nylon, porcas em latão.", f: "SURDO 18\"X 50CM EM ALUMINIO - 08 AF. COURO E NYLON", img: "surdo-cn-18" },
      { sid: "surdo-cn-20", l: "20\"", n: "Surdo 20\" Alumínio · Couro e Nylon", price: 630, d: "Surdo 20\" x 50 cm em alumínio, 8 afinações, aro tipo bola, uma pele de couro e uma de nylon, porcas em latão.", f: "SURDO 20\"X 50CM EM ALUMINIO - 08 AF. COURO E NYLON", img: "surdo-cn-20" },
      { sid: "surdo-cn-22", l: "22\"", n: "Surdo 22\" Alumínio · Couro e Nylon", price: 690, d: "Surdo 22\" x 50 cm em alumínio, 10 afinações, aro tipo bola, uma pele de couro e uma de nylon, porcas em latão.", f: "SURDO 22\"X 50CM EM ALUMINIO - 10 AF. COURO E NYLON", img: "surdo-cn-22" },
      { sid: "surdo-cn-24", l: "24\"", n: "Surdo 24\" Alumínio · Couro e Nylon", price: 760, d: "Surdo 24\" x 50 cm em alumínio, 10 afinações, aro tipo bola, uma pele de couro e uma de nylon, porcas em latão.", f: "SURDO 24\"X 50CM EM ALUMINIO - 10 AF. COURO E NYLON", img: "surdo-cn-24" },
      { sid: "surdo-cn-26", l: "26\"", n: "Surdo 26\" Alumínio · Couro e Nylon", price: 800, d: "Surdo 26\" x 50 cm em alumínio, 10 afinações, aro tipo bola, uma pele de couro e uma de nylon, porcas em latão.", f: "SURDO 26\"X 50CM EM ALUMINIO - 10 AF. COURO E NYLON", img: "surdo-cn-26" },
      { sid: "surdo-cn-28", l: "28\"", n: "Surdo 28\" Alumínio · 2 Couros", price: 1050, d: "Surdo 28\" x 50 cm em alumínio, 12 afinações, aro tipo bola, as duas peles de couro, porcas altas em latão.", f: "SURDO 28\"X 50CM EM ALUMINIO - 12 AF. 2 COUROS", img: "surdo-cn-28" }
    ] } },
  { id: "surdo-nn", cat: "surdos", nome: "Surdo Nylon e Nylon", desc: "", price: 410, img: "surdo-nn-16",
    separar: true, opts: { nome: "Medida", itens: [
      { sid: "surdo-nn-16", l: "16\"", n: "Surdo 16\" Alumínio · Nylon e Nylon", price: 410, d: "Surdo 16\" x 50 cm em alumínio, 6 afinações, aro tipo bola, as duas peles de nylon, porcas em latão.", f: "SURDO 16\"X 50CM EM ALUMINIO - 06 AF. NYLON E NYLON", img: "surdo-nn-16" },
      { sid: "surdo-nn-18", l: "18\"", n: "Surdo 18\" Alumínio · Nylon e Nylon", price: 550, d: "Surdo 18\" x 50 cm em alumínio, 8 afinações, aro tipo bola, as duas peles de nylon, porcas em latão.", f: "SURDO 18\"X 50CM EM ALUMINIO - 08 AF. NYLON E NYLON", ilus: true },
      { sid: "surdo-nn-20", l: "20\"", n: "Surdo 20\" Alumínio · Nylon e Nylon", price: 570, d: "Surdo 20\" x 50 cm em alumínio, 8 afinações, aro tipo bola, as duas peles de nylon, porcas em latão.", f: "SURDO 20\"X 50CM EM ALUMINIO - 08 AF. NYLON E NYLON", ilus: true },
      { sid: "surdo-nn-22", l: "22\"", n: "Surdo 22\" Alumínio · Nylon e Nylon", price: 620, d: "Surdo 22\" x 50 cm em alumínio, 10 afinações, aro tipo bola, as duas peles de nylon, porcas em latão.", f: "SURDO 22\"X 50CM EM ALUMINIO - 10 AF. NYLON E NYLON", ilus: true },
      { sid: "surdo-nn-24", l: "24\"", n: "Surdo 24\" Alumínio · Nylon e Nylon", price: 680, d: "Surdo 24\" x 50 cm em alumínio, 10 afinações, aro tipo bola, as duas peles de nylon, porcas em latão.", f: "SURDO 24\"X 50CM EM ALUMINIO - 10 AF. NYLON E NYLON", ilus: true },
      { sid: "surdo-nn-26", l: "26\"", n: "Surdo 26\" Alumínio · Nylon e Nylon", price: 710, d: "Surdo 26\" x 50 cm em alumínio, 10 afinações, aro tipo bola, as duas peles de nylon, porcas em latão.", f: "SURDO 26\"X 50CM EM ALUMINIO - 10 AF. NYLON E NYLON", ilus: true }
    ] } },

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
  { id: "bacurinha", cat: "repiniques", nome: "Repinique Bacurinha", desc: "", price: 200, img: "p05-026",
    separar: true, opts: { nome: "Medida", itens: [
      { sid: "bacurinha-6", l: "6\"", n: "Repinique Bacurinha 6\"x30 cm", price: 200, d: "Repinique 6\"x30 cm (bacurinha), 4 afinações, aro tipo bola.", f: "REPINIQUE 06\"X30CM (BACURINHA) 04 AF." },
      { sid: "bacurinha-8", l: "8\"", n: "Repinique Bacurinha 8\"x30 cm", price: 200, d: "Repinique 8\"x30 cm (bacurinha), 4 afinações, aro tipo bola.", f: "REPINIQUE 08\"X30CM (BACURINHA) 04 AF." }
    ] } },
  { id: "repi-mor", cat: "repiniques", nome: "Repinique Mor", desc: "", price: 390, img: "p05-028",
    separar: true, opts: { nome: "Medida", itens: [
      { sid: "repi-mor-14", l: "14\"", n: "Repinique Mor 14\"x50 cm", price: 390, img: "p05-028", d: "Repinique mor 14\"x50 cm com 6 afinações, aro tipo bola.", f: "REPINIQUE MOR 14\"X50 CM COM 06 AF." },
      { sid: "repi-mor-16", l: "16\"", n: "Repinique Mor 16\"x50 cm", price: 410, img: "p05-029", d: "Repinique mor 16\"x50 cm com 6 afinações, aro tipo bola.", f: "REPINIQUE MOR 16\"X50 CM COM 06 AF." },
      { sid: "repi-mor-18", l: "18\"", n: "Repinique Mor 18\"x50 cm", price: 550, ilus: true, d: "Repinique mor 18\"x50 cm com 6 afinações, aro tipo bola.", f: "REPINIQUE MOR 18\"X50 CM COM 06 AF." }
    ] } },

  /* TAMBORINS E FRIGIDEIRA */
  { id: 'tamb-color', cat: 'tamborins', nome: 'Tamborim Aço Inox Colorido 6 cm', desc: 'Aço inox colorido, 6 cm de altura, ganchos achatados. Cores: branco, preto, azul e vermelho, todas no mesmo valor.', price: 200, img: 'w39', fotos: ['w39', 'w20', 'w21', 'w22'], destaque: true,
    opts: { nome: 'Cor', itens: [{ l: 'Preto', img: 'w39' }, { l: 'Vermelho', img: 'w20' }, { l: 'Branco', img: 'w21' }, { l: 'Azul', img: 'w22' }] } },
  { id: "tamb-inox", cat: "tamborins", nome: "Tamborim Aço Inox", desc: "", price: 160, img: "tamb-inox-6", destaque: true,
    separar: true, opts: { nome: "Medida", itens: [
      { sid: "tamb-inox-6", l: "6 cm", n: "Tamborim Aço Inox 6 cm", price: 160, img: "tamb-inox-6", d: "Tamborim em aço inox, aro de 6 cm de altura (alto).", f: "TAMBORIM AÇO INOX 06CM" },
      { sid: "tamb-inox-5", l: "5 cm", n: "Tamborim Aço Inox 5 cm", price: 160, img: "tamb-inox-5", d: "Tamborim em aço inox, aro de 5 cm de altura (baixo).", f: "TAMBORIM AÇO INOX 05CM" }
    ] } },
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
  { id: "baq-repi", cat: "baquetas", nome: "Baqueta para Repinique", desc: "", price: 7.5, img: "w33",
    separar: true, opts: { nome: "Medida", itens: [
      { sid: "baq-repi-jatoba", l: "Jatobá", n: "Baqueta para Repinique Jatobá", price: 7.5, img: "w33", d: "Baqueta de repinique em jatobá.", f: "BAQUETA PARA REPINIQUE JATOBA" },
      { sid: "baq-repi-conica", l: "Cônica", n: "Baqueta para Repinique Cônica Jatobá", price: 13, img: "w33", ilus: true, d: "Baqueta de repinique cônica em jatobá.", f: "BAQUETA PARA REPINIQUE CONICA JATOBA" },
      { sid: "baq-repi-marfim", l: "Marfim", n: "Baqueta para Repinique Marfim", price: 5, img: "w33", ilus: true, d: "Baqueta de repinique marfim.", f: "BAQUETA PARA REPINIQUE MARFIM" }
    ] } },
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
  { id: "tala-mosq", cat: "talabartes", nome: "Talabarte Mosquete Simples", desc: "", price: 18, img: null,
    separar: true, opts: { nome: "Medida", itens: [
      { sid: "tala-mosq-1", l: "1 gancho", n: "Talabarte 1 Gancho Mosquete Simples", price: 18, d: "Talabarte com 1 gancho mosquete simples.", f: "TALABARTE 1 GANCHO - MOSQUETE SIMPLES" },
      { sid: "tala-mosq-2", l: "2 ganchos", n: "Talabarte 2 Ganchos Mosquete Simples", price: 18, d: "Talabarte com 2 ganchos mosquete simples.", f: "TALABARTE 02 GANCHOS - MOSQUETE SIMPLES" }
    ] } },

  /* AROS */
  { id: "aros", cat: "aros", nome: "Par de Aros Tipo Bola", desc: "", price: 80, img: null,
    separar: true, opts: { nome: "Medida", itens: [
      { sid: "aros-8-10", l: "8\" e 10\"", n: "Par de Aros Tipo Bola 8\" e 10\"", price: 80, d: "Par de aros tipo bola 8\" (4 afinações) e 10\" (6 afinações).", f: "PAR DE ARO TIPO BOLA 08\" 04 AF. E 10\" 06 AF." },
      { sid: "aros-12", l: "12\"", n: "Par de Aros Tipo Bola 12\"", price: 85, d: "Par de aros tipo bola 12\": repinique 8 afinações ou caixa 6 afinações.", f: "PAR DE ARO TIPO BOLA 12\" REP. 08 AF. / CAIXA 06 AF." },
      { sid: "aros-14", l: "14\"", n: "Par de Aros Tipo Bola 14\"", price: 90, d: "Par de aros tipo bola 14\", 6 afinações.", f: "PAR DE ARO TIPO BOLA 14\" 06 AFINAÇÕES" },
      { sid: "aros-16", l: "16\"", n: "Par de Aros Tipo Bola 16\"", price: 100, d: "Par de aros tipo bola 16\", 6 afinações.", f: "PAR DE ARO TIPO BOLA 16\" 06 AFINAÇÕES" },
      { sid: "aros-18", l: "18\"", n: "Par de Aros Tipo Bola 18\"", price: 115, d: "Par de aros tipo bola 18\", 8 afinações.", f: "PAR DE ARO TIPO BOLA 18\" 08 AFINAÇÕES" },
      { sid: "aros-20", l: "20\"", n: "Par de Aros Tipo Bola 20\"", price: 125, d: "Par de aros tipo bola 20\", 8 afinações.", f: "PAR DE ARO TIPO BOLA 20\" 08 AFINAÇÕES" },
      { sid: "aros-22", l: "22\"", n: "Par de Aros Tipo Bola 22\"", price: 130, d: "Par de aros tipo bola 22\", 10 afinações.", f: "PAR DE ARO TIPO BOLA 22\" 10 AFINAÇÕES" },
      { sid: "aros-24", l: "24\"", n: "Par de Aros Tipo Bola 24\"", price: 140, d: "Par de aros tipo bola 24\", 10 afinações.", f: "PAR DE ARO TIPO BOLA 24\" 10 AFINAÇÕES" },
      { sid: "aros-26", l: "26\"", n: "Par de Aros Tipo Bola 26\"", price: 155, d: "Par de aros tipo bola 26\", 10 afinações.", f: "PAR DE ARO TIPO BOLA 26\" 10 AFINAÇÕES" },
      { sid: "aros-28", l: "28\"", n: "Par de Aros Tipo Bola 28\"", price: 185, d: "Par de aros tipo bola 28\", 12 afinações.", f: "PAR DE ARO TIPO BOLA 28\" 12 AFINAÇÕES" }
    ] } },

  /* ACESSÓRIOS E PEÇAS */
  { id: 'chave-t', cat: 'acessorios', nome: 'Chave de Afinação Especial "T"', desc: 'Chave de afinação formato T.', price: 32, img: 'w05' },
  { id: 'chave-l', cat: 'acessorios', nome: 'Chave de Afinação Especial "L"', desc: 'Chave de afinação formato L.', price: 32, img: 'w03' },
  { id: 'chave-man', cat: 'acessorios', nome: 'Chave Manivela Torneada', desc: 'Chave de afinação especial, manivela torneada.', price: 38, img: 'w04' },
  { id: "chave-tamb", cat: "acessorios", nome: "Chave para Tamborim", desc: "", price: 10, img: null,
    separar: true, opts: { nome: "Medida", itens: [
      { sid: "chave-tamb-simples", l: "Simples", n: "Chave para Tamborim Simples", price: 10, d: "Chave de afinação simples para tamborim.", f: "CHAVE PARA TAMBORIM SIMPLES" },
      { sid: "chave-tamb-especial", l: "Especial", n: "Chave para Tamborim Especial", price: 20, d: "Chave de afinação especial para tamborim.", f: "CHAVE PARA TAMBORIM ESPECIAL" }
    ] } },
  { id: "tirante", cat: "acessorios", nome: "Tirante", desc: "", price: 9, img: "tirantes-surdo",
    separar: true, opts: { nome: "Medida", itens: [
      { sid: "tirante-surdo-47", l: "Surdo 47 cm", n: "Tirante para Surdo 47 cm", price: 9, img: "tirantes-surdo", d: "Tirante de surdo 47 cm, rosca dupla, acabamento tipo unha.", f: "TIRANTE PARA SURDO 47CM" },
      { sid: "tirante-surdo-52", l: "Surdo 52 cm", n: "Tirante para Surdo 52 cm", price: 9, img: "tirantes-surdo", d: "Tirante de surdo 52 cm, rosca dupla, acabamento tipo unha.", f: "TIRANTE PARA SURDO 52CM" },
      { sid: "tirante-surdo-62", l: "Surdo 62 cm", n: "Tirante para Surdo 62 cm", price: 9, img: "tirantes-surdo", d: "Tirante de surdo 62 cm, rosca dupla, acabamento tipo unha.", f: "TIRANTE PARA SURDO 62CM" },
      { sid: "tirante-repi", l: "Repinique 32 cm", n: "Tirante para Repinique 32 cm", price: 5, img: "w14", d: "Tirante de repinique 32 cm.", f: "TIRANTE PARA REPINIQUE 32CM" },
      { sid: "tirante-caixa", l: "Caixa", n: "Tirante para Caixa", price: 4, img: "w14", d: "Tirante de caixa.", f: "TIRANTE PARA CAIXA" }
    ] } },
  { id: "puxador", cat: "acessorios", nome: "Puxador de Bordão", desc: "", price: 11, img: "w00",
    separar: true, opts: { nome: "Medida", itens: [
      { sid: "puxador-especial", l: "Especial", n: "Puxador de Bordão Especial", price: 11, img: "w00", d: "Puxador de bordão especial.", f: "PUXADOR DE BORDÃO ESPECIAL" },
      { sid: "puxador-simples", l: "Simples", n: "Puxador de Bordão Simples", price: 4, d: "Puxador de bordão simples.", f: "PUXADOR DE BORDÃO SIMPLES" }
    ] } },
  { id: 'bordao', cat: 'acessorios', nome: 'Bordão Especial', desc: 'Preço por unidade.', price: 6.5, img: null },
  { id: 'gancho-tamb', cat: 'acessorios', nome: 'Gancho com Porca para Tamborim', desc: 'Preço por unidade.', price: 6, img: 'w09' },
  { id: 'base-tamb', cat: 'acessorios', nome: 'Base para Tamborim', desc: 'Preço por unidade.', price: 4, img: null },
  { id: "porca", cat: "acessorios", nome: "Porca de Latão", desc: "", price: 4, img: "w01",
    separar: true, opts: { nome: "Medida", itens: [
      { sid: "porca-alta", l: "Alta", n: "Porca Alta de Latão", price: 4, img: "w01", d: "Porca alta em latão para afinação.", f: "PORCA ALTA DE LATÃO" },
      { sid: "porca-baixa", l: "Baixa", n: "Porca Baixa de Latão", price: 3, img: "w02", d: "Porca baixa em latão para afinação.", f: "PORCA BAIXA DE LATÃO" }
    ] } },
  { id: 'bala-aro', cat: 'acessorios', nome: 'Bala para Aro', desc: 'Preço por unidade.', price: 9, img: null },
  { id: 'gambito', cat: 'acessorios', nome: 'Gambito Maciço para Cuíca', desc: 'Gambito maciço de reposição.', price: 10, img: null },
  { id: "arquilho", cat: "acessorios", nome: "Arquilho", desc: "", price: 22, img: null,
    separar: true, opts: { nome: "Medida", itens: [
      { sid: "arquilho-cuica", l: "Cuíca", n: "Arquilho para Cuíca 8\" ou 10\"", price: 22, d: "Arquilho para cuíca de 8\" ou 10\".", f: "ARQUILHO PARA CUICA 08\" OU 10\"" },
      { sid: "arquilho-surdo", l: "Surdo", n: "Arquilho para Surdo", price: 28, d: "Arquilho para surdo.", f: "ARQUILHO PARA SURDO" }
    ] } },
  { id: 'apito-sharx', cat: 'acessorios', nome: 'Apito Fox 40 Sharx', desc: 'Apito de mestre de bateria.', price: 120, img: 'p15-072', cut: true },
  { id: 'apito-classic', cat: 'acessorios', nome: 'Apito Fox 40 Classic', desc: 'Apito de mestre de bateria.', price: 70, img: 'p15-073', cut: true },

  /* PELES (fora da lista de 2026: confirmar com o Accacio) */
  { id: 'pele-cuica', cat: 'peles', nome: 'Pele de Cuíca Empachada', desc: 'Empachada no aro de madeira, gambito maciço.', price: 60, img: 'w40',
    separar: true, opts: { nome: 'Medida', itens: [{ sid: 'pele-cuica-6', l: '6"', n: 'Pele de Cuíca Empachada 6"', price: 60, f: 'PELE CUICA 06"' }, { sid: 'pele-cuica-8', l: '8"', n: 'Pele de Cuíca Empachada 8"', price: 85, cod: '314', f: 'PELE CUICA 08"' }, { sid: 'pele-cuica-9', l: '9.1/2"', n: 'Pele de Cuíca Empachada 9.1/2"', price: 90, cod: '1570', f: 'PELE CUICA 9,5"' }, { sid: 'pele-cuica-10', l: '10"', n: 'Pele de Cuíca Empachada 10"', price: 90, cod: '815', f: 'PELE CUICA 10"' }] } },
  { id: 'pele-leitosa', cat: 'peles', nome: 'Pele Leitosa', desc: '', price: 7, img: 'w10', fotos: ['w10', 'w13', 'w08'],
    separar: true, opts: { nome: 'Medida', itens: [
      { sid: "pele-leitosa-6", l: "6\"", n: "Pele Leitosa 6\"", price: 7, cod: "03", d: "Pele leitosa 6\", perfil fino.", f: "PELE LEITOSA 06\" PERFIL FINO" },
      { sid: "pele-leitosa-8", l: "8\"", n: "Pele Leitosa 8\"", price: 9, cod: "04", d: "Pele leitosa 8\", perfil fino.", f: "PELE LEITOSA 08\" PERFIL FINO" },
      { sid: "pele-leitosa-10", l: "10\"", n: "Pele Leitosa 10\"", price: 10, cod: "05", d: "Pele leitosa 10\", perfil fino.", f: "PELE LEITOSA 10\" PERFIL FINO" },
      { sid: "pele-leitosa-11", l: "11\"", n: "Pele Leitosa 11\"", price: 12, cod: "06", d: "Pele leitosa 11\", perfil fino.", f: "PELE LEITOSA 11\" PERFIL FINO" },
      { sid: "pele-leitosa-12", l: "12\"", n: "Pele Leitosa 12\"", price: 13, cod: "07", d: "Pele leitosa 12\", perfil fino.", f: "PELE LEITOSA 12\" PERFIL FINO" },
      { sid: "pele-leitosa-13", l: "13\"", n: "Pele Leitosa 13\"", price: 14, cod: "08", d: "Pele leitosa 13\", perfil fino.", f: "PELE LEITOSA 13\" PERFIL FINO" },
      { sid: "pele-leitosa-14", l: "14\"", n: "Pele Leitosa 14\"", price: 15, cod: "09", d: "Pele leitosa 14\", perfil fino.", f: "PELE LEITOSA 14\" PERFIL FINO" },
      { sid: "pele-leitosa-16", l: "16\"", n: "Pele Leitosa 16\"", price: 34, cod: "10", d: "Pele leitosa 16\", perfil largo.", f: "PELE LEITOSA 16\" PERFIL LARGO" },
      { sid: "pele-leitosa-18", l: "18\"", n: "Pele Leitosa 18\"", price: 38, cod: "11", d: "Pele leitosa 18\", perfil largo.", f: "PELE LEITOSA 18\" PERFIL LARGO" },
      { sid: "pele-leitosa-20", l: "20\"", n: "Pele Leitosa 20\"", price: 43, cod: "12", d: "Pele leitosa 20\", perfil largo.", f: "PELE LEITOSA 20\" PERFIL LARGO" },
      { sid: "pele-leitosa-22", l: "22\"", n: "Pele Leitosa 22\"", price: 48, cod: "13", d: "Pele leitosa 22\", perfil largo.", f: "PELE LEITOSA 22\" PERFIL LARGO" },
      { sid: "pele-leitosa-24", l: "24\"", n: "Pele Leitosa 24\"", price: 52, cod: "14", d: "Pele leitosa 24\", perfil largo.", f: "PELE LEITOSA 24\" PERFIL LARGO" },
      { sid: "pele-leitosa-26", l: "26\"", n: "Pele Leitosa 26\"", price: 56, cod: "15", d: "Pele leitosa 26\", perfil largo.", f: "PELE LEITOSA 26\" PERFIL LARGO" },
      { sid: "pele-leitosa-28", l: "28\"", n: "Pele Leitosa 28\"", price: 145, cod: "1865", d: "Pele leitosa 28\", perfil largo.", f: "PELE LEITOSA 28\" PERFIL LARGO" }
    ] } },
  { id: 'pele-couro', cat: 'peles', nome: 'Pele de Couro', desc: '', price: 20, img: 'w12',
    separar: true, opts: { nome: 'Medida', itens: [
      { sid: "pele-couro-6", l: "6\"", n: "Pele de Couro 6\"", price: 20, cod: "2018", d: "Pele de couro prensada 6\".", f: "PELE DE COURO 06\"" },
      { sid: "pele-couro-8", l: "8\"", n: "Pele de Couro 8\"", price: 22, cod: "1966", d: "Pele de couro prensada 8\".", f: "PELE DE COURO 08\"" },
      { sid: "pele-couro-10", l: "10\"", n: "Pele de Couro 10\"", price: 40, cod: "1105", d: "Pele de couro prensada 10\".", f: "PELE DE COURO 10\"" },
      { sid: "pele-couro-11", l: "11\"", n: "Pele de Couro 11\"", price: 43, cod: "1106", d: "Pele de couro prensada 11\".", f: "PELE DE COURO 11\"" },
      { sid: "pele-couro-12", l: "12\"", n: "Pele de Couro 12\"", price: 47, cod: "1107", d: "Pele de couro prensada 12\".", f: "PELE DE COURO 12\"" },
      { sid: "pele-couro-13", l: "13\"", n: "Pele de Couro 13\"", price: 58, d: "Pele de couro prensada 13\".", f: "PELE DE COURO 13\"" },
      { sid: "pele-couro-14", l: "14\"", n: "Pele de Couro 14\"", price: 68, cod: "772", d: "Pele de couro prensada 14\".", f: "PELE DE COURO 14\"" },
      { sid: "pele-couro-16", l: "16\"", n: "Pele de Couro 16\"", price: 100, cod: "1886", d: "Pele de couro prensada 16\".", f: "PELE DE COURO 16\"" },
      { sid: "pele-couro-18", l: "18\"", n: "Pele de Couro 18\"", price: 113, cod: "1651", d: "Pele de couro prensada 18\".", f: "PELE DE COURO 18\"" },
      { sid: "pele-couro-20", l: "20\"", n: "Pele de Couro 20\"", price: 128, cod: "2047", d: "Pele de couro prensada 20\".", f: "PELE DE COURO 20\"" },
      { sid: "pele-couro-22", l: "22\"", n: "Pele de Couro 22\"", price: 143, cod: "1125", d: "Pele de couro prensada 22\".", f: "PELE DE COURO 22\"" },
      { sid: "pele-couro-24", l: "24\"", n: "Pele de Couro 24\"", price: 157, cod: "1853", d: "Pele de couro prensada 24\".", f: "PELE DE COURO 24\"" },
      { sid: "pele-couro-26", l: "26\"", n: "Pele de Couro 26\"", price: 184, cod: "1262", d: "Pele de couro prensada 26\".", f: "PELE DE COURO 26\"" },
      { sid: "pele-couro-28", l: "28\"", n: "Pele de Couro 28\"", price: 200, cod: "921", d: "Pele de couro prensada 28\".", f: "PELE DE COURO 28\"" },
      { sid: "pele-couro-29", l: "29\"", n: "Pele de Couro 29\"", price: 230, cod: "922", d: "Pele de couro prensada 29\".", f: "PELE DE COURO 29\"" }
    ] } },

  /* PERSONALIZAÇÃO — Adesivos e Peles 2027 */
  { id: 'pele-sublimada', cat: 'personalizacao', nome: 'Pele Sublimada', ilustrativa: true, desc: 'Pele com a arte do seu grupo, escola ou bloco. Preço unitário por medida: até 9 peças de uma medida fica o valor cheio, a partir de 10 da mesma medida entra o preço de quantidade. Até 9 peles vale o preço de balcão. A partir de 10 peles sublimadas no pedido, todas saem pelo preço de quantidade.', price: 37, img: 'arte-pele', destaque: true,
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


/* Descrição técnica de cada item (igual à lista de preços), usada no orçamento item por item */
window.FICHAS = {
  'caixa-mala': 'CAIXA MALACACHETA 12"X20 CM', 'caixa-mala-15': 'CAIXA MALACACHETA 12"X15 CM', 'caixa-mala-10': 'CAIXA MALACACHETA 10"X20 CM 04 LINHAS',
  'caixa-tarol': 'CAIXA TAROL 12"X10CM', 'caixa-vazada': 'CAIXA MALACACHETA VAZADA 12"X20 CM', 'caixa-guerra': 'CAIXA GUERRA 14"X20 CM',
  'repi-12': 'REPINIQUE 12"X30CM 08 AF.', 'repi-10': 'REPINIQUE 10"X30 CM 06 AF.',
  'tamb-color': 'TAMBORIM AÇO INOX COLORIDO 06CM', 'tamb-madeira': 'TAMBORIM MADEIRA', 'tamb-abs': 'TAMBORIM ABS', 'tamb-alu5': 'TAMBORIM DE ALUMINIO LISO 5CM', 'frigideira': 'FRIGIDEIRA EM AÇO INOX COM BAQUETA',
  'cuica-zinc': 'CUICA AÇO INOX AROS ZINCADOS, 08 AF.', 'cuica-crom': 'CUICA AÇO INOX AROS CROMADOS, 08 AF.', 'cuica-acrilico': 'CUICA 10"X30CM EM ACRILICO AROS CROMADOS 08 AF.', 'cuica-vazada': 'CUICA 10"X30CM VAZADA AROS CROMADOS 08 AF.', 'cuica-alu8': 'CUICA 08"X30CM EM ALUMINIO 06 AF.',
  'agogo-inox': 'AGOGO 04 COPOS EM AÇO INOX', 'agogo-niq': 'AGOGO 04 COPOS NIQUELADO', 'choc-inox': 'CHOCALHO MAD. PLATINELAS DE AÇO INOX', 'choc-galv': 'CHOCALHO DE MAD. PLAT. AÇO GALVANIZADO', 'choc-inf': 'CHOCALHO MAD. INFANTIL PLAT. AÇO GALVANIZADO', 'timbal': 'TIMBAL 14X90CM ALUMINIO 16 AF.',
  'baq-surdo': 'BAQUETA DE SURDO CABO DE MADEIRA', 'maceta-12': 'MACETA PARA SURDO 1ª E 2ª DUPLA CAMADA DE ESPUMA UND.', 'maceta-coq': 'MACETA PARA SURDO 3ª COQUINHO UND.', 'baquetao': 'BAQUETÃO 1ª P/ SURDO CABO MADEIRA 10 CAMADAS DE ESPUMA', 'macetao': 'MACETÃO 1ª COM 10 CAMADAS DE ESPUMA',
  'baq-caixa': 'BAQUETA DE CAIXA', 'baq-bacurinha': 'PAR DE BAQUETA BACURINHA NYLON', 'baq-tamb-simples': 'BAQUETA PARA TAMBORIM SIMPLES EJETADA 03 PONTAS', 'baq-tamb-esp': 'BAQUETA PARA TAMBORIM ESPECIAL 03 PONTAS', 'baq-tamb-reg': 'BAQUETA PARA TAMBORIM COM REGULAGEM 03 PONTAS', 'baq-cot-3': 'BAQUETA PARA TAMBORIM COTONETE 03 PONTAS', 'baq-cot-5': 'BAQUETA PARA TAMBORIM COTONETE 05 PONTAS',
  'tala-surdo': 'TALABARTE P/ SURDO COM OMBREIRA - 7CM DE LARGURA', 'tala-caixa': 'TALABARTE PARA CAIXA E REPINIQUE DENTE DE COELHO - 5CM', 'tala-2g': 'TALABARTE 02 GANCHOS DENTE DE COELHO - 5CM',
  'chave-t': 'CHAVE DE AFINAÇÃO ESPECIAL "T"', 'chave-l': 'CHAVE DE AFINAÇÃO ESPECIAL "L"', 'chave-man': 'CHAVE DE AFINAÇÃO ESPECIAL MANIVELA - TORNEADA', 'bordao': 'BORDÃO ESPECIAL UNIDADE', 'gancho-tamb': 'GANCHO COM PORCA PARA TAMBORIM', 'base-tamb': 'BASE PARA TAMBORIM', 'bala-aro': 'BALA PARA ARO', 'gambito': 'GAMBITO PARA CUICA MACIÇO',
  'apito-sharx': 'APITO SHARX', 'apito-classic': 'APITO CLASSIC'
};

/* Código interno de cada item (o mesmo do sistema da nota). Preencher: 'id-do-produto': 'CÓDIGO' */
window.CODIGOS = {
};

/* Cada medida/modelo vira um produto separado, com a própria foto e descrição.
   Assim o cliente vê exatamente o item que está pedindo. */
(function separar() {
  const novo = [], remap = {};
  window.PRODUTOS.forEach(p => {
    if (!p.separar) { if (!p.ficha && window.FICHAS[p.id]) p.ficha = window.FICHAS[p.id]; novo.push(p); return; }
    p.opts.itens.forEach((o, i) => {
      const id = o.sid || (p.id + '-' + i);
      remap[p.id + ':' + i] = id; if (i === 0) remap[p.id] = id;
      novo.push({ id, cat: p.cat, nome: o.n || (p.nome + ' ' + o.l), desc: o.d || p.desc, ficha: o.f || '',
        price: o.price != null ? o.price : p.price, p10: o.p10, img: o.img || p.img, ilustrativa: !!(o.ilus || (!o.img && p.ilustrativa)),
        destaque: p.destaque && i === 0, fotos: o.fotos || (o.img ? undefined : p.fotos), cod: o.cod, foraLista: p.foraLista, cut: o.img ? false : p.cut, grupo: p.id });
    });
  });
  novo.forEach(x => { if (window.CODIGOS[x.id]) x.cod = window.CODIGOS[x.id]; });
  window.PRODUTOS.length = 0; novo.forEach(x => window.PRODUTOS.push(x));
  window.REMAP = remap;
  window.NAIPES.forEach(n => { n.modelos = n.modelos.map(m => remap[m] || m); n.acess = n.acess.map(([id, k]) => [remap[id] || id, k]); });
})();


/* Fotos e descrições que o Accacio mandou em 17/12 (cada foto respondida com o que é).
   Aplicado depois de separar as medidas. Pra mudar um produto: ajusta aqui. */
(function ajustes() {
  const A = {
    'base-tamb': { img: 'base-tamborim' },
    'arquilho-cuica': { img: 'arquilho-madeira', desc: 'Arquilho de madeira para cuíca de 8" ou 10".' },
    'arquilho-surdo': { img: 'arquilho-madeira', price: null, ilustrativa: true, desc: 'Arquilho de madeira para surdo. Muda só o tamanho: diz a medida do surdo que eu confirmo o valor.' },
    'gancho-tamb': { img: 'gancho-tamborim' },
    'bordao': { img: 'bordao' },
    'baq-bacurinha': { img: 'baq-bacurinha' },
    'tala-mosq-1': { img: 'talabarte-1-gancho' },
    'tala-mosq-2': { img: 'talabarte-2-ganchos' },
    'caixa-guerra': { img: 'caixa-guerra' },
    'caixa-vazada': { img: 'caixa-vazada' },
    'choc-inf': { img: 'chocalho-infantil' },
    'baquetao': { img: 'baquetao' },
    'pelicula-cob': { img: 'pelicula-cobertura' },
    'baq-surdo': { nome: 'Baqueta de Surdo 1ª e 2ª Tradicional', img: 'baq-surdo-12', desc: 'Baqueta tradicional para surdo de primeira e de segunda. Preço por unidade.', ficha: 'BAQUETA DE SURDO 1ª E 2ª TRADICIONAL' },
    'timbal': { img: 'timbal-1', fotos: ['timbal-1', 'timbal-2'], desc: 'Timbal 14"x90 cm em alumínio, 16 afinações.' },
    'baq-tamb-simples': { nome: 'Baqueta de Tamborim Simples Injetada', img: 'baq-tamb-ejetada', desc: 'Injetada, 3 pontas. Preço por unidade.' },
    'puxador-simples': { img: 'puxador-simples' },
    'gambito': { img: 'gambito' },
    'caixa-mala-15': { img: 'caixa-12x15-b', fotos: ['caixa-12x15-b', 'caixa-12x15'], desc: 'Aro tipo bola, pele leitosa, porcas em latão, 6 linhas de bordão.' },
    'caixa-mala-10': { img: 'caixa-10x20', desc: 'Aro tipo bola, pele leitosa, porcas em latão, 4 linhas de bordão.' },
    'repi-10': { img: 'repinique-10' },
    'bacurinha-6': { img: 'bacurinha-6', desc: 'Repinique 6"x30 cm (bacurinha), 4 afinações, aro tipo bola.' },
    'bacurinha-8': { img: 'bacurinha-8', desc: 'Repinique 8"x30 cm (bacurinha), 6 afinações, aro tipo bola.', ficha: 'REPINIQUE 08"X30CM (BACURINHA) 06 AF.' },
    'cuica-alu8': { img: 'cuica-alu8-b', fotos: ['cuica-alu8-b', 'cuica-alu8'] },
    'cuica-acrilico': { fotos: ['cuica-acrilico-3', 'cuica-acrilico-1', 'cuica-acrilico-2'], img: 'cuica-acrilico-3',
      desc: 'Corpo em acrílico, 10"x30 cm, 8 afinações, aros cromados, pele empachada no aro de madeira e gambito maciço, porcas altas em latão. Sob encomenda ou consultar disponibilidade.' },
    'apito-sharx': { nome: 'Apito Convoy Sport Sharx', img: 'apito-sharx', desc: 'Apito de mestre de bateria, som bem alto. Cores sortidas.', ficha: 'APITO CONVOY SPORT SHARX' },
    'baq-caixa': { nome: 'Baqueta de Caixa Ponta Oliva', img: 'baq-caixa-par', fotos: ['baq-caixa-par', 'baq-caixa-oliva', 'baq-caixa-ponta'], desc: 'Baqueta de madeira para caixa, ponta oliva.', ficha: 'BAQUETA DE CAIXA PONTA OLIVA' },
    'baq-repi-conica': { img: 'baq-repi-conica-2', fotos: ['baq-repi-conica-2', 'baq-repi-conica'], ilustrativa: false },
    'baq-repi-marfim': { nome: 'Baqueta para Repinique Marfim Reta', img: 'baq-repi-marfim', ilustrativa: false, desc: 'Baqueta de repinique marfim, reta.', ficha: 'BAQUETA PARA REPINIQUE MARFIM RETA' },
    'baq-repi-jatoba': { nome: 'Baqueta para Repinique Jatobá Reta', img: 'baq-repi-jatoba-2', fotos: ['baq-repi-jatoba-2', 'baq-repi-jatoba'], desc: 'Baqueta de repinique em jatobá, reta.', ficha: 'BAQUETA PARA REPINIQUE JATOBA RETA' },
    'tamb-color': { fotos: ['w39', 'tamb-color-interno'], desc: 'Aço inox colorido, 6 cm de altura, ganchos achatados, acabamento interno mais confortável pra mão. Cores: branco, preto, azul e vermelho, todas no mesmo valor.' },
    'tamb-inox-6': { fotos: ['tamb-inox-6', 'tamb-inox-interno'], desc: 'Tamborim em aço inox, aro de 6 cm de altura (alto), acabamento interno mais confortável pra mão.' },
    'tamb-inox-5': { img: 'tamb-inox-5b', fotos: ['tamb-inox-5b', 'tamb-inox-5', 'tamb-inox-interno'], desc: 'Tamborim em aço inox, aro de 5 cm de altura (baixo), acabamento interno mais confortável pra mão.' },
    'tamb-abs': { img: 'tamb-abs-2', fotos: ['tamb-abs-2', 'tamb-abs-1', 'w18'] },
    'chave-tamb-simples': { img: 'chave-tamb-simples' },
    'chave-tamb-especial': { img: 'chave-tamb-especial' },
    'tirante-surdo-47': { img: 'tirantes-surdo' }, 'tirante-surdo-52': { img: 'tirantes-surdo' }, 'tirante-surdo-62': { img: 'tirantes-surdo' },
    'tirante-repi': { img: 'tirantes-repi-caixa', fotos: ['tirantes-repi-caixa', 'w14'] },
    'tirante-caixa': { img: 'tirantes-repi-caixa', fotos: ['tirantes-repi-caixa', 'w14'] },
    'aros-16': { img: 'aro-surdo-8af', ilustrativa: true },
    'aros-18': { img: 'aro-surdo-8af' }, 'aros-20': { img: 'aro-surdo-8af' },
    'aros-22': { img: 'aro-surdo-10af' }, 'aros-24': { img: 'aro-surdo-10af' }, 'aros-26': { img: 'aro-surdo-10af' }, 'aros-28': { img: 'aro-surdo-10af', ilustrativa: true }
  };
  const P = window.PRODUTOS;
  P.forEach(p => {
    const a = A[p.id]; if (!a) return;
    Object.assign(p, a);
    if (a.img && !a.fotos) p.fotos = undefined;
    if (a.img && a.ilustrativa === undefined) p.ilustrativa = false;
    if (a.img) p.cut = false;
    if (p.cat === 'aros') p.desc = (p.desc || '').replace(/\s*Também vendemos.*$/, '') + ' Também vendemos o aro por unidade, é só pedir.';
  });
  // produtos novos (valor confirmado pelo Accacio no WhatsApp quando não tem preço)
  // aros de 12" e 14": um item pra cada instrumento (mesmo valor), pra saber pra qual é
  const iA = id => P.findIndex(p => p.id === id);
  [['aros-12', [
    { id: 'aros-12-repi', nome: 'Par de Aros 12" para Repinique', desc: 'Par de aros tipo bola 12" para repinique, 8 afinações.', ficha: 'PAR DE ARO TIPO BOLA 12" REPINIQUE 08 AF.', img: 'aro-repinique-8af' },
    { id: 'aros-12-caixa', nome: 'Par de Aros 12" para Caixa', desc: 'Par de aros tipo bola 12" para caixa, 6 afinações.', ficha: 'PAR DE ARO TIPO BOLA 12" CAIXA 06 AF.', img: 'aro-caixa-6af-1', fotos: ['aro-caixa-6af-1', 'aro-caixa-6af-2'] }]],
   ['aros-14', [
    { id: 'aros-14-caixa', nome: 'Par de Aros 14" para Caixa', desc: 'Par de aros tipo bola 14" para caixa, 6 afinações.', ficha: 'PAR DE ARO TIPO BOLA 14" CAIXA 06 AF.', img: 'aro-caixa-6af-1', fotos: ['aro-caixa-6af-1', 'aro-caixa-6af-2'] },
    { id: 'aros-14-mor', nome: 'Par de Aros 14" para Repinique Mor', desc: 'Par de aros tipo bola 14" para repinique mor, 6 afinações.', ficha: 'PAR DE ARO TIPO BOLA 14" REPINIQUE MOR 06 AF.', img: 'aro-caixa-6af-1', ilustrativa: true }]]
  ].forEach(([velho, novos2]) => {
    const i = iA(velho); if (i < 0) return; const base = P[i];
    const itens = novos2.map(n => ({ cat: 'aros', price: base.price, ...n, desc: n.desc + ' Também vendemos o aro por unidade, é só pedir.' }));
    itens.forEach(n => { if (window.CODIGOS[n.id]) n.cod = window.CODIGOS[n.id]; });
    P.splice(i, 1, ...itens);
    Object.keys(window.REMAP).forEach(k => { if (window.REMAP[k] === velho) window.REMAP[k] = itens[0].id; });
  });
  const novos = [
    { id: 'baq-surdo-3', cat: 'baquetas', nome: 'Baqueta de Surdo 3ª Tradicional', desc: 'Baqueta tradicional para surdo de terceira. Preço por unidade.', ficha: 'BAQUETA DE SURDO 3ª TRADICIONAL', price: 23, img: 'baq-surdo-3' },
    { id: 'aro-tamb-6', cat: 'aros', nome: 'Aro para Tamborim 6"', desc: 'Aro de reposição para tamborim de 6".', ficha: 'ARO PARA TAMBORIM 06"', price: 10, img: 'aro-tamborim-6' },
    { id: 'terminal-bordao', cat: 'acessorios', nome: 'Terminal para Bordão', desc: 'Terminal de fixação do bordão da caixa.', ficha: 'TERMINAL PARA BORDÃO', price: null, img: 'terminal-bordao-1', fotos: ['terminal-bordao-1', 'terminal-bordao-2'] },
    { id: 'pele-cristal-tamb-6', cat: 'peles', nome: 'Pele Cristal para Tamborim 6"', desc: 'Pele cristal de 250 micras de espessura, para tamborim de 6".', ficha: 'PELE CRISTAL PARA TAMBORIM 06" 250 MICRAS', price: null, img: 'pele-cristal-tamb-6', fotos: ['pele-cristal-tamb-6', 'pele-cristal'] },
    { id: 'pele-cristal-repi-12', cat: 'peles', nome: 'Pele Cristal para Repinique 12"', desc: 'Pele cristal de 250 micras de espessura, para repinique de 12".', ficha: 'PELE CRISTAL PARA REPINIQUE 12" 250 MICRAS', price: null, img: 'pele-cristal-repi-12', fotos: ['pele-cristal-repi-12', 'pele-cristal'] },
    { id: 'pele-estudo-tamb', cat: 'peles', nome: 'Pele de Estudo para Tamborim', desc: 'Pele de estudo (abafada) para treinar sem incomodar.', ficha: 'PELE DE ESTUDO PARA TAMBORIM', price: null, img: 'pele-estudo-tamb' },
    { id: 'pele-estudo-12', cat: 'peles', nome: 'Pele de Estudo para Caixa e Repinique 12"', desc: 'Pele de estudo (abafada) de 12", serve em caixa e repinique.', ficha: 'PELE DE ESTUDO PARA CAIXA / REPINIQUE 12"', price: null, img: 'pele-estudo-12' }
  ];
  novos.forEach(n => { if (!P.some(p => p.id === n.id)) { if (window.CODIGOS[n.id]) n.cod = window.CODIGOS[n.id]; P.push(n); } });
})();
