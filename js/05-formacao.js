/* ============================================================
   05-formacao.js
   Revelação escalonada da seção Formação & Aprendizado (inclui Idiomas).
   (extraído do index.html, sem alteração de comportamento)
   ============================================================ */

      (function(){
        var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        /* ============================================================
           FORMAÇÃO & APRENDIZADO — revelação escalonada ao entrar
           na tela (fade-up com atraso por elemento, via --d, no
           ritmo do componente: cabeçalho, blocos e frentes de
           estudo em cascata). Mesmo padrão redundante das demais
           seções: IntersectionObserver, checagem de posição no
           scroll/resize e rede de segurança por tempo — nenhum
           elemento fica preso invisível.
           ============================================================ */
        var formTargets = Array.prototype.slice.call(document.querySelectorAll('[data-form]'));
        if(formTargets.length){
          if(reduced || !('IntersectionObserver' in window)){
            formTargets.forEach(function(el){ el.classList.add('in'); });
          } else {
            document.documentElement.classList.add('form-on');
            var formIO = new IntersectionObserver(function(entries){
              entries.forEach(function(en){
                if(en.isIntersecting){ en.target.classList.add('in'); formIO.unobserve(en.target); }
              });
            }, {threshold:.12, rootMargin:'0px 0px -6% 0px'});
            formTargets.forEach(function(el){ formIO.observe(el); });
            var formTick = false;
            var formCheck = function(){
              var vh = window.innerHeight || document.documentElement.clientHeight;
              formTargets.forEach(function(el){
                if(el.classList.contains('in')){ return; }
                var r = el.getBoundingClientRect();
                if(r.top < vh * 1.05 && r.bottom > 0){ el.classList.add('in'); formIO.unobserve(el); }
              });
              formTick = false;
            };
            window.addEventListener('scroll', function(){
              if(!formTick){ formTick = true; requestAnimationFrame(formCheck); }
            }, {passive:true});
            window.addEventListener('resize', formCheck);
            formCheck();
            setTimeout(function(){
              formTargets.forEach(function(el){ el.classList.add('in'); });
            }, 1400);
          }
        }
      })();
    