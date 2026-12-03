/* Nook — local intelligence.
 * Deterministic scoring that runs offline: deal health, next best actions,
 * forecast and the morning brief. The Claude copilot builds on top of this.
 */
(function () {
  const S = () => Nook.store;
  const DAY = 86400000;
  const daysSince = (d) => (d ? Math.floor((Date.now() - new Date(d).getTime()) / DAY) : 999);
  const today = () => new Date().toISOString().slice(0, 10);

  function lastTouch(deal) {
    const acts = S().where('activities', (a) => a.refType === 'deal' && a.refId === deal.id && a.type !== 'stage');
    const latest = acts.reduce((m, a) => (a.at > m ? a.at : m), '');
    const contact = deal.contactId ? S().get('contacts', deal.contactId) : null;
    const c = contact && contact.lastContactAt ? contact.lastContactAt : '';
    return [latest, c, deal.createdAt].filter(Boolean).sort().pop();
  }

  const isOpen = (d) => d.stage !== 'won' && d.stage !== 'lost';
  const stageProb = (id) => (S().STAGES.find((s) => s.id === id) || { prob: 0 }).prob;

  /** Health 0–100 with human-readable reasons. */
  function dealHealth(deal) {
    if (deal.stage === 'won') return { score: 100, label: 'Won', tone: 'good', reasons: ['Closed won'] };
    if (deal.stage === 'lost') return { score: 0, label: 'Lost', tone: 'muted', reasons: ['Closed lost'] };
    let score = 70;
    const reasons = [];
    const quiet = daysSince(lastTouch(deal));
    if (quiet > 21) { score -= 35; reasons.push(`No contact in ${quiet} days`); }
    else if (quiet > 10) { score -= 18; reasons.push(`Quiet for ${quiet} days`); }
    else { score += 10; reasons.push('Recent conversation'); }
    const inStage = daysSince(deal.stageChangedAt);
    if (inStage > 28) { score -= 15; reasons.push(`Stuck in ${S().stageName(deal.stage)} for ${inStage} days`); }
    const dueIn = deal.closeDate ? Math.round((new Date(deal.closeDate + 'T12:00:00') - Date.now()) / DAY) : null;
    if (dueIn != null && dueIn < 0) { score -= 20; reasons.push(`Close date passed ${-dueIn} days ago`); }
    else if (dueIn != null && dueIn <= 14 && stageProb(deal.stage) < 50) { score -= 10; reasons.push('Closing soon but still early-stage'); }
    const openTasks = S().where('tasks', (t) => t.dealId === deal.id && t.status !== 'done');
    if (openTasks.length) { score += 6; reasons.push(`${openTasks.length} next step${openTasks.length > 1 ? 's' : ''} planned`); }
    else { score -= 8; reasons.push('No next step planned'); }
    score = Math.max(3, Math.min(99, score));
    const tone = score >= 70 ? 'good' : score >= 45 ? 'warn' : 'bad';
    const label = score >= 70 ? 'Healthy' : score >= 45 ? 'Needs care' : 'At risk';
    return { score, label, tone, reasons, quiet };
  }

  function staleDeals(days = 14) {
    return S().where('deals', isOpen).filter((d) => daysSince(lastTouch(d)) >= days);
  }

  /** Ranked list of what to do next across the whole workspace. */
  function nextActions(limit = 8) {
    const out = [];
    const st = S().state;
    for (const d of st.deals.filter(isOpen)) {
      const h = dealHealth(d);
      const contact = d.contactId ? S().get('contacts', d.contactId) : null;
      if (h.tone === 'bad' || h.quiet > 10) {
        out.push({ kind: 'deal', weight: (100 - h.score) + d.value / 5000, icon: 'mail', title: `Follow up with ${contact ? contact.name : 'the buyer'}`, detail: `${d.title} · ${h.reasons[0]}`, link: '#/deals/' + d.id, ai: `Draft a warm, short follow-up email to ${contact ? contact.name : 'the client'} about "${d.title}". Context: ${h.reasons.join('; ')}. Notes: ${d.notes || 'none'}.` });
      }
      if (d.closeDate && d.closeDate < today()) {
        out.push({ kind: 'deal', weight: 40 + d.value / 8000, icon: 'calendar', title: `Update close date for ${d.title.split('—')[0].trim()}`, detail: `Expected to close ${Nook.ui.date(d.closeDate)} — still in ${S().stageName(d.stage)}`, link: '#/deals/' + d.id });
      }
    }
    for (const i of st.invoices.filter((x) => x.status === 'overdue')) {
      const c = S().get('companies', i.companyId);
      out.push({ kind: 'invoice', weight: 55 + i.amount / 2000, icon: 'wallet', title: `Nudge ${c ? c.name : 'client'} about ${i.number}`, detail: `${Nook.ui.money(i.amount)} overdue since ${Nook.ui.date(i.due)}`, link: '#/finance', ai: `Write a friendly but clear payment reminder for invoice ${i.number} (${Nook.ui.money(i.amount)}) to ${c ? c.name : 'the client'}, due ${i.due}.` });
    }
    for (const t of st.tasks.filter((x) => x.status !== 'done' && x.due && x.due < today())) {
      out.push({ kind: 'task', weight: 45 + (t.priority === 'high' ? 15 : 0), icon: 'clock', title: t.title, detail: `Overdue · ${Nook.ui.dueLabel(t.due)}`, link: '#/tasks', taskId: t.id });
    }
    for (const t of st.tasks.filter((x) => x.status !== 'done' && x.due === today())) {
      out.push({ kind: 'task', weight: 35 + (t.priority === 'high' ? 10 : 0), icon: 'checkSquare', title: t.title, detail: 'Due today', link: '#/tasks', taskId: t.id });
    }
    for (const c of st.contacts.filter((x) => x.status === 'customer' && daysSince(x.lastContactAt) > 30)) {
      out.push({ kind: 'contact', weight: 25, icon: 'heart', title: `Check in with ${c.name}`, detail: `Customer · last spoke ${Nook.ui.ago(c.lastContactAt)}`, link: '#/contacts/' + c.id, ai: `Write a short, genuine check-in note to ${c.name} (${c.title}), an existing customer we last spoke with ${Nook.ui.ago(c.lastContactAt)}.` });
    }
    return out.sort((a, b) => b.weight - a.weight).slice(0, limit);
  }

  /** Weighted pipeline forecast by close month (next 6 months). */
  function forecast() {
    const months = [];
    const now = new Date();
    for (let i = 0; i < 6; i++) {
      const d = new Date(now.getFullYear(), now.getMonth() + i, 1);
      months.push({ key: d.toISOString().slice(0, 7), label: d.toLocaleDateString(undefined, { month: 'short' }), weighted: 0, best: 0 });
    }
    for (const d of S().where('deals', isOpen)) {
      const key = (d.closeDate && d.closeDate >= today() ? d.closeDate : today()).slice(0, 7);
      const m = months.find((x) => x.key === key);
      if (!m) continue;
      const p = stageProb(d.stage) / 100;
      const h = dealHealth(d).score / 100;
      m.weighted += d.value * p * (0.6 + 0.4 * h);
      m.best += d.value;
    }
    return months;
  }

  /** Cash collected per month (last 6 months) from paid invoices. */
  function revenueByMonth(n = 6) {
    const out = [];
    const now = new Date();
    for (let i = n - 1; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      out.push({ key: d.toISOString().slice(0, 7), label: d.toLocaleDateString(undefined, { month: 'short' }), value: 0 });
    }
    for (const inv of S().where('invoices', (x) => x.status === 'paid')) {
      const k = (inv.paidAt || inv.due || '').slice(0, 7);
      const m = out.find((x) => x.key === k);
      if (m) m.value += inv.amount;
    }
    return out;
  }

  function kpis() {
    const st = S().state;
    const open = st.deals.filter(isOpen);
    const pipeline = open.reduce((s, d) => s + d.value, 0);
    const weighted = open.reduce((s, d) => s + d.value * stageProb(d.stage) / 100, 0);
    const closed = st.deals.filter((d) => d.stage === 'won' || d.stage === 'lost');
    const won = closed.filter((d) => d.stage === 'won');
    const winRate = closed.length ? Math.round((won.length / closed.length) * 100) : 0;
    const year = String(new Date().getFullYear());
    const collected = st.invoices.filter((i) => i.status === 'paid' && (i.paidAt || '').startsWith(year)).reduce((s, i) => s + i.amount, 0);
    const outstanding = st.invoices.filter((i) => i.status === 'sent' || i.status === 'overdue').reduce((s, i) => s + i.amount, 0);
    const overdue = st.invoices.filter((i) => i.status === 'overdue').reduce((s, i) => s + i.amount, 0);
    const monthKey = new Date().toISOString().slice(0, 7);
    const burn = st.expenses.filter((e) => e.date.startsWith(monthKey)).reduce((s, e) => s + e.amount, 0);
    const atRisk = open.filter((d) => dealHealth(d).tone === 'bad');
    const tasksOpen = st.tasks.filter((t) => t.status !== 'done').length;
    const tasksLate = st.tasks.filter((t) => t.status !== 'done' && t.due && t.due < today()).length;
    return { pipeline, weighted, winRate, collected, outstanding, overdue, burn, atRisk, openCount: open.length, tasksOpen, tasksLate };
  }

  function greeting() {
    const h = new Date().getHours();
    if (h < 5) return 'Still up';
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    if (h < 22) return 'Good evening';
    return 'Winding down';
  }

  /** A short, human brief built from the data — used when no API key is set. */
  function brief() {
    const k = kpis();
    const acts = nextActions(3);
    const parts = [];
    parts.push(`You have **${k.openCount} open deals** worth **${Nook.ui.money(k.pipeline, { compact: true })}** (${Nook.ui.money(k.weighted, { compact: true })} weighted).`);
    if (k.atRisk.length) parts.push(`**${k.atRisk.length}** ${k.atRisk.length === 1 ? 'needs' : 'need'} attention — ${k.atRisk.map((d) => d.title.split('—')[0].trim()).slice(0, 2).join(' and ')}.`);
    if (k.overdue) parts.push(`${Nook.ui.money(k.overdue)} is overdue in invoices.`);
    if (k.tasksLate) parts.push(`${k.tasksLate} task${k.tasksLate > 1 ? 's are' : ' is'} running late.`);
    if (!k.atRisk.length && !k.overdue && !k.tasksLate) parts.push('Nothing is on fire. A good day to plant seeds — reach out to a past customer.');
    if (acts[0]) parts.push(`If you only do one thing: *${acts[0].title.charAt(0).toLowerCase() + acts[0].title.slice(1)}*.`);
    return parts.join(' ');
  }

  /** Compact JSON snapshot of the workspace for the AI copilot's context. */
  function contextSnapshot() {
    const st = S().state;
    const co = (id) => { const c = S().get('companies', id); return c ? c.name : null; };
    return {
      today: today(),
      company: st.settings.companyName,
      currency: st.settings.currency,
      kpis: (({ pipeline, weighted, winRate, collected, outstanding, overdue, burn, openCount, tasksOpen, tasksLate }) => ({ pipeline, weighted, winRate, collected, outstanding, overdue, burn, openCount, tasksOpen, tasksLate }))(kpis()),
      team: st.team.map((t) => ({ id: t.id, name: t.name, role: t.role })),
      deals: st.deals.map((d) => ({ id: d.id, title: d.title, company: co(d.companyId), value: d.value, stage: d.stage, closeDate: d.closeDate, owner: d.ownerId, health: dealHealth(d).score, notes: d.notes })),
      contacts: st.contacts.map((c) => ({ id: c.id, name: c.name, title: c.title, email: c.email, company: co(c.companyId), status: c.status, lastContact: (c.lastContactAt || '').slice(0, 10) })),
      companies: st.companies.map((c) => ({ id: c.id, name: c.name, industry: c.industry, city: c.city })),
      openTasks: st.tasks.filter((t) => t.status !== 'done').map((t) => ({ id: t.id, title: t.title, status: t.status, due: t.due, assignee: t.assigneeId, priority: t.priority })),
      invoices: st.invoices.filter((i) => i.status !== 'paid').map((i) => ({ id: i.id, number: i.number, company: co(i.companyId), amount: i.amount, status: i.status, due: i.due })),
      projects: st.projects.map((p) => ({ id: p.id, name: p.name, status: p.status, due: p.due })),
      recentActivity: st.activities.slice(0, 15).map((a) => ({ type: a.type, ref: a.refId, text: a.text, at: a.at.slice(0, 10) })),
      nextActions: nextActions(6).map((a) => ({ title: a.title, detail: a.detail })),
    };
  }

  Nook.insights = { dealHealth, staleDeals, nextActions, forecast, revenueByMonth, kpis, greeting, brief, contextSnapshot, lastTouch, isOpen, stageProb, daysSince };
})();
