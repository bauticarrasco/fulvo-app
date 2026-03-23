import { initializeApp } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-app.js";
import { getFirestore, doc, getDoc, setDoc } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyDjzyZewaFfuW5ZF_fZg23Ir44pacF5lbo",
    authDomain: "fulvo-acdc8.firebaseapp.com",
    projectId: "fulvo-acdc8",
    storageBucket: "fulvo-acdc8.firebasestorage.app",
    messagingSenderId: "60829399810",
    appId: "1:60829399810:web:2a7d90cb963e7cfee6201b",
    measurementId: "G-46F5HVKPTG"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const ICONS = {
    sun: `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="display:block; margin:auto;"><circle cx="12" cy="12" r="5" fill="#fbbf24"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
    moon: `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="#334155" stroke="none" style="display:block; margin:auto;"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
    trophy: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:0.3rem; vertical-align:text-bottom;"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`,
    mapPin: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:0.3rem; vertical-align:text-bottom;"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
    edit: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/></svg>`,
    delete: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>`,
    userX: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="m17 8 6 6"/><path d="m23 8-6 6"/></svg>`,
    goal: `⚽`
};

document.addEventListener('DOMContentLoaded', () => {
    // UI Elements
    const loginModal = document.getElementById('login-modal');
    const loginForm = document.getElementById('login-form');
    const usernameInput = document.getElementById('username-input');
    const passwordInput = document.getElementById('password-input');
    const loginErrorMsg = document.getElementById('login-error-msg');
    const currentUsernameDisplay = document.getElementById('current-username');
    const logoutBtn = document.getElementById('logout-btn');

    const viewBuilder = document.getElementById('view-builder');
    const viewHistory = document.getElementById('view-history');
    const viewTournament = document.getElementById('view-tournament');
    
    const tabBuilder = document.getElementById('tab-builder');
    const tabHistory = document.getElementById('tab-history');
    const tabTournament = document.getElementById('tab-tournament');

    const form = document.getElementById('player-form');
    const nameInput = document.getElementById('player-name');
    const playersList = document.getElementById('players-list');
    const countBadge = document.getElementById('player-count');
    const generateBtn = document.getElementById('generate-btn');
    const clearBtn = document.getElementById('clear-btn');
    const teamsResult = document.getElementById('teams-result');
    const teamCountSelect = document.getElementById('team-count');
    
    const saveMatchContainer = document.getElementById('save-match-container');
    const openRecordMatchBtn = document.getElementById('open-record-match-btn');
    const startTournamentBtn = document.getElementById('start-tournament-btn');
    
    const matchRecordModal = document.getElementById('match-record-modal');
    const matchTeamsContainer = document.getElementById('match-teams-container');
    const cancelMatchBtn = document.getElementById('cancel-match-btn');
    const saveMatchBtn = document.getElementById('save-match-btn');
    const historyContainer = document.getElementById('history-container');
    const emptyHistory = document.getElementById('empty-history');

    const tournamentBoard = document.getElementById('tournament-board');
    const finishTournamentBtn = document.getElementById('finish-tournament-btn');

    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');

    // Modal elements
    const starsModal = document.getElementById('stars-modal');
    const modalPlayerName = document.getElementById('modal-player-name');
    const cancelModalBtn = document.getElementById('cancel-modal');
    const starBtns = document.querySelectorAll('.star-btn');
    
    // State
    let currentUser = null;
    let players = [];
    let allPlayersDB = [];
    let matchHistory = [];
    let pendingPlayerName = '';
    let currentTeamsSession = null;
    let ongoingMatchRecord = []; 
    let ongoingTournament = null;

    function syncToFirebase() {
        if (!currentUser) return;
        const userRef = doc(db, 'users', currentUser);
        setDoc(userRef, {
            players: players,
            allPlayersDB: allPlayersDB,
            history: matchHistory,
            tournament: ongoingTournament
        }, { merge: true }).catch(err => console.error("Error saving to Firebase", err));
    }

    function saveAllPlayersDB() {
        syncToFirebase();
    }

    function updatePlayerInDB(name, level) {
        const existing = allPlayersDB.find(p => p.name.toLowerCase() === name.toLowerCase());
        if (existing) {
            existing.level = level;
        } else {
            allPlayersDB.push({ name, level });
        }
        saveAllPlayersDB();
    }

    function getPlayerLevelFromDB(name) {
        const existing = allPlayersDB.find(p => p.name.toLowerCase() === name.toLowerCase());
        return existing ? existing.level : null;
    }

    // Theme logic
    const savedTheme = localStorage.getItem('footballTheme');
    themeIcon.innerHTML = ICONS.moon;
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        themeIcon.innerHTML = ICONS.sun;
    }

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        const isDark = document.body.classList.contains('dark-theme');
        themeIcon.innerHTML = isDark ? ICONS.sun : ICONS.moon;
        localStorage.setItem('footballTheme', isDark ? 'dark' : 'light');
    });

    // Check login
    const savedSession = localStorage.getItem('footballActiveUser');
    if (savedSession) {
        loginUser(savedSession);
    } else {
        loginModal.classList.remove('hidden');
    }

    usernameInput.addEventListener('input', () => {
        if (loginErrorMsg) loginErrorMsg.classList.add('hidden');
    });
    passwordInput.addEventListener('input', () => {
        if (loginErrorMsg) loginErrorMsg.classList.add('hidden');
    });

    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const un = usernameInput.value.trim();
        const pw = passwordInput.value.trim();
        
        if (un && pw) {
            if (loginErrorMsg) loginErrorMsg.classList.add('hidden');
            const submitBtn = loginForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Verificando...';
            submitBtn.disabled = true;

            try {
                const userRef = doc(db, 'users', un);
                const userSnap = await getDoc(userRef);
                
                if (userSnap.exists()) {
                    const data = userSnap.data();
                    if (data.password !== pw) {
                        if (loginErrorMsg) {
                            loginErrorMsg.textContent = 'Contraseña incorrecta. Si eres nuev@, elige otro nombre.';
                            loginErrorMsg.classList.remove('hidden');
                        }
                        submitBtn.textContent = originalText;
                        submitBtn.disabled = false;
                        return;
                    }
                } else {
                    await setDoc(userRef, { password: pw });
                }
                
                await loginUser(un);
                loginModal.classList.add('hidden');
                usernameInput.value = '';
                passwordInput.value = '';
            } catch (error) {
                console.error(error);
                if (loginErrorMsg) {
                    loginErrorMsg.textContent = 'Error de Firebase: ' + (error.message || error.code || error.toString());
                    loginErrorMsg.classList.remove('hidden');
                }
            }
            
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    });

    logoutBtn.addEventListener('click', () => {
        currentUser = null;
        players = [];
        matchHistory = [];
        ongoingTournament = null;
        localStorage.removeItem('footballActiveUser');
        loginModal.classList.remove('hidden');
        tabBuilder.click();
        updateUI();
        teamsResult.classList.add('hidden');
        saveMatchContainer.classList.add('hidden');
        tabTournament.classList.add('hidden');
    });

    async function loginUser(username) {
        currentUser = username;
        localStorage.setItem('footballActiveUser', username);
        currentUsernameDisplay.textContent = `Hola, ${username}`;
        
        try {
            const userRef = doc(db, 'users', username);
            const userSnap = await getDoc(userRef);
            
            if (userSnap.exists()) {
                const data = userSnap.data();
                players = data.players || [];
                allPlayersDB = data.allPlayersDB || [];
                matchHistory = data.history || [];
                ongoingTournament = data.tournament || null;

                // Migración de datos viejos de forma segura
                matchHistory = matchHistory.map((m, idx) => {
                    if (!m.id) m.id = 'legacy_' + Date.now().toString() + '_' + idx;
                    if (m.location && typeof m.location === 'string' && m.location.startsWith('🏆 Torneo en ')) {
                        m.location = m.location.replace('🏆 Torneo en ', '');
                    }
                    if (m.teams && Array.isArray(m.teams)) {
                        m.teams = m.teams.map(t => {
                            if (typeof t.score === 'string' && t.score.includes(' Victoria')) {
                                t.score = parseInt(t.score.split(' ')[0]) || 0;
                            }
                            return t;
                        });
                    }
                    return m;
                });
            } else {
                players = [];
                allPlayersDB = [];
                matchHistory = [];
                ongoingTournament = null;
            }
        } catch(e) {
            console.error("Error fetching data:", e);
        }
        
        if (ongoingTournament) {
            tabTournament.classList.remove('hidden');
        } else {
            tabTournament.classList.add('hidden');
        }

        updateUI();
        renderHistory();
        teamsResult.classList.add('hidden');
        saveMatchContainer.classList.add('hidden');
        loginModal.classList.add('hidden');
    }

    function saveData() { syncToFirebase(); }
    
    function saveHistory() { syncToFirebase(); }

    function saveTournament() { syncToFirebase(); }

    // Tabs logic
    function switchTab(viewId, btnId) {
        [viewBuilder, viewHistory, viewTournament].forEach(v => {
            if (v) v.classList.add('hidden');
        });
        [tabBuilder, tabHistory, tabTournament].forEach(b => {
            if (b) b.classList.remove('active');
        });
        
        const v = document.getElementById(viewId);
        const b = document.getElementById(btnId);
        if (v) v.classList.remove('hidden');
        if (b) b.classList.add('active');
    }

    tabBuilder.addEventListener('click', () => switchTab('view-builder', 'tab-builder'));
    tabHistory.addEventListener('click', () => {
        switchTab('view-history', 'tab-history');
        renderHistory();
    });
    tabTournament.addEventListener('click', () => {
        switchTab('view-tournament', 'tab-tournament');
        renderTournament();
    });

    // Add player form
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const inputText = nameInput.value.trim();
        if (inputText) {
            const names = inputText.split('\n')
                .map(n => n.trim().replace(/^[\d\-\.\)\*]+\s*/, ''))
                .filter(n => n);
                
            if (names.length > 1) {
                names.forEach(n => {
                    if (!players.find(p => p.name.toLowerCase() === n.toLowerCase())) {
                        const savedLevel = getPlayerLevelFromDB(n);
                        const lvl = savedLevel !== null ? savedLevel : 3;
                        players.push({
                            id: Date.now().toString() + Math.random().toString(),
                            name: n,
                            level: lvl 
                        });
                        updatePlayerInDB(n, lvl);
                    }
                });
                saveData();
                updateUI();
                nameInput.value = '';
                nameInput.focus();
            } else if (names.length === 1) {
                const n = names[0];
                if (players.find(p => p.name.toLowerCase() === n.toLowerCase())) {
                    alert("Ese jugador ya está en la lista activa.");
                } else {
                    const savedLvl = getPlayerLevelFromDB(n);
                    if (savedLvl !== null) {
                        players.push({
                            id: Date.now().toString() + Math.random().toString(),
                            name: n,
                            level: savedLvl
                        });
                        updatePlayerInDB(n, savedLvl);
                        saveData();
                        updateUI();
                        nameInput.value = '';
                        nameInput.focus();
                    } else {
                        pendingPlayerName = n;
                        modalPlayerName.textContent = n;
                        starsModal.classList.remove('hidden');
                    }
                }
            }
        }
    });

    cancelModalBtn.addEventListener('click', () => {
        starsModal.classList.add('hidden');
        nameInput.focus();
    });

    starBtns.forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            const value = parseInt(btn.dataset.value);
            starBtns.forEach(b => {
                const bVal = parseInt(b.dataset.value);
                b.classList.toggle('hovered', bVal <= value);
            });
        });
        
        btn.addEventListener('mouseleave', () => {
            starBtns.forEach(b => b.classList.remove('hovered'));
        });

        btn.addEventListener('click', () => {
            const level = parseInt(btn.dataset.value);
            
            const player = {
                id: Date.now().toString(),
                name: pendingPlayerName,
                level: level
            };

            players.push(player);
            updatePlayerInDB(pendingPlayerName, level);
            saveData();
            updateUI();
            
            starsModal.classList.add('hidden');
            nameInput.value = '';
            nameInput.focus();
            
            starBtns.forEach(b => b.classList.remove('hovered'));
        });
    });

    generateBtn.addEventListener('click', () => {
        const numTeams = parseInt(teamCountSelect.value);
        if (players.length < numTeams) {
            alert(`Necesitas al menos ${numTeams} jugadores para formar ${numTeams} equipos.`);
            return;
        }
        
        const teams = balanceTeams(players, numTeams);
        currentTeamsSession = teams; 
        renderTeams(teams);
        
        saveMatchContainer.classList.remove('hidden');
        
        if (numTeams >= 3) {
            startTournamentBtn.classList.remove('hidden');
            startTournamentBtn.innerHTML = ICONS.trophy + (numTeams === 3 ? 'Iniciar Triangular' : 'Iniciar Torneo');
            openRecordMatchBtn.classList.add('hidden'); 
        } else {
            startTournamentBtn.classList.add('hidden');
            openRecordMatchBtn.classList.remove('hidden'); 
        }
        
        setTimeout(() => {
            teamsResult.scrollIntoView({ behavior: 'smooth' });
        }, 100);
    });

    clearBtn.addEventListener('click', () => {
        players = [];
        teamsResult.classList.add('hidden');
        saveMatchContainer.classList.add('hidden');
        saveData();
        updateUI();
    });

    function updateUI() {
        countBadge.textContent = players.length;
        generateBtn.disabled = players.length < 2;
        clearBtn.disabled = players.length === 0;

        playersList.innerHTML = '';
        
        if (players.length === 0) {
            playersList.innerHTML = '<li class="empty-state">Aún no hay jugadores añadidos.</li>';
            return;
        }

        players.forEach(player => {
            const li = document.createElement('li');
            
            const infoDiv = document.createElement('div');
            infoDiv.className = 'player-info';
            
            const nameSpan = document.createElement('span');
            nameSpan.className = 'player-name';
            nameSpan.textContent = player.name;
            
            const starsSpan = document.createElement('span');
            starsSpan.className = 'player-stars';
            starsSpan.title = 'Haz clic en una estrella para cambiar el nivel al instante';
            
            for (let i = 1; i <= 5; i++) {
                const star = document.createElement('span');
                star.textContent = i <= player.level ? '★' : '☆';
                star.style.color = i <= player.level ? '#fbbf24' : 'var(--star-inactive)';
                star.style.cursor = 'pointer';
                star.style.display = 'inline-block';
                star.style.transition = 'transform 0.1s';
                
                star.addEventListener('mouseenter', () => star.style.transform = 'scale(1.3)');
                star.addEventListener('mouseleave', () => star.style.transform = 'scale(1)');
                
                star.addEventListener('click', () => {
                    player.level = i;
                    saveData();
                    updateUI();
                });
                starsSpan.appendChild(star);
            }
            
            infoDiv.appendChild(nameSpan);
            infoDiv.appendChild(starsSpan);
            
            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'delete-btn';
            deleteBtn.innerHTML = '✕';
            deleteBtn.title = 'Eliminar';
            deleteBtn.onclick = () => deletePlayer(player.id);
            
            li.appendChild(infoDiv);
            li.appendChild(deleteBtn);
            
            playersList.appendChild(li);
        });
    }

    function deletePlayer(id) {
        players = players.filter(p => p.id !== id);
        saveData();
        updateUI();
        teamsResult.classList.add('hidden');
        saveMatchContainer.classList.add('hidden');
    }

    function balanceTeams(playersList, numTeams) {
        const sorted = [...playersList].sort((a, b) => b.level - a.level);
        const teams = Array.from({ length: numTeams }, (_, idx) => ({
            name: `Equipo ${idx + 1}`,
            players: [],
            score: 0
        }));

        sorted.forEach(player => {
            teams.sort((a, b) => {
                if (a.score !== b.score) return a.score - b.score;
                return a.players.length - b.players.length;
            });
            teams[0].players.push(player);
            teams[0].score += player.level;
        });

        return teams.sort((a, b) => b.score - a.score); 
    }

    function renderTeams(teams) {
        teamsResult.innerHTML = '';
        teamsResult.classList.remove('hidden');

        teams.forEach((teamData, index) => {
            const teamCard = createTeamCard(teamData, index, `team-${index + 1}`);
            teamsResult.appendChild(teamCard);
        });
    }

    function createTeamCard(teamData, index, className) {
        const article = document.createElement('article');
        article.className = `team-card ${className}`;

        const header = document.createElement('div');
        header.className = 'team-header';
        
        const h3Input = document.createElement('input');
        h3Input.type = 'text';
        h3Input.className = 'team-name-input';
        h3Input.value = teamData.name;
        h3Input.title = 'Haz clic para editar el nombre de este equipo';
        
        h3Input.addEventListener('input', (e) => {
            if (currentTeamsSession && currentTeamsSession[index]) {
                currentTeamsSession[index].name = e.target.value.trim() || `Equipo ${index + 1}`;
            }
        });
        
        const stat = document.createElement('p');
        stat.className = 'team-stat';
        stat.textContent = `Jugadores: ${teamData.players.length} | Nivel: ${teamData.score}`;
        
        header.appendChild(h3Input);
        header.appendChild(stat);
        
        const ul = document.createElement('ul');
        ul.className = 'players-list';
        ul.style.maxHeight = 'none';
        ul.style.marginBottom = '0';
        ul.style.border = 'none';
        
        teamData.players.forEach(player => {
            const li = document.createElement('li');
            li.style.borderBottom = 'none';
            li.style.padding = '0.5rem 1rem';
            
            const infoDiv = document.createElement('div');
            infoDiv.className = 'player-info';
            
            const nameSpan = document.createElement('span');
            nameSpan.className = 'player-name';
            nameSpan.textContent = player.name;
            
            const starsSpan = document.createElement('span');
            starsSpan.className = 'player-stars';
            starsSpan.title = 'Haz clic en una estrella para cambiar el nivel al instante';
            
            for (let i = 1; i <= 5; i++) {
                const star = document.createElement('span');
                star.textContent = i <= player.level ? '★' : '☆';
                star.style.color = i <= player.level ? '#fbbf24' : 'var(--star-inactive)';
                star.style.cursor = 'pointer';
                star.style.display = 'inline-block';
                star.style.transition = 'transform 0.1s';
                
                star.addEventListener('mouseenter', () => star.style.transform = 'scale(1.3)');
                star.addEventListener('mouseleave', () => star.style.transform = 'scale(1)');
                
                star.addEventListener('click', () => {
                    player.level = i;
                    saveData();
                    updateUI();
                });
                starsSpan.appendChild(star);
            }
            
            infoDiv.appendChild(nameSpan);
            infoDiv.appendChild(starsSpan);
            
            li.appendChild(infoDiv);
            ul.appendChild(li);
        });

        article.appendChild(header);
        article.appendChild(ul);
        
        return article;
    }

    // Match Record Logic
    openRecordMatchBtn.addEventListener('click', () => {
        if (!currentTeamsSession) return;
        
        const locationInput = document.getElementById('match-location');
        if(locationInput) locationInput.value = '';
        
        ongoingMatchRecord = currentTeamsSession.map((team) => ({
            name: team.name, 
            score: 0,
            players: team.players,
            scorers: []
        }));

        renderMatchRecordModal();
        matchRecordModal.classList.remove('hidden');
    });

    cancelMatchBtn.addEventListener('click', () => {
        matchRecordModal.classList.add('hidden');
    });

    function renderMatchRecordModal() {
        matchTeamsContainer.innerHTML = '';
        
        ongoingMatchRecord.forEach((teamData, teamIdx) => {
            const box = document.createElement('div');
            box.className = 'team-record-box';
            
            box.innerHTML = `
                <h4>${teamData.name}</h4>
                <div class="team-total-score" id="score-display-${teamIdx}">${teamData.score}</div>
                <div style="display:flex; gap:0.5rem; margin-bottom:1rem;">
                    <select id="scorer-select-${teamIdx}" class="select-css" style="flex-grow:1; padding:0.4rem;">
                        ${teamData.players.map(p => `<option value="${p.name}">${p.name}</option>`).join('')}
                    </select>
                    <button id="add-goal-btn-${teamIdx}" class="btn-success" style="width:auto; margin:0; padding:0.4rem 0.8rem;">+1 Gol</button>
                </div>
                <ul id="scorer-list-${teamIdx}" class="scorer-log-list"></ul>
            `;
            
            matchTeamsContainer.appendChild(box);
            
            const btn = document.getElementById(`add-goal-btn-${teamIdx}`);
            const select = document.getElementById(`scorer-select-${teamIdx}`);
            
            btn.addEventListener('click', () => {
                const playerName = select.value;
                teamData.score++;
                teamData.scorers.push(playerName);
                updateTeamRecordUI(teamIdx);
            });
            
            updateTeamRecordUI(teamIdx);
        });
    }

    function updateTeamRecordUI(teamIdx) {
        const teamData = ongoingMatchRecord[teamIdx];
        document.getElementById(`score-display-${teamIdx}`).textContent = teamData.score;
        
        const ul = document.getElementById(`scorer-list-${teamIdx}`);
        ul.innerHTML = '';
        
        const counts = {};
        teamData.scorers.forEach(s => counts[s] = (counts[s] || 0) + 1);
        
        Object.keys(counts).forEach(name => {
            const li = document.createElement('li');
            li.innerHTML = `
                <span>${name}</span>
                <span style="font-weight:bold; color:var(--primary); display:flex; align-items:center;">${counts[name]} ${ICONS.goal}</span>
            `;
            ul.appendChild(li);
        });
    }

    saveMatchBtn.addEventListener('click', () => {
        const locationInput = document.getElementById('match-location');
        const locationVal = locationInput ? locationInput.value.trim() : '';
        
        if (!locationVal) {
            alert('¡Ups! Por favor, ingresa el lugar o cancha donde se jugó este partido antes de guardarlo.');
            if(locationInput) locationInput.focus();
            return;
        }

        const matchData = {
            id: Date.now().toString(),
            date: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
            location: locationVal,
            teams: ongoingMatchRecord.map(t => ({
                name: t.name,
                score: t.score,
                scorers: t.scorers
            }))
        };
        
        matchHistory.unshift(matchData);
        saveHistory();
        
        matchRecordModal.classList.add('hidden');
        tabHistory.click();
    });

    function renderHistory() {
        historyContainer.innerHTML = '';
        if (matchHistory.length === 0) {
            emptyHistory.classList.remove('hidden');
        } else {
            emptyHistory.classList.add('hidden');
            
            matchHistory.forEach(match => {
                const card = document.createElement('div');
                card.className = 'match-card';
                
                let teamsHtml = '';
                if (match.teams && Array.isArray(match.teams)) {
                    match.teams.forEach(t => {
                        const counts = {};
                        if (t.scorers && Array.isArray(t.scorers)) {
                            t.scorers.forEach(s => counts[s] = (counts[s] || 0) + 1);
                        }
                        const scorerStrs = Object.keys(counts).map(name => `${name} (${counts[name]})`);
                        const scorerDisplay = scorerStrs.length > 0 ? `<div style="font-size:0.85rem; color:var(--text-muted); margin-top:0.3rem; display:flex; align-items:center;">${ICONS.goal} <span style="margin-left:0.2rem;">${scorerStrs.join(', ')}</span></div>` : '';
                        
                        const isThisTourney = match.id && String(match.id).startsWith('t_');

                        teamsHtml += `
                            <div class="match-team-row">
                                <div>
                                    <div class="match-team-name">${t.name || 'Equipo'}</div>
                                    ${scorerDisplay}
                                </div>
                                <div class="match-score">${t.score !== undefined ? t.score : 0} ${isThisTourney ? '<span style="font-size:0.8rem; color:var(--text-muted); font-weight: 500;">vics</span>' : ''}</div>
                            </div>
                        `;
                    });
                }

                const isTourney = match.id && String(match.id).startsWith('t_');

                card.innerHTML = `
                    <div style="display:flex; justify-content:space-between; margin-bottom: 1rem; align-items:flex-start;">
                        <div>
                            <div style="font-size:0.9rem; color:var(--primary); font-weight:700; margin-bottom:0.2rem; display:flex; align-items:center;">
                                ${ICONS.mapPin} ${isTourney ? ICONS.trophy + ' Torneo: ' : ''}${match.location || 'Lugar no especificado'}
                            </div>
                            <div class="match-date" style="text-align:left; margin-bottom:0;">${match.date || ''}</div>
                        </div>
                        <div style="display:flex; gap:0.5rem; align-items:center;">
                            <button class="edit-match-btn" data-id="${match.id}" style="background:transparent; color:var(--text-muted); border:none; cursor:pointer; padding:0.2rem; min-width:auto; width:auto; font-size:1.1rem; box-shadow:none; display:flex; align-items:center;" title="Editar">${ICONS.edit}</button>
                            <button class="delete-match-btn" data-id="${match.id}" style="background:transparent; color:var(--danger); border:none; cursor:pointer; padding:0.2rem; min-width:auto; width:auto; font-size:1.1rem; box-shadow:none; display:flex; align-items:center;" title="Borrar">${ICONS.delete}</button>
                        </div>
                    </div>
                    ${teamsHtml}
                `;
                historyContainer.appendChild(card);
                
                const deleteBtn = card.querySelector('.delete-match-btn');
                deleteBtn.addEventListener('click', () => {
                    deletingMatchId = match.id;
                    const delModal = document.getElementById('delete-match-modal');
                    if(delModal) {
                        delModal.classList.remove('hidden');
                    } else {
                        if(confirm('¿Seguro que quieres borrar este registro permanentemente?')) {
                            matchHistory = matchHistory.filter(m => m.id !== match.id);
                            saveHistory();
                            renderHistory();
                        }
                    }
                });

                const editBtn = card.querySelector('.edit-match-btn');
                editBtn.addEventListener('click', () => {
                    openEditMatchModal(match);
                });
            });
        }
    }

    const deleteMatchModal = document.getElementById('delete-match-modal');
    const cancelDeleteMatch = document.getElementById('cancel-delete-match');
    const confirmDeleteMatchBtn = document.getElementById('confirm-delete-match');
    let deletingMatchId = null;

    if(cancelDeleteMatch) {
        cancelDeleteMatch.addEventListener('click', () => {
            if(deleteMatchModal) deleteMatchModal.classList.add('hidden');
        });
    }

    if(confirmDeleteMatchBtn) {
        confirmDeleteMatchBtn.addEventListener('click', () => {
            if (deletingMatchId) {
                matchHistory = matchHistory.filter(m => m.id !== deletingMatchId);
                saveHistory();
                renderHistory();
            }
            if(deleteMatchModal) deleteMatchModal.classList.add('hidden');
        });
    }

    const editMatchModal = document.getElementById('edit-match-modal');
    const editMatchLocation = document.getElementById('edit-match-location');
    const editMatchDate = document.getElementById('edit-match-date');
    const editMatchTeamsContainer = document.getElementById('edit-match-teams-container');
    const cancelEditMatch = document.getElementById('cancel-edit-match');
    const saveEditMatch = document.getElementById('save-edit-match');
    let editingMatchId = null;

    if(cancelEditMatch) {
        cancelEditMatch.addEventListener('click', () => {
            editMatchModal.classList.add('hidden');
        });
    }

    if(saveEditMatch) {
        saveEditMatch.addEventListener('click', () => {
            const matchIndex = matchHistory.findIndex(m => m.id === editingMatchId);
            if (matchIndex === -1) return;
            
            matchHistory[matchIndex].location = editMatchLocation.value;
            matchHistory[matchIndex].date = editMatchDate.value;
            
            const scoreInputs = editMatchTeamsContainer.querySelectorAll('.edit-team-score');
            scoreInputs.forEach((input, idx) => {
                if (matchHistory[matchIndex].teams[idx]) {
                    matchHistory[matchIndex].teams[idx].score = parseInt(input.value) || 0;
                }
            });
            
            saveHistory();
            renderHistory();
            editMatchModal.classList.add('hidden');
        });
    }

    function openEditMatchModal(match) {
        if(!editMatchModal) return;
        editingMatchId = match.id;
        editMatchLocation.value = match.location || '';
        editMatchDate.value = match.date || '';
        
        editMatchTeamsContainer.innerHTML = '';
        match.teams.forEach((t, idx) => {
            const grp = document.createElement('div');
            grp.className = 'input-group';
            grp.style.textAlign = 'left';
            grp.style.marginBottom = '0.8rem';
            
            grp.innerHTML = `
                <label style="font-size:0.8rem;">Puntaje/Victorias: ${t.name}</label>
                <input type="number" class="edit-team-score" value="${t.score}" autocomplete="off" style="padding:0.4rem; font-size:0.9rem;">
            `;
            editMatchTeamsContainer.appendChild(grp);
        });
        
        editMatchModal.classList.remove('hidden');
    }

    // Tournament Logic
    startTournamentBtn.addEventListener('click', () => {
        if (!currentTeamsSession || currentTeamsSession.length < 3) return;
        
        ongoingTournament = currentTeamsSession.map(t => ({
            name: t.name,
            wins: 0
        }));
        saveTournament();
        
        tabTournament.classList.remove('hidden');
        tabTournament.click();
    });

    function renderTournament() {
        if (!ongoingTournament) return;
        
        ongoingTournament.sort((a, b) => b.wins - a.wins);
        
        tournamentBoard.innerHTML = '';
        ongoingTournament.forEach((team, index) => {
            const row = document.createElement('div');
            row.className = 'tournament-row';
            
            row.innerHTML = `
                <div class="tournament-team-info">
                    <span class="tournament-rank">${index + 1}°</span>
                    <span class="tournament-team-name">${team.name}</span>
                </div>
                <div class="tournament-score-box">
                    <span class="tournament-wins">${team.wins} <span style="font-size:1rem; font-weight:600; color:var(--text-muted);">vics</span></span>
                    <button class="btn-success add-win-btn" style="width:auto; margin:0; padding:0.4rem 0.8rem;">+1 Victoria</button>
                    ${team.wins > 0 ? `<button class="btn-danger rm-win-btn" style="width:auto; margin:0; padding:0.4rem 0.8rem; border:none;" title="Quitar victoria">-</button>` : ''}
                </div>
            `;
            
            const addBtn = row.querySelector('.add-win-btn');
            addBtn.addEventListener('click', () => {
                team.wins += 1;
                saveTournament();
                renderTournament(); 
            });

            const rmBtn = row.querySelector('.rm-win-btn');
            if (rmBtn) {
                rmBtn.addEventListener('click', () => {
                    team.wins = Math.max(0, team.wins - 1);
                    saveTournament();
                    renderTournament(); 
                });
            }
            
            tournamentBoard.appendChild(row);
        });
    }

    const finishTournamentModal = document.getElementById('finish-tournament-modal');
    const tournamentLocationInput = document.getElementById('tournament-location');
    const cancelFinishTournamentBtn = document.getElementById('cancel-finish-tournament');
    const confirmFinishTournamentBtn = document.getElementById('confirm-finish-tournament');

    finishTournamentBtn.addEventListener('click', () => {
        if (!ongoingTournament) return;
        tournamentLocationInput.value = '';
        finishTournamentModal.classList.remove('hidden');
        tournamentLocationInput.focus();
    });

    cancelFinishTournamentBtn.addEventListener('click', () => {
        finishTournamentModal.classList.add('hidden');
    });

    confirmFinishTournamentBtn.addEventListener('click', () => {
        if (!ongoingTournament) return;
        
        const locationVal = tournamentLocationInput.value.trim() || 'Lugar no especificado';

        const matchData = {
            id: 't_' + Date.now().toString(),
            date: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
            location: locationVal,
            teams: ongoingTournament.map(t => ({
                name: t.name,
                score: parseInt(t.wins) || 0,
                scorers: []
            }))
        };
        
        matchHistory.unshift(matchData);
        saveHistory();
        
        ongoingTournament = null;
        saveTournament();
        
        finishTournamentModal.classList.add('hidden');
        tabTournament.classList.add('hidden');
        tabHistory.click();
    });
});
