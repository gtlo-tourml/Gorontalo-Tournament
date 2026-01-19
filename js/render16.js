const TIPE_16 = 'bracket_16';

function build16() {
    const container = document.getElementById('bracket16-content');
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const cekAdmin = params.get('role') === 'panitiaM7';
    
    const adminPanel = document.getElementById('admin-only');
    if (adminPanel) {
        // Harus 'flex' agar tombol Biru dan Hijau bisa bersebelahan
        adminPanel.style.setProperty('display', cekAdmin ? 'flex' : 'none', 'important');
    }

    const matchups = [
        {m: 1, p1: "Juara Grup A", p2: "Runner Up Grup E"},
        {m: 2, p1: "Juara Grup E", p2: "Runner Up Grup A"},
        {m: 3, p1: "Juara Grup B", p2: "Runner Up Grup F"},
        {m: 4, p1: "Juara Grup F", p2: "Runner Up Grup B"},
        {m: 5, p1: "Juara Grup C", p2: "Runner Up Grup G"},
        {m: 6, p1: "Juara Grup G", p2: "Runner Up Grup C"},
        {m: 7, p1: "Juara Grup D", p2: "Runner Up Grup H"},
        {m: 8, p1: "Juara Grup H", p2: "Runner Up Grup D"}
    ];

    container.innerHTML = matchups.map(match => `
        <div class="match-box knockout">
            <div class="team-slot" id="slot-r16m${match.m}-1">
                <input type="text" id="name-r16m${match.m}-1" placeholder="${match.p1}" ${!cekAdmin ? 'readonly' : ''}>
                <input type="number" class="score-input" id="score-r16m${match.m}-1" oninput="updateWarna16(${match.m})" ${!cekAdmin ? 'readonly' : ''}>
            </div>
            <div class="team-slot" id="slot-r16m${match.m}-2">
                <input type="text" id="name-r16m${match.m}-2" placeholder="${match.p2}" ${!cekAdmin ? 'readonly' : ''}>
                <input type="number" class="score-input" id="score-r16m${match.m}-2" oninput="updateWarna16(${match.m})" ${!cekAdmin ? 'readonly' : ''}>
            </div>
        </div>
    `).join('');
}

function updateWarna16(m) {
    const s1 = parseInt(document.getElementById(`score-r16m${m}-1`).value);
    const s2 = parseInt(document.getElementById(`score-r16m${m}-2`).value);
    const slot1 = document.getElementById(`slot-r16m${m}-1`);
    const slot2 = document.getElementById(`slot-r16m${m}-2`);

    slot1.classList.remove("winner-bg", "loser-bg");
    slot2.classList.remove("winner-bg", "loser-bg");

    if (!isNaN(s1) && !isNaN(s2)) {
        if (s1 > s2) { slot1.classList.add("winner-bg"); slot2.classList.add("loser-bg"); }
        else if (s2 > s1) { slot2.classList.add("winner-bg"); slot1.classList.add("loser-bg"); }
    }
}

function tarikPemenang() {
    db.ref('fase_grup_32').once('value', (snap) => {
        const data = snap.val();
        if (!data) return alert("Data 32 Besar Kosong!");
        const pemenang = {};
        ['A','B','C','D','E','F','G','H'].forEach(g => {
            let t = [];
            for(let i=1; i<=4; i++) { if(data[`${g}-${i}`]) t.push(data[`${g}-${i}`]); }
            t.sort((a,b) => (b.pts||0) - (a.pts||0));
            pemenang[g] = { j: t[0]?.nama || "", r: t[1]?.nama || "" };
        });

        const map = [
            {id: 1, n1: pemenang['A'].j, n2: pemenang['E'].r},
            {id: 2, n1: pemenang['E'].j, n2: pemenang['A'].r},
            {id: 3, n1: pemenang['B'].j, n2: pemenang['F'].r},
            {id: 4, n1: pemenang['F'].j, n2: pemenang['B'].r},
            {id: 5, n1: pemenang['C'].j, n2: pemenang['G'].r},
            {id: 6, n1: pemenang['G'].j, n2: pemenang['C'].r},
            {id: 7, n1: pemenang['D'].j, n2: pemenang['H'].r},
            {id: 8, n1: pemenang['H'].j, n2: pemenang['D'].r}
        ];

        map.forEach(x => {
            document.getElementById(`name-r16m${x.id}-1`).value = x.n1;
            document.getElementById(`name-r16m${x.id}-2`).value = x.n2;
        });
        alert("Data Berhasil Ditarik!");
    });
}

function simpan16() {
    const data = {};
    for (let i = 1; i <= 8; i++) {
        data[`r16m${i}`] = {
            n1: document.getElementById(`name-r16m${i}-1`).value,
            n2: document.getElementById(`name-r16m${i}-2`).value,
            s1: document.getElementById(`score-r16m${i}-1`).value,
            s2: document.getElementById(`score-r16m${i}-2`).value
        };
    }
    db.ref(TIPE_16).set(data).then(() => alert("Tersimpan!"));
}

function listen16() {
    db.ref(TIPE_16).on('value', (snap) => {
        const val = snap.val();
        if (!val) return;
        Object.keys(val).forEach(key => {
            const m = key.replace('r16m', '');
            if (document.getElementById(`name-${key}-1`)) {
                document.getElementById(`name-${key}-1`).value = val[key].n1 || "";
                document.getElementById(`name-${key}-2`).value = val[key].n2 || "";
                document.getElementById(`score-${key}-1`).value = val[key].s1 || 0;
                document.getElementById(`score-${key}-2`).value = val[key].s2 || 0;
                updateWarna16(m);
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', () => { build16(); listen16(); });