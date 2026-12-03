/* Nook — the copilot.
 * With an Anthropic API key it runs Claude (official SDK, loaded in the browser)
 * with tools that read and change the workspace. Without a key it falls back to
 * a local assistant built on Nook.insights, so the panel is useful offline too.
 */
(function () {
  const S = () => Nook.store;
  const U = () => Nook.ui;
  const SDK_URL = 'https://cdn.jsdelivr.net/npm/@anthropic-ai/sdk@1.10.0/+esm';

  let sdk = null;          // the imported module
  let history = [];        // Anthropic message params for the current conversation
  let busy = false;
  const transcript = [];   // what the panel shows: {role, html}

  // ---------- tool definitions ----------
  const WRITE_TOOLS = new Set(['create_task', 'complete_task', 'create_contact', 'create_deal', 'update_deal', 'log_activity', 'create_invoice', 'create_doc']);
  const tools = [
    { name: 'search_workspace', description: 'Full-text search across contacts, companies, deals, tasks, invoices and docs. Returns matching records with ids. Use this before updating a record whose id you do not know.', input_schema: { type: 'object', properties: { query: { type: 'string', description: 'Words to look for' } }, required: ['query'] } },
    { name: 'get_record', description: 'Fetch one record with its full details and recent activity.', input_schema: { type: 'object', properties: { collection: { type: 'string', enum: ['deals', 'contacts', 'companies', 'tasks', 'invoices', 'projects', 'docs'] }, id: { type: 'string' } }, required: ['collection', 'id'] } },
    { name: 'create_task', description: 'Create a to-do. Dates are YYYY-MM-DD.', input_schema: { type: 'object', properties: { title: { type: 'string' }, due: { type: 'string' }, priority: { type: 'string', enum: ['low', 'medium', 'high'] }, assignee_id: { type: 'string', description: 'Team member id, e.g. u_me' }, deal_id: { type: 'string' }, project_id: { type: 'string' } }, required: ['title'] } },
    { name: 'complete_task', description: 'Mark a task as done.', input_schema: { type: 'object', properties: { task_id: { type: 'string' } }, required: ['task_id'] } },
    { name: 'create_contact', description: 'Add a person to the CRM. If company_name does not exist it is created.', input_schema: { type: 'object', properties: { name: { type: 'string' }, email: { type: 'string' }, phone: { type: 'string' }, title: { type: 'string' }, company_name: { type: 'string' }, status: { type: 'string', enum: ['lead', 'opportunity', 'customer', 'partner'] } }, required: ['name'] } },
    { name: 'create_deal', description: 'Open a new deal in the pipeline.', input_schema: { type: 'object', properties: { title: { type: 'string' }, value: { type: 'number' }, stage: { type: 'string', enum: ['lead', 'qualified', 'proposal', 'negotiation', 'won', 'lost'] }, company_name: { type: 'string' }, contact_id: { type: 'string' }, close_date: { type: 'string' } }, required: ['title', 'value'] } },
    { name: 'update_deal', description: 'Change a deal: stage, value, close date or notes. Moving a deal to won can trigger automations.', input_schema: { type: 'object', properties: { deal_id: { type: 'string' }, stage: { type: 'string', enum: ['lead', 'qualified', 'proposal', 'negotiation', 'won', 'lost'] }, value: { type: 'number' }, close_date: { type: 'string' }, notes: { type: 'string' } }, required: ['deal_id'] } },
    { name: 'log_activity', description: 'Log a call, email, meeting or note on a deal. Also refreshes the contact\'s last-contacted date.', input_schema: { type: 'object', properties: { deal_id: { type: 'string' }, type: { type: 'string', enum: ['call', 'email', 'meeting', 'note'] }, text: { type: 'string' } }, required: ['deal_id', 'type', 'text'] } },
    { name: 'create_invoice', description: 'Create a draft invoice for a company.', input_schema: { type: 'object', properties: { company_id: { type: 'string' }, amount: { type: 'number' }, due: { type: 'string' } }, required: ['company_id', 'amount'] } },
    { name: 'create_doc', description: 'Save a markdown document to the team wiki (meeting notes, plans, proposals).', input_schema: { type: 'object', properties: { title: { type: 'string' }, body: { type: 'string', description: 'Markdown' } }, required: ['title', 'body'] } },
  ].map((t) => Object.assign({ eager_input_streaming: true }, t));

  // Validate a (possibly truncated) streamed tool input against the tool's schema.
  function validate(name, input) {
    const def = tools.find((t) => t.name === name);
    if (!def) return 'Unknown tool';
    if (!input || typeof input !== 'object') return 'Input must be an object';
    for (const r of def.input_schema.required) if (input[r] == null || input[r] === '') return `Missing required field "${r}"`;
    for (const [k, v] of Object.entries(input)) {
      const p = def.input_schema.properties[k];
      if (!p) return `Unexpected field "${k}"`;
      if (p.type === 'number' && (typeof v !== 'number' || !isFinite(v))) return `"${k}" must be a number`;
      if (p.type === 'string' && typeof v !== 'string') return `"${k}" must be a string`;
      if (p.enum && !p.enum.includes(v)) return `"${k}" must be one of ${p.enum.join(', ')}`;
    }
    return null;
  }

  const dateOk = (s) => !s || /^\d{4}-\d{2}-\d{2}$/.test(s);

  function findOrCreateCompany(name) {
    if (!name) return null;
    const hit = S().all('companies').find((c) => c.name.toLowerCase() === name.toLowerCase());
    if (hit) return hit.id;
    return S().add('companies', { name, domain: '', industry: '', size: '', city: '', ownerId: 'u_me', tags: [] }, { skipAutomations: true }).id;
  }

  function search(q) {
    const words = String(q || '').toLowerCase().split(/\s+/).filter(Boolean);
    const match = (txt) => words.every((w) => txt.toLowerCase().includes(w));
    const st = S().state;
    const res = [];
    st.contacts.forEach((c) => { if (match([c.name, c.email, c.title, (S().get('companies', c.companyId) || {}).name].join(' '))) res.push({ collection: 'contacts', id: c.id, label: c.name, sub: c.title }); });
    st.companies.forEach((c) => { if (match([c.name, c.domain, c.industry, c.city].join(' '))) res.push({ collection: 'companies', id: c.id, label: c.name, sub: c.industry }); });
    st.deals.forEach((d) => { if (match([d.title, d.notes, d.stage].join(' '))) res.push({ collection: 'deals', id: d.id, label: d.title, sub: `${S().stageName(d.stage)} · ${U().money(d.value)}` }); });
    st.tasks.forEach((t) => { if (match(t.title)) res.push({ collection: 'tasks', id: t.id, label: t.title, sub: t.status }); });
    st.invoices.forEach((i) => { if (match([i.number, (S().get('companies', i.companyId) || {}).name, i.status].join(' '))) res.push({ collection: 'invoices', id: i.id, label: i.number, sub: `${i.status} · ${U().money(i.amount)}` }); });
    st.docs.forEach((d) => { if (match(d.title + ' ' + d.body)) res.push({ collection: 'docs', id: d.id, label: d.title, sub: 'Doc' }); });
    st.projects.forEach((p) => { if (match(p.name)) res.push({ collection: 'projects', id: p.id, label: p.name, sub: 'Project' }); });
    return res.slice(0, 25);
  }

  /** Runs a tool and returns {text, summary} — text goes back to Claude, summary is shown to the user. */
  function runTool(name, input) {
    const now = new Date().toISOString();
    switch (name) {
      case 'search_workspace': { const r = search(input.query); return { text: JSON.stringify(r), summary: `Searched for "${input.query}" (${r.length} found)` }; }
      case 'get_record': {
        const rec = S().get(input.collection, input.id);
        if (!rec) return { text: 'Not found', error: true, summary: 'Record not found' };
        const acts = S().where('activities', (a) => a.refId === input.id).slice(0, 10);
        const extra = input.collection === 'deals' ? { health: Nook.insights.dealHealth(rec) } : {};
        return { text: JSON.stringify(Object.assign({}, rec, extra, { activity: acts })), summary: `Read ${input.collection.slice(0, -1)} "${rec.title || rec.name || rec.number}"` };
      }
      case 'create_task': {
        if (!dateOk(input.due)) return { text: 'due must be YYYY-MM-DD', error: true };
        const t = S().add('tasks', { title: input.title, status: 'todo', priority: input.priority || 'medium', due: input.due || null, assigneeId: input.assignee_id || 'u_me', dealId: input.deal_id || null, projectId: input.project_id || null });
        return { text: JSON.stringify({ ok: true, id: t.id }), summary: `Created task "${t.title}"${t.due ? ' · due ' + U().dueLabel(t.due) : ''}`, link: '#/tasks' };
      }
      case 'complete_task': {
        const t = S().update('tasks', input.task_id, { status: 'done' });
        return t ? { text: 'ok', summary: `Completed "${t.title}"`, link: '#/tasks' } : { text: 'Task not found', error: true };
      }
      case 'create_contact': {
        const companyId = findOrCreateCompany(input.company_name);
        const c = S().add('contacts', { name: input.name, email: input.email || '', phone: input.phone || '', title: input.title || '', companyId, status: input.status || 'lead', tags: [], lastContactAt: null, color: ['clay', 'sage', 'sky', 'plum', 'honey'][Math.floor(Math.random() * 5)] });
        return { text: JSON.stringify({ ok: true, id: c.id, companyId }), summary: `Added contact ${c.name}`, link: '#/contacts/' + c.id };
      }
      case 'create_deal': {
        if (!dateOk(input.close_date)) return { text: 'close_date must be YYYY-MM-DD', error: true };
        const companyId = findOrCreateCompany(input.company_name);
        const d = S().add('deals', { title: input.title, value: input.value, stage: input.stage || 'lead', companyId, contactId: input.contact_id || null, ownerId: 'u_me', closeDate: input.close_date || S().daysFromNow(30), stageChangedAt: now, notes: '' });
        return { text: JSON.stringify({ ok: true, id: d.id }), summary: `Opened deal "${d.title}" · ${U().money(d.value)}`, link: '#/deals/' + d.id };
      }
      case 'update_deal': {
        if (!dateOk(input.close_date)) return { text: 'close_date must be YYYY-MM-DD', error: true };
        const patch = {};
        if (input.stage) patch.stage = input.stage;
        if (input.value != null) patch.value = input.value;
        if (input.close_date) patch.closeDate = input.close_date;
        if (input.notes != null) patch.notes = input.notes;
        const d = S().update('deals', input.deal_id, patch);
        return d ? { text: 'ok', summary: `Updated "${d.title}"${input.stage ? ' → ' + S().stageName(input.stage) : ''}`, link: '#/deals/' + d.id } : { text: 'Deal not found', error: true };
      }
      case 'log_activity': {
        const d = S().get('deals', input.deal_id);
        if (!d) return { text: 'Deal not found', error: true };
        S().add('activities', { type: input.type, refType: 'deal', refId: d.id, text: input.text, at: now, by: 'u_me' }, { skipAutomations: true });
        if (d.contactId) S().update('contacts', d.contactId, { lastContactAt: now });
        return { text: 'ok', summary: `Logged ${input.type} on "${d.title}"`, link: '#/deals/' + d.id };
      }
      case 'create_invoice': {
        if (!S().get('companies', input.company_id)) return { text: 'Company not found', error: true };
        if (!dateOk(input.due)) return { text: 'due must be YYYY-MM-DD', error: true };
        const n = 'INV-' + (1046 + S().all('invoices').length);
        S().add('invoices', { number: n, companyId: input.company_id, amount: input.amount, status: 'draft', issued: S().daysFromNow(0), due: input.due || S().daysFromNow(30) });
        return { text: JSON.stringify({ ok: true, number: n }), summary: `Drafted ${n} · ${U().money(input.amount)}`, link: '#/finance' };
      }
      case 'create_doc': {
        const d = S().add('docs', { title: input.title, body: input.body, pinned: false, updatedAt: now });
        return { text: JSON.stringify({ ok: true, id: d.id }), summary: `Saved doc "${d.title}"`, link: '#/docs/' + d.id };
      }
    }
    return { text: 'Unknown tool', error: true };
  }

  function systemPrompt() {
    const st = S().state;
    return `You are Nook, the AI copilot inside ${st.settings.companyName}'s company operating system (CRM, pipeline, projects, tasks, invoices, docs, automations).

How to work:
- Be warm, calm and brief. Lead with the answer. Use short markdown lists when listing things; no headings for short replies.
- Ground every claim in the workspace data below or in tool results. If something is not in the data, say so instead of guessing.
- When the user asks you to do something (add, update, log, schedule, draft and save), use the tools. Look up ids with search_workspace when needed. After acting, confirm in one line what changed.
- When drafting emails or messages, write in a human, specific voice that references real context (deal notes, last conversation). Avoid generic sales templates.
- Money is in ${st.settings.currency}. Today is ${new Date().toISOString().slice(0, 10)}. The current user is team member "u_me".

Workspace snapshot (JSON):
${JSON.stringify(Nook.insights.contextSnapshot())}`;
  }

  async function loadSDK() {
    if (sdk) return sdk;
    sdk = await import(SDK_URL);
    return sdk;
  }

  // ---------- approval gate for write actions ----------
  function approve(name, input) {
    return new Promise((resolve) => {
      const id = 'ap_' + Math.random().toString(36).slice(2, 8);
      const rows = Object.entries(input).map(([k, v]) => `<div class="kv"><span>${U().esc(k.replace(/_/g, ' '))}</span><b>${U().esc(typeof v === 'string' && v.length > 140 ? v.slice(0, 140) + '…' : v)}</b></div>`).join('');
      push('tool', `<div class="approve" id="${id}"><div class="approve-head">${U().icon('zap', 15)} Nook wants to <b>${U().esc(name.replace(/_/g, ' '))}</b></div>${rows}<div class="row gap-8 mt-8"><button class="btn btn-primary btn-sm" data-ok>Allow</button><button class="btn btn-ghost btn-sm" data-no>Skip</button></div></div>`);
      const el = document.getElementById(id);
      if (!el) return resolve(true);
      el.querySelector('[data-ok]').onclick = () => { el.classList.add('resolved'); el.querySelector('.row').innerHTML = `<span class="chip chip-good">${U().icon('check', 13)} Allowed</span>`; resolve(true); };
      el.querySelector('[data-no]').onclick = () => { el.classList.add('resolved'); el.querySelector('.row').innerHTML = '<span class="chip">Skipped</span>'; resolve(false); };
    });
  }

  // ---------- Claude loop ----------
  async function askClaude(text) {
    const { default: Anthropic } = await loadSDK();
    const st = S().state;
    const client = new Anthropic({ apiKey: st.settings.apiKey, dangerouslyAllowBrowser: true });
    history.push({ role: 'user', content: text });

    let jsonRetries = 0;
    for (let turn = 0; turn < 8; turn++) {
      const bubble = push('assistant', '<span class="typing"><i></i><i></i><i></i></span>');
      let acc = '';
      const stream = client.beta.messages.stream({
        model: st.settings.model || 'claude-opus-5-5',
        max_tokens: 16000,
        system: systemPrompt(),
        tools,
        messages: history,
        output_config: { effort: 'medium' },
        betas: ['server-side-fallback-2026-07-01'],
        fallbacks: 'default',
      });
      stream.on('text', (delta) => { acc += delta; bubble.innerHTML = U().md(acc); scrollChat(); });
      let message;
      try {
        message = await stream.finalMessage();
        jsonRetries = 0;
      } catch (err) {
        if (err instanceof Anthropic.APIError || jsonRetries++ >= 2) { bubble.remove(); throw err; }
        bubble.remove();
        continue; // unparseable tool input or dropped connection: re-issue the turn
      }
      if (!acc) bubble.remove();
      record('assistant', acc);

      if (message.stop_reason === 'refusal') { history.push({ role: 'assistant', content: [{ type: 'text', text: '(declined)' }] }); push('assistant', U().md('I can\'t help with that one. Try asking another way.')); return; }
      if (message.stop_reason === 'pause_turn') { history.push({ role: 'assistant', content: message.content }); continue; }
      const uses = message.content.filter((b) => b.type === 'tool_use');
      if (!uses.length) { history.push({ role: 'assistant', content: message.content }); return; }
      if (message.stop_reason === 'max_tokens') { history.push({ role: 'assistant', content: [{ type: 'text', text: '(cut off)' }] }); push('assistant', U().md('That reply ran long and got cut off. Could you narrow the request?')); return; }

      history.push({ role: 'assistant', content: message.content });
      const results = [];
      for (const use of uses) {
        const problem = validate(use.name, use.input);
        if (problem) { results.push({ type: 'tool_result', tool_use_id: use.id, is_error: true, content: JSON.stringify({ INVALID_INPUT: problem }) }); continue; }
        if (WRITE_TOOLS.has(use.name) && st.settings.confirmAI) {
          const ok = await approve(use.name, use.input);
          if (!ok) { results.push({ type: 'tool_result', tool_use_id: use.id, is_error: true, content: 'The user declined this action. Do not retry it; ask what they would like instead.' }); continue; }
        }
        let r;
        try { r = runTool(use.name, use.input); } catch (e) { r = { text: String(e.message || e), error: true }; }
        if (r.summary) push('tool', `<a class="tool-chip ${r.error ? 'err' : ''}" ${r.link ? `href="${r.link}"` : ''}>${U().icon(r.error ? 'alert' : WRITE_TOOLS.has(use.name) ? 'check' : 'search', 13)} ${U().esc(r.summary)}</a>`);
        results.push(Object.assign({ type: 'tool_result', tool_use_id: use.id, content: r.text }, r.error ? { is_error: true } : {}));
      }
      history.push({ role: 'user', content: results });
    }
  }

  // ---------- local assistant (no key) ----------
  function parseDue(t) {
    const s = t.toLowerCase();
    if (/\btoday\b/.test(s)) return S().daysFromNow(0);
    if (/\btomorrow\b/.test(s)) return S().daysFromNow(1);
    if (/next week/.test(s)) return S().daysFromNow(7);
    const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    for (let i = 0; i < 7; i++) if (s.includes(days[i])) { let n = (i - new Date().getDay() + 7) % 7 || 7; return S().daysFromNow(n); }
    const m = s.match(/in (\d+) days?/);
    if (m) return S().daysFromNow(+m[1]);
    return null;
  }

  function localAnswer(text) {
    const q = text.trim();
    const lower = q.toLowerCase();
    const I = Nook.insights;
    let m;
    if ((m = q.match(/^(?:add|create|new|remind me to)\s+(?:a\s+)?(?:task|todo|to-do)?:?\s*(?:to\s+)?(.+)/i)) && /task|todo|remind/i.test(q)) {
      const title = m[1].replace(/\b(today|tomorrow|next week|on \w+day|in \d+ days?)\b/gi, '').trim().replace(/^to\s+/i, '');
      const due = parseDue(q);
      const t = S().add('tasks', { title: title.charAt(0).toUpperCase() + title.slice(1), status: 'todo', priority: /urgent|asap|important/i.test(q) ? 'high' : 'medium', due, assigneeId: 'u_me', projectId: null, dealId: null });
      push('tool', `<a class="tool-chip" href="#/tasks">${U().icon('check', 13)} Created task "${U().esc(t.title)}"${due ? ' · ' + U().dueLabel(due) : ''}</a>`);
      return 'Done — it\'s on your list.';
    }
    if (/brief|today|morning|summary|overview|how are we/.test(lower)) return I.brief();
    if (/follow.?up|who should|next|priorit|focus/.test(lower)) {
      const acts = I.nextActions(5);
      return acts.length ? 'Here\'s where your attention pays off most:\n\n' + acts.map((a, i) => `${i + 1}. **${a.title}** — ${a.detail}`).join('\n') : 'All caught up. Nothing urgent.';
    }
    if (/risk|stuck|stale|quiet/.test(lower)) {
      const r = S().where('deals', I.isOpen).map((d) => ({ d, h: I.dealHealth(d) })).filter((x) => x.h.tone !== 'good').sort((a, b) => a.h.score - b.h.score);
      return r.length ? r.map((x) => `- **${x.d.title}** (${x.h.score}/100) — ${x.h.reasons.slice(0, 2).join(', ')}`).join('\n') : 'Every open deal looks healthy right now.';
    }
    if (/pipeline|forecast|revenue|quarter/.test(lower)) {
      const k = I.kpis();
      const f = I.forecast().filter((x) => x.weighted > 0);
      return `Open pipeline is **${U().money(k.pipeline)}** across ${k.openCount} deals, **${U().money(k.weighted)}** weighted by stage. Win rate is ${k.winRate}%.\n\nExpected by month:\n` + f.map((x) => `- ${x.label}: ${U().money(x.weighted)}`).join('\n');
    }
    if (/invoice|overdue|paid|cash/.test(lower)) {
      const od = S().where('invoices', (i) => i.status === 'overdue' || i.status === 'sent');
      return od.length ? 'Outstanding invoices:\n\n' + od.map((i) => `- **${i.number}** · ${(S().get('companies', i.companyId) || {}).name || '—'} · ${U().money(i.amount)} · ${i.status === 'overdue' ? 'overdue' : 'due ' + U().dueLabel(i.due)}`).join('\n') : 'Nothing outstanding. Lovely.';
    }
    if (/draft|write|email|message|note to/.test(lower)) {
      const c = S().all('contacts').find((p) => lower.includes(p.name.toLowerCase().split(' ')[0]));
      if (!c) return 'Who should it go to? Mention a contact by name, e.g. "draft a follow-up to Tomás".';
      const d = S().all('deals').find((x) => x.contactId === c.id && I.isOpen(x));
      const first = c.name.split(' ')[0];
      const topic = d ? d.title.split('—')[1] ? d.title.split('—')[1].trim() : d.title : 'how things are going';
      return `Here's a starting point (add an API key in Settings for drafts written from your full context):\n\n> Hi ${first},\n>\n> I've been thinking about ${topic} since we last spoke${c.lastContactAt ? ' ' + U().ago(c.lastContactAt) : ''}. ${d && d.notes ? 'You mentioned: "' + d.notes.split('.')[0] + '." ' : ''}I'd love to hear where things stand on your side — is there anything I can make easier?\n>\n> Would a 15-minute call this week help?\n>\n> Warmly,\n> ${S().state.settings.userName || 'Me'}`;
    }
    if ((m = lower.match(/(?:find|search|show|who is|look up)\s+(.+)/))) {
      const r = search(m[1].replace(/[?.]/g, ''));
      return r.length ? r.slice(0, 8).map((x) => `- [${x.label}](#/${x.collection}${['contacts', 'deals', 'docs', 'companies'].includes(x.collection) ? '/' + x.id : ''}) — ${x.sub || x.collection}`).join('\n') : 'Nothing matched.';
    }
    return `I'm running in **offline mode**, so I understand a few things:\n\n- "What should I focus on today?"\n- "Which deals are at risk?"\n- "Show the pipeline forecast"\n- "Add a task to call Lars tomorrow"\n- "Draft a follow-up to Tomás"\n- "Find Fernwood"\n\nAdd an Anthropic API key in **Settings** to unlock the full copilot: it can read everything, take actions and write like you.`;
  }

  // ---------- panel ----------
  function record(role, text) { if (text) transcript.push({ role, html: U().md(text) }); }
  function push(role, html) {
    const box = document.getElementById('chat-log');
    if (role !== 'assistant' || !/typing/.test(html)) transcript.push({ role, html });
    if (!box) return null;
    const el = document.createElement('div');
    el.className = 'msg msg-' + role;
    el.innerHTML = html;
    box.appendChild(el);
    scrollChat();
    return el;
  }
  function scrollChat() { const box = document.getElementById('chat-log'); if (box) box.scrollTop = box.scrollHeight; }

  function renderPanel() {
    const st = S().state;
    const online = !!st.settings.apiKey;
    const suggestions = ['What should I focus on today?', 'Which deals are at risk?', 'Draft a follow-up to Tomás', 'Add a task to call Lars tomorrow'];
    return `
      <div class="copilot-head">
        <div class="row gap-8"><span class="copilot-orb"></span><div><b>Nook copilot</b><div class="muted small">${online ? 'Claude · can read and act on your workspace' : 'Offline mode · add a key in Settings'}</div></div></div>
        <div class="row gap-4"><button class="icon-btn" data-action="ai-clear" title="New conversation" aria-label="New conversation">${U().icon('undo', 16)}</button><button class="icon-btn" data-action="ai-close" aria-label="Close copilot">${U().icon('x', 18)}</button></div>
      </div>
      <div class="chat-log" id="chat-log">
        ${transcript.length ? transcript.map((t) => `<div class="msg msg-${t.role}">${t.html}</div>`).join('') : `<div class="chat-hello"><div class="copilot-orb big"></div><h3>${Nook.insights.greeting()}${st.settings.userName ? ', ' + U().esc(st.settings.userName) : ''}.</h3><p class="muted">Ask about anything in your workspace, or tell me what to do.</p></div>`}
      </div>
      <div class="chat-suggest">${transcript.length ? '' : suggestions.map((s) => `<button class="chip chip-btn" data-action="ai-suggest" data-q="${U().esc(s)}">${U().esc(s)}</button>`).join('')}</div>
      <form class="chat-input" id="chat-form">
        <textarea id="chat-text" rows="1" placeholder="Ask or tell Nook…" aria-label="Message the copilot"></textarea>
        <button class="btn btn-primary btn-icon" type="submit" aria-label="Send">${U().icon('send', 16)}</button>
      </form>`;
  }

  async function ask(text) {
    if (!text || busy) return;
    busy = true;
    const sug = document.querySelector('.chat-suggest'); if (sug) sug.innerHTML = '';
    const hello = document.querySelector('.chat-hello'); if (hello) hello.remove();
    push('user', U().esc(text));
    const st = S().state;
    const checkpoint = history.length;
    try {
      if (st.settings.apiKey) await askClaude(text);
      else {
        const typing = push('assistant', '<span class="typing"><i></i><i></i><i></i></span>');
        await new Promise((r) => setTimeout(r, 380));
        typing.remove();
        const ans = localAnswer(text);
        push('assistant', U().md(ans));
      }
    } catch (err) {
      let msg = 'Something went wrong talking to Claude.';
      const A = sdk && sdk.default;
      if (A && err instanceof A.AuthenticationError) msg = 'That API key was rejected. Check it in Settings.';
      else if (A && err instanceof A.PermissionDeniedError) msg = 'This key doesn\'t have access to that model. Pick another model in Settings.';
      else if (A && err instanceof A.RateLimitError) msg = 'Claude is rate-limited right now. Try again in a moment.';
      else if (A && err instanceof A.APIConnectionError) msg = 'Couldn\'t reach the Anthropic API. Check your connection.';
      else if (A && err instanceof A.APIError) msg = `The API returned an error (${err.status || 'unknown'}): ${err.message}`;
      else if (!sdk) msg = 'Couldn\'t load the Anthropic SDK from the CDN. Check your connection.';
      push('assistant', `<div class="callout callout-bad">${U().icon('alert', 15)} ${U().esc(msg)}</div>`);
      // roll back this exchange so the conversation stays valid for the next message
      history.length = checkpoint;
      console.error(err);
    } finally {
      busy = false;
    }
  }

  function clear() { history = []; transcript.length = 0; }

  Nook.ai = { ask, renderPanel, clear, search, localAnswer, get busy() { return busy; } };
})();
