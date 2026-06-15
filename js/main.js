/* =====================================================
   Dra. Brenda Sartori — interações do site
   ===================================================== */

// >>> CONFIGURE AQUI <<<
// Número do WhatsApp no formato internacional, só dígitos: 55 + DDD + número
// Exemplo: 5544999998888
const WHATSAPP = '5519984508811';

document.addEventListener('DOMContentLoaded', () => {

  /* ---- Ano automático no rodapé ---- */
  const ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();

  /* ---- Header muda ao rolar ---- */
  const header = document.getElementById('header');
  const onScroll = () => {
    if (window.scrollY > 60) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---- Menu mobile ---- */
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('nav');
  toggle.addEventListener('click', () => {
    nav.classList.toggle('open');
    toggle.classList.toggle('open');
  });
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.classList.remove('open');
    });
  });

  /* ---- Animação de reveal ao rolar ---- */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          // pequeno atraso escalonado para itens próximos
          setTimeout(() => e.target.classList.add('in'), (i % 3) * 90);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(r => io.observe(r));
  } else {
    reveals.forEach(r => r.classList.add('in'));
  }

  /* ---- Formulário → envia mensagem pronta pelo WhatsApp ---- */
  const form = document.getElementById('contatoForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nome = (document.getElementById('nome').value || '').trim();
      const tel = (document.getElementById('telefone').value || '').trim();
      const servico = document.getElementById('servico').value;
      const msg = (document.getElementById('mensagem').value || '').trim();

      const linhas = [
        `Olá Brenda! Meu nome é ${nome}.`,
        `Tenho interesse em: ${servico}.`,
        msg ? `Mensagem: ${msg}` : '',
        `Meu contato: ${tel}`
      ].filter(Boolean);

      const texto = encodeURIComponent(linhas.join('\n'));
      window.open(`https://wa.me/${WHATSAPP}?text=${texto}`, '_blank');
    });
  }
});
