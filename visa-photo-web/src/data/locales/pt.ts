import type { Dict } from "../i18n";

/**
 * Portuguese, written for Brazil — that is where the applicants are, and the vocabulary differs
 * from Portugal in places ("tela" vs "ecrã" and so on). Nothing here depends on the difference.
 *
 * The dash between document and country is deliberate. Portuguese would otherwise need the
 * contracted preposition for each one — para o Brasil, para a Espanha, para os Estados Unidos —
 * and a template cannot pick the article from a country name.
 */
const pt: Dict = {
  nav: { countries: "Todos os países", models: "Modelos de fundo", tools: "Ferramentas" },
  unit: { mm: "mm", cm: "cm", in: "pol", px: "px", kb: "KB", mb: "MB" },
  dateLocale: "pt-BR",
  readHere: "Ler esta página em português",

  kindName: { visa: "Visto", passport: "Passaporte", permit: "Autorização de residência" },
  gen: {
    docTitle: ({ country, doc }) => `Foto para ${doc.toLowerCase()} — ${country}`,
    pageTitle: ({ country, doc, size }) =>
      `${country}: foto para ${doc.toLowerCase()} ${size} — tamanho | fazer foto online grátis`,
    docNotes: ({ background, size, headMm, mm }) =>
      `Fundo ${background}, ${size}, cabeça com cerca de ${headMm} ${mm} do queixo ao topo.`,
  },

  answer: ({ w, h, kb, format, bg }) =>
    `Você precisa de uma foto de ${w} × ${h} pixels com fundo ${bg}, em ${format} e com menos de ${kb} KB. ` +
    `Faça a sua aqui mesmo. A foto é processada no seu navegador e não é enviada para lugar nenhum.`,
  verified: ({ date, source }) => `Conferido em ${date} · ${source}`,
  checkerVerified: ({ date }) =>
    `Uma foto desta página passou no verificador oficial de fotos do governo em ${date}`,
  backgroundIn: { white: "branco", "light-grey": "cinza-claro" },
  backgroundName: { white: "Branco", "light-grey": "Cinza-claro" },

  spec: {
    heading: "Especificação",
    print: "Tamanho impresso",
    digital: "Tamanho digital",
    background: "Fundo",
    headHeight: "Altura da cabeça",
    eyeLine: "Linha dos olhos",
    file: "Arquivo",
    perSheet: "Por folha",
    fromBottom: "a partir da base",
    pieces: "fotos",
  },

  tool: {
    dropTitle: "Solte sua foto aqui",
    dropSub: (doc) => `Cortamos no tamanho exigido para ${doc}, alinhamos o rosto e limpamos o fundo em uma etapa só`,
    choose: "Escolher um arquivo",
    camera: "ou use a câmera",
    working: "Processando…",
    framedTo: (size) => `Enquadrada em ${size}`,
    downloadJpeg: "Baixar JPEG",
    downloadPng: "PNG, sem compressão",
    downloadSheet: (n) => `Folha A4 · ${n} fotos`,
    guideCrown: "topo da cabeça",
    guideEyes: (pct) => `olhos ${pct} %`,
    guideChin: "queixo",
    reset: "Começar de novo",
    checkResult: "Verificar este resultado",
    tip: "Arraste para mover · role para ampliar",

    removeBg: "Deixar o fundo branco",
    removeBgHint: "Baixa um modelo de {mb} MB uma única vez; depois funciona sem internet",
    bgDone: "Fundo substituído",
    bgUndo: "Restaurar a foto original",
    tryBetterHint: "Tente um modelo mais pesado. É no cabelo e nos óculos que o leve desiste.",
    modelCaveat:
      "Nenhum modelo dá conta de todas as fotos. Se o contorno sair irregular, um maior costuma " +
      "resolver — e uma parede lisa atrás de você vale mais que qualquer modelo.",
    cached: "Já baixado",

    alignFace: "Alinhar pelo rosto",
    aligning: "Procurando o rosto…",
    alignHint: "Coloca a cabeça e a linha dos olhos na posição que este documento exige. Baixa um modelo de 15 MB uma única vez.",
    alignFailed: "Nenhum rosto encontrado — ajuste o corte à mão",
    tooTight: "Tirada de perto demais: não sobra espaço em volta da cabeça para cortar no tamanho deste documento. Afaste-se e tire outra.",
    aligned: "Alinhada pelo rosto",
    rotateLeft: "Girar à esquerda",
    rotateRight: "Girar à direita",
    autoLevels: "Níveis automáticos",
    zoom: "Zoom",

    undoLevels: "Desfazer os ajustes",
    changeModel: "Trocar de modelo",
    changeModelWhen: "O fundo ainda não ficou branco, ou as bordas saíram irregulares?",
    modelsPageLink: "Qual é a diferença entre os modelos",
    modelDefault: "Padrão",

    advanced: "Mais controles",
    advancedHint: "Na maioria das fotos você não vai precisar deles.",
    maxKb: "Peso do arquivo",
    maxKbHint: "Este órgão publica {kb} KB. Mude apenas se o seu portal informar um limite próprio.",
    brightness: "Brilho",
    contrast: "Contraste",
    shadows: "Sombras",
    resetLevels: "Redefinir",
    transparentBg: "Fundo transparente (PNG)",
    transparentHint: "Para formulários que montam o fundo por conta própria. A maioria dos pedidos exige branco.",
    faceOval: "Mostrar o oval do rosto",
    fileName: "Nome do arquivo",
    fileNamePlaceholder: "ex.: seu sobrenome",
    backdropLabel: "Cor do fundo",
    backdropNames: {
      white: "Branco",
      "off-white": "Branco-gelo",
      "light-grey": "Cinza-claro",
      "mid-grey": "Cinza-médio",
      "pale-blue": "Azul-claro",
    },
    backdropRequired:
      "Este documento pede {colour}. Os outros estão aqui porque algumas regras dizem apenas " +
      "“fundo claro e liso”, e um cinza evita que o cabelo claro se dissolva no branco.",
  },

  trust: {
    inBrowser: "Processada no seu navegador",
    noServer: "Nunca enviada para um servidor",
    noWatermark: "Sem marca d'água",
    noSignup: "Sem cadastro",
    free: "Grátis, sem limites",
    why: "Nada é enviado porque não precisa ser. O corte acontece em um canvas dentro do seu navegador, e o fundo é removido por uma rede neural que baixa para o seu aparelho e roda ali. A única coisa que viaja é o modelo descendo; a sua foto não sai da aba. O código é público, então dá para conferir em vez de acreditar.",
  },

  consent: {
    text: "Sua foto continua no seu aparelho — isso não muda. Aqui se trata apenas da análise do Google, que conta visitas. Está desligada até você permitir.",
    more: "Mais",
    accept: "Permitir análise",
    decline: "Não, obrigado",
  },

  guides: {
    title: "Guias",
    h1: "Como a fotografia chega ao órgão",
    lead: "Não são regras de visto. É sobre se alguém quer um arquivo seu: onde fotografam na hora, onde não aceitam o que você fez em casa, e onde dois caminhos com o mesmo nome pedem coisas diferentes.",
    scope: "Estreito de propósito: aqui não há conselhos sobre direito de entrada, requisitos, taxas ou prazos. Isso muda o tempo todo e nada aqui verifica. Cada página diz apenas o que o órgão faz com a fotografia, de que fonte foi lido e em que data.",
    forDocs: "Os documentos de que se trata",
  },

  seo: {
    requirements: "Requisitos da foto",
    requirementsIntro: (doc) => `Tudo o que uma foto de ${doc} precisa cumprir para ser aceita.`,
    howToShoot: "Como tirar em casa",
    howToShootBody:
      "Fique de frente para uma janela, para a luz cair por igual no rosto, a uns dois metros de " +
      "uma parede lisa. Peça para alguém segurar a câmera na altura dos olhos, e não de baixo. " +
      "Expressão neutra, boca fechada, as duas orelhas e a linha do queixo visíveis, sem sombra " +
      "atrás da cabeça.",
    printing: "Impressão: quantas fotos por folha",
    printingBody: ({ n, w, h, dpi }) =>
      `${n} fotos de ${w} × ${h} mm cabem em uma folha A4 a ${dpi} dpi. ` +
      `Imprima em escala 100 %. O “ajustar à página” muda o tamanho sem avisar e a foto deixa de atender à especificação.`,
    faq: "Perguntas frequentes",
    sources: "Fontes",
    disclaimer:
      "Este é um site independente, não um órgão do governo. Os requisitos mudam, então confira na " +
      "fonte oficial antes de dar entrada no pedido. Prometemos uma foto que atende à especificação publicada. " +
      "Nunca prometemos que um pedido será aprovado.",
    disclaimerShort: "Site independente, não governamental. Confira os requisitos na fonte oficial.",
    related: "Páginas relacionadas",
  },

  warn: {
    noEditing:
      "Este órgão não aceita fotos alteradas com editor de imagem, filtros ou ferramentas de IA. " +
      "Use a ferramenta daqui para conferir o enquadramento e entregue uma foto sem edição.",
    noEditingAtAction:
      "Remover o fundo é editar a foto, e este órgão rejeita fotos editadas. " +
      "Use só para conferir se o enquadramento funciona; não use no arquivo que você vai entregar.",
    noHomePrint: "Fotos impressas em casa não são aceitas — use um serviço de impressão profissional.",
    studioOnly:
      "Este órgão exige que a foto seja tirada em um estúdio comercial, que escreve o nome e a data no verso. Use a ferramenta para ver o enquadramento e as medidas; a foto em si precisa vir do estúdio.",
    proceedAnyway: "Remover mesmo assim",
  },

  submission: {
    upload: "Entregue como arquivo",
    print: "Entregue impressa",
    captured: "Tirada para você no atendimento",
  },

  countryPage: {
    faqDocs: (country) => `Para quais documentos ${country} exige foto?`,
    faqDocsA: ({ country, list }) =>
      `${country}: ${list}. Cada página traz o tamanho exato e uma ferramenta que corta nessa medida.`,
    faqSame: (country) => `Uma foto só serve para todos os documentos de ${country}?`,
    faqSameYes: ({ size }) => `Sim — todos usam ${size}, então uma exportação vale para todos.`,
    faqSameNo: "Não — os tamanhos são diferentes, então cada um precisa da própria exportação.",
    h1: (country) => `${country}: requisitos da foto`,
    lead: ({ country, n }) =>
      `${n} documentos de ${country}, cada um com seu tamanho exato e uma ferramenta que corta nessa medida.`,
    title: (country) => `Tamanho e requisitos das fotos de ${country} — ferramenta grátis`,
    docHeadline: ({ title, size }) => `${title}: ${size}`,
  },

  agent: {
    heading: "Entregue isto para um assistente de IA",
    lead:
      "Cole o texto em qualquer assistente de IA e ele terá tudo o que precisa: os números exatos, " +
      "a página de onde vieram e a fonte usada para conferi-los. A especificação completa é a " +
      "versão de referência, mais longa.",
    copyPrompt: "Copiar o texto para seu assistente",
    copySpec: "Copiar a especificação completa",
    copied: "Copiado",
    openSkills: "Habilidades para assistentes",
    disclaimer:
      "Informação de referência, não consultoria de imigração. O pedido é preenchido e assinado por quem o apresenta.",
  },

  check: {
    tab: "Verificar uma foto",
    seoTitle: (doc: string) => `${doc}: verificador online — grátis, no seu navegador`,
    hubTitle: "Verificador de foto de passaporte e visto — grátis, sem upload",
    h1: (doc: string) => `${doc}: verificador`,
    seoDescription: (doc: string) => `Solte a foto e veja quais requisitos ela cumpre: tamanho, peso, formato, fundo, altura da cabeça e linha dos olhos. Nada é enviado — as verificações rodam no seu navegador.`,
    makeTab: "Fazer uma foto",
    title: "Verificar uma foto que você já tem",
    lead:
      "Já tem o arquivo? Solte aqui e veja quais requisitos ele cumpre. Nada é enviado — as " +
      "verificações rodam no seu navegador.",
    drop: "Solte a foto que você quer verificar",
    choose: "Escolher um arquivo",
    allPass: "Tudo o que dá para medir está de acordo",
    someFail: "{n} verificações não passaram",
    someWarn: "Tudo de acordo, com um ponto que vale conferir",
    measured: "Medido",
    expected: "Exigido",
    notChecked: "O que isto não consegue dizer",
    notCheckedBody:
      "A expressão, se os olhos estão abertos, óculos, chapéus " +
      "e véus, sombras atrás da cabeça e há quanto tempo a foto foi tirada. Passar aqui quer " +
      "dizer que o arquivo tem a forma e o peso certos, com um fundo liso o bastante — não que o " +
      "pedido será aceito.",
    fixIt: "Corrigir aqui",
    checkFace: "Verificar também o rosto",
    checkingFace: "Medindo o rosto…",
    faceHint: "Altura da cabeça, linha dos olhos e inclinação. Baixa um modelo de 15 MB uma única vez.",
    noFace: "Nenhum rosto encontrado nesta foto",
    bgReplaced: "substituído por software",
    bgPhotographed: "fotografado",
    legendGot: "onde está o seu rosto",
    legendWant: "onde este documento o quer",
    labels: {
      dimensions: "Tamanho em pixels",
      ratio: "Proporção",
      filesize: "Tamanho do arquivo",
      format: "Formato",
      "bg-brightness": "Luminosidade do fundo",
      "bg-even": "Uniformidade do fundo",
      "bg-synthetic": "Origem do fundo",
      "head-height": "Altura da cabeça",
      "eye-line": "Linha dos olhos a partir da base",
      tilt: "Inclinação da cabeça",
    },
  },

  hub: {
    h1: "Fotos de visto e de documentos, no padrão de cada país",
    lead:
      "Escolha o documento. As medidas se preenchem sozinhas, o corte e o fundo saem em uma etapa, " +
      "e nada sai do seu navegador.",
    stats: ({ docs, langs }) => `${docs} documentos · ${langs} idiomas · grátis, sem marca d'água`,
    faq: [
      {
        q: "É grátis mesmo?",
        a:
          "É sim, sem marca d'água e sem cadastro. Outros sites mostram uma prévia grátis e cobram para " +
          "baixar o arquivo limpo; aqui o download é justamente a parte grátis.",
      },
      {
        q: "Minha foto é enviada para algum lugar?",
        a:
          "Não. O corte e a remoção do fundo rodam dentro do seu navegador com WebAssembly. A única " +
          "coisa baixada é o modelo de fundo, e a foto nunca sai do aparelho. O código é público, " +
          "então dá para conferir em vez de confiar na nossa palavra.",
      },
      {
        q: "A foto ainda carrega minha localização e o modelo do celular?",
        a:
          "Não. Uma foto de celular guarda metadados EXIF — as coordenadas GPS de onde foi tirada, o " +
          "modelo da câmera, a data e às vezes até o nome do dono do aparelho — e o consulado recebe tudo " +
          "isso quando você manda o original. O arquivo que esta ferramenta gera é codificado do " +
          "zero, então nada disso sobrevive: só os pixels, um perfil de cor e a resolução de impressão.",
      },
      {
        q: "Dá para imprimir em casa?",
        a:
          "Dá. Cada página de documento exporta uma folha A4 em PNG e PDF com o número certo de " +
          "cópias no tamanho certo. Imprima em escala 100 % — o “ajustar à página” redimensiona sem avisar. Uma boa impressora caseira com papel " +
          "fotográfico dá conta da maioria dos documentos; onde é preciso um estúdio, isso está na página dele.",
      },
      {
        q: "Meu pedido vai ser aceito?",
        a:
          "Isso não podemos prometer, e ninguém honesto vai prometer. O que a ferramenta garante é um " +
          "arquivo que atende à especificação publicada do documento que você escolheu. Os requisitos " +
          "mudam, então confira a fonte oficial indicada em cada página antes de dar entrada no pedido.",
      },
    ],
  },

  customPage: {
    title: "Foto de qualquer tamanho — 3x4, 5x7, 2x2, em cm, mm ou pixels, grátis",
    h1: "Qualquer tamanho, você que define",
    lead: "Para um tamanho que as páginas acima não cobrem: digite a medida que o seu formulário pede e recorte nela. Em centímetros, milímetros, polegadas ou pixels — 3x4 e 5x7 estão a um clique. Tudo roda no navegador.",
    width: "Largura",
    height: "Altura",
    unitMm: "mm",
    unitPx: "pixels",
    unitLabel: "Unidade",
    fileSize: "Peso máximo",
    dpi: "Resolução",
    presetHint: "Seu tamanho",
    common: "Os tamanhos mais pedidos:",
    whenToUse: "Quando isto serve",
    whenToUseBody: "Um consulado que pede algo fora do comum, um crachá, um bilhete, um formulário que informa os próprios milímetros. Se o seu documento está no catálogo, use a página dele: lá estão a fonte oficial, a regra de altura da cabeça e o limite de tamanho do arquivo, que uma medida sozinha não conta.",
  },

  bgPage: {
    title: "Remover o fundo de uma foto — grátis, e nada é enviado",
    cut: "Recortar o fundo",
    h1: "Remover ou trocar o fundo",
    lead: "Solte uma foto, recorte o fundo e ponha atrás a cor que quiser — ou deixe transparente. A rede neural roda dentro desta aba, então a imagem não sai do seu aparelho. Sem conta, sem marca d'água, sem limite.",
    colour: "Pôr atrás:",
    keepTransparent: "Deixar transparente",
    pickColour: "Qualquer cor",
    download: "Baixar",
    whenToUse: "Para que serve",
    whenToUseBody: "Foto de documento é só um dos usos, e para isso existem as páginas por país, que já trazem o recorte e a regra de altura da cabeça. Esta página é para todo o resto: foto de perfil, anúncio, impressão, um retrato com o fundo errado. Aqui nada é medido nem comparado com uma especificação — a foto sai do tamanho que entrou.",
  },

  privacyPage: {
    title: "Privacidade — o que este site coleta e o que não coleta",
    h1: "Privacidade",
    lead: "Curto, porque há pouco a descrever. Sua foto nunca é enviada e nada aqui identifica você, a menos que você peça um consultor e deixe seu contato. O que vem abaixo é tudo, escrito para ser conferido no código-fonte em vez de acreditado.",
    photoH: "Sua fotografia",
    photoP: "Ela não sai do seu aparelho. O recorte, o alinhamento e a folha de impressão são desenhados num canvas dentro da aba, e o fundo é removido por uma rede neural que roda na sua máquina. Não há envio, então não existe cópia do seu rosto em servidor nenhum nosso — não é que apaguemos depois, é que nunca chega. O verificador funciona igual: mede o arquivo na aba e relata o que encontrou.",
    modelsH: "Os modelos",
    modelsP: "Remover um fundo e encontrar um rosto precisam de um modelo, e ele é baixado de uma rede de distribuição na primeira vez que você pede. Essa requisição informa à rede o seu IP e qual arquivo você pediu, como qualquer download. Depois o modelo fica no cache do navegador e na segunda vez funciona sem rede nenhuma. Nada da sua foto viaja junto.",
    countingH: "Contagem de visitas",
    countingP: "O site tem o próprio contador, no próprio servidor. Ele não põe cookie, não guarda nada no seu navegador e não cria identificador, então não consegue seguir você entre visitas nem entre sites. Cada evento registra o caminho da página, o site de origem se você veio de um, a hora, as marcações de campanha da URL e quais controles foram usados — nunca o que você enviou. Como qualquer servidor web, o nosso vê o endereço IP de onde veio a requisição. Se uma página falhar no seu navegador ou nosso servidor não conseguir responder, o contador também registra o erro: a mensagem de erro do próprio programa, em que ponto do código aconteceu, a página e a versão do site. Os parâmetros do endereço e os endereços de e-mail são removidos no seu navegador antes do envio, e de novo no nosso servidor junto com qualquer coisa que pareça uma chave de acesso; nunca lemos o que você digita, envia ou grava. O texto de um erro fica guardado por até 30 dias, e a contagem por até 90, como qualquer visita.",
    googleH: "A medição do Google",
    googleP: "Há um contêiner do Google Tag Manager, e ele começa desligado. Os padrões do Consent Mode são declarados antes de ele carregar, então até você permitir ele não guarda nem lê nada. O armazenamento de publicidade é negado por padrão e nada neste site pode concedê-lo. Se você permitir a análise, o Google recebe o de sempre: página, origem, localização aproximada, aparelho.",
    storedH: "O que fica no seu navegador",
    storedP: "Três coisas, todas locais: sua resposta sobre o consentimento, qual modelo de fundo você prefere e os próprios arquivos dos modelos. Limpar os dados deste site no navegador remove as três, e depois tudo funciona como antes — ele apenas pergunta de novo e baixa de novo.",
    leadH: "Se você pedir um consultor",
    leadP: "O chat não envia nada até você clicar em enviar. Ele envia o que você digitou (as mensagens do chat, incluindo o contato, se você deixar), a página em que você estava e o país de onde vem sua conexão. O pedido fica guardado em um banco de dados Cloudflare D1 e chega para nós por e-mail. Nós o lemos, inclusive com a ajuda de um assistente de IA, e respondemos; se você precisar de um consultor, passamos o pedido a um que atende aquele país, e ele entra em contato com você. Os consultores podem nos pagar por essas indicações. As respostas do chat são escritas pelo modelo Claude, da Anthropic, que recebe as mensagens para isso. Seu endereço IP serve só para limitar a frequência de envio e não é guardado. Guardamos os pedidos por um ano e depois apagamos. Para apagar o seu antes, escreva para info@superduperai.co. Se o contato for um endereço de e-mail, uma cópia fica no Mailroom, nossa ferramenta de e-mail, e é apagada junto com a solicitação.",
    notifyH: "E-mail quando a DV-2027 abrir",
    notifyP: "Nas páginas da loteria DV você pode deixar um e-mail para receber uma única mensagem quando o Departamento de Estado anunciar as datas de inscrição da DV-2027. Guardamos o endereço, a página e o idioma dela num banco de dados Cloudflare D1 e usamos só para essa mensagem; ele não é repassado a consultores nem a ninguém. A mensagem sairá por um serviço de envio de e-mail e terá um link que apaga o endereço na hora. Depois do envio, o endereço é apagado em até 30 dias e, de qualquer forma, depois de um ano. Para apagá-lo antes, escreva para info@superduperai.co. Uma cópia fica no Mailroom, nossa ferramenta de e-mail, que envia a mensagem pelo Amazon SES; ela é apagada junto com o endereço aqui.",
    hostingH: "Hospedagem",
    hostingP: "As páginas são arquivos estáticos servidos pelo Cloudflare Pages, que mantém os registros de requisição que qualquer hospedagem mantém, incluindo endereços IP, para servir o site e defendê-lo de abusos. Não os lemos para nenhuma outra finalidade.",
    rightsH: "Contas, pagamento, direitos",
    rightsP: "Não há conta, não há cadastro e não há nada a pagar. O único registro ligado a uma pessoa é um pedido de consultor, se você enviou um: escreva para info@superduperai.co e diremos o que guardamos, corrigiremos ou apagaremos. Se você permitiu a análise do Google e quer desfazer, use o botão abaixo: vale na hora e a tag para de guardar qualquer coisa. Para o resto, escreva para a gente.",
    changeAnswer: "Mudar minha resposta sobre a análise",
    answerCleared: "Pronto. A barra vai perguntar de novo na próxima página.",
    contactH: "Contato",
    contactP: "Escreva para info@superduperai.co. O código-fonte é público, então qualquer afirmação desta página pode ser conferida em vez de aceita.",
  },

  kbPage: {
    title: "Comprimir foto para 50, 100 ou 200 KB — grátis, sem enviar nada",
    alsoCropQ: "Precisa recortar também?",
    alsoCropA: "Defina tamanho e peso ao mesmo tempo",
    h1: "Reduzir a foto para os KB pedidos",
    lead: "Um formulário recusar o arquivo por passar do limite de peso é o motivo mais comum de uma foto não servir. Escolha o número que pedem e a foto é comprimida abaixo dele, aqui no navegador. Nada é enviado e as dimensões continuam as mesmas, a menos que você peça outra coisa.",
    target: "Deixar abaixo de:",
    run: "Comprimir",
    working: "Comprimindo…",
    was: "Antes",
    now: "agora",
    missed: "Não desceu tanto sem estragar a imagem. Tente um número maior, ou limite também o lado maior — é ele que realmente tira peso.",
    keepSize: "Lado maior, se o formulário também limitar:",
    download: "Baixar",
    whenToUse: "Quando é isto que você precisa",
    whenToUseBody: "Os portais informam um peso em kilobytes muito mais vezes do que uma medida em milímetros, e recusam o envio sem dizer qual limite foi rompido. Se o seu documento está no catálogo, use a página dele: lá a exportação comprime até o limite daquele órgão e recorta no tamanho dele ao mesmo tempo.",
  },

  pdfPage: {
    title: "Comprimir um PDF para 1, 2 ou 5 MB — grátis, e o arquivo não sai do seu aparelho",
    h1: "Comprimir um PDF para os MB pedidos",
    lead: "Escolha o limite que o formulário informa e o documento é comprimido abaixo dele, aqui no navegador. Nada é enviado — e para o escaneamento de um passaporte, um extrato ou um contrato isso importa bem mais do que para uma foto.",
    target: "Deixar abaixo de:",
    run: "Comprimir",
    working: "Processando…",
    was: "Antes",
    now: "agora",
    pages: "págs.",
    missed: "Não desceu tanto continuando legível. Tente um limite maior, ou divida o documento e envie em partes.",
    rasterWarning: "Primeiro tenta-se o caminho suave: só as imagens de dentro são recomprimidas e o lixo de metadados que os editores deixam é descartado. Texto, fontes, links e a camada de OCR continuam iguais. Só se isso não alcançar o seu limite é que cada página é redesenhada como imagem — o que sempre fica menor e sempre custa o texto.",
    keptText: "Feito sem tocar no texto — ainda dá para selecionar e pesquisar.",
    becameImages: "As imagens sozinhas não bastaram e as páginas foram redesenhadas. Continua legível, mas o texto agora faz parte da imagem.",
    download: "Baixar",
    fileLabel: "Arquivo",
    whenToUse: "Quando é isto que você precisa",
    whenToUseBody: "Portais de visto, universidades e bancos informam um limite em megabytes e recusam o envio sem dizer qual arquivo estourou. O culpado de sempre é um escaneamento feito com a câmera em resolução cheia. Aqui tudo roda no seu navegador e o documento não chega até nós — e é justamente esse o ponto: o que se comprime costuma ser passaporte, extrato e contrato, e todas as outras ferramentas pedem para você subir exatamente isso.",
  },

  scansPage: {
    title: "Juntar digitalizações num só PDF — grátis, sem enviar nada",
    h1: "Vários escaneamentos em um PDF",
    lead: "As solicitações pedem um arquivo só, com passaporte, extrato e certidão dentro. Adicione as fotos na ordem que quiser, escolha um limite de tamanho, e o PDF é montado aqui no navegador. Os documentos não saem do seu aparelho — e é justamente esse o ponto, considerando que documentos são esses.",
    order: "As páginas sairão nesta ordem:",
    addMore: "Adicionar mais",
    fitLabel: "Formato da página:",
    fitImage: "Conforme a imagem",
    fitA4: "Folha A4",
    target: "Manter o PDF abaixo de:",
    noLimit: "Sem limite",
    run: "Montar o PDF",
    working: "Montando…",
    result: "Pronto:",
    missed: "Não coube nesse limite. Tente um maior, ou tire uma página e envie separado.",
    download: "Baixar PDF",
    fileLabel: "PDF",
    up: "Subir",
    down: "Descer",
    remove: "Remover",
    whenToUse: "Quando é isto que você precisa",
    whenToUseBody: "Consulados, universidades e locadores pedem um único PDF e colocam um limite de tamanho nele. As páginas que você está juntando são passaportes, extratos e certidões, e qualquer outro conversor começa pedindo que você suba exatamente isso. Aqui o arquivo é montado no seu navegador e não existe cópia em lugar nenhum.",
  },

  sigPage: {
    title: "Foto da assinatura para um formulário — defina o tamanho e os KB, grátis",
    h1: "Preparar a assinatura para envio",
    lead: "Fotografe sua assinatura em papel branco: aqui o papel é limpo, o corte é feito na tinta e o tamanho fica no que o formulário pede. Tudo no navegador, então a assinatura não sai do seu aparelho.",
    threshold: "Limiar da tinta",
    thresholdHint: "Arraste até o papel ficar limpo e os traços inteiros. Baixo demais some com as pontas finas; alto demais deixa as sombras.",
    trim: "Cortar na tinta",
    transparent: "Fundo transparente (PNG)",
    widthLabel: "Largura:",
    minKb: "No mínimo:",
    maxKb: "No máximo:",
    noMin: "Sem mínimo",
    result: "Resultado:",
    noInk: "Nada escuro o bastante foi encontrado. Aumente o limiar, ou refaça a foto com luz mais uniforme.",
    tooSmall: "Abaixo do mínimo que o formulário pede. Tente uma largura maior — imagem maior carrega mais bytes.",
    tooBig: "Acima do limite. Tente uma largura menor.",
    download: "Baixar",
    fileLabel: "Assinatura",
    whenToUse: "Por que uma página separada",
    whenToUseBody: "Formulários que pedem assinatura informam a largura em pixels e uma faixa em kilobytes — e essa faixa tem piso além de teto: uma assinatura limpa comprime tão bem que cai abaixo do mínimo e é recusada por ser pequena demais. Essa metade da regra quase nenhuma ferramenta trata, então aqui ela é um controle e não uma surpresa.",
  },

  autoFaq: {
    size: ({ doc }) => `${doc}: qual é o tamanho em centímetros e polegadas?`,
    sizeA: ({ mm, cm, inch }) =>
      `${mm} mm, ou seja, ${cm} cm ou ${inch} polegadas. É a mesma foto dita de três jeitos; ` +
      `use a unidade que o formulário à sua frente pedir.`,
    pixels: ({ doc }) => `${doc}: qual é o tamanho em pixels?`,
    pixelsA: ({ px, dpi }) =>
      `${px} pixels, o que dá ${dpi} dpi no tamanho de impressão. Menos que isso sai borrado no papel.`,
    perSheet: ({ doc }) => `${doc}: quantas cópias cabem em uma folha?`,
    perSheetA: ({ n, size }) =>
      `${n} fotos de ${size} em uma folha A4. Imprima em escala 100 %, nunca no “ajustar à página”.`,
    background: ({ doc }) => `${doc}: que cor de fundo precisa ter?`,
    backgroundA: ({ bg }) =>
      `${bg}, liso e com luz uniforme, sem sombra atrás da cabeça. Se a parede atrás de você não ` +
      `servir, a ferramenta pode trocar o fundo.`,
    fileSize: ({ doc }) => `${doc}: que formato e tamanho de arquivo precisa ter?`,
    fileSizeA: ({ format, kb }) =>
      `${format}, no máximo ${kb} KB. A exportação daqui comprime para ficar abaixo desse limite ` +
      `sem perder a resolução exigida.`,
    howFiled: ({ doc }: { doc: string }) => `${doc}: enviada como arquivo ou entregue impressa?`,
    howFiledA: ({ route, form }: { route: string; form: string }) => `${route}${form}`,
    editing: ({ doc }: { doc: string }) => `${doc}: o órgão aceita uma foto editada?`,
    checked: ({ doc }: { doc: string }) => `${doc}: alguma foto desta página foi verificada oficialmente?`,
    uploadFails: ({ form }) => `${form}: não consigo enviar a foto ou ela é recusada — por quê?`,
    uploadFailsA: ({ form, format, kb, px }) =>
      `${form} recusa tudo o que não for ${format}, tudo acima de ${kb} KB e tudo menor que ${px} ` +
      `pixels. Exportar daqui mantém os três dentro do limite. Se o arquivo está dentro da ` +
      `especificação e o site ainda dá erro, o problema é do serviço deles, não da sua foto.`,
    covering: ({ doc }) => `${doc}: pode ser com hijab, turbante ou outra cobertura de cabeça?`,
    coveringA: () =>
      `Pode. A cobertura usada todos os dias por motivo religioso é aceita; um chapéu comum, não. ` +
      `O rosto precisa aparecer do queixo até a testa, com as duas bordas do rosto à mostra e sem ` +
      `nenhuma sombra sobre ele. Tecido liso, sem estampa, e de cor diferente do fundo: uma ` +
      `cobertura branca sobre fundo branco se funde com ele, e é essa a recusa que Canadá e Turquia ` +
      `avisam pelo nome. A paleta daqui deixa você pôr um fundo que contraste.`,
    coveringStatement:
      `Os Estados Unidos pedem ainda um bilhete assinado dizendo que é traje religioso usado ` +
      `diariamente em público. É uma frase no papel, entregue com o pedido, e não tem a ver com a foto.`,
  },

  // Generated from the catalogue and presets.toml — see ../docText.ts.
  country: {},
  docTitle: {
    us_dv: "Foto para a loteria DV (Green Card) dos EUA",
  },
  docShort: {
    us_dv: "Loteria DV",
    jp_passport_online: "Passaporte · online",
  },
  docNotes: {},
  pageTitle: {
    us_dv: "Foto para a loteria do Green Card DV-2027 — 600×600 px, verificador grátis",
  },
  faq: {},
};

export default pt;
