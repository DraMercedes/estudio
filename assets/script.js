  (function () {
      const WA_NUMBER = '5493815819348';
      const header = document.getElementById('siteHeader');
      const waFloat = document.getElementById('waFloat');
      const chips = document.querySelectorAll('#topicChips .chip');
      const brief = document.getElementById('caseBrief');
      const sendBtn = document.getElementById('sendWaBtn');
      const copyBtn = document.getElementById('copyPhoneBtn');
      let selectedTopic = 'Derecho Civil';

      // Estado sutil de scroll en cabecera y botón flotante
      const onScroll = () => {
        const y = window.scrollY;
        if (header) header.classList.toggle('is-scrolled', y > 16);
        if (waFloat) waFloat.classList.toggle('is-visible', y > 360);
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });

      // Selector de tema para mensaje prearmado
      chips.forEach((chip) => {
        chip.addEventListener('click', () => {
          chips.forEach((c) => c.setAttribute('aria-pressed', 'false'));
          chip.setAttribute('aria-pressed', 'true');
          selectedTopic = chip.dataset.topic || 'Consulta legal general';
        });
      });

      if (sendBtn) {
        sendBtn.addEventListener('click', () => {
          const detail = brief ? brief.value.trim() : '';
          let msg = `Hola Dra. Mercedes Páez, quisiera consultar por un tema de: ${selectedTopic}.`;
          if (detail) {
            msg += `\n\nBreve detalle: ${detail}`;
          }
          window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
        });
      }

      // Copiar teléfono con confirmación limpia
      if (copyBtn) {
        const labelSpan = copyBtn.querySelector('span');
        let timer;
        copyBtn.addEventListener('click', async () => {
          try {
            await navigator.clipboard.writeText('+5493815819348');
            if (labelSpan) labelSpan.textContent = 'Copiado';
            clearTimeout(timer);
            timer = setTimeout(() => {
              if (labelSpan) labelSpan.textContent = 'Copiar';
            }, 2200);
          } catch {
            if (labelSpan) labelSpan.textContent = '+54 9 381 581-9348';
          }
        });
      }

      // Animación editorial de entrada al hacer scroll
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
        const targets = document.querySelectorAll('.reveal');
        const observer = new IntersectionObserver(
          (entries, obs) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add('is-in');
                obs.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.1 }
        );
        targets.forEach((el) => observer.observe(el));
      } else {
        document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-in'));
      }
    })();


    