const categories = [
    { id: 'top', name: 'Верх' },
    { id: 'bottom', name: 'Низ' },
    { id: 'warm', name: 'Теплое' },
    { id: 'shoes', name: 'Обувь' },
    { id: 'bag', name: 'Сумки' },
    { id: 'makeup', name: 'Макияж' },
    { id: 'hair', name: 'Прически' },
    { id: 'headwear', name: 'Уборы' }
];

const seasons = ['Зима', 'Весна', 'Лето', 'Осень'];
const palettes = ['Пастель', 'Неон', 'Гранж', 'Гламур', 'Эко'];

const tasks = [
    { id: 1, desc: 'Вечеринка в клубе!', season: 'Лето', palette: 'Неон' },
    { id: 2, desc: 'Прогулка по заснеженному парку', season: 'Зима', palette: 'Пастель' },
    { id: 3, desc: 'Рок-концерт на открытом воздухе', season: 'Осень', palette: 'Гранж' },
    { id: 4, desc: 'Светский прием', season: 'Весна', palette: 'Гламур' },
    { id: 5, desc: 'Пикник с эко-френдли вайбом', season: 'Лето', palette: 'Эко' },
    { id: 6, desc: 'Новогодняя дискотека', season: 'Зима', palette: 'Гламур' },
    { id: 7, desc: 'Первое весеннее свидание', season: 'Весна', palette: 'Пастель' },
    { id: 8, desc: 'Дождливый осенний день с кофе', season: 'Осень', palette: 'Гранж' },
];

/**
 * База предметов одежды.
 * У каждого предмета есть: cat_id (категория), img (путь к фото),
 * tags - массив тегов для оценки. Если тег совпадает с сезоном или палитрой задания - баллы растут.
 */
// Временные цветастые блоки вместо картинок пока они не сгенерированы!
// Позже мы заменим src на реальные пути
const itemsDb = [
    // Топы
    { id: 'top_1', catId: 'top', name: 'Неоновый топ', img: 'assets/top_neon_crop_1775668344316.png', tags: ['Лето', 'Неон'] },
    { id: 'top_2', catId: 'top', name: 'Гламурный топ', img: 'assets/top_pink_glitter_1775668363548.png', tags: ['Весна', 'Гламур'] },
    { id: 'top_3', catId: 'top', name: 'Гранж футболка', img: 'assets/top_grunge_tee_1775668382348.png', tags: ['Осень', 'Гранж'] },
    { id: 'top_4', catId: 'top', name: 'Пастельный топ', img: 'assets/top_pastel_fluffy_1775668401725.png', tags: ['Весна', 'Пастель'] },
    { id: 'top_5', catId: 'top', name: 'Свитер Земли', img: 'assets/top_earthy_knit_1775668417298.png', tags: ['Зима', 'Эко'] },
    
    // Низ
    { id: 'bot_1', catId: 'bottom', name: 'Неоновая юбка', img: 'assets/bot_neon_skirt_1775668431014.png', tags: ['Лето', 'Неон'] },
    { id: 'bot_2', catId: 'bottom', name: 'Розовые штаны', img: 'assets/bot_pink_pants_1775668446407.png', tags: ['Весна', 'Гламур'] },
    { id: 'bot_3', catId: 'bottom', name: 'Рваные джинсы', img: 'assets/bot_grunge_jeans_1775668461385.png', tags: ['Осень', 'Гранж'] },
    { id: 'bot_4', catId: 'bottom', name: 'Пастельная юбка', img: 'assets/bot_pastel_skirt_1775668478284.png', tags: ['Лето', 'Пастель'] },
    { id: 'bot_5', catId: 'bottom', name: 'Эко карго', img: 'assets/bot_earthy_cargos_1775668492240.png', tags: ['Осень', 'Эко'] },
    
    // Теплое
    { id: 'warm_1', catId: 'warm', name: 'Неонов. пуховик', img: 'assets/warm_neon_puffer_1775668522226.png', tags: ['Зима', 'Неон'] },
    { id: 'warm_2', catId: 'warm', name: 'Гламур. шубка', img: 'assets/warm_pink_coat_1775668538540.png', tags: ['Зима', 'Гламур'] },
    { id: 'warm_3', catId: 'warm', name: 'Куртка гранж', img: 'assets/warm_leather_jacket_1775668549677.png', tags: ['Осень', 'Гранж'] },
    { id: 'warm_4', catId: 'warm', name: 'Кардиган', img: 'assets/warm_pastel_cardigan_1775668564439.png', tags: ['Весна', 'Пастель'] },
    { id: 'warm_5', catId: 'warm', name: 'Эко флис', img: 'assets/warm_earthy_fleece_1775668579172.png', tags: ['Зима', 'Эко'] },

    // Обувь
    { id: 'shoes_1', catId: 'shoes', name: 'Неон. ботинки', img: 'assets/shoes_neon_boots_1775668596298.png', tags: ['Осень', 'Неон'] }
];

const emojiMap = {
    shoes: '👢', bag: '👜', makeup: '💄', hair: '💇‍♀️', headwear: '🧢'
};

function createSvgPlaceholder(emoji, rgb) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><rect x="0" y="0" width="100" height="100" rx="20" fill="rgba(${rgb},0.3)" stroke="rgba(${rgb},1)" stroke-width="2"/><text x="50" y="55" font-size="40" text-anchor="middle" dominant-baseline="middle">${emoji}</text></svg>`;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function initDb() {
    categories.forEach(cat => {
        let currentCount = itemsDb.filter(i => i.catId === cat.id).length;
        
        for(let i=currentCount; i<5; i++) {
            const randomSeason = seasons[Math.floor(Math.random() * seasons.length)];
            const randomPalette = palettes[Math.floor(Math.random() * palettes.length)];
            
            const rgb = randomPalette === 'Неон' ? '0,255,0' :
                        randomPalette === 'Гламур' ? '255,0,255' :
                        randomPalette === 'Пастель' ? '173,216,230' :
                        randomPalette === 'Гранж' ? '100,100,100' : '150,100,50';

            itemsDb.push({
                id: `${cat.id}_mock_${i}`,
                catId: cat.id,
                name: `${cat.name} ${randomPalette}`,
                img: createSvgPlaceholder(emojiMap[cat.id] || '✨', rgb),
                tags: [randomSeason, randomPalette],
                colorPlaceholder: `rgba(${rgb}, 0.5)`
            });
        }
    });
}

let currentTask = null;
let activeCategory = 'top';
let currentLook = {}; // { catId: item }

document.addEventListener('DOMContentLoaded', () => {
    initDb();
    initUI();
    generateNewTask();
});

function initUI() {
    const tabsContainer = document.getElementById('categories-tabs');
    categories.forEach((cat, index) => {
        const btn = document.createElement('button');
        btn.className = `tab-btn ${index === 0 ? 'active' : ''}`;
        btn.textContent = cat.name;
        btn.onclick = () => {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeCategory = cat.id;
            renderItems();
        };
        tabsContainer.appendChild(btn);
    });

    renderItems();

    document.getElementById('finish-btn').addEventListener('click', evaluateLook);
    document.getElementById('next-task-btn').addEventListener('click', () => {
        document.getElementById('result-modal').classList.add('hidden');
        resetLook();
        generateNewTask();
    });

    // Возвращаем магию! Инициализация Drag and Drop + Масштабирование
    document.querySelectorAll('.slot').forEach(slot => {
        let isDragging = false;
        let startX, startY, initialX, initialY;

        slot.addEventListener('mousedown', e => {
            isDragging = true;
            startX = e.clientX;
            startY = e.clientY;
            
            const rect = slot.getBoundingClientRect();
            const parentRect = slot.parentElement.getBoundingClientRect();
            
            slot.style.left = (rect.left - parentRect.left) + 'px';
            slot.style.top = (rect.top - parentRect.top) + 'px';
            slot.style.transform = 'none'; // Убираем % позиционирование для свободного полета
            
            initialX = parseFloat(slot.style.left) || 0;
            initialY = parseFloat(slot.style.top) || 0;
            slot.style.zIndex = '100'; // Поверх всего при перетаскивании
        });

        document.addEventListener('mousemove', e => {
            if (!isDragging) return;
            const dx = e.clientX - startX;
            const dy = e.clientY - startY;
            slot.style.left = initialX + dx + 'px';
            slot.style.top = initialY + dy + 'px';
        });

        document.addEventListener('mouseup', () => {
            if(isDragging) {
                isDragging = false;
                slot.style.zIndex = '';
            }
        });
        
        document.addEventListener('mouseleave', () => {
            if(isDragging) {
                isDragging = false;
                slot.style.zIndex = '';
            }
        });

        // Ресайз вещей скроллом колесика мыши!
        slot.addEventListener('wheel', e => {
            e.preventDefault(); 
            let currentWidth = parseInt(slot.style.width) || slot.offsetWidth;
            let currentHeight = parseInt(slot.style.height) || slot.offsetHeight;
            const factor = e.deltaY > 0 ? 0.95 : 1.05; 
            slot.style.width = (currentWidth * factor) + 'px';
            slot.style.height = (currentHeight * factor) + 'px';
        });
    });
}

function renderItems() {
    const grid = document.getElementById('items-grid');
    grid.innerHTML = '';
    
    const items = itemsDb.filter(i => i.catId === activeCategory);
    items.forEach(item => {
        const card = document.createElement('div');
        card.className = `item-card ${currentLook[activeCategory]?.id === item.id ? 'selected' : ''}`;
        
        // ВАЖНО: Если реальной картинки еще нет, используем цветной фон для тестов
        if(item.img.startsWith('data:')) {
            card.style.backgroundColor = item.colorPlaceholder;
        } else {
             card.innerHTML = `<img src="${item.img}" alt="${item.name}">`;
        }
        
        const label = document.createElement('p');
        label.textContent = item.name;
        card.appendChild(label);

        card.onclick = () => selectItem(item);
        grid.appendChild(card);
    });
}

function selectItem(item) {
    if (currentLook[item.catId]?.id === item.id) {
        // Убираем предмет
        delete currentLook[item.catId];
    } else {
        // Надеваем предмет
        currentLook[item.catId] = item;
    }
    renderItems();
    updateLookbook();
}

function updateLookbook() {
    categories.forEach(cat => {
        const slot = document.getElementById(`slot-${cat.id}`);
        const imgEl = slot.querySelector('img');
        const selectedItem = currentLook[cat.id];
        
        if (selectedItem) {
            imgEl.src = selectedItem.img;
            imgEl.style.display = 'block';
            slot.style.background = 'none';
            slot.style.border = 'none';
        } else {
            imgEl.style.display = 'none';
            slot.style.background = 'none';
            slot.style.border = 'none';
        }
    });
}

function resetLook() {
    currentLook = {};
    updateLookbook();
    renderItems();
}

function generateNewTask() {
    currentTask = tasks[Math.floor(Math.random() * tasks.length)];
    document.getElementById('task-description').textContent = currentTask.desc;
    document.getElementById('task-season').textContent = currentTask.season;
    document.getElementById('task-palette').textContent = currentTask.palette;
}

function evaluateLook() {
    if (Object.keys(currentLook).length === 0) {
        alert("Одень модель хотя бы в одну вещь!");
        return;
    }

    let maxScore = categories.length * 2; // Каждая надетая вещь может дать до 2 очков (за сезон и палитру)
    let actualScore = 0;

    Object.values(currentLook).forEach(item => {
        if (item.tags.includes(currentTask.season)) actualScore++;
        if (item.tags.includes(currentTask.palette)) actualScore++;
    });

    // Расчет процента. Мы также штрафуем, если категория пуста (не надето), 
    // поэтому maxScore жесткий, рассчитывается от 8 предметов.
    let percentage = Math.round((actualScore / maxScore) * 100);
    
    // Поднимаем процент немного, чтобы игроку было приятнее, если он одел мало вещей но метко
    // Но если он ничего не одел, он получит мало. 
    // Альтернативно: maxScore = Object.keys(currentLook).length * 2
    
    let msg = "";
    if (percentage > 80) msg = "Потрясающе! Ты икона стиля 💅";
    else if (percentage > 50) msg = "Неплохо, но есть к чему стремиться ✨";
    else msg = "Может, попробуем другой стиль? 😅";

    document.getElementById('score-text').textContent = percentage + '%';
    document.getElementById('score-message').textContent = msg;

    const rgb = percentage > 80 ? '0,255,0' : (percentage > 50 ? '255,255,0' : '255,0,0');
    document.querySelector('.score-circle').style.borderColor = `rgb(${rgb})`;
    document.querySelector('.score-circle').style.boxShadow = `0 0 30px rgba(${rgb},0.3) inset, 0 0 30px rgba(${rgb},0.3)`;

    document.getElementById('result-modal').classList.remove('hidden');
}
