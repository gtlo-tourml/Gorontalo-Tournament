const TIPE_8 = 'bracket_8';

function build8() {
    const params = new URLSearchParams(window.location.search);
    const isAdmin = params.get('role') === 'panitiaM7';
    document.getElementById('admin-only').style.display = isAdmin ? 'flex' : 'none';

    // RENDER SEMUA BABAK
    renderColumn('upper-quarter', 1, 4, 'Quarter Finals', isAdmin, false);
    renderColumn('upper-semi', 5, 6, 'Upper Semifinals', isAdmin, true);
    renderColumn('upper-final', 11, 11, 'Final Upper', isAdmin, true);
    
    renderColumn('lower-round1', 7, 8, 'Lower Round 1', isAdmin, true);
    renderColumn('lower-round2', 9, 10, 'Lower Round 2', isAdmin, true);
    renderColumn('lower-round3', 12, 12, 'Lower Round 3', isAdmin, true);
    renderColumn('lower-final', 13, 13, 'Final Lower', isAdmin, true);
    
    renderColumn('grand-final-slot', 14, 14, 'GRAND FINAL', isAdmin, true);
}

function renderColumn(target, start, end, label, isAdmin, auto) {
    let html = `<div class="column-header">${label}</div>`;
    for (let i = start; i <= end; i++) {
        html += `
        <div class="match-card">
            <div class="match-title">MATCH ${i}</div>
            <div class="team-row" id="slot-r8m${i}-1">
                <input type="text" class="team-name" id="name-r8m${i}-1" placeholder="Team..." ${(auto || !isAdmin)?'readonly':''}>
                <input type="number" class="team-score" id="score-r8m${i}-1" oninput="logicM7(${i})" ${!isAdmin?'readonly':''}>
            </div>
            <div class="team-row" id="slot-r8m${i}-2">
                <input type="text" class="team-name" id="name-r8m${i}-2" placeholder="Team..." ${(auto || !isAdmin)?'readonly':''}>
                <input type="number" class="team-score" id="score-r8m${i}-2" oninput="logicM7(${i})" ${!isAdmin?'readonly':''}>
            </div>
        </div>`;
    }
    document.getElementById(target).innerHTML = html;
}

function logicM7(m) {
    const s1 = parseInt(document.getElementById(`score-r8m${m}-1`).value);
    const s2 = parseInt(document.getElementById(`score-r8m${m}-2`).value);
    const n1 = document.getElementById(`name-r8m${m}-1`).value;
    const n2 = document.getElementById(`name-r8m${m}-2`).value;

    if (isNaN(s1) || isNaN(s2)) return;
    const winner = s1 > s2 ? n1 : n2;
    const loser = s1 > s2 ? n2 : n1;

    // Set Warna
    document.getElementById(`slot-r8m${m}-1`).className = `team-row ${s1 > s2 ? 'winner-bg' : 'loser-bg'}`;
    document.getElementById(`slot-r8m${m}-2`).className = `team-row ${s2 > s1 ? 'winner-bg' : 'loser-bg'}`;

    // ALUR OTOMATIS
    if (m <= 4) { // Quarter
        const targetSemi = m <= 2 ? 5 : 6;
        const targetLower = m <= 2 ? 7 : 8;
        const pos = (m % 2 !== 0) ? 1 : 2;
        document.getElementById(`name-r8m${targetSemi}-${pos}`).value = winner;
        document.getElementById(`name-r8m${targetLower}-${pos}`).value = loser;
    } 
    else if (m === 5 || m === 6) { // Upper Semi
        document.getElementById(`name-r8m11-${m-4}`).value = winner; // Final Upper
        document.getElementById(`name-r8m${m+4}-1`).value = loser; // Lower R2
    }
    else if (m === 7 || m === 8) { // Lower R1
        document.getElementById(`name-r8m${m+2}-2`).value = winner; // Lower R2
    }
    else if (m === 9 || m === 10) { // Lower R2
        document.getElementById(`name-r8m12-${m-8}`).value = winner; // Lower R3
    }
    else if (m === 11) { // Final Upper
        document.getElementById(`name-r8m14-1`).value = winner; // Grand Final
        document.getElementById(`name-r8m13-1`).value = loser; // Final Lower
    }
    else if (m === 12) { // Lower R3
        document.getElementById(`name-r8m13-2`).value = winner; // Final Lower
    }
    else if (m === 13) { // Final Lower
        document.getElementById(`name-r8m14-2`).value = winner; // Grand Final
    }
}

function simpan8() {
    const data = {};
    for (let i = 1; i <= 14; i++) {
        data[`r8m${i}`] = {
            n1: document.getElementById(`name-r8m${i}-1`).value,
            n2: document.getElementById(`name-r8m${i}-2`).value,
            s1: document.getElementById(`score-r8m${i}-1`).value,
            s2: document.getElementById(`score-r8m${i}-2`).value
        };
    }
    db.ref(TIPE_8).set(data).then(() => alert("Bracket M7 Tersimpan!"));
}

function listen8() {
    db.ref(TIPE_8).on('value', snap => {
        const val = snap.val(); if (!val) return;
        Object.keys(val).forEach(key => {
            const m = key.replace('r8m', '');
            document.getElementById(`name-${key}-1`).value = val[key].n1 || "";
            document.getElementById(`name-${key}-2`).value = val[key].n2 || "";
            document.getElementById(`score-${key}-1`).value = val[key].s1 || 0;
            document.getElementById(`score-${key}-2`).value = val[key].s2 || 0;
            logicM7(m);
        });
    });
}

document.addEventListener('DOMContentLoaded', () => { build8(); listen8(); });