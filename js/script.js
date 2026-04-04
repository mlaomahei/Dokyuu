document.addEventListener('DOMContentLoaded', () => {

    // ── section nav ──────────────────────────────────
    const tabs = document.querySelectorAll('.tab');
    const sections = document.querySelectorAll('.section');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const target = tab.dataset.s;
            tabs.forEach(t => t.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));
            tab.classList.add('active');
            document.querySelector(`.section[data-s="${target}"]`)?.classList.add('active');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });


    // ── guestbook ────────────────────────────────────
    const form      = document.getElementById('gb-form');
    const nameIn    = document.getElementById('gb-name-in');
    const msgIn     = document.getElementById('gb-msg-in');
    const entries   = document.getElementById('gb-entries');

    // load saved entries from localStorage
    const saved = JSON.parse(localStorage.getItem('gb-entries') || '[]');
    saved.forEach(e => addEntry(e.name, e.msg, e.ts, false));

    form?.addEventListener('submit', e => {
        e.preventDefault();
        const name = nameIn.value.trim();
        const msg  = msgIn.value.trim();
        if (!name || !msg) return;

        const ts = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
        addEntry(name, msg, ts, true);

        // persist
        const all = JSON.parse(localStorage.getItem('gb-entries') || '[]');
        all.push({ name, msg, ts });
        localStorage.setItem('gb-entries', JSON.stringify(all));

        nameIn.value = '';
        msgIn.value  = '';
    });

    function addEntry(name, msg, ts, prepend) {
        const div = document.createElement('div');
        div.className = 'gb-entry';
        div.innerHTML = `
            <p class="gb-name">${esc(name)} <span class="gb-ts">${esc(ts)}</span></p>
            <p class="gb-msg">${esc(msg)}</p>
        `;
        if (prepend) {
            entries.insertBefore(div, entries.firstChild);
        } else {
            entries.appendChild(div);
        }
    }

    function esc(str) {
        return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
    }

});
