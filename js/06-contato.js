/* ============================================================
   06-contato.js
   Contato & Rodapé: copiar e-mail, baixar currículo, voltar ao
   início e revelação escalonada.
   (extraído do index.html, sem alteração de comportamento)
   ============================================================ */

      (function(){
        var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        /* ============================================================
           CONTATO & RODAPÉ (Seção 06) — cópia do e-mail com feedback
           "Copiado ✓" por 2 segundos, botão "Voltar ao início" com
           scroll suave e revelação escalonada ao entrar na tela
           (fade-up via --d). Mesmo padrão redundante das demais
           seções: IntersectionObserver, checagem de posição no
           scroll/resize e rede de segurança por tempo — nenhum
           elemento fica preso invisível.
           ============================================================ */
        /* ===== CONFIG — props do componente Contato (edite aqui) =====
           email:       exibido na lista de canais e copiado pelo botão.
           linkedinUrl: URL completa do perfil; o handle exibido é o
                        caminho limpo (ex.: /in/seu-perfil).
           githubUrl:   URL completa do perfil; o handle exibido é
                        "@" + usuário (ex.: @seu-usuario).
           URL vazia ("") devolve a linha ao estado discreto
           "Em breve", sem link e sem seta. */
        var CONTACT = {
          email: 'nathalyalbudf@gmail.com',
          linkedinUrl: '',
          githubUrl: ''
        };
        var EMAIL = CONTACT.email;

        /* sincroniza as linhas de canal com as props acima */
        function syncChannel(id, url, handle){
          var row = document.getElementById(id);
          if(!row){ return; }
          var valueEl = row.querySelector('[data-handle]');
          var arrEl = row.querySelector('.ctt-ch-arr');
          if(url){
            row.setAttribute('href', url);
            if(valueEl){ valueEl.textContent = handle; valueEl.className = 'ctt-ch-value'; }
            if(arrEl){ arrEl.style.display = ''; }
          } else {
            row.removeAttribute('href');
            row.removeAttribute('target');
            if(valueEl){ valueEl.textContent = 'Em breve'; valueEl.className = 'ctt-ch-soon'; }
            if(arrEl){ arrEl.style.display = 'none'; }
          }
        }
        function linkedinHandle(url){
          var m = /linkedin\.com(\/.*)$/.exec(url || '');
          return m ? m[1].replace(/\/$/, '') : url;
        }
        function githubHandle(url){
          var m = /github\.com\/([^\/\?#]+)/.exec(url || '');
          return m ? '@' + m[1] : url;
        }
        syncChannel('cttLinkedin', CONTACT.linkedinUrl, linkedinHandle(CONTACT.linkedinUrl));
        syncChannel('cttGithub', CONTACT.githubUrl, githubHandle(CONTACT.githubUrl));

        var copyBtn = document.getElementById('cttCopy');
        if(copyBtn){
          var idleHTML = copyBtn.innerHTML;
          var copyTimer = null;
          copyBtn.addEventListener('click', function(){
            function done(){
              copyBtn.innerHTML = '<span class="done">Copiado \u2713</span>';
              if(copyTimer){ clearTimeout(copyTimer); }
              copyTimer = setTimeout(function(){ copyBtn.innerHTML = idleHTML; }, 2000);
            }
            if(navigator.clipboard && navigator.clipboard.writeText){
              navigator.clipboard.writeText(EMAIL).then(done, function(){ fallback(); });
            } else { fallback(); }
            function fallback(){
              var ta = document.createElement('textarea');
              ta.value = EMAIL;
              ta.setAttribute('readonly', '');
              ta.style.position = 'absolute';
              ta.style.left = '-9999px';
              document.body.appendChild(ta);
              ta.select();
              try { document.execCommand('copy'); done(); } catch(e){ /* e-mail segue visível na tela */ }
              document.body.removeChild(ta);
            }
          });
        }

        var topBtn = document.getElementById('cttTop');
        if(topBtn){
          topBtn.addEventListener('click', function(){
            window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
          });
        }

        var cttTargets = Array.prototype.slice.call(document.querySelectorAll('[data-ctt]'));
        if(cttTargets.length){
          if(reduced || !('IntersectionObserver' in window)){
            cttTargets.forEach(function(el){ el.classList.add('in'); });
          } else {
            document.documentElement.classList.add('ctt-on');
            var cttIO = new IntersectionObserver(function(entries){
              entries.forEach(function(en){
                if(en.isIntersecting){ en.target.classList.add('in'); cttIO.unobserve(en.target); }
              });
            }, {threshold:.12, rootMargin:'0px 0px -6% 0px'});
            cttTargets.forEach(function(el){ cttIO.observe(el); });
            var cttTick = false;
            var cttCheck = function(){
              var vh = window.innerHeight || document.documentElement.clientHeight;
              cttTargets.forEach(function(el){
                if(el.classList.contains('in')){ return; }
                var r = el.getBoundingClientRect();
                if(r.top < vh * 1.05 && r.bottom > 0){ el.classList.add('in'); cttIO.unobserve(el); }
              });
              cttTick = false;
            };
            window.addEventListener('scroll', function(){
              if(!cttTick){ cttTick = true; requestAnimationFrame(cttCheck); }
            }, {passive:true});
            window.addEventListener('resize', cttCheck);
            cttCheck();
            setTimeout(function(){
              cttTargets.forEach(function(el){ el.classList.add('in'); });
            }, 1400);
          }
        }
      })();
    