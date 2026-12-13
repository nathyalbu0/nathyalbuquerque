/* ============================================================
   02-projetos.js
   Grade de Projetos Selecionados: filtros e painel de detalhes.
   (extraído do index.html, sem alteração de comportamento)
   ============================================================ */

      (function(){
        var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        /* ============================================================
           PROJETOS SELECIONADOS v2 — mídia rica (coverType
           image/video, coverSrc, liveUrl, gallery com legendas,
           deliverables), filtros, sublinhado animado,
           revelação ao entrar na tela e drawer lateral de detalhes.
           Os dados abaixo são os mesmos do componente (array de
           projetos): para inserir as fotos finais, basta trocar as
           capas e os itens de galeria por imagens reais.
           ============================================================ */
        var PROJECTS = {
          'beleza-que-empodera': {
            index:'01', title:'Beleza que Empodera', year:'2026',
            role:'Branding, Social Media & Fotografia',
            client:'Projeto de impacto social — Ceilândia/DF',
            process:'Projeto de impacto social voltado à capacitação profissional e ao fortalecimento da autonomia feminina, com foco na formação de mulheres nas áreas de Tranças Afro e Corte de Cabelo com Finalização Afro, em Ceilândia – DF. Atuei de forma integrada na comunicação, identidade visual e presença digital do projeto, sendo responsável pela criação da marca, desenvolvimento da identidade visual, produção de peças gráficas, gestão de redes sociais e cobertura fotográfica das atividades.',
            deliverables:['Branding','Design Gráfico','Social Media','Fotografia'],
            coverType:'image', coverSrc:'', coverAlt:'Fotografia do ensaio do projeto Beleza que Empodera', aspect:'a45',
            gallery:[
              {type:'image', src:'', alt:'Ensaio fotográfico — Beleza que Empodera', caption:'Ensaio fotográfico do projeto'},
              {type:'image', src:'', alt:'Arte para redes sociais — Beleza que Empodera', caption:'Artes e peças para o feed'},
              {type:'image', src:'', alt:'Registro de atividade — Beleza que Empodera', caption:'Registro das atividades do projeto'}
            ]
          },
          'empreendedoras-pnorte': {
            index:'02', title:'Empreendedoras P.Norte', year:'2026',
            role:'Protótipo de Site · Web Design & Front-End',
            client:'Demo / protótipo de site — rede de empreendedoras do P.Norte',
            process:'Demo de site criada como protótipo: um conceito de vitrine digital para apresentar os empreendimentos da rede em um só lugar, com interface e navegação pensadas para demonstrar a ideia.',
            deliverables:['Protótipo de Site','Web Design','Front-End','UI/UX'],
            coverType:'video', coverSrc:'assets/videos/empreendedoras-pnorte/emp-cover.mp4', coverAlt:'Vídeo de navegação do protótipo de site Empreendedoras P.Norte', aspect:'a1610',
            tag:'Protótipo',
            gallery:[
              {type:'video', src:'assets/videos/empreendedoras-pnorte/emp-take1.mp4', alt:'Vídeo da história da rede — Empreendedoras P.Norte', caption:'História da rede (demo)'},
              {type:'video', src:'assets/videos/empreendedoras-pnorte/emp-take2.mp4', alt:'Vídeo da linha do tempo — Empreendedoras P.Norte', caption:'Linha do tempo do protótipo'},
              {type:'video', src:'assets/videos/empreendedoras-pnorte/emp-take3.mp4', alt:'Vídeo dos segmentos atendidos — Empreendedoras P.Norte', caption:'Segmentos atendidos (demo)'},
              {type:'video', src:'assets/videos/empreendedoras-pnorte/emp-take4.mp4', alt:'Vídeo Faça Parte — Empreendedoras P.Norte', caption:'Faça parte / área da empreendedora'}
            ]
          },
          'hlti-tecnologia': {
            index:'03', title:'HLTI Tecnologia', year:'2026',
            role:'Protótipo de Site Institucional · Web Design & Front-End',
            client:'Protótipo demonstrativo — empresa de tecnologia',
            process:'Protótipo demonstrativo de site institucional, com estrutura de múltiplas páginas, ferramenta interativa de diagnóstico de TI e animações que acompanham a navegação — um conceito de presença digital, apresentado em vídeo.',
            deliverables:['Protótipo Institucional','Múltiplas Páginas','Diagnóstico Interativo de TI','Animações Web'],
            coverType:'video', coverSrc:'assets/videos/hlti-tecnologia/hlti-cover.mp4', coverAlt:'Vídeo de navegação do protótipo de site da HLTI Tecnologia', aspect:'a1610',
            gallery:[
              {type:'video', src:'assets/videos/hlti-tecnologia/hlti-hero.mp4', alt:'Vídeo da página inicial — HLTI Tecnologia', caption:'Página inicial do protótipo'},
              {type:'video', src:'assets/videos/hlti-tecnologia/hlti-solucoes.mp4', alt:'Vídeo da página Soluções — HLTI Tecnologia', caption:'Página Soluções do protótipo'},
              {type:'video', src:'assets/videos/hlti-tecnologia/hlti-seguranca.mp4', alt:'Vídeo da página Segurança — HLTI Tecnologia', caption:'Página Segurança do protótipo'}
            ]
          },
          'churros-prototipo': {
            index:'04', title:'Churros & Salgados', year:'2026',
            role:'Protótipo de Site para Negócio Local de Comida',
            client:'Protótipo demonstrativo — Aureo Churros, negócio da minha mãe',
            process:'Protótipo de site Aureo Churros para o negócio da minha mãe, onde o churros é o carro-chefe e pastel e coxinha completam o cardápio. O conceito apresenta os sabores em carrossel, organiza o cardápio, deixa montar o churro do seu jeito e encurta o caminho até o pedido pelo WhatsApp.',
            deliverables:['Protótipo de Site','Cardápio Digital (conceito)','Monte Seu Churro (conceito)','Pedido pelo WhatsApp (conceito)'],
            coverType:'video', coverSrc:'assets/videos/churros/churros-cover.mp4', coverAlt:'Vídeo do protótipo de site Aureo Churros, com carrossel de sabores', aspect:'a2411',
            gallery:[
              {type:'video', src:'assets/videos/churros/churros-hero.mp4', alt:'Vídeo da página inicial com carrossel de sabores — Aureo Churros', caption:'Página inicial e carrossel de sabores'},
              {type:'video', src:'assets/videos/churros/churros-cardapio.mp4', alt:'Vídeo do cardápio — Aureo Churros', caption:'Cardápio do protótipo (conceito)'},
              {type:'video', src:'assets/videos/churros/churros-monte.mp4', alt:'Vídeo monte seu churro e contato — Aureo Churros', caption:'Monte seu churro e contato (conceito)'}
            ]
          },
          'boa-vizinhanca-beleza': {
            index:'05', title:'Boa Vizinhança — Beleza que Empodera', year:'2026',
            role:'Desenvolvimento & Manutenção Web',
            client:'Página do Beleza que Empodera dentro do site do projeto Boa Vizinhança — Ceilândia/DF',
            process:'A aba do Beleza que Empodera no site do Boa Vizinhança foi construída por mim, e sou eu quem faz a manutenção dessa página. Também desenvolvi e atualizei essa página institucional, implementando galerias interativas, organização de conteúdos e registros fotográficos das ações realizadas.',
            deliverables:['Desenvolvimento e Atualização do Site','Galerias Interativas','Organização de Conteúdos','Manutenção da Página'],
            coverType:'video', coverSrc:'assets/videos/boa-vizinhanca/bv-take1.mp4', coverAlt:'Vídeo de navegação da página Beleza que Empodera no site do Boa Vizinhança', aspect:'a1610',
            tag:'Página Web',
            liveUrl:'https://www.boavizinhanca.com.br/beleza-que-empodera-2/',
            liveLabel:'Visitar a página ↗',
            gallery:[
              {type:'video', src:'assets/videos/boa-vizinhanca/bv-take2.mp4', alt:'Vídeo da seção sobre o projeto — página Beleza que Empodera', caption:'Sobre o projeto'},
              {type:'video', src:'assets/videos/boa-vizinhanca/bv-take3.mp4', alt:'Vídeo da galeria — página Beleza que Empodera', caption:'Galeria da página'},
              {type:'video', src:'assets/videos/boa-vizinhanca/bv-take4.mp4', alt:'Vídeo do formulário de inscrição — página Beleza que Empodera', caption:'Formulário de inscrição'}
            ]
          }
        };

        /* ---------- revelação ao entrar na tela ----------
           Mesmo padrão redundante do Sobre: IntersectionObserver,
           checagem de posição no scroll/resize e rede de segurança
           por tempo — nenhum elemento fica preso invisível. */
        var pjTargets = Array.prototype.slice.call(document.querySelectorAll('[data-pj]'));
        if(pjTargets.length){
          if(reduced || !('IntersectionObserver' in window)){
            pjTargets.forEach(function(el){ el.classList.add('in'); });
          } else {
            document.documentElement.classList.add('pj-on');
            var pjIO = new IntersectionObserver(function(entries){
              entries.forEach(function(en){
                if(en.isIntersecting){ en.target.classList.add('in'); pjIO.unobserve(en.target); }
              });
            }, {threshold:.12, rootMargin:'0px 0px -6% 0px'});
            pjTargets.forEach(function(el){ pjIO.observe(el); });
            var pjTick = false;
            var pjCheck = function(){
              var vh = window.innerHeight || document.documentElement.clientHeight;
              pjTargets.forEach(function(el){
                if(el.classList.contains('in')){ return; }
                var r = el.getBoundingClientRect();
                if(r.top < vh * 1.05 && r.bottom > 0){ el.classList.add('in'); pjIO.unobserve(el); }
              });
              pjTick = false;
            };
            window.addEventListener('scroll', function(){
              if(!pjTick){ pjTick = true; requestAnimationFrame(pjCheck); }
            }, {passive:true});
            window.addEventListener('resize', pjCheck);
            pjCheck();
            setTimeout(function(){
              pjTargets.forEach(function(el){ el.classList.add('in'); });
            }, 1400);
          }
        }

        /* ---------- filtros com sublinhado animado ---------- */
        var filtersWrap = document.getElementById('projFilters');
        var filterLine = document.getElementById('projFilterLine');
        var filterBtns = filtersWrap ? Array.prototype.slice.call(filtersWrap.querySelectorAll('.proj-filter')) : [];
        var projItems = Array.prototype.slice.call(document.querySelectorAll('.proj-item'));
        var projEmpty = document.getElementById('projEmpty');

        function moveFilterLine(){
          if(!filterLine){ return; }
          var active = filtersWrap.querySelector('.proj-filter.is-active');
          if(!active){ return; }
          filterLine.style.left = active.offsetLeft + 'px';
          /* no celular os filtros quebram em duas linhas: a linha
             acompanha a fileira do filtro ativo, não só a base */
          filterLine.style.top = (active.offsetTop + active.offsetHeight - 1) + 'px';
          filterLine.style.width = active.offsetWidth + 'px';
        }

        function applyFilter(name){
          filterBtns.forEach(function(btn){
            var on = btn.getAttribute('data-filter') === name;
            btn.classList.toggle('is-active', on);
            btn.setAttribute('aria-selected', on ? 'true' : 'false');
          });
          moveFilterLine();
          var visibleCount = 0;
          projItems.forEach(function(item){
            var cats = (item.getAttribute('data-cats') || '').split('|');
            var show = name === 'Todos' || cats.indexOf(name) > -1;
            if(show){
              item.hidden = false;
              item.classList.toggle('is-offset', visibleCount % 2 === 1);
              item.classList.remove('pj-anim');
              void item.offsetWidth;
              item.classList.add('pj-anim');
              visibleCount++;
            } else {
              item.hidden = true;
              item.classList.remove('is-offset');
            }
          });
          if(projEmpty){ projEmpty.hidden = visibleCount > 0; }
        }

        filterBtns.forEach(function(btn){
          btn.addEventListener('click', function(){ applyFilter(btn.getAttribute('data-filter')); });
        });
        window.addEventListener('resize', moveFilterLine);
        moveFilterLine();
        if(document.fonts && document.fonts.ready){ document.fonts.ready.then(moveFilterLine); }

        /* ---------- drawer lateral de detalhes ---------- */
        var drawer = document.getElementById('pdrawer');
        var dKicker = document.getElementById('pdrawerKicker');
        var dTitle = document.getElementById('pdrawerTitle');
        var dRole = document.getElementById('pdrawerRole');
        var dClient = document.getElementById('pdrawerClient');
        var dProcess = document.getElementById('pdrawerProcess');
        var dCover = document.getElementById('pdrawerCover');
        var dDeliverables = document.getElementById('pdrawerDeliverables');
        var dGallery = document.getElementById('pdrawerGallery');
        var dLive = document.getElementById('pdrawerLive');
        var dClose = document.getElementById('pdrawerClose');
        var dBackdrop = document.getElementById('pdrawerBackdrop');
        var dPanel = drawer ? drawer.querySelector('.pdrawer-panel') : null;
        var lastFocus = null;
        var prevOverflow = '';

        function coverFallbackHTML(index, label){
          return '<span class="pdrawer-cover-grid" aria-hidden="true"></span>'
            + '<span class="pdrawer-cover-num" aria-hidden="true">' + index + '</span>'
            + '<span class="pdrawer-cover-label" aria-hidden="true">' + label + '</span>';
        }
        function fillDrawer(p){
          dKicker.textContent = p.index + ' — ' + p.year;
          dTitle.textContent = p.title;
          dRole.textContent = p.role;
          dClient.textContent = p.client + ' · ' + p.year;
          dProcess.textContent = p.process;
          /* mídia de abertura: vídeo em loop, imagem ou fallback editorial */
          if(dCover){
            dCover.className = 'pdrawer-cover ' + (p.aspect || 'a1610');
            dCover.innerHTML = '';
            var hasCover = p.coverSrc && p.coverSrc.trim().length > 0;
            if(hasCover && p.coverType === 'video'){
              var v = document.createElement('video');
              v.src = p.coverSrc; v.autoplay = true; v.loop = true; v.muted = true; v.playsInline = true; v.preload = 'metadata';
              v.setAttribute('aria-label', p.coverAlt || p.title);
              v.className = 'pdrawer-cover-media';
              dCover.appendChild(v);
            } else if(hasCover){
              var im = document.createElement('img');
              im.src = p.coverSrc; im.alt = p.coverAlt || p.title; im.loading = 'lazy'; im.decoding = 'async';
              im.className = 'pdrawer-cover-media';
              dCover.appendChild(im);
            } else {
              dCover.innerHTML = coverFallbackHTML(p.index, p.role);
            }
            /* tag de formato em glassmorphism sobre a capa do drawer */
            var tag = document.createElement('span');
            tag.className = 'proj-tag';
            tag.textContent = p.tag || (p.liveUrl ? 'Demo do Protótipo ↗' : (p.coverType === 'video' ? 'Vídeo & Web' : 'Protótipo & Web'));
            dCover.appendChild(tag);
          }
          dDeliverables.innerHTML = '';
          p.deliverables.forEach(function(item){
            var li = document.createElement('li');
            li.textContent = item;
            dDeliverables.appendChild(li);
          });
          dGallery.innerHTML = '';
          p.gallery.forEach(function(item){
            var wrap = document.createElement('figure');
            wrap.className = 'pdrawer-fig-wrap';
            var fig = document.createElement('div');
            fig.className = 'pdrawer-fig a43';
            var hasMedia = item.src && item.src.trim().length > 0;
            if(hasMedia && item.type === 'video'){
              var gv = document.createElement('video');
              gv.src = item.src; gv.autoplay = true; gv.loop = true; gv.muted = true; gv.playsInline = true; gv.controls = true; gv.preload = 'metadata';
              gv.setAttribute('aria-label', item.alt || '');
              gv.className = 'pdrawer-fig-media';
              fig.appendChild(gv);
            } else if(hasMedia){
              var gi = document.createElement('img');
              gi.src = item.src; gi.alt = item.alt || ''; gi.loading = 'lazy'; gi.decoding = 'async';
              gi.className = 'pdrawer-fig-media';
              fig.appendChild(gi);
            } else {
              var grid = document.createElement('i');
              grid.setAttribute('aria-hidden', 'true');
              fig.appendChild(grid);
              var num = document.createElement('span');
              num.className = 'pdrawer-fig-num'; num.setAttribute('aria-hidden','true'); num.textContent = p.index;
              fig.appendChild(num);
              var lab = document.createElement('span');
              lab.className = 'pdrawer-fig-label'; lab.setAttribute('aria-hidden','true'); lab.textContent = item.alt || '';
              fig.appendChild(lab);
              fig.setAttribute('role', 'img');
              fig.setAttribute('aria-label', item.alt || '');
            }
            wrap.appendChild(fig);
            if(item.caption){
              var cap = document.createElement('figcaption');
              cap.className = 'pdrawer-fig-caption';
              cap.textContent = item.caption;
              wrap.appendChild(cap);
            }
            dGallery.appendChild(wrap);
          });
          if(p.liveUrl){
            dLive.href = p.liveUrl;
            dLive.textContent = p.liveLabel || 'Abrir demo do protótipo ↗';
            dLive.hidden = false;
          } else {
            dLive.hidden = true;
          }
        }

        function openDrawer(id, trigger){
          var p = PROJECTS[id];
          if(!p || !drawer){ return; }
          lastFocus = trigger || document.activeElement;
          fillDrawer(p);
          prevOverflow = document.body.style.overflow;
          document.body.style.overflow = 'hidden';
          drawer.hidden = false;
          if(dPanel){ dPanel.scrollTop = 0; }
          requestAnimationFrame(function(){
            requestAnimationFrame(function(){ drawer.classList.add('open'); });
          });
          if(dClose){ dClose.focus(); }
        }

        function closeDrawer(){
          if(!drawer || drawer.hidden){ return; }
          drawer.classList.remove('open');
          document.body.style.overflow = prevOverflow;
          setTimeout(function(){ drawer.hidden = true; }, reduced ? 0 : 680);
          if(lastFocus && lastFocus.focus){ lastFocus.focus(); }
        }

        projItems.forEach(function(item){
          var btn = item.querySelector('[data-open]');
          if(!btn){ return; }
          btn.addEventListener('click', function(){ openDrawer(btn.getAttribute('data-open'), btn); });
        });
        if(dClose){ dClose.addEventListener('click', closeDrawer); }
        if(dBackdrop){ dBackdrop.addEventListener('click', closeDrawer); }
        document.addEventListener('keydown', function(e){
          if(e.key === 'Escape'){ closeDrawer(); }
        });
      })();
    