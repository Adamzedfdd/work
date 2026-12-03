/* Nook — data layer
 * A tiny reactive store persisted to localStorage. Every collection is an
 * array of plain records with an `id`. Views subscribe and re-render on change.
 */
(function () {
  const KEY = 'nook.workspace.v1';
  const DAY = 86400000;

  const uid = (p = 'id') => p + '_' + Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-3);
  const daysAgo = (n) => new Date(Date.now() - n * DAY).toISOString();
  const daysFromNow = (n) => new Date(Date.now() + n * DAY).toISOString().slice(0, 10);

  const STAGES = [
    { id: 'lead', name: 'Lead', prob: 10 },
    { id: 'qualified', name: 'Qualified', prob: 25 },
    { id: 'proposal', name: 'Proposal', prob: 50 },
    { id: 'negotiation', name: 'Negotiation', prob: 75 },
    { id: 'won', name: 'Won', prob: 100 },
    { id: 'lost', name: 'Lost', prob: 0 },
  ];

  const COLLECTIONS = ['companies', 'contacts', 'deals', 'activities', 'tasks', 'projects', 'invoices', 'expenses', 'team', 'docs', 'automations', 'notifications'];

  function seed() {
    const team = [
      { id: 'u_me', name: 'You', role: 'Founder', email: '', color: 'clay', capacity: 40, status: 'active' },
      { id: 'u_maya', name: 'Maya Okafor', role: 'Head of Sales', email: 'maya@juniper.co', color: 'sage', capacity: 40, status: 'active' },
      { id: 'u_leo', name: 'Leo Brandt', role: 'Account Manager', email: 'leo@juniper.co', color: 'sky', capacity: 32, status: 'active' },
      { id: 'u_ines', name: 'Inès Laurent', role: 'Project Lead', email: 'ines@juniper.co', color: 'plum', capacity: 40, status: 'active' },
      { id: 'u_sam', name: 'Sam Whitaker', role: 'Designer', email: 'sam@juniper.co', color: 'honey', capacity: 36, status: 'away' },
    ];
    const companies = [
      { id: 'c_fern', name: 'Fernwood Coffee', domain: 'fernwood.coffee', industry: 'Food & Beverage', size: '50-200', city: 'Portland', ownerId: 'u_maya', tags: ['retail', 'priority'], createdAt: daysAgo(120) },
      { id: 'c_alder', name: 'Alder Health', domain: 'alderhealth.com', industry: 'Healthcare', size: '200-1000', city: 'Boston', ownerId: 'u_leo', tags: ['enterprise'], createdAt: daysAgo(95) },
      { id: 'c_lumen', name: 'Lumen Labs', domain: 'lumenlabs.io', industry: 'Software', size: '10-50', city: 'Berlin', ownerId: 'u_maya', tags: ['startup'], createdAt: daysAgo(60) },
      { id: 'c_harbor', name: 'Harbor & Pine', domain: 'harborpine.com', industry: 'Hospitality', size: '50-200', city: 'Lisbon', ownerId: 'u_me', tags: ['retail'], createdAt: daysAgo(200) },
      { id: 'c_quill', name: 'Quill Education', domain: 'quill.edu', industry: 'Education', size: '200-1000', city: 'Toronto', ownerId: 'u_leo', tags: ['nonprofit'], createdAt: daysAgo(40) },
      { id: 'c_north', name: 'Northstar Logistics', domain: 'northstar.co', industry: 'Logistics', size: '1000+', city: 'Rotterdam', ownerId: 'u_maya', tags: ['enterprise', 'priority'], createdAt: daysAgo(25) },
      { id: 'c_moss', name: 'Moss & Stone', domain: 'mossandstone.design', industry: 'Architecture', size: '10-50', city: 'Copenhagen', ownerId: 'u_me', tags: [], createdAt: daysAgo(12) },
    ];
    const contacts = [
      { id: 'p_1', name: 'Hannah Reyes', email: 'hannah@fernwood.coffee', phone: '+1 503 555 0142', title: 'COO', companyId: 'c_fern', status: 'customer', tags: ['decision-maker'], lastContactAt: daysAgo(3), createdAt: daysAgo(118), color: 'clay' },
      { id: 'p_2', name: 'Tomás Herrera', email: 'tomas@alderhealth.com', phone: '+1 617 555 0199', title: 'VP Operations', companyId: 'c_alder', status: 'opportunity', tags: ['champion'], lastContactAt: daysAgo(16), createdAt: daysAgo(90), color: 'sage' },
      { id: 'p_3', name: 'Priya Nair', email: 'priya@lumenlabs.io', phone: '+49 30 555 0110', title: 'CEO', companyId: 'c_lumen', status: 'opportunity', tags: ['decision-maker'], lastContactAt: daysAgo(2), createdAt: daysAgo(58), color: 'plum' },
      { id: 'p_4', name: 'Oliver Grant', email: 'oliver@harborpine.com', phone: '+351 21 555 0173', title: 'Owner', companyId: 'c_harbor', status: 'customer', tags: [], lastContactAt: daysAgo(34), createdAt: daysAgo(198), color: 'honey' },
      { id: 'p_5', name: 'Amara Chen', email: 'amara@quill.edu', phone: '+1 416 555 0128', title: 'Director of Programs', companyId: 'c_quill', status: 'lead', tags: ['warm'], lastContactAt: daysAgo(9), createdAt: daysAgo(38), color: 'sky' },
      { id: 'p_6', name: 'Lars de Vries', email: 'lars@northstar.co', phone: '+31 10 555 0187', title: 'CTO', companyId: 'c_north', status: 'opportunity', tags: ['technical'], lastContactAt: daysAgo(6), createdAt: daysAgo(24), color: 'sage' },
      { id: 'p_7', name: 'Freja Holm', email: 'freja@mossandstone.design', phone: '+45 32 555 0155', title: 'Partner', companyId: 'c_moss', status: 'lead', tags: ['referral'], lastContactAt: daysAgo(1), createdAt: daysAgo(11), color: 'clay' },
      { id: 'p_8', name: 'Daniel Osei', email: 'daniel@alderhealth.com', phone: '+1 617 555 0111', title: 'IT Manager', companyId: 'c_alder', status: 'opportunity', tags: ['technical'], lastContactAt: daysAgo(22), createdAt: daysAgo(80), color: 'sky' },
      { id: 'p_9', name: 'Sofia Marquez', email: 'sofia@fernwood.coffee', phone: '+1 503 555 0164', title: 'Marketing Lead', companyId: 'c_fern', status: 'customer', tags: [], lastContactAt: daysAgo(12), createdAt: daysAgo(100), color: 'honey' },
    ];
    const deals = [
      { id: 'd_1', title: 'Fernwood — loyalty app phase 2', companyId: 'c_fern', contactId: 'p_1', value: 48000, stage: 'negotiation', ownerId: 'u_maya', closeDate: daysFromNow(9), createdAt: daysAgo(40), stageChangedAt: daysAgo(6), notes: 'Wants phased billing. Legal reviewing MSA.' },
      { id: 'd_2', title: 'Alder Health — patient portal redesign', companyId: 'c_alder', contactId: 'p_2', value: 126000, stage: 'proposal', ownerId: 'u_leo', closeDate: daysFromNow(21), createdAt: daysAgo(55), stageChangedAt: daysAgo(19), notes: 'Competing with an in-house team. Security review pending.' },
      { id: 'd_3', title: 'Lumen Labs — brand & website', companyId: 'c_lumen', contactId: 'p_3', value: 32000, stage: 'qualified', ownerId: 'u_maya', closeDate: daysFromNow(30), createdAt: daysAgo(20), stageChangedAt: daysAgo(4), notes: 'Series A just closed. Moving fast.' },
      { id: 'd_4', title: 'Harbor & Pine — booking flow retainer', companyId: 'c_harbor', contactId: 'p_4', value: 18000, stage: 'proposal', ownerId: 'u_me', closeDate: daysFromNow(-3), createdAt: daysAgo(70), stageChangedAt: daysAgo(33), notes: 'Went quiet after proposal.' },
      { id: 'd_5', title: 'Quill — learning platform discovery', companyId: 'c_quill', contactId: 'p_5', value: 22000, stage: 'lead', ownerId: 'u_leo', closeDate: daysFromNow(45), createdAt: daysAgo(10), stageChangedAt: daysAgo(10), notes: '' },
      { id: 'd_6', title: 'Northstar — fleet dashboard', companyId: 'c_north', contactId: 'p_6', value: 210000, stage: 'qualified', ownerId: 'u_maya', closeDate: daysFromNow(60), createdAt: daysAgo(18), stageChangedAt: daysAgo(7), notes: 'Large. Needs SSO + on-prem option.' },
      { id: 'd_7', title: 'Moss & Stone — portfolio site', companyId: 'c_moss', contactId: 'p_7', value: 14000, stage: 'lead', ownerId: 'u_me', closeDate: daysFromNow(25), createdAt: daysAgo(2), stageChangedAt: daysAgo(2), notes: 'Referral from Freja\'s old studio.' },
      { id: 'd_8', title: 'Fernwood — POS integration', companyId: 'c_fern', contactId: 'p_9', value: 36000, stage: 'won', ownerId: 'u_maya', closeDate: daysFromNow(-20), createdAt: daysAgo(90), stageChangedAt: daysAgo(20), notes: '' },
      { id: 'd_9', title: 'Harbor & Pine — seasonal campaign', companyId: 'c_harbor', contactId: 'p_4', value: 9000, stage: 'won', ownerId: 'u_me', closeDate: daysFromNow(-48), createdAt: daysAgo(110), stageChangedAt: daysAgo(48), notes: '' },
      { id: 'd_10', title: 'Alder Health — accessibility audit', companyId: 'c_alder', contactId: 'p_8', value: 12000, stage: 'lost', ownerId: 'u_leo', closeDate: daysFromNow(-30), createdAt: daysAgo(80), stageChangedAt: daysAgo(30), notes: 'Lost on price.' },
    ];
    const activities = [
      { id: uid('a'), type: 'meeting', refType: 'deal', refId: 'd_1', text: 'Walked Hannah through the phase 2 scope. She wants loyalty tiers in v1.', at: daysAgo(3), by: 'u_maya' },
      { id: uid('a'), type: 'email', refType: 'deal', refId: 'd_2', text: 'Sent proposal v2 with revised timeline.', at: daysAgo(16), by: 'u_leo' },
      { id: uid('a'), type: 'call', refType: 'deal', refId: 'd_3', text: 'Intro call with Priya — budget confirmed, wants kickoff in January.', at: daysAgo(2), by: 'u_maya' },
      { id: uid('a'), type: 'email', refType: 'deal', refId: 'd_4', text: 'Followed up on the retainer proposal. No reply yet.', at: daysAgo(34), by: 'u_me' },
      { id: uid('a'), type: 'note', refType: 'deal', refId: 'd_6', text: 'Lars flagged SSO and data residency as must-haves.', at: daysAgo(6), by: 'u_maya' },
      { id: uid('a'), type: 'call', refType: 'deal', refId: 'd_7', text: 'Freja reached out via referral. Small studio, quick decision.', at: daysAgo(1), by: 'u_me' },
      { id: uid('a'), type: 'meeting', refType: 'deal', refId: 'd_5', text: 'Discovery call scheduled with Amara\'s team.', at: daysAgo(9), by: 'u_leo' },
    ];
    const projects = [
      { id: 'pr_1', name: 'Fernwood POS integration', companyId: 'c_fern', color: 'clay', status: 'active', due: daysFromNow(18), createdAt: daysAgo(20) },
      { id: 'pr_2', name: 'Harbor & Pine campaign', companyId: 'c_harbor', color: 'sage', status: 'active', due: daysFromNow(5), createdAt: daysAgo(48) },
      { id: 'pr_3', name: 'Internal: Q1 planning', companyId: null, color: 'plum', status: 'active', due: daysFromNow(28), createdAt: daysAgo(5) },
    ];
    const tasks = [
      { id: uid('t'), title: 'Send revised MSA to Hannah', status: 'todo', priority: 'high', due: daysFromNow(1), assigneeId: 'u_maya', projectId: null, dealId: 'd_1', createdAt: daysAgo(2) },
      { id: uid('t'), title: 'Prepare security questionnaire for Alder', status: 'doing', priority: 'high', due: daysFromNow(3), assigneeId: 'u_leo', projectId: null, dealId: 'd_2', createdAt: daysAgo(5) },
      { id: uid('t'), title: 'Map POS webhook events', status: 'doing', priority: 'medium', due: daysFromNow(4), assigneeId: 'u_ines', projectId: 'pr_1', dealId: null, createdAt: daysAgo(8) },
      { id: uid('t'), title: 'QA payment edge cases', status: 'todo', priority: 'medium', due: daysFromNow(10), assigneeId: 'u_ines', projectId: 'pr_1', dealId: null, createdAt: daysAgo(6) },
      { id: uid('t'), title: 'Final campaign assets', status: 'todo', priority: 'high', due: daysFromNow(-1), assigneeId: 'u_sam', projectId: 'pr_2', dealId: null, createdAt: daysAgo(12) },
      { id: uid('t'), title: 'Schedule launch posts', status: 'done', priority: 'low', due: daysFromNow(-4), assigneeId: 'u_sam', projectId: 'pr_2', dealId: null, createdAt: daysAgo(15) },
      { id: uid('t'), title: 'Draft Q1 OKRs', status: 'todo', priority: 'medium', due: daysFromNow(7), assigneeId: 'u_me', projectId: 'pr_3', dealId: null, createdAt: daysAgo(3) },
      { id: uid('t'), title: 'Book discovery workshop with Quill', status: 'todo', priority: 'low', due: daysFromNow(6), assigneeId: 'u_leo', projectId: null, dealId: 'd_5', createdAt: daysAgo(1) },
    ];
    const invoices = [
      { id: uid('inv'), number: 'INV-1041', companyId: 'c_fern', amount: 18000, status: 'paid', issued: daysFromNow(-60), due: daysFromNow(-30), paidAt: daysFromNow(-33) },
      { id: uid('inv'), number: 'INV-1042', companyId: 'c_harbor', amount: 9000, status: 'paid', issued: daysFromNow(-45), due: daysFromNow(-15), paidAt: daysFromNow(-14) },
      { id: uid('inv'), number: 'INV-1043', companyId: 'c_fern', amount: 18000, status: 'sent', issued: daysFromNow(-12), due: daysFromNow(18) },
      { id: uid('inv'), number: 'INV-1044', companyId: 'c_alder', amount: 6500, status: 'overdue', issued: daysFromNow(-40), due: daysFromNow(-10) },
      { id: uid('inv'), number: 'INV-1045', companyId: 'c_lumen', amount: 4000, status: 'draft', issued: daysFromNow(0), due: daysFromNow(30) },
      { id: uid('inv'), number: 'INV-1038', companyId: 'c_harbor', amount: 12000, status: 'paid', issued: daysFromNow(-120), due: daysFromNow(-90), paidAt: daysFromNow(-92) },
      { id: uid('inv'), number: 'INV-1039', companyId: 'c_alder', amount: 22000, status: 'paid', issued: daysFromNow(-100), due: daysFromNow(-70), paidAt: daysFromNow(-71) },
      { id: uid('inv'), number: 'INV-1040', companyId: 'c_fern', amount: 14000, status: 'paid', issued: daysFromNow(-80), due: daysFromNow(-50), paidAt: daysFromNow(-52) },
      { id: uid('inv'), number: 'INV-1036', companyId: 'c_quill', amount: 8000, status: 'paid', issued: daysFromNow(-150), due: daysFromNow(-120), paidAt: daysFromNow(-118) },
      { id: uid('inv'), number: 'INV-1035', companyId: 'c_harbor', amount: 16000, status: 'paid', issued: daysFromNow(-170), due: daysFromNow(-140), paidAt: daysFromNow(-145) },
    ];
    const expenses = [
      { id: uid('ex'), label: 'Studio rent', category: 'Rent', amount: 4200, date: daysFromNow(-2) },
      { id: uid('ex'), label: 'Figma + Notion + Slack', category: 'Software', amount: 640, date: daysFromNow(-5) },
      { id: uid('ex'), label: 'Contractor — illustration', category: 'Contractors', amount: 2800, date: daysFromNow(-9) },
      { id: uid('ex'), label: 'Team lunch', category: 'Team', amount: 310, date: daysFromNow(-11) },
      { id: uid('ex'), label: 'Studio rent', category: 'Rent', amount: 4200, date: daysFromNow(-32) },
      { id: uid('ex'), label: 'Conference tickets', category: 'Marketing', amount: 1500, date: daysFromNow(-40) },
    ];
    const docs = [
      { id: 'doc_1', title: 'How we work', pinned: true, updatedAt: daysAgo(4), body: '# How we work\n\nWe are a small studio that does a few things very well.\n\n## Rituals\n- **Monday:** 20-minute planning, coffee in hand.\n- **Thursday:** demo hour — show what you made, however rough.\n- **Friday:** no meetings after 2pm.\n\n## Sales principles\n1. Reply to every lead within one business day.\n2. Never send a proposal without a call first.\n3. Follow up three times, kindly, then let go.' },
      { id: 'doc_2', title: 'Onboarding checklist', pinned: false, updatedAt: daysAgo(15), body: '# Onboarding checklist\n\n- [x] Laptop and accounts\n- [x] Read "How we work"\n- [ ] Shadow two client calls\n- [ ] Ship something small in week one' },
      { id: 'doc_3', title: 'Pricing guide', pinned: false, updatedAt: daysAgo(30), body: '# Pricing guide\n\n| Package | Price | Timeline |\n|---|---|---|\n| Sprint | 9k | 2 weeks |\n| Build | 30–60k | 6–10 weeks |\n| Retainer | 6k / mo | ongoing |\n\nDiscounts above 10% need founder approval.' },
    ];
    const automations = [
      { id: 'au_1', name: 'Kick off onboarding when a deal is won', enabled: true, trigger: { type: 'deal_stage', stage: 'won' }, actions: [{ type: 'create_project' }, { type: 'create_task', title: 'Schedule kickoff call' }, { type: 'create_invoice', percent: 50 }], runs: 3 },
      { id: 'au_2', name: 'Nudge me when a deal goes quiet for 14 days', enabled: true, trigger: { type: 'deal_stale', days: 14 }, actions: [{ type: 'notify' }, { type: 'create_task', title: 'Check in on stalled deal' }], runs: 7 },
      { id: 'au_3', name: 'Remind about overdue invoices', enabled: true, trigger: { type: 'invoice_overdue' }, actions: [{ type: 'notify' }], runs: 2 },
      { id: 'au_4', name: 'Welcome new contacts', enabled: false, trigger: { type: 'contact_created' }, actions: [{ type: 'create_task', title: 'Send a welcome note' }], runs: 0 },
    ];
    return {
      version: 1,
      settings: { companyName: 'Juniper & Co.', userName: '', currency: 'USD', theme: 'auto', apiKey: '', model: 'claude-opus-5-5', confirmAI: true, density: 'cozy', goal: 600000 },
      team, companies, contacts, deals, activities, projects, tasks, invoices, expenses, docs, automations,
      notifications: [],
    };
  }

  // ---------- persistence ----------
  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const data = JSON.parse(raw);
        const base = seed();
        for (const c of COLLECTIONS) if (!Array.isArray(data[c])) data[c] = base[c];
        data.settings = Object.assign({}, base.settings, data.settings || {});
        return data;
      }
    } catch (e) { /* storage blocked or corrupt — fall back to demo data */ }
    return seed();
  }

  let state = load();
  const listeners = new Set();
  let saveTimer = null;
  const history = []; // simple undo stack of snapshots

  function persist() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
    }, 120);
  }
  function emit(change) { persist(); listeners.forEach((fn) => { try { fn(change); } catch (e) { console.error(e); } }); }
  function snapshot() { history.push(JSON.stringify(state)); if (history.length > 30) history.shift(); }

  // ---------- public API ----------
  const Store = {
    STAGES, uid, DAY,
    get state() { return state; },
    subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    all(col) { return state[col] || []; },
    get(col, id) { return (state[col] || []).find((r) => r.id === id) || null; },
    where(col, pred) { return (state[col] || []).filter(pred); },

    add(col, rec, opts = {}) {
      snapshot();
      const r = Object.assign({ id: uid(col.slice(0, 3)), createdAt: new Date().toISOString() }, rec);
      state[col].unshift(r);
      emit({ type: 'add', col, rec: r, silent: opts.silent });
      if (!opts.skipAutomations) Store.runAutomations({ type: col + '_created', rec: r });
      return r;
    },
    update(col, id, patch, opts = {}) {
      const r = Store.get(col, id);
      if (!r) return null;
      snapshot();
      const before = Object.assign({}, r);
      Object.assign(r, patch);
      if (col === 'deals' && patch.stage && patch.stage !== before.stage) {
        r.stageChangedAt = new Date().toISOString();
        state.activities.unshift({ id: uid('a'), type: 'stage', refType: 'deal', refId: id, text: `Moved from ${stageName(before.stage)} to ${stageName(patch.stage)}`, at: r.stageChangedAt, by: 'u_me' });
        emit({ type: 'update', col, rec: r, before });
        if (!opts.skipAutomations) Store.runAutomations({ type: 'deal_stage', rec: r, before });
        return r;
      }
      emit({ type: 'update', col, rec: r, before });
      return r;
    },
    remove(col, id) {
      snapshot();
      state[col] = state[col].filter((r) => r.id !== id);
      emit({ type: 'remove', col, id });
    },
    setSettings(patch) { Object.assign(state.settings, patch); emit({ type: 'settings' }); },
    undo() {
      const prev = history.pop();
      if (!prev) return false;
      state = JSON.parse(prev);
      emit({ type: 'undo' });
      return true;
    },
    canUndo() { return history.length > 0; },
    reset() { snapshot(); state = seed(); emit({ type: 'reset' }); },
    blank() {
      snapshot();
      const s = seed();
      const me = s.team[0];
      state = Object.assign({}, s, { team: [me], companies: [], contacts: [], deals: [], activities: [], tasks: [], projects: [], invoices: [], expenses: [], docs: [], notifications: [] });
      state.settings = Object.assign({}, s.settings, { companyName: 'My Company', apiKey: (state.settings || {}).apiKey || '' });
      emit({ type: 'reset' });
    },
    exportJSON() {
      const copy = JSON.parse(JSON.stringify(state));
      copy.settings.apiKey = ''; // never export the key
      return JSON.stringify(copy, null, 2);
    },
    importJSON(text) {
      const data = JSON.parse(text);
      if (!data || typeof data !== 'object' || !Array.isArray(data.deals)) throw new Error('This file does not look like a Nook workspace.');
      snapshot();
      const base = seed();
      for (const c of COLLECTIONS) if (!Array.isArray(data[c])) data[c] = [];
      data.settings = Object.assign({}, base.settings, data.settings || {}, { apiKey: state.settings.apiKey });
      state = data;
      emit({ type: 'reset' });
    },
    notify(text, opts = {}) {
      state.notifications.unshift({ id: uid('n'), text, at: new Date().toISOString(), read: false, link: opts.link || null, kind: opts.kind || 'info' });
      state.notifications = state.notifications.slice(0, 60);
      emit({ type: 'notify' });
    },

    // ---------- automations engine ----------
    runAutomations(event) {
      const rules = state.automations.filter((a) => a.enabled);
      for (const rule of rules) {
        const t = rule.trigger;
        let match = false;
        if (t.type === 'deal_stage' && event.type === 'deal_stage' && event.rec.stage === t.stage) match = true;
        if (t.type === 'contact_created' && event.type === 'contacts_created') match = true;
        if (t.type === 'deal_created' && event.type === 'deals_created') match = true;
        if (!match) continue;
        rule.runs = (rule.runs || 0) + 1;
        Store.applyActions(rule, event.rec);
      }
    },
    applyActions(rule, rec) {
      const company = rec.companyId ? Store.get('companies', rec.companyId) : null;
      const label = rec.title || rec.name || 'record';
      for (const act of rule.actions) {
        if (act.type === 'create_project') {
          Store.add('projects', { name: (company ? company.name + ' — ' : '') + 'Onboarding', companyId: rec.companyId || null, color: 'sage', status: 'active', due: daysFromNow(30) }, { skipAutomations: true, silent: true });
        } else if (act.type === 'create_task') {
          Store.add('tasks', { title: `${act.title}: ${label}`, status: 'todo', priority: 'medium', due: daysFromNow(2), assigneeId: rec.ownerId || 'u_me', projectId: null, dealId: rec.stage ? rec.id : null }, { skipAutomations: true, silent: true });
        } else if (act.type === 'create_invoice' && rec.value) {
          const n = 1000 + state.invoices.length + 46;
          Store.add('invoices', { number: 'INV-' + n, companyId: rec.companyId, amount: Math.round(rec.value * (act.percent || 100) / 100), status: 'draft', issued: daysFromNow(0), due: daysFromNow(30) }, { skipAutomations: true, silent: true });
        } else if (act.type === 'notify') {
          Store.notify(`${rule.name} — ${label}`, { kind: 'automation' });
        }
      }
      Store.notify(`Automation ran: ${rule.name}`, { kind: 'automation' });
    },
    // Time-based rules (stale deals, overdue invoices) run once per day on load.
    runScheduledAutomations() {
      const today = new Date().toISOString().slice(0, 10);
      if (state.settings.lastScheduledRun === today) return;
      state.settings.lastScheduledRun = today;
      for (const rule of state.automations.filter((a) => a.enabled)) {
        const t = rule.trigger;
        if (t.type === 'deal_stale') {
          const stale = Nook.insights ? Nook.insights.staleDeals(t.days || 14) : [];
          stale.slice(0, 3).forEach((d) => { rule.runs = (rule.runs || 0) + 1; Store.notify(`"${d.title}" has been quiet for ${t.days} days`, { kind: 'automation', link: '#/deals/' + d.id }); });
        }
        if (t.type === 'invoice_overdue') {
          const od = state.invoices.filter((i) => i.status === 'overdue');
          od.forEach((i) => { rule.runs = (rule.runs || 0) + 1; Store.notify(`${i.number} is overdue`, { kind: 'automation', link: '#/finance' }); });
        }
      }
      persist();
    },
  };

  function stageName(id) { const s = STAGES.find((x) => x.id === id); return s ? s.name : id; }
  Store.stageName = stageName;
  Store.daysFromNow = daysFromNow;
  Store.daysAgo = daysAgo;

  // Mark invoices overdue automatically.
  const todayStr = new Date().toISOString().slice(0, 10);
  state.invoices.forEach((i) => { if (i.status === 'sent' && i.due < todayStr) i.status = 'overdue'; });

  window.Nook = window.Nook || {};
  window.Nook.store = Store;
})();
