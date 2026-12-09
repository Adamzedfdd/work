// Contact form: project tabs, composes a ready-to-send e-mail (no backend in the prototype).
import gsap from 'gsap';
import { CONTACT } from './data.js';

export function initContact({ scrollTo }) {
  const form = document.getElementById('contact-form');
  const field = (n) => form.querySelector(`[name="${n}"]`);
  const tabs = [...form.querySelectorAll('.tab')];
  const extra = form.querySelector('.f-extra');
  const sent = form.querySelector('.sent');
  const mail = sent.querySelector('[data-mail]');
  const copy = sent.querySelector('[data-copy]');
  let type = tabs[0].dataset.type, body = '';

  function setType(t) {
    type = t;
    tabs.forEach((b) => { const on = b.dataset.type === t; b.classList.toggle('on', on); b.setAttribute('aria-selected', String(on)); });
    extra.hidden = t !== 'Événement';
  }
  tabs.forEach((b) => b.addEventListener('click', () => setType(b.dataset.type)));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const v = (n) => (field(n)?.value || '').trim();
    const lines = [`Type de projet : ${type}`, `Nom : ${v('name')}`];
    if (v('phone')) lines.push(`Téléphone : ${v('phone')}`);
    lines.push(`E-mail : ${v('email')}`);
    if (type === 'Événement') {
      if (v('guests')) lines.push(`Nombre d'invités : ${v('guests')}`);
      if (v('city')) lines.push(`Ville ou lieu : ${v('city')}`);
    }
    lines.push('', v('message'));
    body = lines.join('\n');
    const subject = `Demande · ${type} · ${v('name')}`;
    mail.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    copy.textContent = 'Copier';
    sent.hidden = false;
    gsap.fromTo(sent, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' });
  });

  copy.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(body); }
    catch {
      const ta = document.createElement('textarea'); ta.value = body; document.body.append(ta); ta.select();
      try { document.execCommand('copy'); } catch { /* ignore */ }
      ta.remove();
    }
    copy.textContent = 'Copié ✓';
  });

  return {
    prefill(t, message) {
      setType(t);
      const msg = field('message');
      msg.value = message;
      sent.hidden = true;
      scrollTo('#contact', () => {
        field('name').focus({ preventScroll: true });
        gsap.fromTo(msg, { boxShadow: '0 0 0 0 rgba(239,187,118,0.7)' }, { boxShadow: '0 0 0 14px rgba(239,187,118,0)', duration: 1.2, ease: 'power2.out' });
      });
    },
  };
}
