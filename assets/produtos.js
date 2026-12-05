/* Catálogo Redenção Instrumentos — edite preços aqui.
   price: número em reais | null = sob consulta (vai como orçamento no WhatsApp)
   opts: variações (cada uma pode ter price e img próprios) */
window.CATS = [
  { id: 'tamborins', nome: 'Tamborins' },
  { id: 'caixas', nome: 'Caixas e repiniques' },
  { id: 'surdos', nome: 'Surdos' },
  { id: 'cuicas', nome: 'Cuícas' },
  { id: 'metais', nome: 'Agogôs, chocalhos e frigideira' },
  { id: 'baquetas', nome: 'Baquetas e macetas' },
  { id: 'talabartes', nome: 'Talabartes' },
  { id: 'peles', nome: 'Peles' },
  { id: 'ferragens', nome: 'Ferragens e chaves' },
  { id: 'apitos', nome: 'Apitos' }
];

window.PRODUTOS = [
  /* TAMBORINS */
  { id: 'tamb-color', cat: 'tamborins', nome: 'Tamborim Linha Color', desc: 'Aço inox, 6 cm de altura, ganchos achatados. O tamborim da Redenção com casco colorido.', price: 200, img: 'w39', fotos: ['w39', 'w20', 'w21', 'w22'], destaque: true,
    opts: { nome: 'Cor', itens: [{ l: 'Preto', img: 'w39' }, { l: 'Vinho', img: 'w20' }, { l: 'Branco', img: 'w21' }, { l: 'Azul', img: 'w22' }] } },
  { id: 'tamb-inox6', cat: 'tamborins', nome: 'Tamborim Aço Inox 6 cm', desc: 'Aço inox, 6 cm de altura, ganchos achatados. Mais conforto na mão e afinação firme.', price: 160, img: 'w06', destaque: true },
  { id: 'tamb-alu5', cat: 'tamborins', nome: 'Tamborim Alumínio 5 cm', desc: 'Alumínio liso, sem emenda, 5 cm de altura.', price: 140, img: 'w19' },
  { id: 'tamb-abs', cat: 'tamborins', nome: 'Tamborim ABS', desc: 'Casco em ABS, 5 cm de altura, cores variadas. Ótimo para começar e para oficinas.', price: 75, img: 'w18',
    opts: { nome: 'Cor', itens: [{ l: 'Verde' }, { l: 'Amarelo' }, { l: 'Azul' }, { l: 'Vermelho' }, { l: 'Branco' }, { l: 'Preto' }] } },
  { id: 'tamb-inox5', cat: 'tamborins', nome: 'Tamborim Aço Inox 5 cm', desc: 'Aço inox, 5 cm de altura.', price: null, img: 'p03-017', cut: true },
  { id: 'tamb-madeira', cat: 'tamborins', nome: 'Tamborim Madeira 5 cm', desc: 'Casco de madeira, 5 cm de altura.', price: null, img: 'p03-020', cut: true },

  /* CAIXAS E REPINIQUES */
  { id: 'caixa-mala', cat: 'caixas', nome: 'Caixa Malacacheta 12"x20 cm', desc: 'Alumínio, linha de 6 bordões. A caixa de bateria de escola de samba.', price: 260, img: 'w46', destaque: true },
  { id: 'caixa-tarol', cat: 'caixas', nome: 'Caixa Tarol 12"x10 cm', desc: 'Tarol com 6 linhas de bordão. Leve, seca e cortante.', price: 220, img: 'w16' },
  { id: 'repi-12', cat: 'caixas', nome: 'Repinique 12"x30 cm', desc: 'Alumínio, 8 afinações, porcas em latão.', price: null, img: 'w27' },
  { id: 'caixa-guerra', cat: 'caixas', nome: 'Caixa de Guerra 14"x20 cm', desc: 'Em alumínio.', price: null, img: 'p04-023', cut: true },
  { id: 'caixa-vazada', cat: 'caixas', nome: 'Caixa Malacacheta Vazada 12"x20 cm', desc: 'Malacacheta com fundo vazado.', price: null, img: 'p04-024', cut: true },
  { id: 'bacurinha', cat: 'caixas', nome: 'Repinique / Bacurinha', desc: 'Repique de mão para bateria de samba e pagode.', price: null, img: 'p05-026', cut: true,
    opts: { nome: 'Medida', itens: [{ l: '8"x30 cm · 5 afinações', img: 'p05-026' }, { l: '10"x30 cm · 6 afinações', img: 'p05-027' }] } },
  { id: 'repi-mor', cat: 'caixas', nome: 'Repinique Mor', desc: '50 cm de altura, 6 afinações.', price: null, img: 'p05-028', cut: true,
    opts: { nome: 'Medida', itens: [{ l: '14"x50 cm' }, { l: '16"x50 cm', img: 'p05-029' }] } },

  /* SURDOS */
  { id: 'surdo-22', cat: 'surdos', nome: 'Surdo 22"x50 cm', desc: 'Alumínio, pele de couro e pele de nylon, porcas em latão.', price: 690, img: 'w45', fotos: ['w45', 'w26'], destaque: true },
  { id: 'surdo-18', cat: 'surdos', nome: 'Surdo 18"x50 cm', desc: 'Alumínio, 8 afinações, uma pele de couro e uma de nylon, porcas em latão.', price: 600, img: 'w25' },
  { id: 'surdo-medidas', cat: 'surdos', nome: 'Surdo 50 cm · outras medidas', desc: 'Surdos em alumínio de 16" a 29". Até 24": couro e nylon. 26" a 29": couro nas duas peles.', price: null, img: 'p06-032', cut: true,
    opts: { nome: 'Medida', itens: [{ l: '16" couro/nylon' }, { l: '20" couro/nylon' }, { l: '24" couro/nylon' }, { l: '26" couro/nylon' }, { l: '28" couro/couro' }, { l: '29" couro/couro' }] } },

  /* CUÍCAS */
  { id: 'cuica-inox', cat: 'cuicas', nome: 'Cuíca 10" Aço Inox', desc: 'Aço inox com aros zincados. Ronco cheio e encorpado.', price: 420, img: 'w11', destaque: true },
  { id: 'cuica-cromada', cat: 'cuicas', nome: 'Cuíca 10"x30 cm Inox Cromada', desc: 'Aço inox com ferragens cromadas.', price: null, img: 'p07-035', cut: true },
  { id: 'cuica-alu', cat: 'cuicas', nome: 'Cuíca de Alumínio', desc: 'Alumínio com ferragem zincada.', price: null, img: 'p07-037', cut: true,
    opts: { nome: 'Medida', itens: [{ l: '10"x30 cm', img: 'p07-037' }, { l: '8"x30 cm', img: 'p07-038' }] } },

  /* METAIS */
  { id: 'agogo-4', cat: 'metais', nome: 'Agogô 4 Bocas Inox', desc: 'Aço inox, quatro bocas.', price: 450, img: 'w47', destaque: true },
  { id: 'agogo-cromo', cat: 'metais', nome: 'Agogô Aço Ferroso', desc: 'Aço ferroso com acabamento cromado.', price: 350, img: 'w48' },
  { id: 'choc-inox', cat: 'metais', nome: 'Chocalho Madeira e Inox', desc: 'Corpo de madeira com proteção em alumínio e platinelas de aço inox.', price: 225, img: 'w37', destaque: true },
  { id: 'choc-galv', cat: 'metais', nome: 'Chocalho Madeira Galvanizado', desc: 'Corpo de madeira com platinelas em aço galvanizado.', price: 195, img: 'w38' },
  { id: 'frigideira', cat: 'metais', nome: 'Frigideira Inox com Baqueta', desc: 'Frigideira em aço inox, acompanha baqueta.', price: 200, img: 'w41' },

  /* BAQUETAS E MACETAS */
  { id: 'macetao', cat: 'baquetas', nome: 'Macetão de 1ª', desc: 'Cabo anatômico com alma de madeira, 10 camadas de espuma revestidas de pelúcia. Para surdos de 26" a 29".', price: 38, img: 'w36' },
  { id: 'maceta-12', cat: 'baquetas', nome: 'Maceta para Surdo 1ª e 2ª', desc: 'Cabo anatômico, alma de madeira, dupla camada de espuma revestida de pelúcia. Preço por unidade.', price: 28, img: 'w35',
    opts: { nome: 'Surdo', itens: [{ l: '1ª' }, { l: '2ª' }] } },
  { id: 'maceta-coq', cat: 'baquetas', nome: 'Maceta Coquinho 3ª', desc: 'Maceta coquinho para surdo de 3ª. Preço por unidade.', price: 28, img: 'w15', fotos: ['w15', 'w50'] },
  { id: 'baq-surdo', cat: 'baquetas', nome: 'Baqueta de Surdo Tradicional', desc: 'Cabo de madeira, cabeça de espuma revestida de feltro. Preço por unidade.', price: 23, img: 'w23',
    opts: { nome: 'Surdo', itens: [{ l: '1ª' }, { l: '2ª' }, { l: '3ª' }] } },
  { id: 'baq-caixa', cat: 'baquetas', nome: 'Par de Baquetas de Caixa', desc: 'Par de baquetas de madeira para caixa.', price: 9.5, img: 'w34' },
  { id: 'baq-repi', cat: 'baquetas', nome: 'Baqueta de Repinique Jatobá', desc: 'Jatobá, reta. Preço por unidade.', price: 7.5, img: 'w33' },
  { id: 'baq-tamb-esp', cat: 'baquetas', nome: 'Baqueta de Tamborim Especial', desc: 'Três pontas.', price: 26, img: 'w24' },
  { id: 'baq-tamb-freio', cat: 'baquetas', nome: 'Baqueta de Tamborim com Freio', desc: 'Cabo anatômico com freio.', price: 35, img: 'w43' },
  { id: 'baq-cot-3', cat: 'baquetas', nome: 'Baqueta Cotonete 3 Pontas', desc: 'Baqueta cotonete para tamborim, três pontas.', price: 42, img: 'w44' },
  { id: 'baq-cot-5', cat: 'baquetas', nome: 'Baqueta Cotonete 5 Pontas', desc: 'Baqueta cotonete, cinco pontas.', price: 45, img: 'w42' },

  /* TALABARTES */
  { id: 'tala-surdo', cat: 'talabartes', nome: 'Talabarte de Surdo com Ombreira', desc: 'Ombreira, regulagem e ajuste de altura em fivela. Só na cor preta.', price: 38, img: 'w28', fotos: ['w28', 'w29', 'w49'] },
  { id: 'tala-caixa', cat: 'talabartes', nome: 'Talabarte de Caixa e Repinique', desc: 'Dente de coelho, regulagem em fivela.', price: 20, img: 'w31', fotos: ['w31', 'w32'],
    opts: { nome: 'Cor', itens: [{ l: 'Preto' }, { l: 'Branco' }, { l: 'Vermelho' }, { l: 'Laranja' }, { l: 'Amarelo' }, { l: 'Azul' }, { l: 'Verde' }] } },
  { id: 'tala-2g', cat: 'talabartes', nome: 'Talabarte 2 Ganchos Dente de Coelho', desc: 'Dois ganchos dente de coelho.', price: null, img: 'w17', fotos: ['w17', 'w30'] },

  /* PELES */
  { id: 'pele-cuica', cat: 'peles', nome: 'Pele de Cuíca Empachada', desc: 'Empachada no aro de madeira, gambito maciço.', price: 85, img: 'w40',
    opts: { nome: 'Medida', itens: [{ l: '8"', price: 85 }, { l: '9.1/2"', price: 90 }, { l: '10"', price: 90 }] } },
  { id: 'pele-leitosa', cat: 'peles', nome: 'Pele Leitosa', desc: 'Pele leitosa de 6" a 28". Diga a medida e a gente confirma o valor.', price: null, img: 'w10', fotos: ['w10', 'w13', 'w08'],
    opts: { nome: 'Medida', itens: ['6"', '8"', '10"', '12"', '13"', '14"', '16"', '18"', '20"', '22"', '24"', '26"', '28"'].map(l => ({ l })) } },
  { id: 'pele-couro', cat: 'peles', nome: 'Pele de Couro Prensada', desc: 'Pele de couro prensada de 6" a 26".', price: null, img: 'w12',
    opts: { nome: 'Medida', itens: ['6"', '8"', '10"', '12"', '14"', '16"', '18"', '20"', '22"', '24"', '26"'].map(l => ({ l })) } },

  /* FERRAGENS */
  { id: 'chave-l', cat: 'ferragens', nome: 'Chave de Afinação em "L"', desc: 'Chave de afinação formato L.', price: 32, img: 'w03' },
  { id: 'chave-t', cat: 'ferragens', nome: 'Chave de Afinação em "T"', desc: 'Chave de afinação formato T.', price: 32, img: 'w05' },
  { id: 'chave-man', cat: 'ferragens', nome: 'Chave Manivela', desc: 'Afinação rápida, formato manivela.', price: 38, img: 'w04' },
  { id: 'puxador', cat: 'ferragens', nome: 'Puxador de Bordão Especial', desc: 'Puxador de bordão para caixa.', price: 11, img: 'w00' },
  { id: 'gancho-tamb', cat: 'ferragens', nome: 'Gancho com Porca para Tamborim', desc: 'Para tamborim de 4 cm e 6 cm. Preço por unidade.', price: 6, img: 'w09',
    opts: { nome: 'Tamborim', itens: [{ l: '4 cm' }, { l: '6 cm' }] } },
  { id: 'porca-alta', cat: 'ferragens', nome: 'Porca Alta em Latão', desc: 'Porca alta em latão.', price: 4, img: 'w01' },
  { id: 'porca-baixa', cat: 'ferragens', nome: 'Porca Baixa em Latão', desc: 'Porca baixa em latão.', price: 3, img: 'w02' },
  { id: 'tirante', cat: 'ferragens', nome: 'Tirante', desc: 'Tirante para surdo, caixa e repinique.', price: null, img: 'w14' },

  /* APITOS */
  { id: 'apito-sharx', cat: 'apitos', nome: 'Apito Fox 40 Sharx', desc: 'Apito de mestre de bateria.', price: null, img: 'p15-072', cut: true },
  { id: 'apito-classic', cat: 'apitos', nome: 'Apito Fox 40 Classic', desc: 'Apito de mestre de bateria.', price: null, img: 'p15-073', cut: true }
];

/* Monte sua bateria: cada naipe aponta para produtos do catálogo */
window.NAIPES = [
  { id: 'surdo1', nome: 'Surdo de primeira', cut: 'c45', modelos: ['surdo-22', 'surdo-medidas'], acess: [['tala-surdo', 1], ['macetao', 1]] },
  { id: 'surdo3', nome: 'Surdo de terceira', cut: 'c45', modelos: ['surdo-18', 'surdo-22'], acess: [['tala-surdo', 1], ['maceta-coq', 2]] },
  { id: 'caixa', nome: 'Caixa', cut: 'c46', modelos: ['caixa-mala', 'caixa-tarol', 'caixa-vazada'], acess: [['tala-caixa', 1], ['baq-caixa', 1]] },
  { id: 'repinique', nome: 'Repinique', cut: 'c46', modelos: ['repi-12', 'bacurinha', 'repi-mor'], acess: [['tala-caixa', 1], ['baq-repi', 2]] },
  { id: 'tamborim', nome: 'Tamborim', cut: 'c39', modelos: ['tamb-inox6', 'tamb-color', 'tamb-alu5', 'tamb-abs'], acess: [['baq-tamb-esp', 1]] },
  { id: 'chocalho', nome: 'Chocalho', cut: 'c37', modelos: ['choc-inox', 'choc-galv'], acess: [] },
  { id: 'agogo', nome: 'Agogô', cut: 'c47', modelos: ['agogo-4', 'agogo-cromo'], acess: [] },
  { id: 'cuica', nome: 'Cuíca', cut: 'c11', modelos: ['cuica-inox', 'cuica-alu'], acess: [] }
];
