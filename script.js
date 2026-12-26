(() => {
  const FLOW_STEPS = {
    1: {
      title: '1. Boas-vindas',
      description: 'Recepciona o lead em mensagens curtas e naturais, identificando o objetivo logo no início.',
      tags: ['[Nome da empresa]', '[Saudação]', '[Tom de voz]']
    },
    2: {
      title: '2. Qualificação',
      description: 'Faz perguntas objetivas para entender a necessidade antes de oferecer horários.',
      tags: ['[Serviços]', '[Pergunta de filtro]', '[Regras]']
    },
    3: {
      title: '3. Convite',
      description: 'Consulta disponibilidade real no fuso horario brasileiro e apresenta as opções de horarios disponiveis.',
      tags: ['get_current_datetime', 'America/Sao_Paulo', '[Horários]']
    },
    4: {
      title: '4. Coleta',
      description: 'Confirma o horário escolhido e coleta apenas os dados essenciais do cliente.',
      tags: ['[Nome completo]', '[E-mail]', '[Necessidade]']
    },
    5: {
      title: '5. Agendamento & E-mail',
      description: 'Cria o evento no Google Calendar com o cliente e envia confirmação pelo E-mail.',
      tags: ['Google Calendar API', 'Gmail API',]
    }
  };

  function renderStep(stepKey) {
    const panel = document.getElementById('flowPanel');
    const tabs = document.querySelectorAll('.flow-tab');
    if (!panel || !tabs.length) return;

    const key = String(stepKey || '1');
    const data = FLOW_STEPS[key] || FLOW_STEPS['1'];

    tabs.forEach((tab) => {
      const active = tab.dataset.step === key;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    panel.innerHTML = `
      <div class="space-y-4">
        <h3 class="text-xl font-bold text-white">${data.title}</h3>
        <p class="text-slate-300 text-sm sm:text-base leading-relaxed">${data.description}</p>
        <div class="flex flex-wrap gap-2 pt-1">
          ${data.tags.map((tag) => `<span class="text-xs font-mono px-2.5 py-1 rounded-lg bg-bg border border-border text-accent">${tag}</span>`).join('')}
        </div>
      </div>
    `;
  }

  document.addEventListener('click', (e) => {
    const tab = e.target.closest('.flow-tab');
    if (tab) {
      e.preventDefault();
      renderStep(tab.dataset.step);
      return;
    }

    const faqBtn = e.target.closest('.faq-btn');
    if (faqBtn) {
      const content = faqBtn.nextElementSibling;
      const icon = faqBtn.querySelector('.faq-icon');
      const expanded = faqBtn.getAttribute('aria-expanded') === 'true';
      faqBtn.setAttribute('aria-expanded', String(!expanded));
      if (content) content.classList.toggle('hidden', expanded);
      if (icon) icon.textContent = expanded ? '+' : '−';
      return;
    }

    const modal = document.getElementById('archModal');
    if (!modal) return;

    if (e.target.closest('#openModalBtn')) {
      const preview = document.getElementById('jsonPreview');
      if (preview && !preview.textContent.trim()) {
        preview.textContent = JSON.stringify({
          assistant: 'Agendamento WhatsApp n8n',
          timezone: 'America/Sao_Paulo',
          tools: ['get_current_datetime', 'google_calendar_availability', 'google_calendar_create', 'gmail_send_html'],
          rules: { email_include_calendar_link: false, placeholders: '[a definir]' }
        }, null, 2);
      }
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      return;
    }

    if (e.target.closest('#closeModalBtn, #closeModalBtn2') || e.target === modal) {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      return;
    }

    if (e.target.closest('#copyJsonBtn')) {
      const preview = document.getElementById('jsonPreview');
      if (preview && navigator.clipboard) {
        navigator.clipboard.writeText(preview.textContent).catch(() => {});
      }
    }
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => renderStep('1'));
  } else {
    renderStep('1');
  }
})();