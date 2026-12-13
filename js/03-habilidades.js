/* ============================================================
   03-habilidades.js
   Revelação escalonada da seção Habilidades & Expertise.
   (extraído do index.html, sem alteração de comportamento)
   ============================================================ */

      (function(){
        var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        /* ============================================================
           HABILIDADES & EXPERTISE — revelação escalonada ao entrar
           na tela (fade-up com atraso por elemento, via --d).
           Mesmo padrão redundante das demais seções: Intersection-
           Observer, checagem de posição no scroll/resize e rede de
           segurança por tempo — nenhum elemento fica preso
           invisível. O foco entre as duas colunas (hover que
           destaca uma e suaviza a outra) é resolvido no CSS.
           ============================================================ */
        var habTargets = Array.prototype.slice.call(document.querySelectorAll('[data-hab]'));
        if(habTargets.length){
          if(reduced || !('IntersectionObserver' in window)){
            habTargets.forEach(function(el){ el.classList.add('in'); });
          } else {
            document.documentElement.classList.add('hab-on');
            var habIO = new IntersectionObserver(function(entries){
              entries.forEach(function(en){
                if(en.isIntersecting){ en.target.classList.add('in'); habIO.unobserve(en.target); }
              });
            }, {threshold:.12, rootMargin:'0px 0px -6% 0px'});
            habTargets.forEach(function(el){ habIO.observe(el); });
            var habTick = false;
            var habCheck = function(){
              var vh = window.innerHeight || document.documentElement.clientHeight;
              habTargets.forEach(function(el){
                if(el.classList.contains('in')){ return; }
                var r = el.getBoundingClientRect();
                if(r.top < vh * 1.05 && r.bottom > 0){ el.classList.add('in'); habIO.unobserve(el); }
              });
              habTick = false;
            };
            window.addEventListener('scroll', function(){
              if(!habTick){ habTick = true; requestAnimationFrame(habCheck); }
            }, {passive:true});
            window.addEventListener('resize', habCheck);
            habCheck();
            setTimeout(function(){
              habTargets.forEach(function(el){ el.classList.add('in'); });
            }, 1400);
          }
        }
      })();
    