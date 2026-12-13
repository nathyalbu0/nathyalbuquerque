/* ============================================================
   07-progresso-leitura.js
   Barra lilás de progresso de leitura no topo da página.
   (extraído do index.html, sem alteração de comportamento)
   ============================================================ */

      (function(){
        var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        /* ============================================================
           BARRA DE PROGRESSO DE LEITURA — 2px em lilás editorial
           (#C4A6E8), fixa no topo. Equivalente ao useScroll +
           useSpring do Framer Motion: o alvo é a fração rolada da
           página e o valor exibido persegue o alvo com interpolação
           elástica via requestAnimationFrame, sem saltos. Com
           movimento reduzido, a barra acompanha o scroll direto.
           ============================================================ */
        var bar = document.getElementById('scrollProgress');
        if(!bar){ return; }
        var target = 0, current = 0, rafId = null;

        function measure(){
          var doc = document.documentElement;
          var max = doc.scrollHeight - doc.clientHeight;
          var y = window.scrollY || doc.scrollTop || 0;
          target = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
        }
        function render(){
          current += (target - current) * .12;
          if(Math.abs(target - current) < .0004){ current = target; }
          bar.style.transform = 'scaleX(' + current.toFixed(4) + ')';
          if(current !== target){ rafId = requestAnimationFrame(render); }
          else { rafId = null; }
        }
        function kick(){
          measure();
          if(reduced){
            current = target;
            bar.style.transform = 'scaleX(' + target.toFixed(4) + ')';
            return;
          }
          if(!rafId){ rafId = requestAnimationFrame(render); }
        }
        window.addEventListener('scroll', kick, {passive:true});
        window.addEventListener('resize', kick);
        kick();
      })();
    