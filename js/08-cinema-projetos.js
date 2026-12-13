/* ============================================================
   08-cinema-projetos.js
   Motor cinematográfico dos projetos (tela cheia ao abrir cada projeto):
   dados e textos de Beleza que Empodera, Empreendedoras P.Norte,
   HLTI Tecnologia, Churros & Salgados e Boa Vizinhança.
   (extraído do index.html, sem alteração de comportamento)
   ============================================================ */

      (function(){
        var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        /* ============================================================
           PROJECTCINEMAVIEW — MOTOR CINEMATOGRÁFICO REUTILIZÁVEL
           Porto em JS puro do componente ProjectCinemaView
           (React/TypeScript/Framer Motion): um motor, múltiplos
           projetos. Todos os cases da Seção 02 abrem nesta mesma
           experiência de 4 atos em tela cheia (trilho de 650vh com
           palco sticky de 100vh, mola stiffness 110 / damping 28 /
           mass 0.5). O que muda de um projeto para outro é só o
           objeto da história em PROJECTS_STORIES abaixo — títulos,
           accentColor, categoryTag, ano, liveUrl, mídia de abertura
           (imagem ou vídeo em loop), conceito, galeria Z-space e
           showcase. Para ligar as mídias reais, preencha o `src` de
           cada item: vazio = quadro editorial rotulado.
           ============================================================ */
        var PROJECTS_STORIES = {
          'beleza-que-empodera': {
            slug: 'beleza-que-empodera',
            titleLine1: 'BELEZA QUE',
            titleLine2: 'EMPODERA',
            accentColor: '#C4A6E8',
            categoryTag: 'BRANDING • SOCIAL MEDIA • FOTOGRAFIA',
            year: '2026',
            nextProject: { slug: 'empreendedoras-pnorte', title: 'Empreendedoras P.Norte' },
            act0Hero: { type: 'image', src: 'assets/imagens/beleza-que-empodera/beleza-40.jpg' },
            /* texto oficial repartido: aqui fica a parte de
               comunicação/fotografia; a parte do site fica no
               projeto Boa Vizinhança — Beleza que Empodera */
            act1Concept: {
              watermark: '01 // ESSÊNCIA',
              heading: 'Capacitação profissional e autonomia feminina',
              description: 'Projeto de impacto social voltado à capacitação profissional e ao fortalecimento da autonomia feminina, com foco na formação de mulheres nas áreas de Tranças Afro e Corte de Cabelo com Finalização Afro, em Ceilândia – DF.\n\nAtuei de forma integrada na comunicação, identidade visual e presença digital do projeto, sendo responsável pela criação da marca, desenvolvimento da identidade visual, produção de peças gráficas, gestão de redes sociais e cobertura fotográfica das atividades.',
              mediaType: 'image', mediaSrc: 'assets/imagens/beleza-que-empodera/beleza-01.jpg'
            },
            creditsDetail: {
              contributions: [
                'Criação da logo e identidade visual.',
                'Desenvolvimento de artes e materiais de comunicação.',
                'Gestão de redes sociais (Social Media).',
                'Fotografia e cobertura dos eventos e atividades.',
                'Organização e apresentação de conteúdo digital.'
              ],
              areas: 'Branding, Design Gráfico, Social Media e Fotografia.'
            },
            act2Gallery: {
              quote: 'Beleza que se reconhece, se afirma e se compartilha.',
              items: [
                { type: 'image', src: '', caption: 'Ensaio Editorial' },
                { type: 'image', src: '', caption: 'Ensaio Editorial • Foto Hero' },
                { type: 'image', src: '', caption: 'Ensaio Editorial' }
              ]
            },
            act3Showcase: {
              heading: 'O ensaio continua no feed',
              description: 'Produção de peças gráficas, gestão de redes sociais e cobertura fotográfica das atividades, com organização e apresentação de conteúdo digital do projeto.',
              deliverables: ['Branding', 'Design Gráfico', 'Social Media', 'Fotografia'],
              slides: [
                { type: 'image', src: '', label: 'Social Media • Peça Gráfica' },
                { type: 'image', src: '', label: 'Social Media • Carrossel' },
                { type: 'image', src: '', label: 'Social Media • Narrativa de Marca' },
                { type: 'image', src: '', label: 'Social Media • Campanha' }
              ]
            }
          },
          'empreendedoras-pnorte': {
            slug: 'empreendedoras-pnorte',
            titleLine1: 'EMPREENDEDORAS',
            titleLine2: 'P.NORTE',
            accentColor: '#C084FC',
            categoryTag: 'PROTÓTIPO DE SITE • WEB DESIGN • FRONT-END',
            year: '2026',
            nextProject: { slug: 'hlti-tecnologia', title: 'HLTI Tecnologia' },
            /* estilo HLTI: nome legível sobre o vídeo da entrada
               (take Faça Parte) e os takes da navegação da demo
               nas telas seguintes, em loop sem som */
            act0Hero: { type: 'video', src: 'assets/videos/empreendedoras-pnorte/emp-take4.mp4' },
            act1Concept: {
              watermark: '01 // A DEMO',
              heading: 'Uma demo de vitrine digital para quem empreende no P.Norte',
              description: 'Protótipo de site criado para demonstrar como os empreendimentos da rede poderiam ser apresentados em uma vitrine digital única — um conceito de interface e navegação, desenvolvido como demo.',
              mediaType: 'video', mediaSrc: 'assets/videos/empreendedoras-pnorte/emp-take1.mp4'
            },
            act2Gallery: {
              quote: 'Um conceito para cada empreendimento encontrar seu lugar na vitrine.',
              items: [
                { type: 'video', src: 'assets/videos/empreendedoras-pnorte/emp-take2.mp4', caption: 'Protótipo • Linha do Tempo' },
                { type: 'video', src: 'assets/videos/empreendedoras-pnorte/emp-take3.mp4', caption: 'Protótipo • Segmentos Atendidos' },
                { type: 'video', src: 'assets/videos/empreendedoras-pnorte/emp-take4.mp4', caption: 'Protótipo • Faça Parte' }
              ]
            },
            act3Showcase: {
              heading: 'Interface pensada como demonstração',
              description: 'Demo navegável de site para a rede de empreendedoras locais: estrutura de páginas, identidade visual da interface e experiência de navegação apresentadas como protótipo.',
              deliverables: ['Protótipo de Site', 'Web Design', 'Front-End', 'UI/UX'],
              slides: [
                { type: 'video', src: 'assets/videos/empreendedoras-pnorte/emp-take1.mp4', label: 'Protótipo • História da Rede' },
                { type: 'video', src: 'assets/videos/empreendedoras-pnorte/emp-take2.mp4', label: 'Protótipo • Linha do Tempo' },
                { type: 'video', src: 'assets/videos/empreendedoras-pnorte/emp-take3.mp4', label: 'Protótipo • Segmentos Atendidos' },
                { type: 'video', src: 'assets/videos/empreendedoras-pnorte/emp-take4.mp4', label: 'Protótipo • Faça Parte' }
              ]
            }
          },
          'hlti-tecnologia': {
            slug: 'hlti-tecnologia',
            titleLine1: 'HLTI',
            titleLine2: 'TECNOLOGIA',
            accentColor: '#38BDF8',
            categoryTag: 'PROTÓTIPO INSTITUCIONAL • WEB DESIGN • FRONT-END',
            year: '2026',
            nextProject: { slug: 'churros-prototipo', title: 'Churros & Salgados' },
            /* entrada mantida como estava (conceito original da abertura,
               só com o nome legível via modo protótipo em vídeo);
               os 3 vídeos entram depois da entrada, nos atos seguintes */
            act0Hero: { type: 'video', src: 'assets/videos/hlti-tecnologia/hlti-site.mp4' },
            act1Concept: {
              watermark: '01 // O PROTÓTIPO',
              heading: 'Um protótipo institucional, página a página',
              description: 'Protótipo demonstrativo de site institucional, com estrutura de múltiplas páginas, ferramenta interativa de diagnóstico de TI e animações que acompanham a navegação — um conceito de presença digital para uma empresa de tecnologia.',
              mediaType: 'video', mediaSrc: 'assets/videos/hlti-tecnologia/hlti-hero.mp4'
            },
            act2Gallery: {
              quote: 'Tecnologia apresentada com clareza, página a página.',
              items: [
                { type: 'video', src: 'assets/videos/hlti-tecnologia/hlti-solucoes.mp4', caption: 'Protótipo • Página Soluções' },
                { type: 'video', src: 'assets/videos/hlti-tecnologia/hlti-hero.mp4', caption: 'Protótipo • Página Inicial' },
                { type: 'video', src: 'assets/videos/hlti-tecnologia/hlti-seguranca.mp4', caption: 'Protótipo • Página Segurança' }
              ]
            },
            act3Showcase: {
              heading: 'Um conceito completo de presença digital',
              description: 'Protótipo demonstrativo com múltiplas páginas, ferramenta interativa de diagnóstico de TI e animações — web design e front-end trabalhando juntos para apresentar a empresa.',
              deliverables: ['Protótipo Institucional', 'Múltiplas Páginas', 'Diagnóstico Interativo de TI', 'Animações Web'],
              slides: [
                { type: 'video', src: 'assets/videos/hlti-tecnologia/hlti-hero.mp4', label: 'Protótipo • Página Inicial' },
                { type: 'video', src: 'assets/videos/hlti-tecnologia/hlti-solucoes.mp4', label: 'Protótipo • Página Soluções' },
                { type: 'video', src: 'assets/videos/hlti-tecnologia/hlti-seguranca.mp4', label: 'Protótipo • Página Segurança' }
              ]
            }
          },
          'churros-prototipo': {
            slug: 'churros-prototipo',
            /* nome do protótipo como aparece no vídeo: Aureo Churros
               (o card continua Churros & Salgados) */
            titleLine1: 'AUREO',
            titleLine2: 'CHURROS',
            accentColor: '#D96C33',
            categoryTag: 'PROTÓTIPO DE SITE • NEGÓCIO LOCAL • CARDÁPIO & WHATSAPP',
            year: '2026',
            nextProject: { slug: 'boa-vizinhanca-beleza', title: 'Boa Vizinhança — Beleza que Empodera' },
            /* estilo HLTI: nome legível sobre o vídeo da entrada
               (hero com carrossel de sabores) e os takes do
               protótipo nas telas seguintes, em loop sem som */
            act0Hero: { type: 'video', src: 'assets/videos/churros/churros-hero.mp4' },
            act1Concept: {
              watermark: '01 // AUREO',
              heading: 'Um site à altura do churros da minha mãe',
              description: 'Protótipo de site Aureo Churros para o negócio da minha mãe, onde o churros é o carro-chefe e pastel e coxinha completam o cardápio. O conceito apresenta os sabores em carrossel, com apetite visual, e encurta o caminho até o pedido pelo WhatsApp.',
              mediaType: 'video', mediaSrc: 'assets/videos/churros/churros-hero.mp4'
            },
            act2Gallery: {
              quote: 'Churros quentinho, cardápio claro e pedido sem complicação.',
              items: [
                { type: 'video', src: 'assets/videos/churros/churros-cardapio.mp4', caption: 'Protótipo • Cardápio' },
                { type: 'video', src: 'assets/videos/churros/churros-hero.mp4', caption: 'Protótipo • Carrossel de Sabores' },
                { type: 'video', src: 'assets/videos/churros/churros-monte.mp4', caption: 'Protótipo • Monte Seu Churro & Contato' }
              ]
            },
            act3Showcase: {
              heading: 'Cardápio e pedido em poucos toques',
              description: 'Demo de site para negócio local de comida: carrossel de sabores, cardápio organizado, monte seu churro e chamada para pedido pelo WhatsApp como conceito — um protótipo demonstrativo, feito para mostrar como a venda da minha mãe pode ganhar uma vitrine digital.',
              deliverables: ['Protótipo de Site', 'Cardápio Digital (conceito)', 'Monte Seu Churro (conceito)', 'Pedido pelo WhatsApp (conceito)'],
              slides: [
                { type: 'video', src: 'assets/videos/churros/churros-hero.mp4', label: 'Protótipo • Página Inicial & Sabores' },
                { type: 'video', src: 'assets/videos/churros/churros-cardapio.mp4', label: 'Protótipo • Cardápio' },
                { type: 'video', src: 'assets/videos/churros/churros-monte.mp4', label: 'Protótipo • Monte Seu Churro & Contato' }
              ]
            }
          },
          'boa-vizinhanca-beleza': {
            slug: 'boa-vizinhanca-beleza',
            titleLine1: 'BOA VIZINHANÇA',
            titleLine2: 'BELEZA QUE EMPODERA',
            accentColor: '#E0218A',
            categoryTag: 'DESENVOLVIMENTO WEB • MANUTENÇÃO DA PÁGINA',
            year: '2026',
            liveUrl: 'https://www.boavizinhanca.com.br/beleza-que-empodera-2/',
            liveLabel: 'Visitar a página ↗',
            nextProject: { slug: 'beleza-que-empodera', title: 'Beleza que Empodera' },
            /* estilo HLTI: nome bem visível sobre o vídeo de abertura
               da página e os takes da navegação nas telas seguintes,
               em loop sem som */
            act0Hero: { type: 'video', src: 'assets/videos/boa-vizinhanca/bv-take1.mp4' },
            /* texto oficial repartido: aqui fica a parte do site;
               a parte de comunicação/fotografia fica no projeto
               Beleza que Empodera */
            act1Concept: {
              watermark: '01 // A PÁGINA',
              heading: 'A página do Beleza que Empodera, construída por mim',
              description: 'Dentro do site do projeto Boa Vizinhança, em Ceilândia/DF, a aba do Beleza que Empodera foi construída por mim — e sou eu quem faz a manutenção dessa página.\n\nTambém desenvolvi e atualizei essa página institucional, implementando galerias interativas, organização de conteúdos e registros fotográficos das ações realizadas.',
              mediaType: 'video', mediaSrc: 'assets/videos/boa-vizinhanca/bv-take2.mp4'
            },
            creditsDetail: {
              contributions: [
                'Desenvolvimento e atualização do site.',
                'Implementação de galerias interativas.',
                'Organização de conteúdos e registros fotográficos das ações realizadas.',
                'Manutenção da página.'
              ],
              areas: 'Desenvolvimento Web.'
            },
            act2Gallery: {
              quote: 'Uma página para o projeto ser encontrado, conhecido e lembrado.',
              items: [
                { type: 'video', src: 'assets/videos/boa-vizinhanca/bv-take3.mp4', caption: 'Página • Galeria' },
                { type: 'video', src: 'assets/videos/boa-vizinhanca/bv-take1.mp4', caption: 'Página • Abertura' },
                { type: 'video', src: 'assets/videos/boa-vizinhanca/bv-take4.mp4', caption: 'Página • Formulário de Inscrição' }
              ]
            },
            act3Showcase: {
              heading: 'Desenvolvimento, atualização e manutenção',
              description: 'Desenvolvi e atualizei a página institucional do Beleza que Empodera dentro do site do Boa Vizinhança, com galerias interativas, organização de conteúdos e registros fotográficos das ações realizadas — e sigo responsável pela manutenção da página.',
              deliverables: ['Desenvolvimento e Atualização do Site', 'Galerias Interativas', 'Organização de Conteúdos', 'Manutenção da Página'],
              slides: [
                { type: 'video', src: 'assets/videos/boa-vizinhanca/bv-take1.mp4', label: 'Página • Abertura' },
                { type: 'video', src: 'assets/videos/boa-vizinhanca/bv-take2.mp4', label: 'Página • Sobre o Projeto' },
                { type: 'video', src: 'assets/videos/boa-vizinhanca/bv-take3.mp4', label: 'Página • Galeria' },
                { type: 'video', src: 'assets/videos/boa-vizinhanca/bv-take4.mp4', label: 'Página • Formulário de Inscrição' }
              ]
            }
          }
        };
        /* slug antigo do card aponta para a mesma história */
        PROJECTS_STORIES['empreendedoras-p-norte'] = PROJECTS_STORIES['empreendedoras-pnorte'];

        var cinema = document.getElementById('cinemaView');
        var cxScroll = document.getElementById('cinemaScroll');
        var heroBg = document.getElementById('cxHeroBg');
        var heroMedia = document.getElementById('cxHeroMedia');
        var heroCap = document.getElementById('cxHeroCap');
        var act0 = document.getElementById('cxAct0');
        var titleLeft = document.getElementById('cxTitleLeft');
        var titleRight = document.getElementById('cxTitleRight');
        var act1 = document.getElementById('cxAct1');
        var watermark = document.getElementById('cxWatermark');
        var portrait = document.getElementById('cxPortrait');
        var act1Text = document.getElementById('cxAct1Text');
        var act1Heading = document.getElementById('cxAct1Heading');
        var act1Body = document.getElementById('cxAct1Body');
        var act1Cap = document.getElementById('cxAct1Cap');
        var act1Media = document.getElementById('cxAct1Media');
        var act2 = document.getElementById('cxAct2');
        var galLeft = document.getElementById('cxGalLeft');
        var galCenter = document.getElementById('cxGalCenter');
        var galRight = document.getElementById('cxGalRight');
        var galLeftMedia = document.getElementById('cxGalLeftMedia');
        var galCenterMedia = document.getElementById('cxGalCenterMedia');
        var galRightMedia = document.getElementById('cxGalRightMedia');
        var quote = document.getElementById('cxQuote');
        var act3 = document.getElementById('cxAct3');
        var act3Heading = document.getElementById('cxAct3Heading');
        var act3Body = document.getElementById('cxAct3Body');
        var deliverablesEl = document.getElementById('cxDeliverables');
        var socialTrack = document.getElementById('cxSocialTrack');
        var credits = document.getElementById('cxCredits');
        var creditsCategory = document.getElementById('cxCreditsCategory');
        var creditsYear = document.getElementById('cxCreditsYear');
        var creditsDeliverables = document.getElementById('cxCreditsDeliverables');
        var creditsDetail = document.getElementById('cxCreditsDetail');
        var creditsContributions = document.getElementById('cxCreditsContributions');
        var creditsAreas = document.getElementById('cxCreditsAreas');
        var liveBtn = document.getElementById('cinemaLive');
        var hudTag = document.getElementById('cxHudTag');
        var telemetryFill = document.getElementById('cxTelemetryFill');
        var actIndicator = document.getElementById('cxActIndicator');
        var actBtns = Array.prototype.slice.call(document.querySelectorAll('[data-cinema-goto]'));
        var backBtn = document.getElementById('cinemaBack');
        var backEndBtn = document.getElementById('cinemaBackEnd');
        var nextBtn = document.getElementById('cinemaNext');
        if(!cinema || !cxScroll){ return; }

        /* ============================================================
           MODO BELEZA — AS 40 FOTOGRAFIAS DO ENSAIO
           Ordem editorial das fotos: a Foto #01 é o cartaz "Abertura
           Oficial Beleza que Empodera" (arquivo beleza-40.jpg, a
           primeira foto do projeto) e a Foto #40 é a foto da equipe
           toda (arquivo beleza-35.jpg); as demais seguem a ordem
           original, apenas deslocadas — [40, 01–34, 36–39, 35], as
           mesmas 40 fotos, sem repetição e sem faltar nenhuma.
           Distribuição sem repetição: Ato 00 → primeira camada é a
           colagem-mosaico com as 40 fotos em tela cheia (arquivos
           colagem-*.jpg, na mesma ordem editorial) sob véu claro em
           faixa horizontal, com a logo oficial nítida por cima, no
           centro; no scroll, a camada se abre por clip-path
           e revela a fotografia real do ensaio (arquivo beleza-15.jpg,
           horizontal e bem iluminada) em tela cheia; o cartaz
           (Foto #01) abre no lightbox pelo clique no Ato 00 · Ato 01 → #02
           (principal) + #03/#04 (quadros) · Ato 02 → #05–#16 (parede
           de 3 colunas) · Ato 03 → #17–#40 (folha de contato em duas
           faixas). Fotos dos Atos 02/03 com loading lazy + decoding
           async; Atos 00/01 com carregamento prioritário (eager).
           ============================================================ */
        var BELEZA_ORDER = [40];
        for(var bp = 1; bp <= 34; bp++){ BELEZA_ORDER.push(bp); }
        for(var bq = 36; bq <= 39; bq++){ BELEZA_ORDER.push(bq); }
        BELEZA_ORDER.push(35);
        var BELEZA_PHOTOS = BELEZA_ORDER.map(function(n){
          return 'assets/imagens/beleza-que-empodera/beleza-' + (n < 10 ? '0' : '') + n + '.jpg';
        });
        /* Orientação real de cada FOTO na nova ordem — a orientação
           acompanha o ARQUIVO, não o número: Foto #01 = beleza-40.jpg
           (quadrada 1254×1254, 1/1) · Foto #40 = beleza-35.jpg
           (paisagem 1280×960, 4/3) · retrato 960×1280 · paisagem
           1280×960 · retrato estreito 924×1280 (arquivos 16 e 24).
           A classe is-* dimensiona o quadro na mesma proporção da foto. */
        var BELEZA_ORIENTATIONS = [
          'square', 'portrait', 'portrait', 'portrait',           /* #01–#04 (arq. 40, 01, 02, 03) */
          'landscape', 'portrait', 'portrait', 'landscape',       /* #05–#08 (arq. 04, 05, 06, 07) */
          'portrait', 'portrait', 'landscape', 'portrait',        /* #09–#12 (arq. 08, 09, 10, 11) */
          'portrait', 'landscape', 'landscape', 'landscape',      /* #13–#16 (arq. 12, 13, 14, 15) */
          'portrait-slim', 'portrait', 'portrait', 'portrait',    /* #17–#20 (arq. 16, 17, 18, 19) */
          'portrait', 'portrait', 'portrait', 'portrait',         /* #21–#24 (arq. 20, 21, 22, 23) */
          'portrait-slim', 'landscape', 'landscape', 'landscape', /* #25–#28 (arq. 24, 25, 26, 27) */
          'landscape', 'landscape', 'portrait', 'landscape',      /* #29–#32 (arq. 28, 29, 30, 31) */
          'portrait', 'portrait', 'landscape', 'portrait',        /* #33–#36 (arq. 32, 33, 34, 36) */
          'portrait', 'portrait', 'portrait', 'landscape'         /* #37–#40 (arq. 37, 38, 39, 35) */
        ];
        var isBeleza = false;
        var isVproto = false;
        var isBv = false;
        /* protótipos apresentados em takes de vídeo, no estilo HLTI:
           entrada com nome legível + vídeos nos atos seguintes */
        var VPROTO_SLUGS = { 'hlti-tecnologia':1, 'empreendedoras-pnorte':1, 'churros-prototipo':1, 'boa-vizinhanca-beleza':1 };
        var bzMinis = document.getElementById('cxBz1Minis');
        var bzCol1 = document.getElementById('cxBz2Col1');
        var bzCol2 = document.getElementById('cxBz2Col2');
        var bzCol3 = document.getElementById('cxBz2Col3');
        var bzQuote = document.getElementById('cxBz2Quote');
        var bzStripTop = document.getElementById('cxBz3Top');
        var bzStripBottom = document.getElementById('cxBz3Bottom');
        var bzLogoHero = document.getElementById('cxBzLogoHero');
        var bzLogoWrap = document.getElementById('cxBzLogoWrap');
        var act0Tag = document.getElementById('cxAct0Tag');

        function makePhoto(idx, eager, badge){
          var b = document.createElement('button');
          b.type = 'button';
          b.className = 'cx-bz-photo is-' + (BELEZA_ORIENTATIONS[idx] || 'portrait');
          b.setAttribute('data-bz-photo', String(idx));
          b.setAttribute('aria-label', 'Inspecionar fotografia ' + (idx + 1) + ' de 40 do ensaio Beleza que Empodera');
          var im = document.createElement('img');
          im.src = BELEZA_PHOTOS[idx];
          im.alt = 'Ensaio Beleza que Empodera — fotografia ' + (idx + 1) + ' de 40';
          im.loading = eager ? 'eager' : 'lazy';
          im.decoding = 'async';
          b.appendChild(im);
          if(badge){
            var s = document.createElement('span');
            s.className = 'cx-bz-num';
            s.setAttribute('aria-hidden', 'true');
            s.textContent = '#' + (idx + 1) + ' / 40';
            b.appendChild(s);
          }
          return b;
        }

        var belezaBuilt = false;
        function buildBeleza(){
          if(belezaBuilt){ return; }
          belezaBuilt = true;
          /* ATO 01 — quadros complementares #03 e #04 (prioritários) */
          if(bzMinis){
            bzMinis.appendChild(makePhoto(2, true, false));
            bzMinis.appendChild(makePhoto(3, true, false));
          }
          /* ATO 02 — parede: coluna 1 = #05–#08 · coluna 2 = #09–#12 · coluna 3 = #13–#16 */
          var cols = [bzCol1, bzCol2, bzCol3];
          for(var c = 0; c < 3; c++){
            if(!cols[c]){ continue; }
            for(var r = 0; r < 4; r++){ cols[c].appendChild(makePhoto(4 + c * 4 + r, false, false)); }
          }
          /* ATO 03 — folha de contato: faixa superior #17–#28 · inferior #29–#40 */
          if(bzStripTop){ for(var t = 16; t < 28; t++){ bzStripTop.appendChild(makePhoto(t, false, true)); } }
          if(bzStripBottom){ for(var u = 28; u < 40; u++){ bzStripBottom.appendChild(makePhoto(u, false, true)); } }
        }

        /* ----- LIGHTBOX de inspeção (setas na tela + ArrowLeft/Right/Escape) ----- */
        var lightbox = document.getElementById('cxLightbox');
        var lbImg = document.getElementById('cxLbImg');
        var lbCount = document.getElementById('cxLbCount');
        var lbCloseBtn = document.getElementById('cxLbClose');
        var lbPrevBtn = document.getElementById('cxLbPrev');
        var lbNextBtn = document.getElementById('cxLbNext');
        var lbIndex = 0, lbOpen = false;
        function renderLightbox(){
          if(lbImg){
            lbImg.src = BELEZA_PHOTOS[lbIndex];
            lbImg.alt = 'Ensaio Beleza que Empodera — fotografia ' + (lbIndex + 1) + ' de 40';
          }
          if(lbCount){ lbCount.textContent = 'FOTO ' + (lbIndex + 1) + ' / 40'; }
        }
        function openLightbox(i){
          lbIndex = ((i % 40) + 40) % 40;
          lbOpen = true;
          renderLightbox();
          if(lightbox){ lightbox.hidden = false; }
          cxScroll.style.overflowY = 'hidden';
          if(lbCloseBtn){ lbCloseBtn.focus(); }
        }
        function closeLightbox(){
          lbOpen = false;
          if(lightbox){ lightbox.hidden = true; }
          cxScroll.style.overflowY = '';
        }
        function stepLightbox(d){
          lbIndex = (((lbIndex + d) % 40) + 40) % 40;
          renderLightbox();
        }
        if(lbCloseBtn){ lbCloseBtn.addEventListener('click', closeLightbox); }
        if(lbPrevBtn){ lbPrevBtn.addEventListener('click', function(){ stepLightbox(-1); }); }
        if(lbNextBtn){ lbNextBtn.addEventListener('click', function(){ stepLightbox(1); }); }
        /* clique em qualquer uma das 40 fotos abre o lightbox nela */
        document.addEventListener('click', function(e){
          var t = e.target;
          var pb = t && t.closest ? t.closest('[data-bz-photo]') : null;
          if(pb && isBeleza && !cinema.hidden){
            openLightbox(parseInt(pb.getAttribute('data-bz-photo'), 10) || 0);
          }
        });

        /* ----- coreografia do modo Beleza (trilho de 800vh) -----
           Ato 00: 0.00–0.18 · Ato 01: 0.18–0.40 · Ato 02: 0.40–0.72 ·
           Ato 03: 0.72–1.00 · créditos finais: 0.94–1.00.
           Só transform/opacity/clip-path (GPU) para manter 60fps. */
        function updateBeleza(p){
          /* ATO 00 — abertura com colagem: a primeira camada é o
             mosaico com as 40 fotos em tela cheia sob véu claro em
             faixa horizontal, com a logo oficial nítida por cima, no
             centro; no scroll (0.00–0.18) a logo desliza suavemente
             para cima enquanto a camada da colagem se abre por máscara
             cinematográfica (clip-path de baixo para cima), revelando
             a fotografia real full-bleed por baixo, com zoom
             1.25 → 1.0, na transição fluida para o Ato 01 (os textos
             gigantes não existem neste modo e não há mancha nem
             brilho/blur atrás da logo) */
          if(heroBg){ heroBg.style.transform = 'scale(' + fmt(seg(p, [0, 0.18], [1.25, 1])) + ')'; }
          setActVisible(act0, seg(p, [0.15, 0.20], [1, 0]));
          if(act0){ act0.style.pointerEvents = p < 0.19 ? 'auto' : 'none'; }
          if(bzLogoWrap){
            var openMask = seg(p, [0.05, 0.18], [0, 100]);
            bzLogoWrap.style.clipPath = 'inset(0 0 ' + fmt(openMask) + '% 0)';
            bzLogoWrap.style.webkitClipPath = bzLogoWrap.style.clipPath;
            bzLogoWrap.style.visibility = openMask >= 99.9 ? 'hidden' : 'visible';
          }
          if(bzLogoHero){
            /* logo visível, nítida e centralizada desde p=0 (primeiro
               instante do Ato 00), no tamanho atual; só sai no fim da
               abertura, como antes (fade 0.13–0.18) */
            bzLogoHero.style.opacity = fmt(seg(p, [0, 0.13, 0.18], [1, 1, 0]));
            bzLogoHero.style.transform =
              'translateY(' + fmt(seg(p, [0.02, 0.18], [0, -64])) + 'px)' +
              ' scale(' + fmt(seg(p, [0, 0.05, 0.18], [1, 1, 1.04])) + ')';
          }
          /* texto discreto inferior: escuro (#111113 via CSS) sobre a
             colagem com véu; some conforme a máscara abre a fotografia */
          if(act0Tag){ act0Tag.style.opacity = fmt(seg(p, [0.08, 0.15], [1, 0])); }

          /* ATO 01 — máscara clip-path para o claro; #02 principal + #03/#04 em profundidade */
          var cb = seg(p, [0.16, 0.26, 0.36, 0.42], [100, 0, 0, 0]);
          var ct = seg(p, [0.16, 0.26, 0.36, 0.42], [0, 0, 0, 100]);
          if(act1){
            act1.style.clipPath = 'inset(' + fmt(ct) + '% 0 ' + fmt(cb) + '% 0)';
            act1.style.webkitClipPath = act1.style.clipPath;
          }
          setActVisible(act1, seg(p, [0.16, 0.22, 0.36, 0.42], [0, 1, 1, 0]));
          if(act1){ act1.style.pointerEvents = (p > 0.17 && p < 0.41) ? 'auto' : 'none'; }
          if(watermark){ watermark.style.transform = 'translateX(' + fmt(seg(p, [0.18, 0.40], [6, -22])) + '%) translateY(-50%)'; }
          if(portrait){
            portrait.style.transform = 'translateY(' + fmt(seg(p, [0.18, 0.40], [50, -30])) + 'px) scale(' + fmt(seg(p, [0.20, 0.36], [0.92, 1])) + ')';
          }
          if(act1Text){
            act1Text.style.transform = 'translateY(' + fmt(seg(p, [0.22, 0.32], [48, 0])) + 'px)';
            act1Text.style.opacity = fmt(seg(p, [0.22, 0.32], [0, 1]));
          }
          if(bzMinis){
            bzMinis.style.opacity = fmt(seg(p, [0.24, 0.32, 0.36, 0.42], [0, 1, 1, 0]));
            bzMinis.style.transform = 'translateY(' + fmt(seg(p, [0.18, 0.40], [36, -24])) + 'px)';
          }

          /* ATO 02 — parede Z-space: parallax cruzado em 3 velocidades */
          setActVisible(act2, seg(p, [0.38, 0.44, 0.68, 0.74], [0, 1, 1, 0]));
          if(act2){ act2.style.pointerEvents = (p > 0.39 && p < 0.73) ? 'auto' : 'none'; }
          if(bzCol1){ bzCol1.style.transform = 'translateY(' + fmt(seg(p, [0.40, 0.72], [9, -9])) + '%)'; }
          if(bzCol2){ bzCol2.style.transform = 'translateY(' + fmt(seg(p, [0.40, 0.72], [-9, 9])) + '%)'; }
          if(bzCol3){ bzCol3.style.transform = 'translateY(' + fmt(seg(p, [0.40, 0.72], [13, -13])) + '%)'; }
          if(bzQuote){ bzQuote.style.opacity = fmt(seg(p, [0.48, 0.56, 0.64, 0.70], [0, 1, 1, 0])); }

          /* ATO 03 — folha de contato: faixas horizontais contrárias ligadas ao scroll */
          setActVisible(act3, seg(p, [0.70, 0.76, 0.93, 0.96], [0, 1, 1, 0]));
          if(act3){ act3.style.pointerEvents = (p > 0.71 && p < 0.945) ? 'auto' : 'none'; }
          if(bzStripTop){ bzStripTop.style.transform = 'translateX(' + fmt(seg(p, [0.74, 0.94], [2, -38])) + '%)'; }
          if(bzStripBottom){ bzStripBottom.style.transform = 'translateX(' + fmt(seg(p, [0.74, 0.94], [-38, 2])) + '%)'; }

          /* créditos & ações (0.94–1.00) */
          var co = seg(p, [0.94, 0.985], [0, 1]);
          if(credits){
            credits.style.opacity = fmt(co);
            credits.style.transform = 'translateY(' + fmt(seg(p, [0.94, 1], [40, 0])) + 'px)';
            credits.style.visibility = co > 0.01 ? 'visible' : 'hidden';
            credits.style.pointerEvents = p >= 0.94 ? 'auto' : 'none';
          }

          /* HUD de telemetria */
          if(telemetryFill){ telemetryFill.style.transform = 'scaleX(' + p.toFixed(4) + ')'; }
          var act = p < 0.18 ? 0 : p < 0.40 ? 1 : p < 0.72 ? 2 : 3;
          if(act !== currentAct){
            currentAct = act;
            if(actIndicator){ actIndicator.textContent = 'Ato 0' + act + ' / 03'; }
            actBtns.forEach(function(btn, i){
              var on = i === act;
              btn.classList.toggle('is-active', on);
              if(on){ btn.setAttribute('aria-current', 'true'); } else { btn.removeAttribute('aria-current'); }
            });
          }
        }

        var currentStory = PROJECTS_STORIES['beleza-que-empodera'];

        /* ----- mídia: imagem/vídeo real ou quadro editorial vazio ----- */
        function fillFrame(frame, type, src, label){
          if(!frame){ return; }
          frame.innerHTML = '';
          frame.setAttribute('aria-label', label || '');
          if(src && src.trim().length > 0){
            if(type === 'video'){
              var v = document.createElement('video');
              v.muted = true; v.setAttribute('muted', '');
              v.autoplay = true; v.loop = true; v.playsInline = true; v.preload = 'metadata';
              v.src = src;
              v.setAttribute('aria-label', label || '');
              frame.appendChild(v);
              var vp = v.play(); if(vp && vp.catch){ vp.catch(function(){}); }
            } else {
              var im = document.createElement('img');
              im.src = src; im.alt = label || ''; im.loading = 'lazy'; im.decoding = 'async';
              frame.appendChild(im);
            }
            frame.removeAttribute('role');
            return;
          }
          frame.setAttribute('role', 'img');
          var mono = document.createElement('span');
          mono.className = 'ph-mono'; mono.setAttribute('aria-hidden', 'true');
          mono.textContent = type === 'video' ? 'Vídeo' : 'Fotografia';
          var cap = document.createElement('span');
          cap.className = 'ph-cap'; cap.setAttribute('aria-hidden', 'true');
          cap.textContent = label || '';
          frame.appendChild(mono);
          frame.appendChild(cap);
        }

        /* ----- preenche o palco inteiro com a história do projeto ----- */
        function populateCinema(story){
          currentStory = story;
          cinema.style.setProperty('--cx-accent', story.accentColor);
          cinema.setAttribute('aria-label', 'Cinema — ' + story.titleLine1 + ' ' + story.titleLine2);
          /* ATO 00 */
          if(titleLeft){ titleLeft.textContent = story.titleLine1; }
          if(titleRight){ titleRight.textContent = story.titleLine2; }
          if(heroMedia){
            heroMedia.setAttribute('aria-label', story.titleLine1 + ' ' + story.titleLine2 + ' — mídia de abertura');
            if(story.act0Hero.src && story.act0Hero.src.trim().length > 0){
              heroMedia.innerHTML = '';
              if(story.act0Hero.type === 'video'){
                var hv = document.createElement('video');
                hv.muted = true; hv.setAttribute('muted', '');
                hv.autoplay = true; hv.loop = true; hv.playsInline = true;
                hv.preload = VPROTO_SLUGS[story.slug] ? 'auto' : 'metadata';
                hv.src = story.act0Hero.src;
                hv.setAttribute('aria-label', story.titleLine1 + ' ' + story.titleLine2 + ' — mídia de abertura');
                heroMedia.appendChild(hv);
                var hp = hv.play(); if(hp && hp.catch){ hp.catch(function(){}); }
              } else if(story.slug === 'beleza-que-empodera'){
                /* Fundo do Ato 00: fotografia real do ensaio em tela cheia
                   (arquivo beleza-15.jpg — horizontal 4032×3024, bem
                   iluminada e de fundo neutro claro), NUNCA o cartaz/flyer.
                   A foto entra centrada (object-position: center via
                   .cx-hero-media img no modo Beleza) para não cortar
                   rostos, sem nenhum escurecimento (sombra/gradiente
                   transparentes no modo Beleza), e o zoom contínuo
                   1.25 → 1.0 segue no contêiner .cx-hero-bg. Ela começa
                   coberta pela camada da colagem das 40 fotos com a
                   logo oficial nítida por cima, no centro
                   (.cx-bz-logo-wrap / .cx-bz-logo-hero), e é revelada
                   pela máscara clip-path
                   dessa camada conforme o scroll avança (0.00–0.18).
                   O cartaz (Foto #01) continua na experiência: é ele que
                   o clique no Ato 00 abre no lightbox. */
                var hbp = document.createElement('img');
                hbp.src = 'assets/imagens/beleza-que-empodera/beleza-15.jpg';
                hbp.alt = story.titleLine1 + ' ' + story.titleLine2 + ' — fotografia do ensaio';
                heroMedia.appendChild(hbp);
              } else {
                var hi = document.createElement('img');
                hi.src = story.act0Hero.src; hi.alt = story.titleLine1 + ' ' + story.titleLine2 + ' — mídia de abertura';
                heroMedia.appendChild(hi);
              }
              heroMedia.removeAttribute('role');
            } else {
              heroMedia.setAttribute('role', 'img');
              heroMedia.innerHTML = '';
              var cap = document.createElement('span');
              cap.className = 'cx-hero-cap'; cap.id = 'cxHeroCap';
              cap.textContent = story.categoryTag;
              heroMedia.appendChild(cap);
              heroCap = cap;
            }
          }
          /* ATO 01 */
          if(watermark){ watermark.textContent = story.act1Concept.watermark; }
          if(act1Heading){ act1Heading.textContent = story.act1Concept.heading; }
          if(act1Body){
            /* descrição pode trazer mais de um parágrafo (\n\n) */
            act1Body.innerHTML = '';
            story.act1Concept.description.split('\n\n').forEach(function(par){
              var sp = document.createElement('span');
              sp.textContent = par;
              act1Body.appendChild(sp);
            });
          }
          if(act1Cap){ act1Cap.textContent = story.categoryTag; }
          fillFrame(act1Media, story.act1Concept.mediaType, story.act1Concept.mediaSrc, story.act1Concept.heading);
          /* ATO 02 */
          var items = story.act2Gallery.items.slice(0, 3);
          while(items.length < 3){ items.push({ type: 'image', src: '', caption: story.categoryTag }); }
          fillFrame(galLeftMedia, items[0].type, items[0].src, items[0].caption || story.categoryTag);
          fillFrame(galCenterMedia, items[1].type, items[1].src, items[1].caption || story.categoryTag);
          fillFrame(galRightMedia, items[2].type, items[2].src, items[2].caption || story.categoryTag);
          if(quote){ quote.textContent = '“' + story.act2Gallery.quote + '”'; }
          /* ATO 03 */
          if(act3Heading){ act3Heading.textContent = story.act3Showcase.heading; }
          if(act3Body){ act3Body.textContent = story.act3Showcase.description; }
          if(deliverablesEl){
            deliverablesEl.innerHTML = '';
            story.act3Showcase.deliverables.forEach(function(item){
              var li = document.createElement('li');
              li.textContent = item;
              deliverablesEl.appendChild(li);
            });
          }
          if(socialTrack){
            socialTrack.innerHTML = '';
            story.act3Showcase.slides.forEach(function(slide, i){
              var fig = document.createElement('figure');
              fig.className = 'cx-social-item';
              var frame = document.createElement('div');
              frame.className = 'cx-frame';
              fig.appendChild(frame);
              fillFrame(frame, slide.type, slide.src, slide.label);
              var fc = document.createElement('figcaption');
              fc.className = 'cx-social-cap';
              fc.textContent = ('0' + (i + 1)).slice(-2) + ' — ' + slide.label;
              fig.appendChild(fc);
              socialTrack.appendChild(fig);
            });
          }
          /* ENCERRAMENTO */
          if(creditsCategory){ creditsCategory.textContent = story.categoryTag; }
          if(creditsYear){ creditsYear.textContent = story.year; }
          if(creditsDeliverables){ creditsDeliverables.textContent = story.act3Showcase.deliverables.join(' • '); }
          /* contribuições + áreas de atuação (Beleza e Boa Vizinhança):
             quando o bloco entra, a linha de entregáveis sai para não
             duplicar a informação nos créditos */
          var hasCreditsDetail = !!(story.creditsDetail && creditsDetail);
          cinema.classList.toggle('cx-credits-detail-on', hasCreditsDetail);
          if(creditsDetail){ creditsDetail.hidden = !hasCreditsDetail; }
          if(creditsDeliverables){ creditsDeliverables.hidden = hasCreditsDetail; }
          if(hasCreditsDetail){
            if(credits){ credits.scrollTop = 0; }
            if(creditsContributions){
              creditsContributions.innerHTML = '';
              story.creditsDetail.contributions.forEach(function(item){
                var cli = document.createElement('li');
                cli.textContent = item;
                creditsContributions.appendChild(cli);
              });
            }
            if(creditsAreas){
              creditsAreas.innerHTML = '';
              var areasLabel = document.createElement('strong');
              areasLabel.textContent = 'Áreas de atuação: ';
              creditsAreas.appendChild(areasLabel);
              creditsAreas.appendChild(document.createTextNode(story.creditsDetail.areas));
            }
          }
          if(liveBtn){
            if(story.liveUrl){
              liveBtn.href = story.liveUrl;
              liveBtn.textContent = story.liveLabel || 'Abrir demo do protótipo ↗';
              liveBtn.hidden = false;
            } else {
              liveBtn.hidden = true;
              liveBtn.removeAttribute('href');
            }
          }
          if(nextBtn){ nextBtn.textContent = 'Próximo projeto: ' + story.nextProject.title + ' →'; }
          if(hudTag){ hudTag.textContent = story.titleLine1 + ' ' + story.titleLine2 + ' — ' + story.categoryTag; }
          /* ----- MODO BELEZA: liga a coreografia das 40 fotografias ----- */
          isBeleza = story.slug === 'beleza-que-empodera';
          cinema.classList.toggle('cx-beleza', isBeleza);
          /* MODO PROTÓTIPO EM VÍDEO (HLTI, Empreendedoras, Churros):
             véu forte e tipografia sem blend para o nome aparecer
             sobre o vídeo da entrada (CSS .cx-vproto + cor do projeto) */
          isVproto = !!VPROTO_SLUGS[story.slug];
          cinema.classList.toggle('cx-vproto', isVproto);
          /* Boa Vizinhança: entrada legível sobre o vídeo da página
             (cx-bv, título longo em corpo menor + magenta) */
          isBv = story.slug === 'boa-vizinhanca-beleza';
          cinema.classList.toggle('cx-bv', isBv);
          cinema.classList.toggle('cx-emp', story.slug === 'empreendedoras-pnorte');
          cinema.classList.toggle('cx-churros', story.slug === 'churros-prototipo');
          var gotos = isBeleza ? ['0', '0.19', '0.41', '0.73'] : ['0', '0.22', '0.48', '0.76'];
          actBtns.forEach(function(b, i){ if(gotos[i]){ b.setAttribute('data-cinema-goto', gotos[i]); } });
          if(isBeleza){
            buildBeleza();
            /* Atos 00/01 com carregamento prioritário (eager) */
            var hims = heroMedia ? heroMedia.querySelectorAll('img') : [];
            for(var hh = 0; hh < hims.length; hh++){ hims[hh].loading = 'eager'; hims[hh].decoding = 'async'; }
            var aim = act1Media ? act1Media.querySelector('img') : null;
            if(aim){ aim.loading = 'eager'; aim.decoding = 'async'; }
            /* o retrato principal #02 também abre o lightbox */
            if(act1Media){ act1Media.setAttribute('data-bz-photo', '1'); act1Media.style.cursor = 'pointer'; }
          } else {
            closeLightbox();
            if(act1Media){ act1Media.removeAttribute('data-bz-photo'); act1Media.style.cursor = ''; }
            /* limpa os estilos inline da abertura do Beleza para os
               demais projetos abrirem com o Ato 00 padrão intacto */
            if(act0Tag){ act0Tag.style.opacity = ''; }
            if(bzLogoWrap){ bzLogoWrap.style.clipPath = ''; bzLogoWrap.style.webkitClipPath = ''; bzLogoWrap.style.visibility = ''; }
            if(bzLogoHero){ bzLogoHero.style.opacity = ''; bzLogoHero.style.transform = ''; }
          }
        }

        /* ----- interpolação linear por trechos (equivalente ao useTransform) ----- */
        function seg(p, ins, outs){
          if(p <= ins[0]){ return outs[0]; }
          for(var i = 1; i < ins.length; i++){
            if(p <= ins[i]){
              var t = (p - ins[i - 1]) / (ins[i] - ins[i - 1]);
              return outs[i - 1] + (outs[i] - outs[i - 1]) * t;
            }
          }
          return outs[outs.length - 1];
        }
        function fmt(n){ return Math.round(n * 100) / 100; }

        var currentAct = -1;
        function setActVisible(el, opacity){
          if(!el){ return; }
          el.style.opacity = fmt(opacity);
          el.style.visibility = opacity > 0.01 ? 'visible' : 'hidden';
        }

        function updateCinema(p){
          if(isBeleza){ updateBeleza(p); return; }
          var vw = window.innerWidth || 1;

          /* ----- ATO 00 — zoom de entrada e tipografia que cruza a tela ----- */
          var heroScale = seg(p, [0, 0.22], [1.25, 1]);
          var heroOpacity = seg(p, [0.18, 0.24], [1, 0]);
          if(heroBg){ heroBg.style.transform = 'scale(' + fmt(heroScale) + ')'; }
          setActVisible(act0, heroOpacity);
          if(act0){ act0.style.pointerEvents = p < 0.23 ? 'auto' : 'none'; }
          /* protótipos em vídeo: o nome nasce centralizado e visível
             sobre o vídeo (sem entrar de fora da tela) e só sai no
             fim do Ato 00; o Beleza tem coreografia própria */
          var lx = ((isVproto || isBv) ? seg(p, [0, 0.15, 0.22], [0, 0, -110])
                           : seg(p, [0, 0.06, 0.15, 0.22], [-60, 0, 0, -110])) / 100 * vw;
          var rx = ((isVproto || isBv) ? seg(p, [0, 0.15, 0.22], [0, 0, 110])
                           : seg(p, [0, 0.06, 0.15, 0.22], [60, 0, 0, 110])) / 100 * vw;
          if(titleLeft){ titleLeft.style.transform = 'translateX(' + fmt(lx) + 'px)'; }
          if(titleRight){ titleRight.style.transform = 'translateX(' + fmt(rx) + 'px)'; }

          /* ----- ATO 01 — máscara clip-path para o claro, 3 camadas ----- */
          var clipBottom = seg(p, [0.2, 0.3, 0.44, 0.5], [100, 0, 0, 0]);
          var clipTop = seg(p, [0.2, 0.3, 0.44, 0.5], [0, 0, 0, 100]);
          var act1Opacity = seg(p, [0.2, 0.26, 0.44, 0.5], [0, 1, 1, 0]);
          if(act1){
            act1.style.clipPath = 'inset(' + fmt(clipTop) + '% 0 ' + fmt(clipBottom) + '% 0)';
            act1.style.webkitClipPath = act1.style.clipPath;
          }
          setActVisible(act1, act1Opacity);
          if(watermark){
            var wmX = seg(p, [0.22, 0.48], [6, -22]);
            watermark.style.transform = 'translateX(' + fmt(wmX) + '%) translateY(-50%)';
          }
          if(portrait){
            var pScale = seg(p, [0.24, 0.42], [0.85, 1]);
            var pY = seg(p, [0.22, 0.48], [60, -40]);
            portrait.style.transform = 'translateY(' + fmt(pY) + 'px) scale(' + fmt(pScale) + ')';
          }
          if(act1Text){
            act1Text.style.transform = 'translateY(' + fmt(seg(p, [0.26, 0.36], [48, 0])) + 'px)';
            act1Text.style.opacity = fmt(seg(p, [0.26, 0.36], [0, 1]));
          }

          /* ----- ATO 02 — galeria Z-space com parallax multicamada ----- */
          setActVisible(act2, seg(p, [0.47, 0.53, 0.72, 0.78], [0, 1, 1, 0]));
          if(galLeft){ galLeft.style.transform = 'translateY(calc(-50% + ' + fmt(seg(p, [0.48, 0.76], [80, -120])) + 'px))'; }
          if(galCenter){ galCenter.style.transform = 'translateY(' + fmt(seg(p, [0.48, 0.76], [-20, 40])) + 'px)'; }
          if(galRight){ galRight.style.transform = 'translateY(calc(-50% + ' + fmt(seg(p, [0.48, 0.76], [140, -220])) + 'px))'; }
          if(quote){
            quote.style.opacity = fmt(seg(p, [0.56, 0.64, 0.7, 0.76], [0, 1, 1, 0]));
            quote.style.transform = 'translateY(' + fmt(seg(p, [0.56, 0.64], [32, 0])) + 'px)';
          }

          /* ----- ATO 03 — trilho horizontal do showcase ----- */
          setActVisible(act3, seg(p, [0.75, 0.8, 0.94, 0.97], [0, 1, 1, 0]));
          if(socialTrack){
            socialTrack.style.transform = 'translateX(' + fmt(seg(p, [0.78, 0.94], [4, -58])) + '%)';
          }

          /* ----- créditos (0.95–1.00) ----- */
          var creditsOpacity = seg(p, [0.95, 0.985], [0, 1]);
          if(credits){
            credits.style.opacity = fmt(creditsOpacity);
            credits.style.transform = 'translateY(' + fmt(seg(p, [0.95, 1], [40, 0])) + 'px)';
            credits.style.visibility = creditsOpacity > 0.01 ? 'visible' : 'hidden';
            credits.style.pointerEvents = p >= 0.95 ? 'auto' : 'none';
          }

          /* ----- HUD de telemetria ----- */
          if(telemetryFill){ telemetryFill.style.transform = 'scaleX(' + p.toFixed(4) + ')'; }
          var act = p < 0.22 ? 0 : p < 0.48 ? 1 : p < 0.76 ? 2 : 3;
          if(act !== currentAct){
            currentAct = act;
            if(actIndicator){ actIndicator.textContent = 'Ato 0' + act + ' / 03'; }
            actBtns.forEach(function(btn, i){
              var on = i === act;
              btn.classList.toggle('is-active', on);
              if(on){ btn.setAttribute('aria-current', 'true'); } else { btn.removeAttribute('aria-current'); }
            });
          }
        }

        /* ----- mola do scroll (useSpring: stiffness 110, damping 28, mass 0.5) ----- */
        var target = 0, current = 0, velocity = 0, rafId = null, lastT = 0;
        function measureTarget(){
          var max = cxScroll.scrollHeight - cxScroll.clientHeight;
          target = max > 0 ? Math.min(1, Math.max(0, cxScroll.scrollTop / max)) : 0;
        }
        function loop(t){
          if(cinema.hidden){ rafId = null; lastT = 0; return; }
          var dt = lastT ? Math.min(0.033, Math.max(0.001, (t - lastT) / 1000)) : 0.016;
          lastT = t;
          if(reduced){
            current = target; velocity = 0;
          } else {
            var force = -110 * (current - target) - 28 * velocity;
            velocity += (force / 0.5) * dt;
            current += velocity * dt;
            if(Math.abs(current - target) < 0.0001 && Math.abs(velocity) < 0.0001){
              current = target; velocity = 0;
            }
          }
          updateCinema(current);
          rafId = requestAnimationFrame(loop);
        }
        function startLoop(){
          measureTarget();
          if(!rafId){ lastT = 0; rafId = requestAnimationFrame(loop); }
        }
        cxScroll.addEventListener('scroll', measureTarget, {passive:true});
        window.addEventListener('resize', function(){ if(!cinema.hidden){ measureTarget(); } });

        /* ----- navegação por atos: pula para a altura exata do scroll ----- */
        function goToAct(at){
          var max = cxScroll.scrollHeight - cxScroll.clientHeight;
          cxScroll.scrollTo({top: at * max, behavior: reduced ? 'auto' : 'smooth'});
        }
        actBtns.forEach(function(btn){
          btn.addEventListener('click', function(){
            goToAct(parseFloat(btn.getAttribute('data-cinema-goto')) || 0);
          });
        });

        /* ----- abrir / fechar / próximo projeto ----- */
        var lastFocus = null;
        var prevOverflow = '';
        function openCinema(slug, trigger){
          var story = PROJECTS_STORIES[slug] || PROJECTS_STORIES['beleza-que-empodera'];
          lastFocus = trigger || document.activeElement;
          populateCinema(story);
          prevOverflow = document.body.style.overflow;
          document.body.style.overflow = 'hidden';
          /* transição limpa de fade/wipe + reinício no topo */
          window.scrollTo(0, 0);
          cinema.hidden = false;
          cxScroll.scrollTop = 0;
          target = 0; current = 0; velocity = 0; currentAct = -1;
          updateCinema(0);
          requestAnimationFrame(function(){
            requestAnimationFrame(function(){ cinema.classList.add('is-open'); });
          });
          startLoop();
          if(backBtn){ backBtn.focus(); }
        }
        function closeCinema(toProjects){
          if(cinema.hidden){ return; }
          closeLightbox();
          var cxVids = cinema.querySelectorAll('video');
          for(var cv = 0; cv < cxVids.length; cv++){ cxVids[cv].pause(); }
          cinema.classList.remove('is-open');
          document.body.style.overflow = prevOverflow;
          var wait = reduced ? 0 : 420;
          setTimeout(function(){ cinema.hidden = true; }, wait);
          if(toProjects){
            var targetEl = document.getElementById('projetos');
            if(targetEl){ targetEl.scrollIntoView({behavior: reduced ? 'auto' : 'smooth', block: 'start'}); }
          }
          if(lastFocus && lastFocus.focus){ lastFocus.focus(); }
        }
        function goToNextProject(){
          var nextSlug = currentStory.nextProject.slug;
          var story = PROJECTS_STORIES[nextSlug];
          if(!story){ return; }
          /* troca a história e reinicia o scroll suavemente no topo */
          populateCinema(story);
          window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
          cxScroll.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
          measureTarget();
          if(backBtn){ backBtn.focus(); }
        }

        /* qualquer card da Seção 02 abre o cinema do seu projeto:
           listener em captura no documento roda antes do handler do drawer */
        document.addEventListener('click', function(e){
          var t = e.target;
          var btn = t && t.closest ? t.closest('[data-open]') : null;
          if(btn && PROJECTS_STORIES[btn.getAttribute('data-open')]){
            e.preventDefault();
            e.stopPropagation();
            openCinema(btn.getAttribute('data-open'), btn);
          }
        }, true);

        if(backBtn){ backBtn.addEventListener('click', function(){ closeCinema(true); }); }
        if(backEndBtn){ backEndBtn.addEventListener('click', function(){ closeCinema(true); }); }
        if(nextBtn){ nextBtn.addEventListener('click', goToNextProject); }
        document.addEventListener('keydown', function(e){
          if(cinema.hidden){ return; }
          if(lbOpen){
            if(e.key === 'Escape'){ closeLightbox(); return; }
            if(e.key === 'ArrowLeft'){ stepLightbox(-1); return; }
            if(e.key === 'ArrowRight'){ stepLightbox(1); return; }
            return;
          }
          if(e.key === 'Escape'){ closeCinema(true); }
        });

        populateCinema(currentStory);
        updateCinema(0);
      })();
    