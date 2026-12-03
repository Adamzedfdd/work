/* Nook Travel (artifact) — keeps each person's workspace in their own private db document. */
(function () {
  const S = Nook.store, U = Nook.ui;
  let ref = null, ready = false, touched = false, writing = false, pending = false, timer = null;

  S.onSave = () => {
    if (!ready) { touched = true; return; }
    clearTimeout(timer);
    timer = setTimeout(flush, 1200);
  };

  async function flush() {
    if (!ref) return;
    if (writing) { pending = true; return; }
    writing = true;
    try {
      const json = JSON.stringify(S.state);
      if (json.length > 250000) { U.toast('Your workspace is too large to sync. Export a backup in Settings.', { kind: 'bad' }); return; }
      await ref.set({ json, savedAt: new Date().toISOString() });
    } catch (e) {
      if (e && e.code === 'invalid_argument') { ref = null; }
      else if (e && e.code === 'quota_exceeded') U.toast('Storage is full, so changes are saved only in this browser.', { kind: 'bad' });
    } finally {
      writing = false;
      if (pending) { pending = false; flush(); }
    }
  }

  async function start() {
    if (!window.claude || typeof window.claude.use !== 'function') return;
    const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]).catch(() => [null, null]);
    if (!db || !user) return;
    const id = await user.id().catch(() => null);
    if (!id) return;
    const r = db.doc('data/users/' + id + '/workspace');
    let snap = null;
    try { snap = await r.get(); } catch (e) { return; }
    ref = r;
    const data = snap.exists ? snap.data() : null;
    if (data && typeof data.json === 'string' && !touched) {
      try { S.hydrate(JSON.parse(data.json)); } catch (e) { /* corrupt: keep local copy */ }
      ready = true;
    } else {
      ready = true;
      flush();
    }
    const tag = document.getElementById('sync-note');
    if (tag) tag.textContent = 'Saved to your Claude account, private to you.';
  }
  start();
  Nook.sync = { get on() { return !!ref; } };
})();
