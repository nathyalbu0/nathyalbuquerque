/* ============================================================
   01-hero-e-sobre.js
   Abertura (Hero) + seção Sobre: parallax no scroll, personagem
   acenando na abertura e personagem digitando no Sobre.
   (extraído do index.html, sem alteração de comportamento)
   ============================================================ */

      (function(){
        var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        /* ---------- Hero editorial v2: parallax no scroll ----------
           Conforme a Hero sai da tela, "NATHALY" desliza para a
           esquerda e "Albuquerque" para a direita (±48px no desktop;
           ±24px em telas estreitas, para a serifa caber inteira sem
           corte na borda direita) e a headline perde opacidade até
           0,3 — o equivalente ao useScroll + useTransform do
           componente v2. A personagem acenando se mexe junto, no
           mesmo progresso: sobe 64px (36px no celular), inclina
           1,8° para dentro e encolhe 3,5%, como se flutuasse para
           trás enquanto a página rola. O movimento vai em variáveis
           no figure e o transform fica no vídeo/halo, para nenhum
           contexto de empilhamento isolar o mix-blend dela.
           O vídeo em si roda sozinho em loop (autoplay no
           HTML); este script só cuida do parallax de posição
           e inclinação dela, sem tocar no currentTime.
           Com movimento reduzido, nada disso roda e ela fica
           parada no lugar, com o poster. */
        var heSection = document.querySelector('.he');
        var heHeadline = document.getElementById('heHeadline');
        var heLine1 = document.getElementById('heLine1');
        var heLine2 = document.getElementById('heLine2');
        var heChar = document.querySelector('.he-char');
        if(heSection && heLine1 && heLine2 && heHeadline && !reduced){
          var heTick = false;
          function heScroll(){
            var r = heSection.getBoundingClientRect();
            var p = Math.max(0, Math.min(1, -r.top / (r.height || 1)));
            var drift = window.innerWidth < 480 ? 24 : 48;
            heLine1.style.transform = 'translateX(' + (-drift * p).toFixed(1) + 'px)';
            heLine2.style.transform = 'translateX(' + (drift * p).toFixed(1) + 'px)';
            heHeadline.style.opacity = String(1 - .7 * Math.min(1, p / .75));
            if(heChar){
              var lift = window.innerWidth < 640 ? 36 : 64;
              heChar.style.setProperty('--he-char-y', (-lift * p).toFixed(1) + 'px');
              heChar.style.setProperty('--he-char-rot', (-1.8 * p).toFixed(2) + 'deg');
              heChar.style.setProperty('--he-char-scale', (1 - .035 * p).toFixed(4));
            }
            heTick = false;
          }
          window.addEventListener('scroll', function(){
            if(!heTick){ heTick = true; requestAnimationFrame(heScroll); }
          }, {passive:true});
          window.addEventListener('resize', heScroll);
          heScroll();
        }

        /* ---------- Sobre: revelação discreta ao entrar na tela ----------
           Os elementos .reveal surgem com um deslocamento curto e
           suave quando a seção Sobre entra na viewport. Sem JS ou
           com movimento reduzido, tudo permanece visível. */
        var revealEls = document.querySelectorAll('.reveal');
        if(revealEls.length && !reduced && 'IntersectionObserver' in window){
          document.documentElement.classList.add('reveal-on');
          var io = new IntersectionObserver(function(entries){
            entries.forEach(function(en){
              if(en.isIntersecting){
                en.target.classList.add('in');
                io.unobserve(en.target);
              }
            });
          }, {threshold:.12, rootMargin:'0px 0px -6% 0px'});
          revealEls.forEach(function(el){ io.observe(el); });
        }

        /* ---------- Sobre: revelação do retrato e das áreas ----------
           O retrato entra com escala 1.05 -> 1.0 e as três áreas
           sobem em cascata quando a classe .in chega ao elemento —
           sem ela, o CSS os mantém invisíveis. A ligação usa três
           vias redundantes para nenhum dos dois ficar preso oculto:
           (1) IntersectionObserver sobre o retrato e a grade;
           (2) checagem de posição na carga, no scroll e no resize;
           (3) rede de segurança por tempo, que revela o que ainda
           estiver oculto. Com movimento reduzido ou sem IO, a
           revelação é imediata. Em todos os casos, quem anima a
           entrada é a transição suave já definida no CSS. */
        /* Personagens da Hero e do Sobre: com movimento
           reduzido, nenhum vídeo toca e fica o poster parado.
           Na Hero o autoplay/loop são removidos, o vídeo é
           pausado e o preload é desligado para o poster não
           ser trocado pelo primeiro quadro; no Sobre, idem ao
           comportamento anterior. */
        if(reduced){
          var hv = document.getElementById('heroVideo');
          if(hv){ hv.removeAttribute('autoplay'); hv.removeAttribute('loop'); hv.preload = 'none'; hv.pause(); }
          var sv = document.getElementById('sobreVideo');
          if(sv){ sv.removeAttribute('autoplay'); sv.pause(); sv.load(); }
        }
        var sobreTargets = [document.getElementById('sobrePortrait'), document.getElementById('sobreAreasGrid')].filter(Boolean);
        if(sobreTargets.length){
          if(reduced || !('IntersectionObserver' in window)){
            sobreTargets.forEach(function(el){ el.classList.add('in'); });
          } else {
            var sIO = new IntersectionObserver(function(entries){
              entries.forEach(function(en){
                if(en.isIntersecting){ en.target.classList.add('in'); sIO.unobserve(en.target); }
              });
            }, {threshold:.15, rootMargin:'0px 0px 10% 0px'});
            sobreTargets.forEach(function(el){ sIO.observe(el); });
            var sTick = false;
            var sCheck = function(){
              var vh = window.innerHeight || document.documentElement.clientHeight;
              sobreTargets.forEach(function(el){
                if(el.classList.contains('in')){ return; }
                var r = el.getBoundingClientRect();
                if(r.top < vh * 1.05 && r.bottom > 0){ el.classList.add('in'); sIO.unobserve(el); }
              });
              sTick = false;
            };
            window.addEventListener('scroll', function(){
              if(!sTick){ sTick = true; requestAnimationFrame(sCheck); }
            }, {passive:true});
            window.addEventListener('resize', sCheck);
            sCheck();
            setTimeout(function(){
              sobreTargets.forEach(function(el){ el.classList.add('in'); });
            }, 1000);
          }
        }

        /* ---------- Experiência: sem expansão ----------
           A versão do componente apresenta cargo e descrição
           sempre visíveis na lista editorial; a entrada
           escalonada é tratada no script próprio da seção
           (data-exp), no fim da página. */

        /* ---------- Formação: sem expansão ----------
           A versão do componente apresenta a formação acadêmica,
           os metadados e as frentes de estudo sempre visíveis; a
           entrada escalonada é tratada no script próprio da
           seção (data-form), no fim da página. */

        /* ---------- Contato & Rodapé (Seção 06) ----------
           A cópia do e-mail, o "Voltar ao início" e a revelação
           escalonada da nova seção são tratados no script próprio
           da seção (data-ctt), no fim da página. */

      })();
    