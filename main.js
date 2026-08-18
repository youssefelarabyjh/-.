// --- 1. Data Structure (Authentic Islamic Content) ---
const islamicData = {
    azkar: [
        {
            id: 'm1',
            category: 'morning',
            text: 'اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ...',
            source: 'سورة البقرة: 255 (آية الكرسي)',
            count: 1
        },
        {
            id: 'm2',
            category: 'morning',
            text: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ لا إِلَهَ إِلا اللَّهُ، وَحْدَهُ لا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.',
            source: 'رواه مسلم',
            count: 1
        },
        {
            id: 'm3',
            category: 'morning',
            text: 'سُبْحَانَ اللهِ وَبِحَمْدِهِ: عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ.',
            source: 'رواه مسلم',
            count: 3
        },
        {
            id: 'e1',
            category: 'evening',
            text: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ لا إِلَهَ إِلا اللَّهُ، وَحْدَهُ لا شَرِيكَ لَهُ.',
            source: 'رواه مسلم',
            count: 1
        },
        {
            id: 'e2',
            category: 'evening',
            text: 'اللَّهُمَّ بِكَ أَمْسَيْنَا وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ الْمَصِيرُ.',
            source: 'رواه الترمذي',
            count: 1
        },
        {
            id: 's1',
            category: 'sleep',
            text: 'بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي وَبِكَ أَرْفَعُهُ، إِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ.',
            source: 'متفق عليه',
            count: 1
        }
    ],
    duas: [
        {
            id: 'd1',
            category: 'quran',
            text: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ.',
            source: 'سورة البقرة: 201',
            count: 1
        },
        {
            id: 'd2',
            category: 'sunnah',
            text: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى وَالتُّقَى وَالْعَفَافَ وَالْغِنَى.',
            source: 'رواه مسلم',
            count: 1
        }
    ]
};

const categories = {
    azkar: [
        { id: 'morning', title: 'أذكار الصباح', icon: 'fa-sun', desc: 'تبدأ من الفجر وحتى شروق الشمس' },
        { id: 'evening', title: 'أذكار المساء', icon: 'fa-moon', desc: 'تبدأ من العصر وحتى غروب الشمس' },
        { id: 'sleep', title: 'أذكار النوم', icon: 'fa-bed', desc: 'تُقرأ قبل النوم مباشرة' }
    ],
    duas: [
        { id: 'quran', title: 'أدعية القرآن', icon: 'fa-book-quran', desc: 'أدعية الأنبياء والصالحين من القرآن' },
        { id: 'sunnah', title: 'أدعية السنة', icon: 'fa-mosque', desc: 'أدعية مأثورة عن النبي ﷺ' }
    ]
};

// --- 2. State Management ---
let state = {
    theme: localStorage.getItem('theme') || 'light',
    favorites: JSON.parse(localStorage.getItem('favorites')) || [],
    dailyProgress: JSON.parse(localStorage.getItem('dailyProgress')) || {
        date: new Date().toLocaleDateString(),
        morning: false,
        evening: false,
        tasbeehCount: 0
    },
    currentList: [],
    currentIndex: 0,
    currentCount: 0,
    listTitle: ''
};

// Reset daily progress if it's a new day
if (state.dailyProgress.date !== new Date().toLocaleDateString()) {
    state.dailyProgress = { date: new Date().toLocaleDateString(), morning: false, evening: false, tasbeehCount: 0 };
    saveProgress();
}

// --- 3. Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    renderCategories();
    renderProgress();
    renderFavorites();
    setupEventListeners();
});

// --- 4. Theme & UI Logic ---
function initTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    updateThemeIcon();
}

function toggleTheme() {
    state.theme = state.theme === 'light' ? 'dark' : 'light';
    localStorage.setItem('theme', state.theme);
    document.documentElement.setAttribute('data-theme', state.theme);
    updateThemeIcon();
}

function updateThemeIcon() {
    const icon = document.querySelector('#theme-toggle i');
    if (state.theme === 'dark') {
        icon.className = 'fa-solid fa-moon';
    } else {
        icon.className = 'fa-solid fa-sun';
    }
}

// --- 5. DOM Rendering ---
function renderCategories() {
    // Render Azkar Categories
    const azkarContainer = document.getElementById('azkar-categories');
    azkarContainer.innerHTML = categories.azkar.map(cat => `
        <div class="card-item glass" onclick="openReader('azkar', '${cat.id}', '${cat.title}')">
            <i class="fa-solid ${cat.icon} card-icon"></i>
            <h3>${cat.title}</h3>
            <p>${cat.desc}</p>
            <button class="btn btn-primary mt-3">ابدأ الآن</button>
        </div>
    `).join('');

    // Render Duas Categories
    const duasContainer = document.getElementById('duas-categories');
    duasContainer.innerHTML = categories.duas.map(cat => `
        <div class="card-item glass" onclick="openReader('duas', '${cat.id}', '${cat.title}')">
            <i class="fa-solid ${cat.icon} card-icon"></i>
            <h3>${cat.title}</h3>
            <p>${cat.desc}</p>
            <button class="btn btn-primary mt-3">ابدأ الآن</button>
        </div>
    `).join('');
}

function renderProgress() {
    const container = document.querySelector('.progress-grid');
    const tasks = [
        { id: 'morning', label: 'أذكار الصباح', done: state.dailyProgress.morning },
        { id: 'evening', label: 'أذكار المساء', done: state.dailyProgress.evening },
        { id: 'tasbeeh', label: 'التسبيح', done: state.dailyProgress.tasbeehCount >= 100 }
    ];

    container.innerHTML = tasks.map(task => `
        <div class="progress-card glass">
            <h4>${task.label}</h4>
            <div class="progress-bar-bg">
                <div class="progress-bar-fill" style="width: ${task.done ? '100%' : '0%'}"></div>
            </div>
            <p style="margin-top: 10px; font-size: 0.875rem;">${task.done ? 'مكتمل <i class="fa-solid fa-check text-primary"></i>' : 'غير مكتمل'}</p>
        </div>
    `).join('');
}

function renderFavorites() {
    const container = document.getElementById('favorites-container');
    if (state.favorites.length === 0) {
        container.innerHTML = `<p class="text-center" style="color: var(--clr-text-light);">لا توجد عناصر في المفضلة حالياً.</p>`;
        return;
    }

    container.innerHTML = state.favorites.map((fav, index) => `
        <div class="card glass" style="padding: 1.5rem; margin-bottom: 1rem; border-radius: var(--radius-md);">
            <p class="amiri-text" style="margin-bottom: 1rem;">${fav.text}</p>
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <span style="font-size: 0.875rem; color: var(--clr-text-light);">${fav.source || ''}</span>
                <div style="display: flex; gap: 10px;">
                    <button class="icon-btn" onclick="copyText('${fav.text}')"><i class="fa-regular fa-copy"></i></button>
                    <button class="icon-btn" style="color: red;" onclick="removeFavorite('${fav.id}')"><i class="fa-solid fa-trash"></i></button>
                </div>
            </div>
        </div>
    `).join('');
}

// --- 6. Reader Modal Logic ---
function openReader(type, categoryId, title) {
    state.currentList = islamicData[type].filter(item => item.category === categoryId);
    state.listTitle = title;
    
    if (state.currentList.length === 0) {
        showToast('لا توجد بيانات حالياً في هذا القسم');
        return;
    }

    state.currentIndex = 0;
    document.getElementById('reader-title').innerText = title;
    document.getElementById('reader-modal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    
    loadZikr();
}

function closeReader() {
    document.getElementById('reader-modal').classList.add('hidden');
    document.body.style.overflow = 'auto';
    
    // Update daily progress if completed
    if (state.listTitle === 'أذكار الصباح') state.dailyProgress.morning = true;
    if (state.listTitle === 'أذكار المساء') state.dailyProgress.evening = true;
    saveProgress();
    renderProgress();
}

function loadZikr() {
    const item = state.currentList[state.currentIndex];
    state.currentCount = item.count;

    document.getElementById('zikr-text').innerText = item.text;
    document.getElementById('zikr-source').innerText = item.source || '';
    document.getElementById('repeat-count').innerText = state.currentCount;
    
    // Update Progress UI
    const progressPercent = ((state.currentIndex) / state.currentList.length) * 100;
    document.getElementById('reader-progress-fill').style.width = `${progressPercent}%`;
    document.getElementById('reader-progress-text').innerText = `الذكر ${state.currentIndex + 1} من ${state.currentList.length}`;

    // Buttons State
    document.getElementById('btn-prev').disabled = state.currentIndex === 0;
    
    // Favorite Icon State
    const isFav = state.favorites.some(f => f.id === item.id);
    document.getElementById('btn-favorite').innerHTML = isFav ? '<i class="fa-solid fa-heart" style="color:red;"></i>' : '<i class="fa-regular fa-heart"></i>';
}

function handleRepeat() {
    if (state.currentCount > 1) {
        state.currentCount--;
        document.getElementById('repeat-count').innerText = state.currentCount;
        navigator.vibrate && navigator.vibrate(50); // Haptic feedback on mobile
    } else {
        navigator.vibrate && navigator.vibrate([50, 50, 50]);
        if (state.currentIndex < state.currentList.length - 1) {
            state.currentIndex++;
            loadZikr();
        } else {
            showToast('تم الانتهاء من الورد، تقبل الله!');
            closeReader();
        }
    }
}

// --- 7. Tasbeeh Logic ---
let currentTasbeehCount = 0;

function handleTasbeeh() {
    currentTasbeehCount++;
    document.getElementById('tasbeeh-count').innerText = currentTasbeehCount;
    
    const target = parseInt(document.getElementById('tasbeeh-target-input').value) || 33;
    
    if (currentTasbeehCount === target) {
        navigator.vibrate && navigator.vibrate([100, 50, 100]);
        showToast('تم الوصول للهدف!');
    } else {
        navigator.vibrate && navigator.vibrate(30);
    }

    // Save to daily progress
    state.dailyProgress.tasbeehCount++;
    saveProgress();
    if (state.dailyProgress.tasbeehCount === 100) renderProgress(); // Update UI if milestone reached
}

function resetTasbeeh() {
    currentTasbeehCount = 0;
    document.getElementById('tasbeeh-count').innerText = '0';
}

// --- 8. Helper Functions ---
function toggleFavorite() {
    const item = state.currentList[state.currentIndex];
    const index = state.favorites.findIndex(f => f.id === item.id);
    
    if (index > -1) {
        state.favorites.splice(index, 1);
        showToast('تم الحذف من المفضلة');
    } else {
        state.favorites.push(item);
        showToast('تمت الإضافة للمفضلة');
    }
    
    localStorage.setItem('favorites', JSON.stringify(state.favorites));
    loadZikr(); // refresh icon
    renderFavorites();
}

function removeFavorite(id) {
    state.favorites = state.favorites.filter(f => f.id !== id);
    localStorage.setItem('favorites', JSON.stringify(state.favorites));
    renderFavorites();
    showToast('تم الحذف');
}

function copyText(textToCopy = null) {
    const text = textToCopy || state.currentList[state.currentIndex].text;
    navigator.clipboard.writeText(text).then(() => {
        showToast('تم النسخ بنجاح');
    });
}

function saveProgress() {
    localStorage.setItem('dailyProgress', JSON.stringify(state.dailyProgress));
}

function showToast(message) {
    const toast = document.getElementById('toast');
    toast.innerText = message;
    toast.classList.remove('hidden');
    setTimeout(() => toast.classList.add('hidden'), 3000);
}

// --- 9. Search System ---
function handleSearch(e) {
    const query = e.target.value.trim();
    const resultsContainer = document.getElementById('search-results');
    
    if (query.length < 2) {
        resultsContainer.classList.add('hidden');
        return;
    }

    const allData = [...islamicData.azkar, ...islamicData.duas];
    const results = allData.filter(item => item.text.includes(query));

    if (results.length > 0) {
        resultsContainer.innerHTML = results.map(item => `
            <div class="card glass" style="padding: 1rem; margin-top: 1rem;">
                <p class="amiri-text">${item.text}</p>
            </div>
        `).join('');
    } else {
        resultsContainer.innerHTML = `<p class="text-center" style="padding: 1rem;">لا توجد نتائج مطابقة.</p>`;
    }
    
    resultsContainer.classList.remove('hidden');
}

// --- 10. Event Listeners Setup ---
function setupEventListeners() {
    document.getElementById('theme-toggle').addEventListener('click', toggleTheme);
    
    // Mobile Menu
    document.getElementById('mobile-menu-btn').addEventListener('click', () => {
        document.querySelector('.nav-links').classList.toggle('show');
    });

    // Reader controls
    document.getElementById('close-reader').addEventListener('click', closeReader);
    document.getElementById('btn-repeat').addEventListener('click', handleRepeat);
    document.getElementById('btn-next').addEventListener('click', () => {
        if (state.currentIndex < state.currentList.length - 1) {
            state.currentIndex++;
            loadZikr();
        }
    });
    document.getElementById('btn-prev').addEventListener('click', () => {
        if (state.currentIndex > 0) {
            state.currentIndex--;
            loadZikr();
        }
    });
    document.getElementById('btn-favorite').addEventListener('click', toggleFavorite);
    document.getElementById('btn-copy').addEventListener('click', () => copyText());

    // Tasbeeh Controls
    document.getElementById('tasbeeh-btn').addEventListener('click', handleTasbeeh);
    document.getElementById('tasbeeh-reset').addEventListener('click', resetTasbeeh);
    document.getElementById('tasbeeh-select').addEventListener('change', resetTasbeeh);

    // Search
    document.getElementById('search-input').addEventListener('input', handleSearch);

    // Active Nav Links & Smooth scroll hide menu
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', function(e) {
            document.querySelectorAll('.nav-links a').forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            document.querySelector('.nav-links').classList.remove('show');
        });
    });
}