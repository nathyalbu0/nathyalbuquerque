/* ============================================================
   04-experiencia.js
   Revelação escalonada da seção Experiência Profissional.
   (extraído do index.html, sem alteração de comportamento)
   ============================================================ */

      (function(){
        var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        /* ============================================================
           EXPERIÊNCIA PROFISSIONAL — revelação escalonada ao entrar
           na tela (fade-up com atraso por elemento, via --d, no
           mesmo ritmo do componente: cabeçalho e itens em cascata).
           Mesmo padrão redundante das demais seções: Intersection-
           Observer, checagem de posição no scroll/resize e rede de
           segurança por tempo — nenhum elemento fica preso
           invisível. O hover sutil de cada linha é resolvido no CSS.
           ============================================================ */
        var expTargets = Array.prototype.slice.call(document.querySelectorAll('[data-exp]'));
        if(expTargets.length){
          if(reduced || !('IntersectionObserver' in window)){
            expTargets.forEach(function(el){ el.classList.add('in'); });
          } else {
            document.documentElement.classList.add('exp-on');
            var expIO = new IntersectionObserver(function(entries){
              entries.forEach(function(en){
                if(en.isIntersecting){ en.target.classList.add('in'); expIO.unobserve(en.target); }
              });
            }, {threshold:.12, rootMargin:'0px 0px -6% 0px'});
            expTargets.forEach(function(el){ expIO.observe(el); });
            var expTick = false;
            var expCheck = function(){
              var vh = window.innerHeight || document.documentElement.clientHeight;
              expTargets.forEach(function(el){
                if(el.classList.contains('in')){ return; }
                var r = el.getBoundingClientRect();
                if(r.top < vh * 1.05 && r.bottom > 0){ el.classList.add('in'); expIO.unobserve(el); }
              });
              expTick = false;
            };
            window.addEventListener('scroll', function(){
              if(!expTick){ expTick = true; requestAnimationFrame(expCheck); }
            }, {passive:true});
            window.addEventListener('resize', expCheck);
            expCheck();
            setTimeout(function(){
              expTargets.forEach(function(el){ el.classList.add('in'); });
            }, 1400);
          }
        }
      })();
    