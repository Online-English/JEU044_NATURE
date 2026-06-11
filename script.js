// =========================================================================
// --- BASE DE DONNÉES CLIMATIQUE & NATURE (140 Mots sur 7 Niveaux) ---
// =========================================================================
const natureData = [
    // NIVEAU 1 : Les Éléments de la Nature & Paysages (20 mots)
    { en: "Sun", fr: "Soleil", emoji: "☀️", level: 1 },
    { en: "Moon", fr: "Lune", emoji: "🌙", level: 1 },
    { en: "Star", fr: "Étoile", emoji: "⭐", level: 1 },
    { en: "Sky", fr: "Ciel", emoji: "🌌", level: 1 },
    { en: "Earth", fr: "Terre / Planète", emoji: "🌍", level: 1 },
    { en: "Water", fr: "Eau", emoji: "💧", level: 1 },
    { en: "Fire", fr: "Feu", emoji: "🔥", level: 1 },
    { en: "Wind", fr: "Vent", emoji: "💨", level: 1 },
    { en: "Mountain", fr: "Montagne", emoji: "⛰️", level: 1 },
    { en: "River", fr: "Rivière", emoji: "🏞️", level: 1 },
    { en: "Lake", fr: "Lac", emoji: "🏞️", level: 1 },
    { en: "Sea", fr: "Mer", emoji: "🌊", level: 1 },
    { en: "Forest", fr: "Forêt", emoji: "🌲", level: 1 },
    { en: "Tree", fr: "Arbre", emoji: "🌳", level: 1 },
    { en: "Flower", fr: "Fleur", emoji: "🌸", level: 1 },
    { en: "Grass", fr: "Herbe", emoji: "🌱", level: 1 },
    { en: "Byway", fr: "Sentier / Chemin", emoji: "🚶", level: 1 },
    { en: "Stone", fr: "Pierre", emoji: "🪨", level: 1 },
    { en: "Sand", fr: "Sable", emoji: "🏜️", level: 1 },
    { en: "Cave", fr: "Grotte / Caverne", emoji: "🕳️", level: 1 },

    // NIVEAU 2 : Les Animaux Sauvages & Habitats (20 mots)
    { en: "Animal", fr: "Animal", emoji: "🐾", level: 2 },
    { en: "Bird", fr: "Oiseau", emoji: "🦅", level: 2 },
    { en: "Fish", fr: "Poisson", emoji: "🐟", level: 2 },
    { en: "Insect", fr: "Insecte", emoji: "🪲", level: 2 },
    { en: "Bear", fr: "Ours", emoji: "🐻", level: 2 },
    { en: "Wolf", fr: "Loup", emoji: "🐺", level: 2 },
    { en: "Deer", fr: "Cerf / Biche", emoji: "🦌", level: 2 },
    { en: "Fox", fr: "Renard", emoji: "🦊", level: 2 },
    { en: "Eagle", fr: "Aigle", emoji: "🦅", level: 2 },
    { en: "Snake", fr: "Serpent", emoji: "🐍", level: 2 },
    { en: "Wildlife", fr: "Faune sauvage", emoji: "🦌", level: 2 },
    { en: "Habitat", fr: "Habitat", emoji: "🏠", level: 2 },
    { en: "Nest", fr: "Nid", emoji: "🪺", level: 2 },
    { en: "Den", fr: "Tanière / Repaire", emoji: "🦊", level: 2 },
    { en: "Burrow", fr: "Terrier", emoji: "🕳️", level: 2 },
    { en: "Pack", fr: "Meute", emoji: "👥", level: 2 },
    { en: "Prey", fr: "Proie", emoji: "🪤", level: 2 },
    { en: "Predator", fr: "Prédateur", emoji: "⚔️", level: 2 },
    { en: "Migration", fr: "Migration", emoji: "🌍", level: 2 },
    { en: "Fur", fr: "Fourrure / Pelage", emoji: "🧥", level: 2 },

    // NIVEAU 3 : Botanique, Arbres & Végétation (20 mots)
    { en: "Plant", fr: "Plante", emoji: "🌱", level: 3 },
    { en: "Leaf", fr: "Feuille", emoji: "🍃", level: 3 },
    { en: "Root", fr: "Racine", emoji: "🪵", level: 3 },
    { en: "Seed", fr: "Graine", emoji: "🌰", level: 3 },
    { en: "Branch", fr: "Branche", emoji: "🌿", level: 3 },
    { en: "Bark", fr: "Écorce", emoji: "🪵", level: 3 },
    { en: "Trunk", fr: "Tronc", emoji: "🪵", level: 3 },
    { en: "Moss", fr: "Mousse", emoji: "🌱", level: 3 },
    { en: "Fern", fr: "Fougère", emoji: "🌿", level: 3 },
    { en: "Mushroom", fr: "Champignon", emoji: "🍄", level: 3 },
    { en: "Sprout", fr: "Jeune pousse", emoji: "🌱", level: 3 },
    { en: "Blossom", fr: "Éclosion / Fleurir", emoji: "🌸", level: 3 },
    { en: "Canopy", fr: "Canopée", emoji: "🌳", level: 3 },
    { en: "Flora", fr: "Flore", emoji: "🌿", level: 3 },
    { en: "Vegetation", fr: "Végétation", emoji: "🌴", level: 3 },
    { en: "Soil", fr: "Sol / Terre", emoji: "🟫", level: 3 },
    { en: "Sap", fr: "Sève", emoji: "💧", level: 3 },
    { en: "Thorn", fr: "Épine", emoji: "🌵", level: 3 },
    { en: "Weed", fr: "Mauvaise herbe", emoji: "🌱", level: 3 },
    { en: "Shrub", fr: "Arbuste / Buisson", emoji: "🌳", level: 3 },

    // NIVEAU 4 : Les Phénomènes Naturels & Saisons (20 mots)
    { en: "Rain", fr: "Pluie", emoji: "🌧️", level: 4 },
    { en: "Snow", fr: "Neige", emoji: "❄️", level: 4 },
    { en: "Storm", fr: "Tempête / Orage", emoji: "🌩️", level: 4 },
    { en: "Lightning", fr: "Éclair / Foudre", emoji: "⚡", level: 4 },
    { en: "Thunder", fr: "Tonnerre", emoji: "🔊", level: 4 },
    { en: "Cloud", fr: "Nuage", emoji: "☁️", level: 4 },
    { en: "Fog", fr: "Brouillard", emoji: "🌫️", level: 4 },
    { en: "Rainbow", fr: "Arc-en-ciel", emoji: "🌈", level: 4 },
    { en: "Season", fr: "Saison", emoji: "📅", level: 4 },
    { en: "Spring", fr: "Printemps", emoji: "🌅", level: 4 },
    { en: "Summer", fr: "Été", emoji: "☀️", level: 4 },
    { en: "Autumn", fr: "Automne", emoji: "🍂", level: 4 },
    { en: "Winter", fr: "Hiver", emoji: "❄️", level: 4 },
    { en: "Climate", fr: "Climat", emoji: "🌍", level: 4 },
    { en: "Temperature", fr: "Température", emoji: "🌡️", level: 4 },
    { en: "Breeze", fr: "Brise / Vent léger", emoji: "🍃", level: 4 },
    { en: "Flood", fr: "Inondation", emoji: "🌊", level: 4 },
    { en: "Frost", fr: "Givre / Gelée", emoji: "❄️", level: 4 },
    { en: "Dew", fr: "Rosée", emoji: "💧", level: 4 },
    { en: "Wave", fr: "Vague / Onde", emoji: "🌊", level: 4 },

    // NIVEAU 5 : Géologie, Roches & Minéraux (20 mots)
    { en: "Geology", fr: "Géologie", emoji: "🔬", level: 5 },
    { en: "Mineral", fr: "Minéral", emoji: "💎", level: 5 },
    { en: "Crystal", fr: "Cristal", emoji: "💎", level: 5 },
    { en: "Diamond", fr: "Diamant", emoji: "💎", level: 5 },
    { en: "Volcano", fr: "Volcan", emoji: "🌋", level: 5 },
    { en: "Lava", fr: "Lave", emoji: "🔥", level: 5 },
    { en: "Earthquake", fr: "Séisme / Tremblement de terre", emoji: "💥", level: 5 },
    { en: "Canyon", fr: "Canyon", emoji: "🏞️", level: 5 },
    { en: "Glacier", fr: "Glacier", emoji: "🏔️", level: 5 },
    { en: "Cliff", fr: "Falaise", emoji: "⛰️", level: 5 },
    { en: "Valley", fr: "Vallée", emoji: "🏞️", level: 5 },
    { en: "Desert", fr: "Désert", emoji: "🏜️", level: 5 },
    { en: "Island", fr: "Île", emoji: "🏝️", level: 5 },
    { en: "Coast", fr: "Côte / Littoral", emoji: "🏖️", level: 5 },
    { en: "Continent", fr: "Continent", emoji: "🌍", level: 5 },
    { en: "Erosion", fr: "Érosion", emoji: "📐", level: 5 },
    { en: "Sediment", fr: "Sédiment", emoji: "🟫", level: 5 },
    { en: "Fossil", fr: "Fossile", emoji: "🦴", level: 5 },
    { en: "Quartz", fr: "Quartz", emoji: "💎", level: 5 },
    { en: "Magma", fr: "Magma", emoji: "🔥", level: 5 },

    // NIVEAU 6 : Écosystèmes & Biologie Marine (20 mots)
    { en: "Ecosystem", fr: "Écosystème", emoji: "🌐", level: 6 },
    { en: "Biodiversity", fr: "Biodiversité", emoji: "🌳", level: 6 },
    { en: "Atmosphere", fr: "Atmosphère", emoji: "🌍", level: 6 },
    { en: "Biosphere", fr: "Biosphère", emoji: "🌍", level: 6 },
    { en: "Coral reef", fr: "Récif corallien", emoji: "🪸", level: 6 },
    { en: "Whale", fr: "Baleine", emoji: "🐋", level: 6 },
    { en: "Shark", fr: "Requin", emoji: "🦈", level: 6 },
    { en: "Dolphin", fr: "Dauphin", emoji: "🐬", level: 7 },
    { en: "Seaweed", fr: "Algue", emoji: "🌿", level: 6 },
    { en: "Tide", fr: "Marée", emoji: "🌊", level: 6 },
    { en: "Current", fr: "Courant marin", emoji: "🔄", level: 6 },
    { en: "Swamp", fr: "Marécage", emoji: "🐊", level: 6 },
    { en: "Oasis", fr: "Oasis", emoji: "🏝️", level: 6 },
    { en: "Adaptation", fr: "Adaptation", emoji: "🔄", level: 6 },
    { en: "Evolution", fr: "Évolution", emoji: "🧬", level: 6 },
    { en: "Organism", fr: "Organisme", emoji: "🧫", level: 6 },
    { en: "Species", fr: "Espèce", emoji: "🧬", level: 6 },
    { en: "Plankton", fr: "Plancton", emoji: "🧫", level: 6 },
    { en: "Shell", fr: "Coquillage", emoji: "🐚", level: 6 },
    { en: "Coastline", fr: "Littoral / Trait de côte", emoji: "🗺️", level: 6 },

    // NIVEAU 7 : Conservation, Survie & Exploration (20 mots)
    { en: "Conservation", fr: "Conservation / Protection", emoji: "🛡️", level: 7 },
    { en: "Pollution", fr: "Pollution", emoji: "🏭", level: 7 },
    { en: "Global warming", fr: "Réchauffement climatique", emoji: "📈", level: 7 },
    { en: "Deforestation", fr: "Déforestation", emoji: "🪚", level: 7 },
    { en: "Renewable", fr: "Renouvelable", emoji: "🔄", level: 7 },
    { en: "Extinction", fr: "Extinction", emoji: "💀", level: 7 },
    { en: "Survival", fr: "Survie", emoji: "⛺", level: 7 },
    { en: "Wilderness", fr: "Nature sauvage / Zone vierge", emoji: "🏔️", level: 7 },
    { en: "Explorer", fr: "Explorateur", emoji: "🧑‍🚀", level: 7 },
    { en: "Compass", fr: "Boussole", emoji: "🧭", level: 7 },
    { en: "Trail", fr: "Sentier de randonnée", emoji: "🥾", level: 7 },
    { en: "Shelter", fr: "Abri / Refuge", emoji: "⛺", level: 7 },
    { en: "Campfire", fr: "Feu de camp", emoji: "🔥", level: 7 },
    { en: "Environment", fr: "Environnement", emoji: "🌍", level: 7 },
    { en: "Eco-friendly", fr: "Écoresponsable", emoji: "🌱", level: 7 },
    { en: "Biodegradable", fr: "Biodégradable", emoji: "🍂", level: 7 },
    { en: "Footprint", fr: "Empreinte écologique", emoji: "👣", level: 7 },
    { en: "Protection", fr: "Protection de l'environnement", emoji: "🛡️", level: 7 },
    { en: "Reserve", fr: "Réserve naturelle", emoji: "🏕️", level: 7 },
    { en: "Sustainability", fr: "Durabilité", emoji: "⏳", level: 7 }
];

// --- ÉTATS GÉNÉRAUX & STATISTIQUES ---
let currentStreak = 0, maxStreak = 0, totalPoints = 0;
let highScores = { quiz: 0, speak: 0, timeattack: 0 };
let favoriteComponents = [];
let errorHistory = []; 
let unlockedBadges = []; 
let audioSpeed = 1.0;
let filterOnlyFavs = false;
let searchDirection = 'EN_FR';
let globalAudioCtx = null; 
let selectedVocabularyLevel = 1; 

// --- CONFIGURATION DES BADGES VECTORIELS ---
const badgesDatabase = [
    { id: "first_perfect", title: "Écosystème Pur ! 🎯", desc: "Un perfect de 10/10 en Audit Écologique. Zéro perturbation sémantique.", icon: "🍃", color: "bg-amber-500 shadow-[0_4px_10px_rgba(245,158,11,0.4)]" },
    { id: "streak_15", title: "Gardien de Gaïa ! 🔥", desc: "Série mythique de 15 analyses validées d'affilée sans pli climatique.", icon: "🔥", color: "bg-red-500 shadow-[0_4px_10px_rgba(239,68,68,0.4)]" },
    { id: "time_20", title: "Éco-Hacker Cadencé 🕒", desc: "20 noeuds structurels stabilisés en mode Crise Environnementale !", icon: "🚀", color: "bg-cyan-500 shadow-[0_4px_10px_rgba(0,243,255,0.4)]" },
    { id: "polyglotte", title: "Maître du Bio-Dôme 🦾", desc: "Tu as ouvert l'accès complet aux protocoles de l'espace sauvage de niveau 7.", icon: "🔑", color: "bg-purple-500 shadow-[0_4px_10px_rgba(168,85,247,0.4)]" }
];

function getNextExerciseWord() {
    const currentLevelWords = natureData.filter(f => f.level === parseInt(selectedVocabularyLevel));
    const currentLevelErrors = errorHistory.filter(err => err.level === parseInt(selectedVocabularyLevel));
    if (currentLevelErrors.length > 0 && Math.random() < 0.35) {
        return currentLevelErrors[Math.floor(Math.random() * currentLevelErrors.length)];
    }
    return currentLevelWords[Math.floor(Math.random() * currentLevelWords.length)];
}

function checkAndUnlockBadge(badgeId) {
    if (!unlockedBadges.includes(badgeId)) {
        unlockedBadges.push(badgeId);
        localStorage.setItem('oe_unlocked_badges_nat', JSON.stringify(unlockedBadges));
        triggerConfetti();
        if(typeof renderBadgesUI === 'function') renderBadgesUI();
    }
}

// --- GESTION INTERACTIVE DU DARK MODE ---
function toggleDarkMode() {
    const html = document.documentElement;
    const icon = document.getElementById('theme-icon');
    if (html.classList.contains('dark')) {
        html.classList.remove('dark');
        if (icon) icon.className = "fa-solid fa-leaf text-brandOrange";
    } else {
        html.classList.add('dark');
        if (icon) icon.className = "fa-solid fa-leaf text-brandGreen";
    }
}

// --- MODULE AUDIO SYNC ---
let preferredVoice = null;
function initVoices() {
    if (!('speechSynthesis' in window)) return;
    const voices = window.speechSynthesis.getVoices();
    if (voices.length === 0) return;
    let bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en') && (voice.name.includes('Google') || voice.name.includes('Natural') || voice.name.includes('Neural') || voice.name.includes('Premium')));
    if (!bestVoice) bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en') && !voice.name.includes('Desktop'));
    if (!bestVoice) bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en'));
    if (bestVoice) preferredVoice = bestVoice;
}
if ('speechSynthesis' in window) {
    if (window.speechSynthesis.onvoiceschanged !== undefined) window.speechSynthesis.onvoiceschanged = initVoices;
    initVoices();
}

function setAudioSpeed(speed) {
    audioSpeed = speed;
    const btnNormal = document.getElementById('speed-normal');
    const btnSlow = document.getElementById('speed-slow');
    if (btnNormal && btnSlow) {
        if (speed === 1.0) {
            btnNormal.className = "px-3 py-1.5 bg-brandBlue text-white rounded-lg font-black shadow-sm border border-brandGreen";
            btnSlow.className = "px-3 py-1.5 bg-gray-900 text-gray-300 rounded-lg flex items-center gap-1 hover:bg-gray-800 font-bold border border-white/10";
        } else {
            btnNormal.className = "px-3 py-1.5 bg-gray-900 text-gray-300 rounded-lg font-bold hover:bg-gray-800 border border-white/10";
            btnSlow.className = "px-3 py-1.5 bg-brandBlue text-white rounded-lg flex items-center gap-1 font-black shadow-sm border border-brandGreen";
        }
    }
}

function playAudio(text) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        utterance.rate = audioSpeed;
        if (!preferredVoice) initVoices();
        if (preferredVoice) utterance.voice = preferredVoice;
        window.speechSynthesis.speak(utterance);
    } else {
        const encodedText = encodeURIComponent(text.toLowerCase());
        const audioUrl = `https://translate.google.com/translate_tts?ie=UTF-8&tl=en&client=tw-ob&q=${encodedText}`;
        const audio = new Audio(audioUrl);
        audio.playbackRate = audioSpeed;
        audio.play().catch(e => console.log("Audio failure:", e));
    }
}

function playSoundEffect(type) {
    if (!window.AudioContext && !window.webkitAudioContext) return;
    if (!globalAudioCtx) globalAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (globalAudioCtx.state === 'suspended') globalAudioCtx.resume();
    const osc = globalAudioCtx.createOscillator();
    const gain = globalAudioCtx.createGain();
    osc.connect(gain); gain.connect(globalAudioCtx.destination);
    if (type === 'success') {
        osc.frequency.setValueAtTime(587.33, globalAudioCtx.currentTime); 
        osc.frequency.setValueAtTime(880.00, globalAudioCtx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.08, globalAudioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, globalAudioCtx.currentTime + 0.3);
        osc.start(); osc.stop(globalAudioCtx.currentTime + 0.3);
    } else if (type === 'fail') {
        osc.frequency.setValueAtTime(220.00, globalAudioCtx.currentTime);
        osc.frequency.setValueAtTime(130.81, globalAudioCtx.currentTime + 0.12);
        gain.gain.setValueAtTime(0.12, globalAudioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, globalAudioCtx.currentTime + 0.4);
        osc.start(); osc.stop(globalAudioCtx.currentTime + 0.4);
    }
}

function triggerConfetti() {
    for (let i = 0; i < 40; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.backgroundColor = ['#FF0055', '#00FF66', '#6C5CE7', '#FFD166'][Math.floor(Math.random() * 4)];
        confetti.style.transform = `scale(${Math.random() * 0.8 + 0.5})`;
        confetti.style.animationDelay = Math.random() * 1.2 + 's';
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 4000);
    }
}

// --- REGISTRE DES DISSONANCES BIOLOGIQUES ---
function registerError(compObj) {
    if (!errorHistory.some(f => f.en === compObj.en)) {
        errorHistory.push(compObj);
        localStorage.setItem('oe_error_history_nat', JSON.stringify(errorHistory));
    }
}
function removeError(englishName) {
    errorHistory = errorHistory.filter(f => f.en !== englishName);
    localStorage.setItem('oe_error_history_nat', JSON.stringify(errorHistory));
}

function getUserPlayerLevel() {
    return Math.floor(totalPoints / 150) + 1;
}

// --- SYSTÈME DE TITRES DE LA BRIGADE ---
function updateLevelAndTitle() {
    const pLevel = getUserPlayerLevel();
    const levelEl = document.getElementById('user-level');
    const titleEl = document.getElementById('user-title');
    if (levelEl) levelEl.innerText = pLevel;

    let title = "Naturaliste en Herbe 🌿";
    if (pLevel >= 3) title = "Cadet de l'Éco-Garde 🏕️";
    if (pLevel >= 6) title = "Botaniste de Trame Analytique 🔬";
    if (pLevel >= 5) checkAndUnlockBadge("polyglotte"); 
    if (pLevel >= 9) title = "Ingénieur de la Biosphère Senior 🚀";
    if (pLevel >= 12) title = "Contrôleur Éco-Systémique Global 🌍";
    if (pLevel >= 15) title = "Gardien de Gaïa G.O.A.T 👑";

    if (titleEl) titleEl.innerText = title;
    if (typeof updateLevelLockUI === 'function') updateLevelLockUI();
}

function resetStats() {
    if (confirm("Confirmer la purge complète de la mémoire flash et l'annulation de tes segments d'apprentissage de la Nature ?")) {
        const keysToRemove = ['oe_total_points_nat', 'oe_high_quiz_nat', 'oe_high_speak_nat', 'oe_high_timeattack_nat', 'oe_max_streak_nat', 'oe_fav_nat', 'oe_error_history_nat', 'oe_unlocked_badges_nat'];
        keysToRemove.forEach(key => localStorage.removeItem(key));
        totalPoints = 0; highScores = { quiz: 0, speak: 0, timeattack: 0 }; maxStreak = 0; currentStreak = 0; errorHistory = []; unlockedBadges = []; favoriteComponents = [];
        document.getElementById('total-points').innerText = totalPoints;
        document.getElementById('streak-count').innerText = currentStreak;
        document.getElementById('stat-high-quiz').innerText = 0;
        document.getElementById('stat-high-speak').innerText = 0;
        document.getElementById('stat-high-timeattack').innerText = 0;
        document.getElementById('stat-max-streak').innerText = 0;
        updateLevelAndTitle();
        if (typeof renderDict === 'function') renderDict();
        if (typeof updateFlashcard === 'function') updateFlashcard();
        if (typeof renderBadgesUI === 'function') renderBadgesUI();
        if (typeof renderErrorHistory === 'function') renderErrorHistory();
        alert("Biosphère réinitialisée !");
    }
}

function saveStats() {
    localStorage.setItem('oe_total_points_nat', totalPoints);
    localStorage.setItem('oe_high_quiz_nat', highScores.quiz);
    localStorage.setItem('oe_high_speak_nat', highScores.speak); 
    localStorage.setItem('oe_high_timeattack_nat', highScores.timeattack);
    localStorage.setItem('oe_max_streak_nat', maxStreak);
}

function loadStats() {
    totalPoints = parseInt(localStorage.getItem('oe_total_points_nat')) || 0;
    highScores.quiz = parseInt(localStorage.getItem('oe_high_quiz_nat')) || 0;
    highScores.speak = parseInt(localStorage.getItem('oe_high_speak_nat')) || 0; 
    highScores.timeattack = parseInt(localStorage.getItem('oe_high_timeattack_nat')) || 0;
    maxStreak = parseInt(localStorage.getItem('oe_max_streak_nat')) || 0;
    favoriteComponents = JSON.parse(localStorage.getItem('oe_fav_nat')) || [];
    errorHistory = JSON.parse(localStorage.getItem('oe_error_history_nat')) || [];
    unlockedBadges = JSON.parse(localStorage.getItem('oe_unlocked_badges_nat')) || [];
    
    document.documentElement.classList.add('dark');
    
    const totalPointsEl = document.getElementById('total-points');
    if (totalPointsEl) totalPointsEl.innerText = totalPoints;
    updateLevelAndTitle();
}