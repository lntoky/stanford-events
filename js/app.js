if (!sessionStorage.getItem('stanford_logged_in')) {
    window.location.href = 'index.html';
}

const firebaseConfig = {
    apiKey: "AIzaSyC72sGZ4xizT9nm7XQWwItMSgZKIoAb4ek",
    authDomain: "eventmada-e1ba0.firebaseapp.com",
    databaseURL: "https://eventmada-e1ba0-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "eventmada-e1ba0",
    storageBucket: "eventmada-e1ba0.firebasestorage.app",
    messagingSenderId: "393181932704",
    appId: "1:393181932704:web:4e9942325278dba0ec6dc5"
};

let database;
try {
    firebase.initializeApp(firebaseConfig);
    database = firebase.database();
} catch (error) {
    console.error("Erreur Firebase:", error);
}

let invites = [];
let charts = {};
let sessions = [];
let sessionActuelle = null;
let currentView = 'liste';

function genererIdUnique() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
}

document.addEventListener('DOMContentLoaded', function() {
    verifierConnexion();
    chargerSessions();
    initCharts();
    chargerParametres();
    document.getElementById('searchInput').addEventListener('input', afficherInvites);
});

function logout() {
    if (confirm('Voulez-vous vraiment vous déconnecter ?')) {
        sessionStorage.clear();
        window.location.href = 'index.html';
    }
}

function verifierConnexion() {
    if (!database) return;
    database.ref('.info/connected').on('value', (snap) => {
        const badge = document.getElementById('connectionStatus');
        if (snap.val() === true) {
            badge.className = 'connection-badge connected';
            badge.querySelector('.text').textContent = 'Connecté';
        } else {
            badge.className = 'connection-badge';
            badge.querySelector('.text').textContent = 'Déconnecté';
        }
    });
}

function chargerSessions() {
    if (!database) {
        chargerSessionsLocal();
        return;
    }
    
    database.ref('sessions').on('value', (snapshot) => {
        const data = snapshot.val();
        if (data) {
            sessions = Array.isArray(data) ? data : Object.values(data);
        } else {
            sessions = [{
                id: genererIdUnique(),
                nom: 'STANFORD SESSION 1',
                date: new Date().toISOString().split('T')[0],
                description: 'Session principale'
            }];
            database.ref('sessions').set(sessions);
        }
        
        if (!sessionActuelle && sessions.length > 0) {
            sessionActuelle = sessions[0].id;
        }
        
        afficherSelecteurSessions();
        afficherListeSessions();
        chargerInvites();
    });
}

function chargerSessionsLocal() {
    const saved = localStorage.getItem('stanford_sessions');
    if (saved) {
        sessions = JSON.parse(saved);
    } else {
        sessions = [{
            id: genererIdUnique(),
            nom: 'STANFORD SESSION 1',
            date: new Date().toISOString().split('T')[0],
            description: 'Session principale'
        }];
        localStorage.setItem('stanford_sessions', JSON.stringify(sessions));
    }
    
    if (!sessionActuelle && sessions.length > 0) {
        sessionActuelle = sessions[0].id;
    }
    
    afficherSelecteurSessions();
    afficherListeSessions();
    chargerInvites();
}

function afficherSelecteurSessions() {
    const select = document.getElementById('sessionSelect');
    select.innerHTML = '';
    sessions.forEach(session => {
        const option = document.createElement('option');
        option.value = session.id;
        option.textContent = session.nom;
        if (session.id === sessionActuelle) {
            option.selected = true;
        }
        select.appendChild(option);
    });
}

function afficherListeSessions() {
    const liste = document.getElementById('sessionsList');
    if (!liste) return;
    
    let html = '';
    sessions.forEach(session => {
        const nbInvites = invites.filter(i => i.sessionId === session.id).length;
        html += `
            <div class="session-item">
                <div class="session-info">
                    <h4>${session.nom}</h4>
                    <p>📅 ${new Date(session.date).toLocaleDateString('fr-FR')} • ${nbInvites} invité(s)</p>
                </div>
                <div class="session-actions">
                    <button class="btn btn-primary btn-sm" onclick="changerSessionId('${session.id}')">Ouvrir</button>
                    ${sessions.length > 1 ? `<button class="btn btn-danger btn-sm" onclick="supprimerSession('${session.id}')">🗑️</button>` : ''}
                </div>
            </div>
        `;
    });
    liste.innerHTML = html;
}

function changerSession() {
    const select = document.getElementById('sessionSelect');
    sessionActuelle = select.value;
    const session = sessions.find(s => s.id === sessionActuelle);
    if (session) {
        document.getElementById('eventTitle').textContent = session.nom;
    }
    chargerInvites();
}

function changerSessionId(sessionId) {
    sessionActuelle = sessionId;
    document.getElementById('sessionSelect').value = sessionId;
    const session = sessions.find(s => s.id === sessionId);
    if (session) {
        document.getElementById('eventTitle').textContent = session.nom;
    }
    chargerInvites();
    switchTab('invites');
}

function ouvrirModalNouvelleSession() {
    document.getElementById('newSessionName').value = '';
    document.getElementById('newSessionDate').value = new Date().toISOString().split('T')[0];
    document.getElementById('newSessionDesc').value = '';
    document.getElementById('newSessionModal').style.display = 'flex';
}

function creerNouvelleSession() {
    const nom = document.getElementById('newSessionName').value.trim();
    const date = document.getElementById('newSessionDate').value;
    const description = document.getElementById('newSessionDesc').value.trim();
    
    if (!nom) {
        alert("Veuillez entrer un nom pour la session");
        return;
    }
    
    const nouvelleSession = {
        id: genererIdUnique(),
        nom,
        date: date || new Date().toISOString().split('T')[0],
        description
    };

    if (database) {
        database.ref('sessions').transaction((currentSessions) => {
            if (!currentSessions) {
                return [nouvelleSession];
            }
            const sessionsArray = Array.isArray(currentSessions) ? currentSessions : Object.values(currentSessions);
            sessionsArray.push(nouvelleSession);
            return sessionsArray;
        });
    } else {
        sessions.push(nouvelleSession);
        localStorage.setItem('stanford_sessions', JSON.stringify(sessions));
    }
    
    sessionActuelle = nouvelleSession.id;
    document.getElementById('eventTitle').textContent = nom;

    closeModal('newSessionModal');
    showNotification(`Session "${nom}" créée !`, 'success');
}

function supprimerSession(sessionId) {
    if (sessions.length <= 1) {
        alert("Impossible de supprimer la dernière session");
        return;
    }
    
    if (confirm('Supprimer cette session et tous ses invités ?')) {
        if (database) {
            database.ref('sessions').transaction((currentSessions) => {
                if (!currentSessions) return currentSessions;
                const sessionsArray = Array.isArray(currentSessions) ? currentSessions : Object.values(currentSessions);
                return sessionsArray.filter(s => s.id !== sessionId);
            });
            database.ref(`invites/${sessionId}`).remove();
        } else {
            sessions = sessions.filter(s => s.id !== sessionId);
            localStorage.setItem('stanford_sessions', JSON.stringify(sessions));
            localStorage.removeItem(`invites_${sessionId}`);
        }
        
        if (sessionActuelle === sessionId) {
            const remainingSessions = sessions.filter(s => s.id !== sessionId);
            if (remainingSessions.length > 0) {
                sessionActuelle = remainingSessions[0].id;
                document.getElementById('eventTitle').textContent = remainingSessions[0].nom;
            }
        }

        showNotification('Session supprimée', 'success');
    }
}

function chargerInvites() {
    if (!sessionActuelle) return;
    
    if (!database) {
        chargerInvitesLocal();
        return;
    }
    
    database.ref(`invites/${sessionActuelle}`).on('value', (snapshot) => {
        const data = snapshot.val();
        if (data) {
            invites = Object.keys(data).map(key => ({
                ...data[key],
                firebaseKey: key
            }));
        } else {
            invites = [];
        }

        localStorage.setItem(`invites_${sessionActuelle}`, JSON.stringify(invites));

        afficherInvites();
        updateStats();
        updateCharts();
    });
}

function chargerInvitesLocal() {
    const saved = localStorage.getItem(`invites_${sessionActuelle}`);
    if (saved) {
        invites = JSON.parse(saved);
    } else {
        invites = [];
    }
    afficherInvites();
    updateStats();
    updateCharts();
}

function ajouterInviteFirebase(inviteData) {
    if (!database) {
        invites.push(inviteData);
    localStorage.setItem(`invites_${sessionActuelle}`, JSON.stringify(invites));
        afficherInvites();
        updateStats();
        updateCharts();
        return Promise.resolve();
    }

    return database.ref(`invites/${sessionActuelle}`).push(inviteData);
}

function modifierInviteFirebase(inviteId, modifications) {
    if (!database) {
        const invite = invites.find(i => i.id === inviteId);
        if (invite) {
            Object.assign(invite, modifications);
            localStorage.setItem(`invites_${sessionActuelle}`, JSON.stringify(invites));
        }
        return Promise.resolve();
    }

    const invite = invites.find(i => i.id === inviteId);
    if (!invite || !invite.firebaseKey) return Promise.reject('Invité non trouvé');

    return database.ref(`invites/${sessionActuelle}/${invite.firebaseKey}`).update(modifications);
}

function supprimerInviteFirebase(inviteId) {
    if (!database) {
        invites = invites.filter(i => i.id !== inviteId);
        localStorage.setItem(`invites_${sessionActuelle}`, JSON.stringify(invites));
        return Promise.resolve();
    }

    const invite = invites.find(i => i.id === inviteId);
    if (!invite || !invite.firebaseKey) return Promise.reject('Invité non trouvé');

    return database.ref(`invites/${sessionActuelle}/${invite.firebaseKey}`).remove();
}

function afficherInvites() {
    updateStats();
    if (currentView === 'liste') {
        afficherTableau();
    } else {
        afficherKanban();
    }
}

function afficherTableau() {
    const tbody = document.getElementById('tableBody');
    const search = document.getElementById('searchInput').value.toLowerCase();
    
    // const filtres = invites.filter(i => 
    //     i.nom.toLowerCase().includes(search) ||
    //     i.entreprise.toLowerCase().includes(search) ||
    //     (i.fonction && i.fonction.toLowerCase().includes(search))
    // );

    const filtres = invites.filter(i => 
        (i.nom?.toLowerCase() ?? '').includes(search) ||
        (i.entreprise?.toLowerCase() ?? '').includes(search) ||
        (i.fonction?.toLowerCase() ?? '').includes(search)
    );
    
    if (filtres.length === 0) {
        tbody.innerHTML = '<tr><td colspan="11" class="empty">Aucun invité</td></tr>';
        return;
    }
    
    let html = '';
    filtres.forEach(invite => {
        const status = invite.present ? 'present' : (invite.preinscrit ? 'preinscrit' : 'absent');
        const statusText = invite.present ? '✅ Présent' : (invite.preinscrit ? '📝 Pré-inscrit' : '❌ Absent');
        
        html += `
            <tr class="${invite.present ? 'present' : ''}">
                <td>${invite.id.substring(0, 6)}</td>
                <td>${invite.civilite}</td>
                <td><strong>${invite.nom}</strong></td>
                <td>${invite.fonction || '-'}</td>
                <td>${invite.entreprise}</td>
                <td>${invite.email || '-'}</td>
                <td>${invite.telephone || '-'}</td>
                <td>${invite.numeroTable ? 'Table ' + invite.numeroTable : '-'}</td>
                <td><span class="status-badge ${status}">${statusText}</span></td>
                <td>${invite.heureArrivee || '-'}</td>
                <td>
                    <button class="btn btn-success btn-sm" onclick="togglePresence('${invite.id}')" style="font-size:10px;padding:4px 8px;">
                        ${invite.present ? '✓' : '👤'}
                    </button>
                    <button class="btn btn-warning btn-sm" onclick="editGuest('${invite.id}')" style="font-size:10px;padding:4px 8px;">✏️</button>
                    <button class="btn btn-danger btn-sm" onclick="deleteGuest('${invite.id}')" style="font-size:10px;padding:4px 8px;">🗑️</button>
                </td>
            </tr>
        `;
    });
    tbody.innerHTML = html;
}

function afficherKanban() {
    const preinscrits = invites.filter(i => i.preinscrit && !i.present);
    const presents = invites.filter(i => i.present);
    const absents = invites.filter(i => !i.present && !i.preinscrit);
    
    document.getElementById('countPreinscrit').textContent = preinscrits.length;
    document.getElementById('countPresent').textContent = presents.length;
    document.getElementById('countAbsent').textContent = absents.length;
    
    renderKanbanColumn('cardsPreinscrit', preinscrits);
    renderKanbanColumn('cardsPresent', presents);
    renderKanbanColumn('cardsAbsent', absents);
}

function renderKanbanColumn(containerId, liste) {
    const container = document.getElementById(containerId);
    if (liste.length === 0) {
        container.innerHTML = '<div style="text-align:center;color:#999;padding:20px;">Aucun invité</div>';
        return;
    }
    
    let html = '';
    liste.forEach(invite => {
        const initiales = invite.nom.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
        html += `
            <div class="kanban-card" onclick="editGuest('${invite.id}')">
                <div class="kanban-card-header">
                    <div class="kanban-avatar">${initiales}</div>
                    <div class="kanban-card-info">
                        <div class="kanban-card-name">${invite.civilite} ${invite.nom}</div>
                        <div class="kanban-card-title">${invite.fonction || 'Non spécifié'}</div>
                    </div>
                </div>
                <div class="kanban-card-details">
                    📧 ${invite.email || 'N/A'}<br>
                    🏢 ${invite.entreprise}
                    ${invite.numeroTable ? '<br>🪑 Table ' + invite.numeroTable : ''}
                </div>
                <div class="kanban-card-footer">
                    <span>${invite.heureArrivee || ''}</span>
                    <button class="btn btn-success btn-sm" onclick="event.stopPropagation(); togglePresence('${invite.id}')" style="font-size:10px;padding:4px 8px;">
                        ${invite.present ? '✓' : '👤'}
                    </button>
                </div>
            </div>
        `;
    });
    container.innerHTML = html;
}

function switchView(view) {
    currentView = view;
    document.querySelectorAll('.view-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    document.querySelectorAll('.view-content').forEach(content => content.classList.remove('active'));
    document.getElementById(`view-${view}`).classList.add('active');
    afficherInvites();
}

function ouvrirModalAjout() {
    document.getElementById('addModal').style.display = 'flex';
}

function ajouterInvite() {
    const nom = document.getElementById('inputNom').value.trim();
    const entreprise = document.getElementById('inputEntreprise').value.trim();
    
    if (!nom || !entreprise) {
        alert("Veuillez remplir au moins le nom et l'entreprise");
        return;
    }
    
    const nouvelInvite = {
        id: genererIdUnique(),
        sessionId: sessionActuelle,
        civilite: document.getElementById('inputCivilite').value,
        nom: nom.toUpperCase(),
        fonction: document.getElementById('inputFonction').value.trim() || "Non spécifié",
        entreprise,
        email: document.getElementById('inputEmail').value.trim(),
        telephone: document.getElementById('inputTelephone').value.trim(),
        numeroTable: document.getElementById('inputTable').value.trim() ? parseInt(document.getElementById('inputTable').value) : null,
        present: true,
        preinscrit: false,
        heureArrivee: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
        dateArrivee: new Date().toLocaleDateString('fr-FR')
    };
    
    ajouterInviteFirebase(nouvelInvite).then(() => {
    document.getElementById('inputNom').value = '';
    document.getElementById('inputFonction').value = '';
    document.getElementById('inputEntreprise').value = '';
    document.getElementById('inputEmail').value = '';
    document.getElementById('inputTelephone').value = '';
    document.getElementById('inputTable').value = '';
    closeModal('addModal');
    showNotification(`${nouvelInvite.civilite} ${nom} ajouté(e) !`, 'success');
    }).catch(err => {
        console.error(err);
        showNotification('Erreur lors de l\'ajout', 'error');
    });
}

function togglePresence(inviteId) {
    const invite = invites.find(i => i.id === inviteId);
    if (!invite) return;

    const modifications = {
        present: !invite.present
    };

    if (!invite.present) {
        modifications.heureArrivee = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
        modifications.dateArrivee = new Date().toLocaleDateString('fr-FR');
        }

    modifierInviteFirebase(inviteId, modifications);
}

function editGuest(inviteId) {
    const invite = invites.find(i => i.id === inviteId);
    if (invite) {
        document.getElementById('editId').value = inviteId;
        document.getElementById('editCivilite').value = invite.civilite;
        document.getElementById('editNom').value = invite.nom;
        document.getElementById('editFonction').value = invite.fonction;
        document.getElementById('editEntreprise').value = invite.entreprise;
        document.getElementById('editEmail').value = invite.email || '';
        document.getElementById('editTelephone').value = invite.telephone || '';
        document.getElementById('editTable').value = invite.numeroTable || '';
        document.getElementById('editModal').style.display = 'flex';
    }
}

function saveEdit() {
    const inviteId = document.getElementById('editId').value;
    
    const modifications = {
        civilite: document.getElementById('editCivilite').value,
        nom: document.getElementById('editNom').value.toUpperCase(),
        fonction: document.getElementById('editFonction').value,
        entreprise: document.getElementById('editEntreprise').value,
        email: document.getElementById('editEmail').value,
        telephone: document.getElementById('editTelephone').value
    };

        const tableValue = document.getElementById('editTable').value.trim();
    modifications.numeroTable = tableValue ? parseInt(tableValue) : null;
        
    modifierInviteFirebase(inviteId, modifications).then(() => {
        closeModal('editModal');
        showNotification('Invité modifié !', 'success');
    }).catch(err => {
        console.error(err);
        showNotification('Erreur lors de la modification', 'error');
    });
}

function deleteGuest(inviteId) {
    if (confirm('Supprimer cet invité ?')) {
        supprimerInviteFirebase(inviteId).then(() => {
        showNotification('Invité supprimé', 'success');
        }).catch(err => {
            console.error(err);
            showNotification('Erreur lors de la suppression', 'error');
        });
    }
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

function updateStats() {
    const total = invites.length;
    const presents = invites.filter(i => i.present).length;
    const absents = invites.filter(i => !i.present && !i.preinscrit).length;
    const preinscrits = invites.filter(i => i.preinscrit && !i.present).length;
    
    document.getElementById('statTotal').textContent = total;
    document.getElementById('statPresent').textContent = presents;
    document.getElementById('statAbsent').textContent = absents;
    document.getElementById('statPreinscrit').textContent = preinscrits;
}

function initCharts() {
    const ctxPresences = document.getElementById('chartPresences');
    if (ctxPresences) {
        charts.presences = new Chart(ctxPresences, {
            type: 'doughnut',
            data: {
                labels: ['Présents', 'Absents'],
                datasets: [{
                    data: [0, 0],
                    backgroundColor: ['#2ECC71', '#E74C3C'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { position: 'bottom' } }
            }
        });
    }
    
    const ctxArrivees = document.getElementById('chartArrivees');
    if (ctxArrivees) {
        charts.arrivees = new Chart(ctxArrivees, {
            type: 'bar',
            data: {
                labels: [],
                datasets: [{
                    label: 'Arrivées',
                    data: [],
                    backgroundColor: '#178582',
                    borderRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } }
            }
        });
    }
}

function updateCharts() {
    const presents = invites.filter(i => i.present).length;
    const absents = invites.length - presents;
    
    if (charts.presences) {
        charts.presences.data.datasets[0].data = [presents, absents];
        charts.presences.update();
    }
    
    if (charts.arrivees) {
        const arriveesByHeure = {};
        invites.filter(i => i.present && i.heureArrivee).forEach(invite => {
            const heure = invite.heureArrivee.split(':')[0] + 'h';
            arriveesByHeure[heure] = (arriveesByHeure[heure] || 0) + 1;
        });
        
        const heures = Object.keys(arriveesByHeure).sort();
        const counts = heures.map(h => arriveesByHeure[h]);
        
        charts.arrivees.data.labels = heures;
        charts.arrivees.data.datasets[0].data = counts;
        charts.arrivees.update();
    }
}

function importerFichier(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        traiterCSV(e.target.result);
    };
    
    if (file.name.endsWith('.csv')) {
        reader.readAsText(file, 'UTF-8');
    } else {
        showNotification("Format non supporté. Utilisez un fichier CSV.", 'error');
    }
}

function traiterCSV(csvText) {
    const lignes = csvText.split('\n');
    const promesses = [];
    const separateur = csvText.includes(';') ? ';' : ',';
    
    for (let i = 0; i < lignes.length; i++) {
        const ligne = lignes[i].trim();
        if (!ligne || ligne.toLowerCase().includes('civilité')) continue;
        
        const colonnes = ligne.split(separateur).map(c => c.trim().replace(/"/g, ''));
        
        if (colonnes.length >= 4) {
            const invite = {
                id: genererIdUnique(),
                sessionId: sessionActuelle,
                civilite: colonnes[0] || "M.",
                nom: (colonnes[1] || "").toUpperCase(),
                fonction: colonnes[2] || "",
                entreprise: colonnes[3] || "",
                email: colonnes[4] || "",
                telephone: colonnes[5] || "",
                numeroTable: colonnes[6] ? parseInt(colonnes[6]) : null,
                present: false,
                preinscrit: true
            };
            promesses.push(ajouterInviteFirebase(invite));
        }
    }
    
    if (promesses.length > 0) {
        Promise.all(promesses).then(() => {
            showNotification(`${promesses.length} invités importés !`, 'success');
        }).catch(err => {
            console.error(err);
            showNotification('Erreur lors de l\'import', 'error');
        });
    } else {
        showNotification("Aucune donnée valide trouvée.", 'error');
    }
}

function exporterDonnees() {
    if (invites.length === 0) {
        showNotification("Aucun invité à exporter", 'error');
        return;
    }
    
    let csv = "Civilité;Nom;Fonction;Entreprise;Email;Téléphone;Table;Pré-inscrit;Présent;Arrivée;Date\n";
    invites.forEach(invite => {
        csv += `"${invite.civilite}";"${invite.nom}";"${invite.fonction}";"${invite.entreprise}";"${invite.email || ''}";"${invite.telephone || ''}";"${invite.numeroTable || ''}";"${invite.preinscrit ? 'Oui' : 'Non'}";"${invite.present ? 'Oui' : 'Non'}";"${invite.heureArrivee || ''}";"${invite.dateArrivee || ''}"\n`;
    });
    
    const blob = new Blob(["\uFEFF" + csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const eventName = document.getElementById('eventTitle').textContent.replace(/\s+/g, '_');
    link.href = URL.createObjectURL(blob);
    link.download = `presences_${eventName}_${new Date().toISOString().slice(0,10)}.csv`;
    link.click();
    showNotification(`${invites.length} invité(s) exporté(s) !`, 'success');
}

function imprimerBadges() {
    const presents = invites.filter(i => i.present);
    if (presents.length === 0) {
        showNotification("Aucun invité présent", 'error');
        return;
    }
    
    const printWindow = window.open('', '', 'width=800,height=600');
    let html = `<html><head><title>Badges</title><style>
        body { font-family: Arial, sans-serif; }
        .badge { width: 8cm; height: 5cm; border: 2px solid #000; padding: 20px; margin: 10px; display: inline-block; page-break-inside: avoid; }
        .badge h2 { margin: 0; font-size: 24px; }
        .badge p { margin: 5px 0; }
    </style></head><body>`;
    
    presents.forEach(invite => {
        html += `<div class="badge"><h2>${invite.civilite} ${invite.nom}</h2><p><strong>${invite.fonction}</strong></p><p>${invite.entreprise}</p></div>`;
    });
    
    html += `</body></html>`;
    printWindow.document.write(html);
    printWindow.document.close();
    printWindow.print();
    showNotification(`${presents.length} badge(s) imprimé(s)`, 'success');
}

function reinitialiserListe() {
    if (confirm("Effacer toutes les données de cette session ?")) {
        if (database) {
            database.ref(`invites/${sessionActuelle}`).remove().then(() => {
                showNotification("Liste réinitialisée !", 'success');
            });
        } else {
        invites = [];
        localStorage.removeItem(`invites_${sessionActuelle}`);
        afficherInvites();
        updateStats();
        updateCharts();
        showNotification("Liste réinitialisée !", 'success');
    }
}
}

function chargerParametres() {
    const logoUrl = localStorage.getItem('stanford_logoUrl');
    if (logoUrl) {
        document.getElementById('logoCircle').style.backgroundImage = `url('${logoUrl}')`;
        document.getElementById('logoCircle').style.backgroundSize = 'cover';
        document.getElementById('paramLogoUrl').value = logoUrl;
    }
}

function updateEventName() {
    const newName = document.getElementById('paramEventName').value;
    document.getElementById('eventTitle').textContent = newName;
    const session = sessions.find(s => s.id === sessionActuelle);
    if (session) {
        session.nom = newName;
        if (database) {
            database.ref('sessions').set(sessions);
        } else {
            localStorage.setItem('stanford_sessions', JSON.stringify(sessions));
        }
        afficherSelecteurSessions();
        afficherListeSessions();
    }
    showNotification('Nom mis à jour', 'success');
}

function updateLogo() {
    const logoUrl = document.getElementById('paramLogoUrl').value;
    if (logoUrl) {
        document.getElementById('logoCircle').style.backgroundImage = `url('${logoUrl}')`;
        document.getElementById('logoCircle').style.backgroundSize = 'cover';
        localStorage.setItem('stanford_logoUrl', logoUrl);
        showNotification('Logo mis à jour', 'success');
    }
}

function updateColor() {
    const color = document.getElementById('paramColor').value;
    document.documentElement.style.setProperty('--secondary', color);
    localStorage.setItem('stanford_color', color);
    showNotification('Couleur mise à jour', 'success');
}

function switchTab(tabName) {
    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.nav-tab').forEach(btn => btn.classList.remove('active'));
    document.getElementById('tab-' + tabName).classList.add('active');
    event.target.classList.add('active');
}

function showNotification(message, type = 'info') {
    const notif = document.createElement('div');
    notif.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#2ECC71' : type === 'error' ? '#E74C3C' : '#3498DB'};
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        z-index: 9999;
        font-weight: 600;
        font-size: 13px;
    `;
    notif.textContent = message;
    document.body.appendChild(notif);
    setTimeout(() => notif.remove(), 3000);
}

window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
    }
}
