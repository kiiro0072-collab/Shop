// デフォルト画像URL
const DEFAULT_IMAGE = 'https://tsurimaru.jp/wp-content/uploads/2022/10/96eba2c4efdc4c2457ba1a83afaf47b6.png';
let cheaksound1 = new Audio("./sound/決定ボタンを押す31.mp3");
let cheaksound5 = new Audio("./sound/決定ボタンを押す5.mp3");
let cheaksound3 = new Audio("./sound/決定ボタンを押す3.mp3");
// 自動翻訳関数（Google Translate APIを使用）
async function translateToEnglish(text) {
    if (!text) return '';
    try {
        // Google Translate API の代替: 簡易的な翻訳サービス
        const response = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=ja|en`);
        const data = await response.json();
        if (data.responseStatus === 200 && data.responseData.translatedText) {
            return data.responseData.translatedText;
        }
        return text; // 翻訳失敗時は元のテキストを返す
    } catch (e) {
        console.error('Translation error:', e);
        return text;
    }
}

// メニューデータ
let menuItems = [
    {
        id: 1,
        name: 'ポップコーン',
        nameHiragana: 'ぽっぷこーん',
        nameEnglish: 'Popcorn',
        category: 'snack',
        description: '塩辛い美味しいポップコーン',
        descriptionHiragana: 'しおからい おいしい ぽっぷこーん',
        descriptionEnglish: 'Salty delicious popcorn',
        price: '¥500',
        image: DEFAULT_IMAGE
    },
    {
        id: 2,
        name: 'クッキー',
        nameHiragana: 'くっきー',
        nameEnglish: 'Cookie',
        category: 'snack',
        description: 'バターの香りが豊かなクッキー',
        descriptionHiragana: 'ばたーの かおりが とよかな くっきー',
        descriptionEnglish: 'Rich butter flavored cookie',
        price: '¥400',
        image: DEFAULT_IMAGE
    },
    {
        id: 3,
        name: 'チョコレートケーキ',
        nameHiragana: 'ちょこれーとけーき',
        nameEnglish: 'Chocolate Cake',
        category: 'dessert',
        description: '濃厚なチョコレートの味わい',
        descriptionHiragana: 'のうこうな ちょこれーとの あじわい',
        descriptionEnglish: 'Rich chocolate flavor',
        price: '¥800',
        image: DEFAULT_IMAGE
    },
    {
        id: 4,
        name: 'アイスクリーム',
        nameHiragana: 'あいすくりーむ',
        nameEnglish: 'Ice Cream',
        category: 'dessert',
        description: 'クリーミーで冷たいデザート',
        descriptionHiragana: 'くりーみーで ひえたい でざーと',
        descriptionEnglish: 'Creamy cold dessert',
        price: '¥600',
        image: DEFAULT_IMAGE
    },
    {
        id: 5,
        name: 'コーヒー',
        nameHiragana: 'こーひー',
        nameEnglish: 'Coffee',
        category: 'drink',
        description: 'ホットな香り高いコーヒー',
        descriptionHiragana: 'ほっとな かおりたかい こーひー',
        descriptionEnglish: 'Hot aromatic coffee',
        price: '¥450',
        image: DEFAULT_IMAGE
    },
    {
        id: 6,
        name: 'アイスティー',
        nameHiragana: 'あいすてぃー',
        nameEnglish: 'Iced Tea',
        category: 'drink',
        description: '爽やかで冷たいアイスティー',
        descriptionHiragana: 'さわやかで ひえたい あいすてぃー',
        descriptionEnglish: 'Refreshing cold iced tea',
        price: '¥350',
        image: DEFAULT_IMAGE
    },
    {
        id: 7,
        name: 'オレンジジュース',
        nameHiragana: 'おれんじじゅーす',
        nameEnglish: 'Orange Juice',
        category: 'drink',
        description: '100%果汁のオレンジジュース',
        descriptionHiragana: 'ひゃくぱーせんと かじゅの おれんじじゅーす',
        descriptionEnglish: '100% Orange Juice',
        price: '¥400',
        image: DEFAULT_IMAGE
    },
    {
        id: 8,
        name: 'ハンバーガー',
        nameHiragana: 'はんばーがー',
        nameEnglish: 'Hamburger',
        category: 'main',
        description: 'ジューシーな特製ハンバーガー',
        descriptionHiragana: 'じゅーしーな とくせい はんばーがー',
        descriptionEnglish: 'Juicy special hamburger',
        price: '¥1200',
        image: DEFAULT_IMAGE
    },
    {
        id: 9,
        name: 'ピザ',
        nameHiragana: 'ぴざ',
        nameEnglish: 'Pizza',
        category: 'main',
        description: 'チーズたっぷりのピザ',
        descriptionHiragana: 'ちーずたっぷりの ぴざ',
        descriptionEnglish: 'Pizza with lots of cheese',
        price: '¥1500',
        image: DEFAULT_IMAGE
    },
    {
        id: 10,
        name: 'サラダ',
        nameHiragana: 'さらだ',
        nameEnglish: 'Salad',
        category: 'main',
        description: '新鮮な野菜のヘルシーサラダ',
        descriptionHiragana: 'しんせんな やさいの へるしーさらだ',
        descriptionEnglish: 'Healthy salad with fresh vegetables',
        price: '¥800',
        image: DEFAULT_IMAGE
    }
];

// カテゴリー名と画像のマッピング
let categoryData = {
    'all': { 
        name: 'すべて', 
        nameHiragana: 'すべて', 
        nameEnglish: 'All', 
        image: DEFAULT_IMAGE,
        description: '',
        descriptionHiragana: '',
        descriptionEnglish: ''
    },
    'snack': { 
        name: 'おやつ', 
        nameHiragana: 'おやつ', 
        nameEnglish: 'Snack', 
        image: DEFAULT_IMAGE,
        description: 'ちょっとした間食に',
        descriptionHiragana: 'ちょっとしたかんしょくに',
        descriptionEnglish: 'Perfect for a light snack'
    },
    'drink': { 
        name: 'ドリンク', 
        nameHiragana: 'どりんく', 
        nameEnglish: 'Drink', 
        image: DEFAULT_IMAGE,
        description: 'さっぱりとした飲み物',
        descriptionHiragana: 'さっぱりとしたのみもの',
        descriptionEnglish: 'Refreshing drinks'
    },
    'main': { 
        name: 'メイン', 
        nameHiragana: 'めいん', 
        nameEnglish: 'Main', 
        image: DEFAULT_IMAGE,
        description: 'お腹いっぱいになるメニュー',
        descriptionHiragana: 'おなかいっぱいになるメニュー',
        descriptionEnglish: 'Satisfying main dishes'
    },
    'dessert': { 
        name: 'デザート', 
        nameHiragana: 'でざーと', 
        nameEnglish: 'Dessert', 
        image: DEFAULT_IMAGE,
        description: '甘くて美味しいスイーツ',
        descriptionHiragana: 'あまくておいしいスイーツ',
        descriptionEnglish: 'Sweet and delicious desserts'
    }
};

// 互換性のための categoryNames プロキシ
const categoryNames = new Proxy(categoryData, {
    get: (target, prop) => target[prop]?.name || target[prop],
    set: (target, prop, value) => {
        if (typeof value === 'string') {
            if (target[prop]) {
                target[prop].name = value;
            } else {
                target[prop] = { name: value, image: DEFAULT_IMAGE };
            }
        }
        return true;
    }
});

// 売上データ
let salesData = {};

function loadSalesData() {
    try {
        const saved = localStorage.getItem('salesData');
        if (saved) salesData = JSON.parse(saved);
    } catch (e) { console.error('Failed to load sales data:', e); }
}

function saveSalesData() {
    try { localStorage.setItem('salesData', JSON.stringify(salesData)); }
    catch (e) { console.error('Failed to save sales data:', e); }
}

function recordSale(item, quantity) {
    const key = item.name;
    if (!salesData[key]) {
        salesData[key] = { quantity: 0, totalPrice: 0 };
    }
    salesData[key].quantity += quantity;
    const price = parseInt(item.price.replace(/[^0-9]/g, '')) || 0;
    salesData[key].totalPrice += price * quantity;
    saveSalesData();
}

// 総来場者数
let totalVisitors = 0;

function loadTotalVisitors() {
    try {
        const saved = localStorage.getItem('totalVisitors');
        if (saved) totalVisitors = parseInt(saved) || 0;
    } catch (e) { console.error('Failed to load totalVisitors:', e); }
}

function saveTotalVisitors() {
    try { localStorage.setItem('totalVisitors', totalVisitors); }
    catch (e) { console.error('Failed to save totalVisitors:', e); }
    updateVisitorDisplay();
}

function updateVisitorDisplay() {
    const el = document.getElementById('visitorCount');
    if (el) el.textContent = totalVisitors;
    updateTotalSalesDisplay();
}

function updateTotalSalesDisplay() {
    const el = document.getElementById('totalSalesDisplay');
    if (!el) return;
    const total = Object.values(salesData).reduce((sum, d) => sum + (d.totalPrice || 0), 0);
    el.textContent = '¥' + total.toLocaleString();
}

// ページ読み込み時の処理
document.addEventListener('DOMContentLoaded', () => {
    // 最初に localStorage から読み込み
    loadMenusFromStorage();
    loadCategoriesFromStorage();
    loadSalesData();
    updateTotalSalesDisplay();
    loadTotalVisitors();
    initSlideData();
    
    // その後、UIをレンダリング
    renderCategoryShowcase();
    renderMenuItems('all');
    setupNavigation();
    setupAdminPanel();
    setupGoTopButton();
    setupCategoryLangButtons();
});

function updateCategoryLangBtnStyles() {
    document.querySelectorAll('.cat-lang-btn').forEach(b => {
        const active = b.dataset.lang === currentLanguage;
        b.style.background = active ? '#4a90d9' : '#e0e0e0';
        b.style.color = active ? '#fff' : '#333';
        b.style.fontWeight = active ? 'bold' : 'normal';
    });
}

function setupCategoryLangButtons() {
    updateCategoryLangBtnStyles();
    const row = document.getElementById('catLangRow');
    if (row) {
        row.addEventListener('click', (e) => {
            const btn = e.target.closest('.cat-lang-btn');
            if (!btn) return;
            const lang = btn.dataset.lang;
            if (lang && lang !== currentLanguage) changeLanguage(lang);
        });
    }
}

function setupGoTopButton() {
    const btn = document.createElement('button');
    btn.className = 'go-top-btn';
    btn.innerHTML = '&#9650;';
    btn.setAttribute('aria-label', '上に戻る');
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    document.body.appendChild(btn);
    window.addEventListener('scroll', () => {
        btn.classList.toggle('show', window.scrollY > window.innerHeight * 0.5);
    });
}

// ナビゲーションのセットアップ
function setupNavigation() {
    const navItems = document.querySelectorAll('.nav-item[data-category]');
    
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            
            // アクティブクラスを更新
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
            
            // カテゴリーに応じてスクロール
            const category = item.getAttribute('data-category');
            
            if (category === 'all') {
                // 「Menu」をクリックしたら最上部へスクロール
                document.querySelector('.featured-section').scrollIntoView({ behavior: 'smooth' });
            } else {
                // カテゴリへスクロール（カテゴリ名の上に余白を作る）
                const categorySection = document.querySelector(`[data-category-key="${category}"]`);
                if (categorySection) {
                    const offset = 80; // ヘッダーやその他の要素の高さ
                    const top = categorySection.offsetTop - offset;
                    window.scrollTo({ top, behavior: 'smooth' });
                }
            }
        });
    });
    
    // ヘッダーの店員呼び出しボタン
    const headerCallStaffBtn = document.getElementById('headerCallStaffBtn');
    if (headerCallStaffBtn) {
        headerCallStaffBtn.addEventListener('click', (e) => {
            e.preventDefault();
            callStaff();
            
        });
    }
}

// メニューアイテムを表示
function renderMenuItems(category) {
    const menuContainer = document.getElementById('menuByCategory');
    if (!menuContainer) return;
    
    if (category === 'all') {
        // カテゴリごとに分けて表示
        menuContainer.innerHTML = '';
        
        Object.entries(categoryData).forEach(([key, data]) => {
            if (key !== 'all') {
                const categoryItems = menuItems.filter(item => item.category === key);
                if (categoryItems.length > 0) {
                    const section = document.createElement('div');
                    section.className = 'category-menu-section';
                    section.setAttribute('data-category-key', key);
                    
                    const title = document.createElement('h3');
                    let displayName;
                    let displayDescription;
                    if (currentLanguage === 'en') {
                        displayName = data.nameEnglish || data.name || key;
                        displayDescription = data.descriptionEnglish || data.description || '';
                    } else if (currentLanguage === 'ja-hiragana') {
                        displayName = data.nameHiragana || data.name || key;
                        displayDescription = data.descriptionHiragana || data.description || '';
                    } else {
                        displayName = data.name || data.nameHiragana || key;
                        displayDescription = data.description || '';
                    }
                    title.textContent = displayName;
                    section.appendChild(title);
                    
                    if (displayDescription) {
                        const description = document.createElement('p');
                        description.className = 'category-description';
                        description.textContent = displayDescription;
                        section.appendChild(description);
                    }
                    
                    const scrollContainer = document.createElement('div');
                    scrollContainer.className = 'category-menu-scroll';
                    
                    categoryItems.forEach(item => {
                        const menuElement = createMenuElement(item);
                        menuElement.classList.add('category-menu-item');
                        scrollContainer.appendChild(menuElement);
                    });
                    
                    section.appendChild(scrollContainer);
                    menuContainer.appendChild(section);
                }
            }
        });
    } else {
        // 特定カテゴリのみ表示
        const categoryData_item = categoryData[category];
        menuContainer.innerHTML = '';
        
        const section = document.createElement('div');
        section.className = 'category-menu-section';
        section.setAttribute('data-category-key', category);
        
        const title = document.createElement('h3');
        let displayName;
        if (currentLanguage === 'en') {
            displayName = categoryData_item.nameEnglish || categoryData_item.name || category;
        } else if (currentLanguage === 'ja-hiragana') {
            displayName = categoryData_item.nameHiragana || categoryData_item.name || category;
        } else {
            displayName = categoryData_item.name || categoryData_item.nameHiragana || category;
        }
        title.textContent = displayName;
        section.appendChild(title);
        
        const scrollContainer = document.createElement('div');
        scrollContainer.className = 'category-menu-scroll';
        
        const filteredItems = menuItems.filter(item => item.category === category);
        filteredItems.forEach(item => {
            const menuElement = createMenuElement(item);
            menuElement.classList.add('category-menu-item');
            scrollContainer.appendChild(menuElement);
        });
        
        section.appendChild(scrollContainer);
        menuContainer.appendChild(section);
    }
}

// おすすめ商品を表示
function renderFeaturedItems() {
    const featuredContainer = document.getElementById('featuredItems');
    if (!featuredContainer) return;
    
    featuredContainer.innerHTML = '';
    
    // おすすめ商品を取得（最初の3つ）
    const featured = menuItems.slice(0, 3);
    
    featured.forEach(item => {
        const element = createFeaturedElement(item);
        featuredContainer.appendChild(element);
    });
}

// おすすめ商品の要素を作成
function createFeaturedElement(item) {
    const div = document.createElement('div');
    div.className = 'featured-item';
    
    div.innerHTML = `
        <img src="${item.image}" alt="${item.name}" class="featured-item-image">
        <div class="featured-item-content">
            <span class="featured-item-category">${categoryNames[item.category]}</span>
            <h3 class="featured-item-name">${item.name}</h3>
            <p class="featured-item-description">${item.description}</p>
            <p class="featured-item-price">${item.price}</p>
        </div>
    `;
    
    return div;
}

// メニューアイテムの要素を作成
function createMenuElement(item) {
    const div = document.createElement('div');
    div.className = 'menu-item';
    
    let name, description, categoryName;
    
    if (currentLanguage === 'en') {
        name = item.nameEnglish || item.name;
        description = item.descriptionEnglish || item.description;
        categoryName = categoryData[item.category]?.nameEnglish || categoryNames[item.category];
    } else if (currentLanguage === 'ja-hiragana') {
        name = item.nameHiragana || item.name;
        description = item.descriptionHiragana || item.description;
        categoryName = categoryData[item.category]?.nameHiragana || categoryNames[item.category];
    } else {
        name = item.name;
        description = item.description;
        categoryName = categoryNames[item.category];
    }
    
    div.innerHTML = `
        <img src="${item.image}" alt="${name}" class="menu-item-image">
        <div class="menu-item-content">
            <h3 class="menu-item-name">${name}</h3>
            <p class="menu-item-description">${description}</p>
            <p class="menu-item-price">${item.price}</p>
        </div>
    `;
    
    // クリックして注文画面を開く
    div.addEventListener('click', () => {
        openOrderPanel(item);
    });
    
    return div;
}


// ============ 管理者機能 ============

// デフォルトの管理者パスワード
const DEFAULT_ADMIN_PASSWORD = '3638';
let adminBarcodeReader = null;

// テンキーハンドラーのセットアップ
let isButtonLocked = false;
let buttonLockTimer = null;

function lockBtn(btn, ms = 150) {
    btn.dataset.locked = '1';
    setTimeout(() => { btn.dataset.locked = ''; }, ms);
}
function isLocked(btn) { return btn.dataset.locked === '1'; }

function setupNumpad() {
    const adminPasswordInput = document.getElementById('adminPassword');
    const numpadBtns = document.querySelectorAll('.numpad-btn[data-num]');
    const numpadDelete = document.getElementById('numpadDelete');
    
    numpadBtns.forEach(btn => {
        btn.addEventListener('mousedown', (e) => {
            e.preventDefault();
            if (isLocked(btn)) return;
            lockBtn(btn);
            const num = btn.getAttribute('data-num');
            adminPasswordInput.value += num;
            try { new Audio("./sound/決定ボタンを押す31.mp3").play(); } catch (error) { console.warn('Audio play failed:', error); }
            btn.style.opacity = '0.6';
            clearTimeout(buttonLockTimer);
            buttonLockTimer = setTimeout(() => btn.style.opacity = '1', 80);
        });
        btn.addEventListener('mouseup', (e) => { e.preventDefault(); btn.style.opacity = '1'; });
        btn.addEventListener('mouseleave', (e) => { e.preventDefault(); btn.style.opacity = '1'; });
        btn.addEventListener('touchstart', (e) => {
            e.preventDefault();
            if (isLocked(btn)) return;
            lockBtn(btn);
            const num = btn.getAttribute('data-num');
            adminPasswordInput.value += num;
            try { new Audio("./sound/決定ボタンを押す31.mp3").play() } catch (error) { console.warn('Audio play failed:', error); }
            btn.style.opacity = '0.6';
            clearTimeout(buttonLockTimer);
            buttonLockTimer = setTimeout(() => btn.style.opacity = '1', 80);
        });
        btn.addEventListener('touchend', (e) => { e.preventDefault(); btn.style.opacity = '1'; });
    });
    
    if (numpadDelete) {
        numpadDelete.addEventListener('mousedown', (e) => {
            e.preventDefault();
            if (isLocked(numpadDelete)) return;
            lockBtn(numpadDelete);
            const currentValue = adminPasswordInput.value;
            if (currentValue.length > 0) {
                adminPasswordInput.value = currentValue.slice(0, -1);
                try { cheaksound3.play(); } catch (error) { console.warn('Audio play failed:', error); }
            }
            numpadDelete.style.opacity = '0.6';
            clearTimeout(buttonLockTimer);
            buttonLockTimer = setTimeout(() => numpadDelete.style.opacity = '1', 80);
        });
        numpadDelete.addEventListener('mouseup', (e) => { e.preventDefault(); numpadDelete.style.opacity = '1'; });
        numpadDelete.addEventListener('mouseleave', (e) => { e.preventDefault(); numpadDelete.style.opacity = '1'; });
        numpadDelete.addEventListener('touchstart', (e) => {
            e.preventDefault();
            if (isLocked(numpadDelete)) return;
            lockBtn(numpadDelete);
            const currentValue = adminPasswordInput.value;
            if (currentValue.length > 0) {
                adminPasswordInput.value = currentValue.slice(0, -1);
                try { new Audio("./sound/決定ボタンを押す31.mp3").play(); } catch (error) { console.warn('Audio play failed:', error); }
            }
            numpadDelete.style.opacity = '0.6';
            clearTimeout(buttonLockTimer);
            buttonLockTimer = setTimeout(() => numpadDelete.style.opacity = '1', 80);
        });
        numpadDelete.addEventListener('touchend', (e) => { e.preventDefault(); numpadDelete.style.opacity = '1'; });
    }
}

function stopAdminScanner() {
    if (adminBarcodeReader && typeof adminBarcodeReader.reset === 'function') {
        try {
            adminBarcodeReader.reset();
        } catch (error) {
            console.warn('Failed to reset admin scanner:', error);
        }
    }
    adminBarcodeReader = null;

    const video = document.getElementById('adminScannerVideo');
    if (video && video.srcObject) {
        video.srcObject.getTracks().forEach(track => track.stop());
        video.srcObject = null;
    }
}

function openAdminPanel() {
    const passwordModal = document.getElementById('passwordModal');
    const adminModal = document.getElementById('adminModal');
    passwordModal.classList.remove('active');
    adminModal.classList.add('active');
    renderMenuList();
    renderCategoryList();
}

function handleAdminBarcode(code) {
    const scannedCode = (code || '').trim();
    const normalizedCode = scannedCode.startsWith('A') && scannedCode.endsWith('A')
        ? scannedCode.slice(1, -1).trim()
        : scannedCode;
    const status = document.getElementById('adminScannerStatus');
    const passwordModal = document.getElementById('passwordModal');

    if (normalizedCode === DEFAULT_ADMIN_PASSWORD) {
        stopAdminScanner();
        openAdminPanel();
        status.textContent = '認証完了';
    } else {
        status.textContent = 'バーコードが一致しませんでした';
        setTimeout(() => {
            if (passwordModal && passwordModal.classList.contains('active')) {
                status.textContent = 'バーコードをかざしてください';
                startAdminScanner();
            }
        }, 1200);
    }
}

async function startAdminScanner() {
    const video = document.getElementById('adminScannerVideo');
    const status = document.getElementById('adminScannerStatus');

    if (!video) {
        return false;
    }

    stopAdminScanner();
    status.textContent = 'カメラ起動中...';

    try {
        const ReaderClass = window.ZXing?.BrowserMultiFormatReader;
        if (!ReaderClass) {
            throw new Error('バーコードリーダーが利用できません');
        }

        adminBarcodeReader = new ReaderClass();

        await adminBarcodeReader.decodeFromVideoDevice(undefined, 'adminScannerVideo', (result, error) => {
            if (result) {
                const scannedCode = result.getText();
                handleAdminBarcode(scannedCode);
            }

            if (error && error.name !== 'NotFoundException') {
                console.warn('Barcode scan warning:', error);
            }
        });

        status.textContent = 'バーコードをかざしてください';
        return true;
    } catch (error) {
        console.error('Unable to start admin scanner:', error);
        status.textContent = 'カメラを起動できませんでした';
        return false;
    }
}

// 管理者パネルのセットアップ
function setupAdminPanel() {
    const adminBtn = document.getElementById('adminBtn');
    const adminModal = document.getElementById('adminModal');
    const closeAdminModal = document.getElementById('closeAdminModal');
    const editModal = document.getElementById('editModal');
    const closeEditModal = document.getElementById('closeEditModal');
    
    // パスワードモーダルのセットアップ
    const passwordModal = document.getElementById('passwordModal');
    const closePasswordModal = document.getElementById('closePasswordModal');
    const cancelPasswordBtn = document.getElementById('cancelPasswordBtn');
    const passwordForm = document.getElementById('passwordForm');
    const adminPasswordInput = document.getElementById('adminPassword');
    
    adminBtn.addEventListener('click', (e) => {
        e.preventDefault();
        // テンキー認証モーダルを表示
        passwordModal.classList.add('active');
        adminPasswordInput.value = '';
        adminPasswordInput.focus();
        setupNumpad(); // テンキーのセットアップ
    });

    passwordForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const password = adminPasswordInput.value;

        if (password === DEFAULT_ADMIN_PASSWORD) {
            stopAdminScanner();
            openAdminPanel();
        } else {
            alert('パスワードが正しくありません');
            adminPasswordInput.value = '';
            adminPasswordInput.focus();
        }
    });
    
    // パスワードモーダルを閉じる
    closePasswordModal.addEventListener('click', () => {
        passwordModal.classList.remove('active');
    });
    
    cancelPasswordBtn.addEventListener('click', () => {
        passwordModal.classList.remove('active');
    });
    
    // パスワードモーダルの外をクリックして閉じる
    window.addEventListener('click', (e) => {
        if (e.target === passwordModal) {
            passwordModal.classList.remove('active');
        }
    });

    // 管理者モーダルを閉じる
    closeAdminModal.addEventListener('click', () => {
        adminModal.classList.remove('active');
    });

    // 編集モーダルを閉じる
    closeEditModal.addEventListener('click', () => {
        editModal.classList.remove('active');
    });

    // モーダルの外をクリックして閉じる
    window.addEventListener('click', (e) => {
        if (e.target === adminModal) {
            adminModal.classList.remove('active');
        }
        if (e.target === editModal) {
            editModal.classList.remove('active');
        }
    });

    // タブ切り替え
    const tabBtns = document.querySelectorAll('.admin-tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const tabName = btn.getAttribute('data-tab');
            document.querySelectorAll('.admin-tab-content').forEach(tab => {
                tab.classList.remove('active');
            });
            document.getElementById(tabName).classList.add('active');

            if (tabName === 'menu-list') {
                renderMenuList();
            } else if (tabName === 'manage-category') {
                renderCategoryList();
            }
        });
    });

    // メニュー追加フォーム
    document.getElementById('addMenuForm').addEventListener('submit', (e) => {
        e.preventDefault();
        addNewMenu();
    });

    // カテゴリ追加フォーム
    document.getElementById('addCategoryForm').addEventListener('submit', (e) => {
        e.preventDefault();
        addNewCategory();
    });

    // 編集フォーム
    document.getElementById('editMenuForm').addEventListener('submit', (e) => {
        e.preventDefault();
        saveEditedMenu();
    });

    // メニュー削除ボタン
    document.getElementById('deleteMenuBtn').addEventListener('click', () => {
        if (confirm('このメニューを削除しますか？')) {
            deleteMenu();
        }
    });

    // すべてのメニューを削除ボタン
    const deleteAllMenusBtn = document.getElementById('deleteAllMenusBtn');
    if (deleteAllMenusBtn) {
        deleteAllMenusBtn.addEventListener('click', () => {
            if (confirm('本当にすべてのメニューを削除しますか？このアクションは取り消せません。')) {
                deleteAllMenus();
            }
        });
    }

    // カテゴリ編集モーダルのセットアップ
    const editCategoryModal = document.getElementById('editCategoryModal');
    const closeEditCategoryModal = document.getElementById('closeEditCategoryModal');

    if (editCategoryModal && closeEditCategoryModal) {
        closeEditCategoryModal.addEventListener('click', () => {
            editCategoryModal.classList.remove('active');
        });

        window.addEventListener('click', (e) => {
            if (e.target === editCategoryModal) {
                editCategoryModal.classList.remove('active');
            }
        });

        const editCategoryForm = document.getElementById('editCategoryForm');
        if (editCategoryForm) {
            editCategoryForm.addEventListener('submit', (e) => {
                e.preventDefault();
                saveEditedCategory();
            });
        }

        const deleteCategoryBtn = document.getElementById('deleteCategoryBtn');
        if (deleteCategoryBtn) {
            deleteCategoryBtn.addEventListener('click', () => {
                const key = document.getElementById('editCategoryForm').dataset.categoryKey;
                if (confirm('このカテゴリを削除しますか？')) {
                    deleteCategory(key);
                    editCategoryModal.classList.remove('active');
                }
            });
        }
    }

    // 画像アップロード機能のセットアップ
    setTimeout(() => {
        setupImageUpload('newMenuImageUpload', 'newMenuImageFile', 'newMenuImagePreview');
        setupImageUpload('editMenuImageUpload', 'editMenuImageFile', 'editImagePreview');
        setupImageUpload('newCategoryImageUpload', 'newCategoryImageFile', 'newCategoryImagePreview');
        setupImageUpload('editCategoryImageUpload', 'editCategoryImageFile', 'editCategoryImagePreview');
    }, 100);

    updateCategorySelects();

    // ファイル保存ボタン
    const saveFileBtn = document.getElementById('saveFileBtn');
    if (saveFileBtn) {
        saveFileBtn.addEventListener('click', () => {
            document.getElementById('fileNameModal').classList.add('active');
            document.getElementById('fileNameInput').value = 'menu_data';
            document.getElementById('fileNameInput').focus();
        });
    }

    // ファイル名入力フォーム
    const fileNameForm = document.getElementById('fileNameForm');
    if (fileNameForm) {
        fileNameForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const fileName = document.getElementById('fileNameInput').value.trim();
            if (fileName) {
                saveDataToFile(fileName);
                document.getElementById('fileNameModal').classList.remove('active');
            }
        });
    }

    // ファイル名モーダルを閉じる
    const closeFileNameModal = document.getElementById('closeFileNameModal');
    const cancelFileNameBtn = document.getElementById('cancelFileNameBtn');
    if (closeFileNameModal) {
        closeFileNameModal.addEventListener('click', () => {
            document.getElementById('fileNameModal').classList.remove('active');
        });
    }
    if (cancelFileNameBtn) {
        cancelFileNameBtn.addEventListener('click', () => {
            document.getElementById('fileNameModal').classList.remove('active');
        });
    }

    // ファイル名モーダルの外をクリックして閉じる
    window.addEventListener('click', (e) => {
        if (e.target === document.getElementById('fileNameModal')) {
            document.getElementById('fileNameModal').classList.remove('active');
        }
    });

    // ファイル読み込みボタン
    const loadFileBtn = document.getElementById('loadFileBtn');
    const loadFileInput = document.getElementById('loadFileInput');
    if (loadFileBtn && loadFileInput) {
        loadFileBtn.addEventListener('click', () => {
            loadFileInput.click();
        });
        loadFileInput.addEventListener('change', loadDataFromFile);
    }
}

// メニュー一覧を表示
function renderMenuList() {
    const container = document.getElementById('menuListContainer');
    container.innerHTML = '';

    menuItems.forEach(item => {
        const div = document.createElement('div');
        div.className = 'menu-list-item';
        div.innerHTML = `
            <div class="menu-list-info">
                <h4>${item.name}</h4>
                <p>カテゴリ: ${categoryNames[item.category]}</p>
                <p>価格: ${item.price}</p>
            </div>
            <div class="menu-list-actions">
                <button class="btn btn-edit edit-menu-btn" data-menu-id="${item.id}">編集</button>
                <button class="btn btn-danger delete-menu-btn" data-menu-id="${item.id}">削除</button>
            </div>
        `;
        container.appendChild(div);
    });

    // イベントリスナーを追加
    document.querySelectorAll('.edit-menu-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const id = parseInt(btn.getAttribute('data-menu-id'));
            openEditMenu(id);
        });
    });

    document.querySelectorAll('.delete-menu-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const id = parseInt(btn.getAttribute('data-menu-id'));
            deleteMenuFromList(id);
        });
    });
}

// カテゴリ一覧を表示
function renderCategoryList() {
    const container = document.getElementById('categoryListContainer');
    container.innerHTML = '';

    Object.entries(categoryData).forEach(([key, data]) => {
        if (key !== 'all') {
            let displayName;
            if (currentLanguage === 'en') {
                displayName = data.nameEnglish || data.name;
            } else if (currentLanguage === 'ja-hiragana') {
                displayName = data.nameHiragana || data.name;
            } else {
                displayName = data.name;
            }
            
            const div = document.createElement('div');
            div.className = 'category-item';
            div.innerHTML = `
                <span>${displayName} (${key})</span>
                <div class="category-item-actions">
                    <button class="btn btn-edit edit-category-btn" data-category-key="${key}">編集</button>
                    <button class="btn btn-danger delete-category-btn" data-category-key="${key}">削除</button>
                </div>
            `;
            container.appendChild(div);
        }
    });

    // イベントリスナーを追加
    document.querySelectorAll('.edit-category-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const key = btn.getAttribute('data-category-key');
            openEditCategory(key);
        });
    });

    document.querySelectorAll('.delete-category-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const key = btn.getAttribute('data-category-key');
            if (confirm('このカテゴリを削除しますか？')) {
                deleteCategory(key);
            }
        });
    });
}

// 新しいメニューを追加
function addNewMenu() {
    const name = document.getElementById('newMenuName').value;
    const nameHiragana = document.getElementById('newMenuNameHiragana').value || name;
    const category = document.getElementById('newMenuCategory').value;
    const description = document.getElementById('newMenuDescription').value;
    const descriptionHiragana = document.getElementById('newMenuDescriptionHiragana').value || description;
    const price = document.getElementById('newMenuPrice').value;
    const image = document.getElementById('newMenuImagePreview').src || DEFAULT_IMAGE;

    const newId = Math.max(...menuItems.map(item => item.id), 0) + 1;

    // 新しいメニューオブジェクトを作成（英語翻訳は後で行う）
    const newMenu = {
        id: newId,
        name,
        nameHiragana,
        nameEnglish: name, // 初期値は日本語
        category,
        description,
        descriptionHiragana,
        descriptionEnglish: description, // 初期値は日本語
        price,
        image
    };

    menuItems.push(newMenu);
    saveMenusToStorage();
    
    // 自動翻訳を非同期で実行
    (async () => {
        newMenu.nameEnglish = await translateToEnglish(name);
        newMenu.descriptionEnglish = await translateToEnglish(description);
        saveMenusToStorage();
        renderMenuList();
        renderMenuItems('all');
    })();
    
    // フォームをリセット
    document.getElementById('addMenuForm').reset();
    document.getElementById('newMenuImagePreview').style.display = 'none';
    document.getElementById('newMenuImagePreview').src = '';
    document.querySelector('#newMenuImageUpload .upload-placeholder').style.display = 'block';
    
    // メニュー一覧を再描画
    renderMenuList();
    renderMenuItems('all');
    renderCategoryShowcase();

    alert('メニューが追加されました！');
}

// スライドショー管理
let slideData = [];

function initSlideData() {
    try {
        const saved = localStorage.getItem('slideData');
        if (saved) {
            slideData = JSON.parse(saved);
        } else {
            // 初回: カテゴリから自動生成
            slideData = [];
            Object.entries(categoryData).forEach(([key, data]) => {
                if (key === 'all') return;
                slideData.push({
                    categoryKey: key,
                    title: data.name || '',
                    subtitle: data.description || '',
                    image: data.image || DEFAULT_IMAGE
                });
            });
            saveSlideData();
        }
    } catch (e) { slideData = []; }
}

function saveSlideData() {
    try { localStorage.setItem('slideData', JSON.stringify(slideData)); }
    catch (e) { console.error('Failed to save slideData:', e); }
}

// スライドショーを表示
let slideshowTimer = null;

function renderSlideshow() {
    const track = document.getElementById('slideshowTrack');
    const dots = document.getElementById('slideshowDots');
    if (!track) return;

    let slides = [];

    if (slideData.length > 0) {
        slides = slideData.map((s, i) => {
            let name = s.title || '';
            let desc = s.subtitle || '';
            let image = s.image || DEFAULT_IMAGE;
            // カテゴリ連携されている場合、言語切替を反映
            if (s.categoryKey && categoryData[s.categoryKey]) {
                const cat = categoryData[s.categoryKey];
                if (currentLanguage === 'en') {
                    name = cat.nameEnglish || cat.name || name;
                    desc = cat.descriptionEnglish || cat.description || desc;
                } else if (currentLanguage === 'ja-hiragana') {
                    name = cat.nameHiragana || cat.name || name;
                    desc = cat.descriptionHiragana || cat.description || desc;
                } else {
                    name = cat.name || name;
                    desc = cat.description || desc;
                }
                image = cat.image || image;
            }
            return { name, description: desc, image, key: 'slide_' + i };
        });
    } else {
        // フォールバック
        Object.entries(categoryData).forEach(([key, data]) => {
            if (key === 'all') return;
            let displayName, displayDesc;
            if (currentLanguage === 'en') {
                displayName = data.nameEnglish || data.name;
                displayDesc = data.descriptionEnglish || data.description || '';
            } else if (currentLanguage === 'ja-hiragana') {
                displayName = data.nameHiragana || data.name;
                displayDesc = data.descriptionHiragana || data.description || '';
            } else {
                displayName = data.name;
                displayDesc = data.description || '';
            }
            const image = data.image || DEFAULT_IMAGE;
            slides.push({ name: displayName, description: displayDesc, image, key });
        });
    }

    if (slides.length === 0) return;
    // 最初のスライドを最後にも追加（ループ用）
    const extended = [...slides, slides[0]];

    track.innerHTML = extended.map((s, i) => `
        <div class="slideshow-slide" style="background-image: url('${s.image}');" data-key="${s.key}">
            <h2>${s.name}</h2>
            ${s.description ? `<p>${s.description}</p>` : ''}
        </div>
    `).join('');

    dots.innerHTML = slides.map((_, i) =>
        `<div class="slideshow-dot${i === 0 ? ' active' : ''}" data-index="${i}"></div>`
    ).join('');

    let current = 0;
    const total = slides.length;

    function goTo(index) {
        current = index;
        track.style.transform = `translateX(-${current * 100}%)`;
        document.querySelectorAll('.slideshow-dot').forEach((d, i) => {
            d.classList.toggle('active', i === current);
        });
    }

    function next() {
        if (current >= total) {
            track.style.transition = 'none';
            goTo(0);
            requestAnimationFrame(() => {
                track.style.transition = 'transform 0.6s ease-in-out';
                current = 1;
                track.style.transform = `translateX(-${current * 100}%)`;
                document.querySelectorAll('.slideshow-dot').forEach((d, i) => {
                    d.classList.toggle('active', i === 0);
                });
            });
        } else {
            goTo(current + 1);
        }
    }

    if (slideshowTimer) clearInterval(slideshowTimer);
    slideshowTimer = setInterval(next, 4000);

    // ドットクリック
    dots.addEventListener('click', (e) => {
        const dot = e.target.closest('.slideshow-dot');
        if (!dot) return;
        clearInterval(slideshowTimer);
        goTo(parseInt(dot.dataset.index));
        slideshowTimer = setInterval(next, 4000);
    });
}

// カテゴリショーケースを表示
function renderCategoryShowcase() {
    renderSlideshow();
    const showcaseContainer = document.getElementById('categoryShowcase');
    if (!showcaseContainer) return;
    
    showcaseContainer.innerHTML = '';
    
    // 'all' を除くカテゴリを表示
    Object.entries(categoryData).forEach(([key, data]) => {
        if (key !== 'all') {
            const count = menuItems.filter(item => item.category === key).length;
            let displayName;
            if (currentLanguage === 'en') {
                displayName = data.nameEnglish || data.name || data.nameHiragana || key;
            } else if (currentLanguage === 'ja-hiragana') {
                displayName = data.nameHiragana || data.name || key;
            } else {
                displayName = data.name || data.nameHiragana || key;
            }
            const element = createCategoryCard(key, displayName, count, data.image);
            showcaseContainer.appendChild(element);
        }
    });
}

// カテゴリカードの要素を作成
function createCategoryCard(key, name, count, image = DEFAULT_IMAGE) {
    const div = document.createElement('div');
    div.className = 'category-card';
    
    let displayName;
    let displayDescription;
    if (currentLanguage === 'en') {
        displayName = categoryData[key]?.nameEnglish || name;
        displayDescription = categoryData[key]?.descriptionEnglish || categoryData[key]?.description || '';
    } else if (currentLanguage === 'ja-hiragana') {
        displayName = categoryData[key]?.nameHiragana || name;
        displayDescription = categoryData[key]?.descriptionHiragana || categoryData[key]?.description || '';
    } else {
        displayName = name || categoryData[key]?.nameHiragana || key;
        displayDescription = categoryData[key]?.description || '';
    }
    
    div.innerHTML = `
        <img src="${image}" alt="${displayName}" class="category-card-image">
        <div class="category-card-name">${displayName}</div>
        ${displayDescription ? `<div class="category-card-description">${displayDescription}</div>` : ''}
        <div class="category-card-count">${count}件</div>
    `;
    
    // カテゴリをクリックするとそのカテゴリへスクロール
    div.addEventListener('click', () => {
        // アクティブなナビゲーションボタンを更新
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('data-category') === key) {
                item.classList.add('active');
            }
        });
        
        // カテゴリセクションへスクロール（カテゴリ名の上に余白を作る）
        const categorySection = document.querySelector(`[data-category-key="${key}"]`);
        if (categorySection) {
            const offset = 80; // ヘッダーやその他の要素の高さ
            const top = categorySection.offsetTop - offset;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    });
    
    // 右クリックで編集
    div.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        openEditCategory(key);
    });
    
    return div;
}

// メニュー編集を開く
function openEditMenu(id) {
    const item = menuItems.find(m => m.id === id);
    if (!item) return;

    document.getElementById('editMenuName').value = item.name;
    document.getElementById('editMenuNameHiragana').value = item.nameHiragana || '';
    document.getElementById('editMenuCategory').value = item.category;
    document.getElementById('editMenuDescription').value = item.description;
    document.getElementById('editMenuDescriptionHiragana').value = item.descriptionHiragana || '';
    document.getElementById('editMenuPrice').value = item.price;
    document.getElementById('editImagePreview').src = item.image;
    document.getElementById('editImagePreview').style.display = 'block';
    document.querySelector('#editMenuImageUpload .upload-placeholder').style.display = 'none';

    document.getElementById('editMenuForm').dataset.itemId = id;
    document.getElementById('editModal').classList.add('active');
}

// 画像URLが変更されたときにプレビューを更新
document.addEventListener('input', (e) => {
    if (e.target.id === 'editMenuImage') {
        const preview = document.getElementById('editImagePreview');
        if (e.target.value) {
            preview.src = e.target.value;
        }
    }
});

// メニューを保存
function saveEditedMenu() {
    const id = parseInt(document.getElementById('editMenuForm').dataset.itemId);
    const item = menuItems.find(m => m.id === id);

    item.name = document.getElementById('editMenuName').value;
    item.nameHiragana = document.getElementById('editMenuNameHiragana').value || item.name;
    item.category = document.getElementById('editMenuCategory').value;
    item.description = document.getElementById('editMenuDescription').value;
    item.descriptionHiragana = document.getElementById('editMenuDescriptionHiragana').value || item.description;
    item.price = document.getElementById('editMenuPrice').value;
    item.image = document.getElementById('editImagePreview').src || DEFAULT_IMAGE;

    saveMenusToStorage();
    
    // 自動翻訳を非同期で実行
    (async () => {
        item.nameEnglish = await translateToEnglish(item.name);
        item.descriptionEnglish = await translateToEnglish(item.description);
        saveMenusToStorage();
        renderMenuList();
        renderMenuItems('all');
    })();
    
    document.getElementById('editModal').classList.remove('active');
    renderMenuList();
    renderMenuItems('all');
    renderCategoryShowcase();

    alert('メニューが更新されました！');
}
function deleteMenu() {
    const id = parseInt(document.getElementById('editMenuForm').dataset.itemId);
    const index = menuItems.findIndex(m => m.id === id);
    if (index !== -1) {
        menuItems.splice(index, 1);
        saveMenusToStorage();
        document.getElementById('editModal').classList.remove('active');
        renderMenuList();
        renderMenuItems('all');
        renderCategoryShowcase();
        alert('メニューが削除されました！');
    }
}

// すべてのメニューを削除
function deleteAllMenus() {
    menuItems = [];
    saveMenusToStorage();
    renderMenuList();
    renderMenuItems('all');
    renderCategoryShowcase();
    alert('すべてのメニューが削除されました！');
}

function addNewCategory() {
    const key = document.getElementById('newCategoryKey').value;
    const name = document.getElementById('newCategoryName').value;
    const nameHiragana = document.getElementById('newCategoryNameHiragana').value || name;
    const description = document.getElementById('newCategoryDescription').value;
    const descriptionHiragana = document.getElementById('newCategoryDescriptionHiragana').value || description;
    const descriptionEnglish = document.getElementById('newCategoryDescriptionEnglish').value || description;
    const image = document.getElementById('newCategoryImagePreview').src || DEFAULT_IMAGE;

    if (categoryData[key]) {
        alert('このカテゴリIDは既に存在します');
        return;
    }

    categoryData[key] = { 
        name, 
        nameHiragana, 
        nameEnglish: name, 
        description, 
        descriptionHiragana, 
        descriptionEnglish, 
        image 
    };
    saveCategoriestoStorage();

    // 自動翻訳を非同期で実行
    (async () => {
        categoryData[key].nameEnglish = await translateToEnglish(name);
        if (!document.getElementById('newCategoryDescriptionEnglish').value) {
            categoryData[key].descriptionEnglish = await translateToEnglish(description);
        }
        saveCategoriestoStorage();
        renderCategoryList();
        renderCategoryShowcase();
        updateCategorySelects();
    })();

    // セレクトを更新
    updateCategorySelects();
    renderCategoryList();
    renderCategoryShowcase();

    // フォームをリセット
    document.getElementById('addCategoryForm').reset();
    document.getElementById('newCategoryImagePreview').style.display = 'none';
    document.querySelector('#newCategoryImageUpload .upload-placeholder').style.display = 'block';

    alert('カテゴリが追加されました！');
}

// カテゴリを削除
function deleteCategory(key) {
    if (key === 'all') {
        alert('このカテゴリは削除できません');
        return;
    }

    if (menuItems.some(item => item.category === key)) {
        alert(`このカテゴリを使用しているメニューがあります。先に削除してください。`);
        return;
    }

    delete categoryData[key];
    saveCategoriestoStorage();
    updateCategorySelects();
    renderCategoryList();
    renderCategoryShowcase();

    alert('カテゴリが削除されました！');
}

// カテゴリセレクトを更新
function updateCategorySelects() {
    const selects = document.querySelectorAll('#newMenuCategory, #editMenuCategory');
    selects.forEach(select => {
        const currentValue = select.value;
        select.innerHTML = '<option value="">選択してください</option>';
        Object.entries(categoryData).forEach(([key, data]) => {
            if (key !== 'all') {
                const option = document.createElement('option');
                option.value = key;
                option.textContent = data.name;
                select.appendChild(option);
            }
        });
        select.value = currentValue;
    });
}

// ローカルストレージに保存
function saveMenusToStorage() {
    try {
        localStorage.setItem('menuItems', JSON.stringify(menuItems));
        console.log('Menus saved:', menuItems.length);
    } catch (e) {
        console.error('Failed to save menus:', e);
    }
}

function saveCategoriestoStorage() {
    try {
        localStorage.setItem('categoryData', JSON.stringify(categoryData));
        console.log('Categories saved:', Object.keys(categoryData).length);
    } catch (e) {
        console.error('Failed to save categories:', e);
    }
}

// ローカルストレージから読み込み
function loadMenusFromStorage() {
    try {
        const stored = localStorage.getItem('menuItems');
        if (stored) {
            menuItems = JSON.parse(stored);
            console.log('Menus loaded:', menuItems.length);
        } else {
            console.log('No menus in storage, using defaults');
        }
    } catch (e) {
        console.error('Failed to load menus:', e);
    }
}

function loadCategoriesFromStorage() {
    try {
        const stored = localStorage.getItem('categoryData');
        if (stored) {
            const loadedData = JSON.parse(stored);
            // デフォルトデータ
            const defaultData = {
                'all': { 
                    name: 'すべて', 
                    nameHiragana: 'すべて', 
                    nameEnglish: 'All', 
                    image: DEFAULT_IMAGE,
                    description: '',
                    descriptionHiragana: '',
                    descriptionEnglish: ''
                },
                'snack': { 
                    name: 'おやつ', 
                    nameHiragana: 'おやつ', 
                    nameEnglish: 'Snack', 
                    image: DEFAULT_IMAGE,
                    description: 'ちょっとした間食に',
                    descriptionHiragana: 'ちょっとしたかんしょくに',
                    descriptionEnglish: 'Perfect for a light snack'
                },
                'drink': { 
                    name: 'ドリンク', 
                    nameHiragana: 'どりんく', 
                    nameEnglish: 'Drink', 
                    image: DEFAULT_IMAGE,
                    description: 'さっぱりとした飲み物',
                    descriptionHiragana: 'さっぱりとしたのみもの',
                    descriptionEnglish: 'Refreshing drinks'
                },
                'main': { 
                    name: 'メイン', 
                    nameHiragana: 'めいん', 
                    nameEnglish: 'Main', 
                    image: DEFAULT_IMAGE,
                    description: 'お腹いっぱいになるメニュー',
                    descriptionHiragana: 'おなかいっぱいになるメニュー',
                    descriptionEnglish: 'Satisfying main dishes'
                },
                'dessert': { 
                    name: 'デザート', 
                    nameHiragana: 'でざーと', 
                    nameEnglish: 'Dessert', 
                    image: DEFAULT_IMAGE,
                    description: '甘くて美味しいスイーツ',
                    descriptionHiragana: 'あまくておいしいスイーツ',
                    descriptionEnglish: 'Sweet and delicious desserts'
                }
            };
            
            // ロードされたデータをそのまま使用
            categoryData = loadedData;
            
            // すべてのカテゴリに不足している言語フィールドを補完
            Object.keys(categoryData).forEach(key => {
                const cat = categoryData[key];
                // 基本的なプロパティがない場合は補完
                if (!cat.name) cat.name = key;
                if (!cat.nameHiragana) cat.nameHiragana = cat.name;
                if (!cat.nameEnglish) cat.nameEnglish = cat.name;
                if (!cat.description) cat.description = '';
                if (!cat.descriptionHiragana) cat.descriptionHiragana = cat.description;
                if (!cat.descriptionEnglish) cat.descriptionEnglish = cat.description;
                if (!cat.image) cat.image = DEFAULT_IMAGE;
                
                // デフォルトデータがある場合はさらにマージ
                if (defaultData[key]) {
                    categoryData[key] = { ...defaultData[key], ...categoryData[key] };
                }
            });
            
            console.log('Categories loaded:', Object.keys(categoryData).length);
        } else {
            console.log('No categories in storage, using defaults');
            // デフォルトデータを初期化
            categoryData = {
                'all': { name: 'すべて', nameHiragana: 'すべて', nameEnglish: 'All', image: DEFAULT_IMAGE },
                'snack': { name: 'おやつ', nameHiragana: 'おやつ', nameEnglish: 'Snack', image: DEFAULT_IMAGE },
                'drink': { name: 'ドリンク', nameHiragana: 'どりんく', nameEnglish: 'Drink', image: DEFAULT_IMAGE },
                'main': { name: 'メイン', nameHiragana: 'めいん', nameEnglish: 'Main', image: DEFAULT_IMAGE },
                'dessert': { name: 'デザート', nameHiragana: 'でざーと', nameEnglish: 'Dessert', image: DEFAULT_IMAGE }
            };
        }
    } catch (e) {
        console.error('Failed to load categories:', e);
    }
}


// ============ 画像アップロード機能 ============

// 画像アップロード領域のセットアップ
function setupImageUpload(uploadAreaId, fileInputId, previewId) {
    const uploadArea = document.getElementById(uploadAreaId);
    const fileInput = document.getElementById(fileInputId);
    const preview = document.getElementById(previewId);
    const uploadLink = uploadArea.querySelector('.upload-link');

    // 領域全体をクリックでファイル選択
    uploadArea.addEventListener('click', (e) => {
        if (e.target !== uploadLink && !e.target.closest('.upload-link')) {
            fileInput.click();
        }
    });

    // ファイル選択リンクをクリック
    uploadLink.addEventListener('click', (e) => {
        e.preventDefault();
        fileInput.click();
    });

    // ファイルが選択されたとき
    fileInput.addEventListener('change', (e) => {
        const files = e.target.files;
        if (files.length > 0) {
            handleFileUpload(files[0], preview, uploadArea);
        }
    });

    // ドラッグ&ドロップ
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.classList.add('dragover');
    });

    uploadArea.addEventListener('dragleave', () => {
        uploadArea.classList.remove('dragover');
    });

    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.classList.remove('dragover');
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            handleFileUpload(files[0], preview, uploadArea);
        }
    });
}

// ファイルアップロード処理
function handleFileUpload(file, preview, uploadArea) {
    // 画像ファイルか確認
    if (!file.type.startsWith('image/')) {
        alert('画像ファイルを選択してください');
        return;
    }

    // ファイルサイズチェック（10MB以下）
    if (file.size > 10 * 1024 * 1024) {
        alert('ファイルサイズは10MB以下にしてください');
        return;
    }

    // FileReaderでBase64に変換
    const reader = new FileReader();
    reader.onload = (e) => {
        const base64Data = e.target.result;
        
        // プレビュー表示
        preview.src = base64Data;
        preview.style.display = 'block';
        uploadArea.querySelector('.upload-placeholder').style.display = 'none';
        
        // localStorage に保存（オプション：後で画像データを参照する場合）
        const imageId = 'img_' + Date.now();
        saveImageToStorage(imageId, base64Data);
    };
    reader.readAsDataURL(file);
}

// 画像データを localStorage に保存
function saveImageToStorage(imageId, base64Data) {
    localStorage.setItem(imageId, base64Data);
}

// localStorage から画像データを取得
function getImageFromStorage(imageId) {
    return localStorage.getItem(imageId);
}

// localStorage にある不要な画像データをクリーンアップ
function cleanupUnusedImages() {
    const storedKeys = Object.keys(localStorage);
    const usedImageIds = new Set();

    // 現在使用されている画像IDを収集
    menuItems.forEach(item => {
        if (item.image.startsWith('data:image/')) {
            // Base64データの場合、ID情報を抽出できないため処理スキップ
        }
    });

    // 使用されていない画像を削除
    storedKeys.forEach(key => {
        if (key.startsWith('img_') && !usedImageIds.has(key)) {
            localStorage.removeItem(key);
        }
    });
}


// ============ カテゴリ編集機能 ============

// カテゴリ編集を開く
function openEditCategory(key) {
    const data = categoryData[key];
    if (!data || key === 'all') return;

    document.getElementById('editCategoryName').value = data.name;
    document.getElementById('editCategoryNameHiragana').value = data.nameHiragana || data.name;
    document.getElementById('editCategoryDescription').value = data.description || '';
    document.getElementById('editCategoryDescriptionHiragana').value = data.descriptionHiragana || data.description || '';
    document.getElementById('editCategoryDescriptionEnglish').value = data.descriptionEnglish || data.description || '';
    document.getElementById('editCategoryImagePreview').src = data.image;
    document.getElementById('editCategoryImagePreview').style.display = 'block';
    document.querySelector('#editCategoryImageUpload .upload-placeholder').style.display = 'none';

    document.getElementById('editCategoryForm').dataset.categoryKey = key;
    const editCategoryModal = document.getElementById('editCategoryModal');
    if (editCategoryModal) {
        editCategoryModal.classList.add('active');
    }
}

// カテゴリを保存
function saveEditedCategory() {
    const key = document.getElementById('editCategoryForm').dataset.categoryKey;
    const data = categoryData[key];

    data.name = document.getElementById('editCategoryName').value;
    data.nameHiragana = document.getElementById('editCategoryNameHiragana').value || data.name;
    data.description = document.getElementById('editCategoryDescription').value || '';
    data.descriptionHiragana = document.getElementById('editCategoryDescriptionHiragana').value || data.description || '';
    data.descriptionEnglish = document.getElementById('editCategoryDescriptionEnglish').value || data.description || '';
    data.image = document.getElementById('editCategoryImagePreview').src || DEFAULT_IMAGE;

    saveCategoriestoStorage();
    
    // 自動翻訳を非同期で実行
    (async () => {
        data.nameEnglish = await translateToEnglish(data.name);
        if (!document.getElementById('editCategoryDescriptionEnglish').value) {
            data.descriptionEnglish = await translateToEnglish(data.description);
        }
        saveCategoriestoStorage();
        renderCategoryList();
        renderCategoryShowcase();
        updateCategorySelects();
    })();
    
    const editCategoryModal = document.getElementById('editCategoryModal');
    if (editCategoryModal) {
        editCategoryModal.classList.remove('active');
    }
    renderCategoryList();
    renderCategoryShowcase();
    updateCategorySelects();

    alert('カテゴリが更新されました！');
}


// メニュー一覧から直接削除
function deleteMenuFromList(id) {
    if (confirm('このメニューを削除しますか？')) {
        const index = menuItems.findIndex(m => m.id === id);
        if (index !== -1) {
            menuItems.splice(index, 1);
            saveMenusToStorage();
            renderMenuList();
            renderMenuItems('all');
            renderCategoryShowcase();
            alert('メニューが削除されました！');
        }
    }
}


// ============ デバッグ機能 ============

// localStorage の状態を確認
function debugStorage() {
    console.log('=== LocalStorage Debug ===');
    console.log('Menus:', JSON.parse(localStorage.getItem('menuItems')));
    console.log('Categories:', JSON.parse(localStorage.getItem('categoryData')));
    console.log('Current menuItems:', menuItems);
    console.log('Current categoryData:', categoryData);
}

// グローバルで利用可能にする
window.debugStorage = debugStorage;


// ============ 注文パネル機能 ============

// 現在の注文アイテム
let currentOrderItem = null;

// 注文パネルを開く
function openOrderPanel(item) {
    currentOrderItem = item;
    
    let name, description;
    
    if (currentLanguage === 'en') {
        name = item.nameEnglish || item.name;
        description = item.descriptionEnglish || item.description;
    } else if (currentLanguage === 'ja-hiragana') {
        name = item.nameHiragana || item.name;
        description = item.descriptionHiragana || item.description;
    } else {
        name = item.name;
        description = item.description;
    }
    
    document.getElementById('orderItemImage').src = item.image;
    document.getElementById('orderItemName').textContent = name;
    document.getElementById('orderItemDescription').textContent = description;
    document.getElementById('orderItemPrice').textContent = item.price;
    document.getElementById('orderQuantity').value = 1;
    
    document.getElementById('orderPanel').classList.add('active');
}

// 注文パネルを閉じる
function closeOrderPanel() {
    document.getElementById('orderPanel').classList.remove('active');
    currentOrderItem = null;
}

// 注文ボタンのクリック処理
document.addEventListener('DOMContentLoaded', () => {
    const closeOrderPanelBtn = document.getElementById('closeOrderPanel');
    const orderBtn = document.getElementById('orderBtn');
    const adminModal = document.getElementById('adminModal');
    
    if (closeOrderPanelBtn) {
        closeOrderPanelBtn.addEventListener('click', closeOrderPanel);
    }
    
    if (orderBtn) {
        orderBtn.addEventListener('click', () => {
            if (currentOrderItem) {
                const quantity = parseInt(document.getElementById('orderQuantity').value);
                processOrder(currentOrderItem, quantity);
            }
        });
    }
    
    // 古い注文確認モーダルの参照を削除
    
    // 画面閉じるボタンのイベントリスナー
    const closePaymentWithPasswordBtn = document.getElementById('closePaymentWithPasswordBtn');
    if (closePaymentWithPasswordBtn) {
        closePaymentWithPasswordBtn.addEventListener('click', () => {
            document.getElementById('closePaymentPasswordModal').classList.add('active');
            document.getElementById('closePaymentPassword').value = '';
        });
    }
    
    // 決済完了画面の店員呼び出しボタン
    const callStaffBtnPayment = document.getElementById('callStaffBtnPayment');
    if (callStaffBtnPayment) {
        callStaffBtnPayment.addEventListener('click', () => {
            callStaff();
        });
    }
    
    // 決済完了メッセージのクローズボタン
    const closePaymentCompletedBtn = document.getElementById('closePaymentCompletedBtn');
    if (closePaymentCompletedBtn) {
        closePaymentCompletedBtn.addEventListener('click', () => {
            // 既存のタイマーをクリア
            if (paymentCompletedTimer) {
                clearTimeout(paymentCompletedTimer);
            }
            hidePaymentCompletedMessage();
        });
    }
    
    // 画面閉じるパスワードモーダルのイベントリスナー
    const closePaymentPasswordModal = document.getElementById('closePaymentPasswordModal');
    const confirmClosePaymentBtn = document.getElementById('confirmClosePaymentBtn');
    const cancelClosePaymentBtn = document.getElementById('cancelClosePaymentBtn');
    
    if (confirmClosePaymentBtn) {
        confirmClosePaymentBtn.addEventListener('click', (e) => {
            e.preventDefault();
            verifyClosePaymentPassword();
        });
    }
    
    if (cancelClosePaymentBtn) {
        cancelClosePaymentBtn.addEventListener('click', (e) => {
            e.preventDefault();
            document.getElementById('closePaymentPasswordModal').classList.remove('active');
        });
    }
    
    // 画面閉じるパスワードモーダルの外をクリックして閉じる
    window.addEventListener('click', (e) => {
        if (e.target === closePaymentPasswordModal) {
            closePaymentPasswordModal.classList.remove('active');
        }
    });
    
    // 既存の店員呼び出しボタン（グローバルなものがある場合は維持）
    const callStaffBtn = document.getElementById('callStaffBtn');
    if (callStaffBtn) {
        callStaffBtn.addEventListener('click', () => {
            callStaff();
        });
    }
    
    const staffArrivedBtn = document.getElementById('staffArrivedBtn');
    if (staffArrivedBtn) {
        staffArrivedBtn.addEventListener('click', () => {
            // ピンポーン音のループを停止
            if (staffCallSoundLoopId) {
                clearInterval(staffCallSoundLoopId);
                staffCallSoundLoopId = null;
            }
            
            const staffArrivalModal = document.getElementById('staffArrivalModal');
            if (staffArrivalModal) {
                staffArrivalModal.classList.remove('active');
            }
        });
    }

        setupClosePaymentNumpad();
});

// 注文を処理
function processOrder(item, quantity) {
    closeOrderPanel();
    currentOrder = { item, quantity };
    
    // ランダムな受付番号を生成 (A-001 ~ A-999)
    const num = Math.floor(Math.random() * 999) + 1;
    const ticketNum = 'A-' + String(num).padStart(3, '0');
    document.getElementById('ticketNumber').textContent = ticketNum;
    
    cheaksound5.play()
    document.getElementById('paymentComplete').classList.add('active');
}

// 注文確認メッセージを更新
function updateOrderConfirmMessage() {
    if (!currentOrder) return;
    
    const { item, quantity } = currentOrder;
    
    // 商品名を翻訳
    let itemName;
    if (currentLanguage === 'en') {
        itemName = item.nameEnglish || item.name;
    } else if (currentLanguage === 'ja-hiragana') {
        itemName = item.nameHiragana || item.name;
    } else {
        itemName = item.name;
    }
    
    // 注文詳細を表示
    const trans = translations[currentLanguage] || translations.ja;
    const format = trans.order_confirmed || '{item} × {quantity}個を注文しました。';
    const message = format.replace('{item}', itemName).replace('{quantity}', quantity);
    document.getElementById('orderConfirmMessage').textContent = message;
}

// 画面閉じる用テンキーのセットアップ
function setupClosePaymentNumpad() {
    const closePaymentPasswordInput = document.getElementById('closePaymentPassword');
    const closePaymentNumpadBtns = document.querySelectorAll('#closePaymentPasswordModal .numpad-btn[data-num]');
    const closePaymentNumpadDelete = document.getElementById('closePaymentNumpadDelete');
    
    function pressKey(btn, e) {
        e.preventDefault();
        if (isLocked(btn)) return;
        lockBtn(btn);
        const num = btn.getAttribute('data-num');
        closePaymentPasswordInput.value += num;
        try { cheaksound1.play(); } catch (error) { console.warn('Audio play failed:', error); }
        btn.style.opacity = '0.6';
        clearTimeout(buttonLockTimer);
        buttonLockTimer = setTimeout(() => btn.style.opacity = '1', 80);
        if (closePaymentPasswordInput.value.length === 4) {
            verifyClosePaymentPassword();
        }
    }
    closePaymentNumpadBtns.forEach(btn => {
        btn.addEventListener('mousedown', (e) => pressKey(btn, e));
        btn.addEventListener('mouseup', (e) => { e.preventDefault(); btn.style.opacity = '1'; });
        btn.addEventListener('mouseleave', (e) => { e.preventDefault(); btn.style.opacity = '1'; });
        btn.addEventListener('touchstart', (e) => pressKey(btn, e));
        btn.addEventListener('touchend', (e) => { e.preventDefault(); btn.style.opacity = '1'; });
    });
    
    if (closePaymentNumpadDelete) {
        function pressDelete(e) {
            e.preventDefault();
            if (isLocked(closePaymentNumpadDelete)) return;
            lockBtn(closePaymentNumpadDelete);
            const currentValue = closePaymentPasswordInput.value;
            if (currentValue.length > 0) {
                closePaymentPasswordInput.value = currentValue.slice(0, -1);
                try { cheaksound3.play(); } catch (error) { console.warn('Audio play failed:', error); }
            }
            closePaymentNumpadDelete.style.opacity = '0.6';
            clearTimeout(buttonLockTimer);
            buttonLockTimer = setTimeout(() => closePaymentNumpadDelete.style.opacity = '1', 80);
        }
        closePaymentNumpadDelete.addEventListener('mousedown', pressDelete);
        closePaymentNumpadDelete.addEventListener('mouseup', (e) => { e.preventDefault(); closePaymentNumpadDelete.style.opacity = '1'; });
        closePaymentNumpadDelete.addEventListener('mouseleave', (e) => { e.preventDefault(); closePaymentNumpadDelete.style.opacity = '1'; });
        closePaymentNumpadDelete.addEventListener('touchstart', pressDelete);
        closePaymentNumpadDelete.addEventListener('touchend', (e) => { e.preventDefault(); closePaymentNumpadDelete.style.opacity = '1'; });
    }
}

// 画面閉じるパスワードの検証
function verifyClosePaymentPassword() {
    const closePaymentPassword = document.getElementById('closePaymentPassword').value;
    
    if (closePaymentPassword === DEFAULT_ADMIN_PASSWORD) {
        // パスワードが正しい場合
        cheaksound5.play(); // 成功音
        
        // 売上を記録
        if (currentOrder) {
            recordSale(currentOrder.item, currentOrder.quantity);
        }
        totalVisitors++;
        saveTotalVisitors();
        
        // モーダルを閉じる
        setTimeout(() => {
            document.getElementById('closePaymentPasswordModal').classList.remove('active');
            document.getElementById('paymentComplete').classList.remove('active');
            
            // 決済完了メッセージを表示
            showPaymentCompletedMessage();
            
            currentOrder = null; // 注文情報をリセット
        }, 300);
    } else {
        document.getElementById('closePaymentPassword').value = '';
    }
}

// 店員呼び出し音のループ ID
let staffCallSoundLoopId = null;

// 現在の注文情報
let currentOrder = null;

// サイトタイトル
let siteTitle = 'メニューサイト';

// 決済完了メッセージタイマー
let paymentCompletedTimer = null;

// 決済完了メッセージを表示
function showPaymentCompletedMessage() {
    const messageElement = document.getElementById('paymentCompletedMessage');
    const textElement = document.getElementById('paymentCompletedText');
    if (!messageElement) return;
    
    // テキストを現在の言語に更新
    if (textElement) {
        textElement.textContent = translate('payment_completed') || '決済完了';
    }
    
    messageElement.classList.add('active');
    messageElement.classList.remove('fade-out');
    
    // 既存のタイマーをクリア
    if (paymentCompletedTimer) {
        clearTimeout(paymentCompletedTimer);
    }
    
    // 2秒後に自動的に閉じる
    paymentCompletedTimer = setTimeout(() => {
        hidePaymentCompletedMessage();
    }, 2000);
}

// 決済完了メッセージを閉じる
function hidePaymentCompletedMessage() {
    const messageElement = document.getElementById('paymentCompletedMessage');
    if (!messageElement) return;
    
    messageElement.classList.add('fade-out');
    
    setTimeout(() => {
        messageElement.classList.remove('active');
        messageElement.classList.remove('fade-out');
    }, 300);
}

// 店員呼び出し
function callStaff() {
    // 店員呼び出し音を再生
    playStaffCallSound();
    
    // 2秒ごとにピンポーン音をループ
    if (!staffCallSoundLoopId) {
        staffCallSoundLoopId = setInterval(() => {
            playStaffCallSound();
        }, 2000);
    }
    
    // 店員到着モーダルを表示
    const staffArrivalModal = document.getElementById('staffArrivalModal');
    if (staffArrivalModal) {
        staffArrivalModal.classList.add('active');
    }
}

// 通知音を再生（簡易的な実装）
function playNotificationSound() {
    // Web Audio API を使用して音を生成
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    // 音の設定
    oscillator.frequency.value = 800; // 周波数 800Hz
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
}

// 店員呼び出し音を再生
function playStaffCallSound() {
    // Web Audio API を使用してピンポーン音を生成
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    
    // 最初の音（高い周波数）
    const oscillator1 = audioContext.createOscillator();
    const gainNode1 = audioContext.createGain();
    oscillator1.connect(gainNode1);
    gainNode1.connect(audioContext.destination);
    oscillator1.frequency.value = 988; // 高い周波数（B5）
    oscillator1.type = 'sine';
    gainNode1.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode1.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.4);
    
    // 次の音（低い周波数）
    const oscillator2 = audioContext.createOscillator();
    const gainNode2 = audioContext.createGain();
    oscillator2.connect(gainNode2);
    gainNode2.connect(audioContext.destination);
    oscillator2.frequency.value = 659; // 低い周波数（E5）
    oscillator2.type = 'sine';
    gainNode2.gain.setValueAtTime(0, audioContext.currentTime + 0.5);
    gainNode2.gain.setValueAtTime(0.3, audioContext.currentTime + 0.5);
    gainNode2.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.9);
    
    oscillator1.start(audioContext.currentTime);
    oscillator1.stop(audioContext.currentTime + 0.4);
    
    oscillator2.start(audioContext.currentTime + 0.5);
    oscillator2.stop(audioContext.currentTime + 0.9);
}

// 画面外クリックで注文パネルを閉じる
document.addEventListener('click', (e) => {
    const orderPanel = document.getElementById('orderPanel');
    if (orderPanel && !orderPanel.contains(e.target) && !e.target.closest('.menu-item')) {
        if (orderPanel.classList.contains('active')) {
            closeOrderPanel();
        }
    }
});


// ============ 言語切り替え機能 ============

// 現在の言語
let currentLanguage = 'ja';

// 翻訳データ
const translations = {
    ja: {
        'menu': 'メニュー',
        'snack': 'おやつ',
        'drink': 'ドリンク',
        'main': 'メイン',
        'dessert': 'デザート',
        'category': 'カテゴリから選ぶ',
        'menu_list': 'メニュー　一覧',
        'admin': '管理者用',
        'language': '言語',
        'quantity': '数量',
        'order': '注文する',
        'waiting': '商品を受け取るまでお待ちください',
        'received': '商品を受け取った',
        'call_staff': '店員呼び出し',
        'back': '戻る',
        'add_menu': 'メニュー追加',
        'manage_category': 'カテゴリ管理',
        'menu_management': 'メニュー管理',
        'staff_waiting': '店員が来るまでお待ちください',
        'staff_arrived': '店員が到着しました',
        'order_confirm_format': '{item} × {quantity}個',
        'description': '説明',
        'price': '価格',
        'save_file': 'ファイル保存',
        'load_file': 'ファイル読み込み',
        'change_title': 'タイトル変更',
        'title': 'タイトル',
        'enter_file_name': 'ファイル名を入力',
        'file_name': 'ファイル名',
        'save': '保存',
        'cancel': 'キャンセル',
        'payment_completed': '決済完了',
        'delete': '削除',
        'sales': '売上管理',
        'sales_count': '売上個数',
        'reset': 'リセット',
        'ticket_thanks': 'ご注文ありがとうございます！',
        'ticket_number': '受付番号',
        'ticket_step': '② 商品を受け取りと会計をしてください。',
        'ticket_warning': '決済はまだ完了してません！',
        'payment_complete_btn': '決済完了',
        'order_confirmed': '{item} × {quantity}個を注文しました。',
        'thank_you': 'ありがとうございました！',
        'close_payment_title': '決済を完了する',
        'close_payment_desc': '決済を完了するには店員にパスワードを入れてもらってください'
    },
    'ja-hiragana': {
        'menu': 'メニュー',
        'snack': 'おやつ',
        'drink': 'ドリンク',
        'main': 'メイン',
        'dessert': 'デザート',
        'category': 'カテゴリから えらぶ',
        'menu_list': 'メニュー　いちらん',
        'admin': 'かんりしゃよう',
        'language': 'げんご',
        'quantity': 'すうりょう',
        'order': 'ちゅうもんする',
        'waiting': 'しょうひんを うけとるまで おまちください',
        'received': 'しょうひんを うけとった',
        'call_staff': 'てんいん よびだし',
        'back': 'もどる',
        'add_menu': 'メニュー ついか',
        'manage_category': 'カテゴリ かんり',
        'menu_management': 'メニュー かんり',
        'staff_waiting': 'てんいんが くるまで おまちください',
        'staff_arrived': 'てんいんが とうちゃくしました',
        'order_confirm_format': '{item} × {quantity}こ',
        'description': 'せつめい',
        'price': 'かかく',
        'save_file': 'ファイルほぞん',
        'load_file': 'ファイルよみこみ',
        'change_title': 'タイトルへんこう',
        'title': 'タイトル',
        'enter_file_name': 'ファイルめいを にゅうりょく',
        'file_name': 'ファイルめい',
        'save': 'ほぞん',
        'cancel': 'キャンセル',
        'payment_completed': 'けっさい かんりょう',
        'delete': 'さくじょ',
        'sales': 'うりあげ かんり',
        'sales_count': 'うりあげ こすう',
        'reset': 'りせっと',
        'ticket_thanks': 'ごちゅうもん ありがとうございます！',
        'ticket_number': 'うけつけ ばんごう',
        'ticket_step': '② しょうひんを うけとりとかいけいを してください。',
        'ticket_warning': 'けっさいは まだ かんりょう してません！',
        'payment_complete_btn': 'けっさいかんりょう',
        'order_confirmed': '{item} × {quantity}こを ちゅうもんしました。',
        'thank_you': 'ありがとうございました！',
        'close_payment_title': 'けっさいを かんりょうする',
        'close_payment_desc': 'けっさいを かんりょうするには てんいんに ぱすわーどを いれてもらってください'
    },
    en: {
        'menu': 'Menu',
        'snack': 'Snack',
        'drink': 'Drink',
        'main': 'Main',
        'dessert': 'Dessert',
        'category': 'Choose by Category',
        'menu_list': 'Menu List',
        'admin': 'Administrator',
        'language': 'Language',
        'quantity': 'Quantity',
        'order': 'Order',
        'waiting': 'Please wait until you receive your order',
        'received': 'Received the product',
        'call_staff': 'Call Staff',
        'back': 'Back',
        'add_menu': 'Add Menu',
        'manage_category': 'Manage Category',
        'menu_management': 'Menu Management',
        'staff_waiting': 'Please wait until staff arrives',
        'staff_arrived': 'Staff has arrived',
        'order_confirm_format': '{item} × {quantity}',
        'description': 'Description',
        'price': 'Price',
        'save_file': 'Save File',
        'load_file': 'Load File',
        'change_title': 'Change Title',
        'title': 'Title',
        'enter_file_name': 'Enter File Name',
        'file_name': 'File Name',
        'save': 'Save',
        'cancel': 'Cancel',
        'payment_completed': 'Payment Complete',
        'delete': 'Delete',
        'sales': 'Sales Management',
        'sales_count': 'Sales Count',
        'reset': 'Reset',
        'ticket_thanks': 'Thank you for your order!',
        'ticket_number': 'Reception Number',
        'ticket_step': '② Please pick up your product and proceed to payment.',
        'ticket_warning': 'Payment is not yet complete!',
        'payment_complete_btn': 'Complete Payment',
        'order_confirmed': '{item} × {quantity} ordered.',
        'thank_you': 'Thank you very much!',
        'close_payment_title': 'Complete Payment',
        'close_payment_desc': 'Please have the staff enter the password to complete payment.'
    }
};

// 言語切り替えボタンのセットアップ
document.addEventListener('DOMContentLoaded', () => {
    const languageBtn = document.getElementById('languageBtn');
    const languageMenu = document.getElementById('languageMenu');
    
    if (languageBtn && languageMenu) {
        languageBtn.addEventListener('click', (e) => {
            e.preventDefault();
            languageMenu.classList.toggle('active');
        });
        
        // 言語オプションのクリックハンドラ
        document.querySelectorAll('.language-option').forEach(option => {
            option.addEventListener('click', (e) => {
                e.preventDefault();
                const lang = option.getAttribute('data-lang');
                changeLanguage(lang);
                languageMenu.classList.remove('active');
            });
        });
    }
    
    // 他の場所をクリックするとメニューを閉じる
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.nav-language')) {
            languageMenu.classList.remove('active');
        }
    });
    
    // 翻訳注意モーダル
    const closeTranslationWarning = document.getElementById('closeTranslationWarning');
    if (closeTranslationWarning) {
        closeTranslationWarning.addEventListener('click', () => {
            document.getElementById('translationWarningModal').classList.remove('active');
            new Audio("./sound/決定ボタンを押す1.mp3").play();
        });
    }
    const translationBackToJa = document.getElementById('translationBackToJa');
    if (translationBackToJa) {
        translationBackToJa.addEventListener('click', () => {
            document.getElementById('translationWarningModal').classList.remove('active');
            changeLanguage('ja');
        });
    }
    const translationToHiragana = document.getElementById('translationToHiragana');
    if (translationToHiragana) {
        translationToHiragana.addEventListener('click', () => {
            document.getElementById('translationWarningModal').classList.remove('active');
            changeLanguage('ja-hiragana');
        });
    }
    
    // 設定タブの追加
    const settingsTabBtn = document.querySelector('.admin-tab-btn[data-tab="settings"]');
    if (settingsTabBtn) {
        settingsTabBtn.addEventListener('click', () => {
            document.querySelectorAll('.admin-tab-btn').forEach(btn => btn.classList.remove('active'));
            settingsTabBtn.classList.add('active');
            document.querySelectorAll('.admin-tab-content').forEach(content => content.classList.remove('active'));
            document.getElementById('settings').classList.add('active');
        });
    }
    
    // タイトル変更フォーム
    const changeTitleForm = document.getElementById('changeTitleForm');
    if (changeTitleForm) {
        changeTitleForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const newTitle = document.getElementById('newTitle').value;
            siteTitle = newTitle;
            localStorage.setItem('siteTitle', newTitle);
            updateSiteTitle();
            alert('タイトルが変更されました！');
            changeTitleForm.reset();
        });
    }
    

    
    // 保存されたタイトルの読み込み
    const savedTitle = localStorage.getItem('siteTitle');
    if (savedTitle) {
        siteTitle = savedTitle;
        updateSiteTitle();
    }

    // マニュアルを開く
    const openManualBtn = document.getElementById('openManualBtn');
    if (openManualBtn) {
        openManualBtn.addEventListener('click', () => {
            window.open('manual.html', '_blank');
        });
    }

    // 売上ページを開く
    const openSalesBtn = document.getElementById('openSalesBtn');
    if (openSalesBtn) {
        openSalesBtn.addEventListener('click', () => {
            window.open('sales.html', '_blank');
        });
    }

    // ズームコントロール
    let zoomLevel = parseInt(localStorage.getItem('zoomLevel')) || 100;
    const zoomInBtn = document.getElementById('zoomInBtn');
    const zoomOutBtn = document.getElementById('zoomOutBtn');
    const zoomResetBtn = document.getElementById('zoomResetBtn');
    const zoomDisplay = document.getElementById('zoomLevelDisplay');

    function applyZoom(level) {
        zoomLevel = Math.max(50, Math.min(200, level));
        document.body.style.zoom = zoomLevel + '%';
        if (zoomDisplay) zoomDisplay.textContent = zoomLevel + '%';
        localStorage.setItem('zoomLevel', zoomLevel);
    }

    if (zoomInBtn) zoomInBtn.addEventListener('click', () => applyZoom(zoomLevel + 10));
    if (zoomOutBtn) zoomOutBtn.addEventListener('click', () => applyZoom(zoomLevel - 10));
    if (zoomResetBtn) zoomResetBtn.addEventListener('click', () => applyZoom(100));

    // 保存されたズームを適用
    applyZoom(zoomLevel);

    // スライド管理UI
    renderSlideList();
    populateSlideCategorySelect();

    const addSlideBtn = document.getElementById('addSlideBtn');

    if (addSlideBtn) {
        addSlideBtn.addEventListener('click', () => {
            document.getElementById('slideEditCategory').value = '';
            document.getElementById('slideEditTitle').value = '';
            document.getElementById('slideEditSubtitle').value = '';
            document.getElementById('slideEditImagePreview').src = '';
            document.getElementById('slideEditImagePreview').style.display = 'none';
            document.querySelector('#slideEditImageUpload .upload-placeholder').style.display = 'block';
            document.getElementById('slideEditForm').dataset.slideIndex = '-1';
            document.getElementById('slideEditModal').classList.add('active');
        });
    }

    // スライド編集フォーム
    const slideEditForm = document.getElementById('slideEditForm');
    if (slideEditForm) {
        slideEditForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const idx = parseInt(slideEditForm.dataset.slideIndex);
            const categoryKey = document.getElementById('slideEditCategory').value;
            const title = document.getElementById('slideEditTitle').value;
            const subtitle = document.getElementById('slideEditSubtitle').value;
            const image = document.getElementById('slideEditImagePreview').src || DEFAULT_IMAGE;
            const slide = { categoryKey: categoryKey || '', title, subtitle, image };

            if (idx === -1) {
                slideData.push(slide);
            } else {
                slideData[idx] = slide;
            }
            saveSlideData();
            renderSlideList();
            renderSlideshow();
            document.getElementById('slideEditModal').classList.remove('active');
        });
    }

    // スライド編集モーダル閉じる
    const closeSlideEditModal = document.getElementById('closeSlideEditModal');
    if (closeSlideEditModal) {
        closeSlideEditModal.addEventListener('click', () => {
            document.getElementById('slideEditModal').classList.remove('active');
        });
    }

    // スライド削除
    const deleteSlideBtn = document.getElementById('deleteSlideBtn');
    if (deleteSlideBtn) {
        deleteSlideBtn.addEventListener('click', () => {
            const idx = parseInt(document.getElementById('slideEditForm').dataset.slideIndex);
            if (idx >= 0 && confirm('このスライドを削除しますか？')) {
                slideData.splice(idx, 1);
                saveSlideData();
                renderSlideList();
                renderSlideshow();
                document.getElementById('slideEditModal').classList.remove('active');
            }
        });
    }

    // カテゴリ連携選択変更時にタイトル・画像を自動反映
    const slideEditCategory = document.getElementById('slideEditCategory');
    if (slideEditCategory) {
        slideEditCategory.addEventListener('change', () => {
            const key = slideEditCategory.value;
            if (key && categoryData[key]) {
                const cat = categoryData[key];
                document.getElementById('slideEditTitle').value = cat.name || '';
                document.getElementById('slideEditSubtitle').value = cat.description || '';
                if (cat.image) {
                    document.getElementById('slideEditImagePreview').src = cat.image;
                    document.getElementById('slideEditImagePreview').style.display = 'block';
                    document.querySelector('#slideEditImageUpload .upload-placeholder').style.display = 'none';
                }
            }
        });
    }

    setupImageUpload('slideEditImageUpload', 'slideEditImageFile', 'slideEditImagePreview');
});

function populateSlideCategorySelect() {
    const select = document.getElementById('slideEditCategory');
    if (!select) return;
    select.innerHTML = '<option value="">（カスタムスライド）</option>';
    Object.entries(categoryData).forEach(([key, data]) => {
        if (key === 'all') return;
        const opt = document.createElement('option');
        opt.value = key;
        opt.textContent = data.name || key;
        select.appendChild(opt);
    });
}

function renderSlideList() {
    const container = document.getElementById('slideList');
    if (!container) return;
    container.innerHTML = '';
    slideData.forEach((slide, i) => {
        const catName = slide.categoryKey && categoryData[slide.categoryKey]
            ? categoryData[slide.categoryKey].name || slide.categoryKey
            : null;
        const div = document.createElement('div');
        div.style.cssText = 'display: flex; align-items: center; gap: 10px; padding: 10px; background: #f9f9f9; border: 1px solid #ddd; border-radius: 6px;';
        div.innerHTML = `
            <img src="${slide.image || DEFAULT_IMAGE}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 4px; flex-shrink: 0;">
            <div style="flex: 1; min-width: 0;">
                <strong style="font-size: 14px;">${slide.title || '（無題）'}</strong>
                ${slide.subtitle ? `<br><span style="font-size: 12px; color: #888;">${slide.subtitle}</span>` : ''}
                ${catName ? `<br><span style="font-size: 11px; color: #4a90d9;">🔗 ${catName}</span>` : ''}
            </div>
            <button class="btn btn-edit slide-edit-btn" data-index="${i}" style="font-size: 11px; padding: 4px 8px; flex-shrink: 0;">編集</button>
            <button class="btn btn-danger slide-del-btn" data-index="${i}" style="font-size: 11px; padding: 4px 8px; flex-shrink: 0;">×</button>
        `;
        container.appendChild(div);
    });
    document.querySelectorAll('.slide-edit-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const i = parseInt(btn.dataset.index);
            const slide = slideData[i];
            document.getElementById('slideEditCategory').value = slide.categoryKey || '';
            document.getElementById('slideEditTitle').value = slide.title || '';
            document.getElementById('slideEditSubtitle').value = slide.subtitle || '';
            document.getElementById('slideEditImagePreview').src = slide.image || DEFAULT_IMAGE;
            document.getElementById('slideEditImagePreview').style.display = 'block';
            document.querySelector('#slideEditImageUpload .upload-placeholder').style.display = 'none';
            document.getElementById('slideEditForm').dataset.slideIndex = i;
            document.getElementById('slideEditModal').classList.add('active');
        });
    });
    document.querySelectorAll('.slide-del-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const i = parseInt(btn.dataset.index);
            if (confirm('このスライドを削除しますか？')) {
                slideData.splice(i, 1);
                saveSlideData();
                renderSlideList();
                renderSlideshow();
            }
        });
    });
}

// 言語を変更
function changeLanguage(lang) {
    try {
        currentLanguage = lang;
        try { localStorage.setItem('selectedLanguage', lang); } catch(e) { console.error('localStorage error:', e); }
        renderCategoryShowcase();
        renderMenuItems('all');
        updateUIText();
        updateCategoryLangBtnStyles();
        if (lang === 'en') {
            const modal = document.getElementById('translationWarningModal');
            if (modal) modal.classList.add('active');
        }
    } catch(e) {
        console.error('changeLanguage error:', e);
    }
}

// UI テキストを更新
function updateUIText() {
    const trans = translations[currentLanguage];
    
    // セクションタイトルを更新
    const featuredSection = document.querySelector('.featured-section h2');
    if (featuredSection) featuredSection.textContent = trans.category || 'カテゴリから選ぶ';
    
    const menuSection = document.querySelector('.menu-section h2');
    if (menuSection) menuSection.textContent = trans.menu_list || 'メニュー　一覧';
    

    
    // ヘッダーの店員呼び出しボタンを更新
    const callStaffText = document.getElementById('callStaffText');
    if (callStaffText) {
        callStaffText.textContent = trans.call_staff || 'てんいんよびだし';
    }
    
    // 管理者ボタンを更新
    document.getElementById('adminBtn').textContent = trans.admin || '管理者用';
    
    // 管理画面のタイトルを更新
    const adminTitle = document.querySelector('#adminModal .modal-header h2');
    if (adminTitle) adminTitle.textContent = trans.menu_management || 'メニュー管理';
    
    // タブボタンを更新
    const tabs = document.querySelectorAll('.admin-tab-btn');
    if (tabs[0]) tabs[0].textContent = trans.menu_list || 'メニュー一覧';
    if (tabs[1]) tabs[1].textContent = trans.add_menu || 'メニュー追加';
    if (tabs[2]) tabs[2].textContent = trans.manage_category || 'カテゴリ管理';
    if (tabs[3]) tabs[3].textContent = '設定';
    
    // 設定タブのUIを更新
    const changeTitleLabel = document.querySelector('#changeTitleForm label');
    if (changeTitleLabel) changeTitleLabel.textContent = trans.title + ':' || 'タイトル:';
    const changeTitleBtn = document.querySelector('#changeTitleForm button');
    if (changeTitleBtn) changeTitleBtn.textContent = trans.change_title || 'タイトルを変更';
    const saveFileBtn = document.getElementById('saveFileBtn');
    if (saveFileBtn) saveFileBtn.textContent = trans.save_file || 'ファイル保存';
    const loadFileBtn = document.getElementById('loadFileBtn');
    if (loadFileBtn) loadFileBtn.textContent = trans.load_file || 'ファイル読み込み';
    
    // ファイル名モーダルのUIを更新
    const fileNameModalTitle = document.getElementById('fileNameModalTitle');
    if (fileNameModalTitle) fileNameModalTitle.textContent = trans.enter_file_name || 'ファイル名を入力';
    const fileNameLabel = document.querySelector('#fileNameForm label');
    if (fileNameLabel) fileNameLabel.textContent = trans.file_name || 'ファイル名';
    const fileNameFormButtons = document.querySelectorAll('#fileNameForm button');
    if (fileNameFormButtons[0]) fileNameFormButtons[0].textContent = trans.save || '保存';
    if (fileNameFormButtons[1]) fileNameFormButtons[1].textContent = trans.cancel || 'キャンセル';
    
    // 注文パネルのテキストを更新
    const quantityLabel = document.querySelector('.order-panel-quantity label');
    if (quantityLabel) quantityLabel.textContent = trans.quantity || '数量：';
    
    const descriptionLabel = document.getElementById('descriptionLabel');
    if (descriptionLabel) descriptionLabel.textContent = trans.description + ':' || '説明:';
    
    const priceLabel = document.getElementById('priceLabel');
    if (priceLabel) priceLabel.textContent = trans.price + ':' || '価格:';
    
    const orderBtn = document.getElementById('orderBtn');
    if (orderBtn) orderBtn.textContent = trans.order || '注文する';
    
    // 決済完了画面のテキストを更新
    const paymentWaitingMessage = document.getElementById('paymentWaitingMessage');
    if (paymentWaitingMessage) paymentWaitingMessage.textContent = trans.waiting || '商品を受け取るまでお待ちください';
    
    const receivedBtn = document.getElementById('receivedBtn');
    if (receivedBtn) receivedBtn.textContent = trans.received || '商品を受け取った';
    
    // 決済完了画面の店員呼び出しボタンを更新
    const paymentCallStaffBtn = document.getElementById('callStaffBtn');
    if (paymentCallStaffBtn) paymentCallStaffBtn.textContent = trans.call_staff || '店員呼び出し';
    
    // 店員到着モーダルのテキストを更新
    const staffWaitingMessage = document.getElementById('staffWaitingMessage');
    if (staffWaitingMessage) staffWaitingMessage.textContent = trans.staff_waiting || '店員が来るまでお待ちください';
    
    const staffArrivedBtn = document.getElementById('staffArrivedBtn');
    if (staffArrivedBtn) staffArrivedBtn.textContent = trans.staff_arrived || '店員が到着しました';
    
    // テンキーの削除ボタンを更新
    const numpadDeleteButtons = document.querySelectorAll('.numpad-delete-text');
    numpadDeleteButtons.forEach(btn => {
        btn.textContent = trans.delete || '削除';
    });
    
    // チケット画面のテキストを更新
    const ticketThanks = document.querySelector('.ticket-thanks');
    if (ticketThanks) ticketThanks.textContent = trans.ticket_thanks || 'ご注文ありがとうございます！';
    const ticketNumberLabel = document.querySelector('.ticket-number-label');
    if (ticketNumberLabel) ticketNumberLabel.textContent = trans.ticket_number || '受付番号';
    const ticketStep = document.querySelector('.ticket-step');
    if (ticketStep) ticketStep.textContent = trans.ticket_step || '② 商品を受け取りと会計をしてください。';
    const ticketWarning = document.querySelector('.ticket-warning');
    if (ticketWarning) ticketWarning.textContent = trans.ticket_warning || '決済はまだ完了してません！';
    const paymentCompleteBtn = document.getElementById('closePaymentWithPasswordBtn');
    if (paymentCompleteBtn) paymentCompleteBtn.textContent = trans.payment_complete_btn || '決済完了';
    const paymentCallStaffBtn2 = document.getElementById('callStaffBtnPayment');
    if (paymentCallStaffBtn2) paymentCallStaffBtn2.textContent = trans.call_staff || '店員呼び出し';
    
    // 決済完了ポップアップのテキスト
    const paymentCompletedText = document.getElementById('paymentCompletedText');
    if (paymentCompletedText) paymentCompletedText.textContent = trans.payment_completed || '決済完了';
    const paymentCompletedThanks = document.querySelector('.payment-completed-content p');
    if (paymentCompletedThanks) paymentCompletedThanks.textContent = trans.thank_you || 'ありがとうございました！';
    
    // パスワードモーダルのテキスト
    const closePaymentTitle = document.querySelector('#closePaymentPasswordModal .modal-header h2');
    if (closePaymentTitle) closePaymentTitle.textContent = trans.close_payment_title || '決済を完了する';
    const closePaymentDesc = document.querySelector('#closePaymentPasswordModal .order-confirm-message p strong');
    if (closePaymentDesc) closePaymentDesc.textContent = trans.close_payment_desc || '決済を完了するには店員にパスワードを入れてもらってください';
    
    // 注文確認メッセージを更新
    updateOrderConfirmMessage();
}

// ページ読み込み時に保存された言語を復元
document.addEventListener('DOMContentLoaded', () => {
    const savedLanguage = localStorage.getItem('selectedLanguage');
    if (savedLanguage) {
        currentLanguage = savedLanguage;
    }
    updateUIText();
});

// 翻訳関数
function translate(key) {
    return translations[currentLanguage][key] || translations.ja[key] || key;
}

// サイトタイトルを更新
function updateSiteTitle() {
    const headerLink = document.querySelector('.nav-item.active');
    if (headerLink) {
        headerLink.textContent = siteTitle;
    }
    document.title = siteTitle;
}

// 画像URLからBase64データを取得（CORS対応）
async function fetchImageAsBase64(url) {
    // 既にdata: URLの場合はそのまま返す
    if (url.startsWith('data:')) {
        return url;
    }
    
    return new Promise((resolve) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        
        img.onload = function() {
            try {
                const canvas = document.createElement('canvas');
                canvas.width = img.width;
                canvas.height = img.height;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0);
                
                // 画像形式を判定
                let mimeType = 'image/png';
                if (url.endsWith('.jpg') || url.endsWith('.jpeg')) {
                    mimeType = 'image/jpeg';
                } else if (url.endsWith('.gif')) {
                    mimeType = 'image/gif';
                } else if (url.endsWith('.webp')) {
                    mimeType = 'image/webp';
                }
                
                const dataUrl = canvas.toDataURL(mimeType);
                resolve(dataUrl);
            } catch (error) {
                console.error('Canvasを使った画像変換に失敗しました:', url, error);
                resolve(null);
            }
        };
        
        img.onerror = function() {
            console.warn('画像の読み込みに失敗しました（スキップします）:', url);
            resolve(null);
        };
        
        // キャッシュ回避のためタイムスタンプを追加
        img.src = url + (url.includes('?') ? '&' : '?') + '_t=' + Date.now();
    });
}

// データをZIPファイルに保存
async function saveDataToFile(fileName = 'menu_data') {
    const zip = new JSZip();
    const imagesFolder = zip.folder('images');
    
    // データのコピーを作成（元のデータを変更しないため）
    const data = {
        menuItems: JSON.parse(JSON.stringify(menuItems)),
        categories: JSON.parse(JSON.stringify(categoryData)),
        siteTitle: siteTitle,
        totalVisitors: totalVisitors,
        salesData: salesData,
        slideData: slideData
    };
    
    // メニューアイテムの画像を取得してZIPに追加
    const imagePromises = [];
    data.menuItems.forEach((item, index) => {
        if (item.image && (item.image.startsWith('http') || item.image.startsWith('data:'))) {
            const promise = fetchImageAsBase64(item.image).then(base64 => {
                if (base64) {
                    // Base64からblobを作成
                    const [header, dataPart] = base64.split(',');
                    const isBase64 = header.includes('base64');
                    const mimeType = header.match(/:(.*?);/)?.[1] || 'image/png';
                    const ext = mimeType.split('/')[1] || 'png';
                    const imageFileName = `menu_item_${index}.${ext}`;
                    if (isBase64) {
                        const binary = atob(dataPart);
                        const array = new Uint8Array(binary.length);
                        for (let i = 0; i < binary.length; i++) {
                            array[i] = binary.charCodeAt(i);
                        }
                        imagesFolder.file(imageFileName, array);
                        // 画像パスを更新
                        item.image = `images/${imageFileName}`;
                    }
                }
            });
            imagePromises.push(promise);
        }
    });
    
    // カテゴリの画像を取得してZIPに追加
    Object.entries(data.categories).forEach(([key, category]) => {
        if (category.image && (category.image.startsWith('http') || category.image.startsWith('data:'))) {
            const promise = fetchImageAsBase64(category.image).then(base64 => {
                if (base64) {
                    const [header, dataPart] = base64.split(',');
                    const isBase64 = header.includes('base64');
                    const mimeType = header.match(/:(.*?);/)?.[1] || 'image/png';
                    const ext = mimeType.split('/')[1] || 'png';
                    const imageFileName = `category_${key}.${ext}`;
                    if (isBase64) {
                        const binary = atob(dataPart);
                        const array = new Uint8Array(binary.length);
                        for (let i = 0; i < binary.length; i++) {
                            array[i] = binary.charCodeAt(i);
                        }
                        imagesFolder.file(imageFileName, array);
                        // 画像パスを更新
                        category.image = `images/${imageFileName}`;
                    }
                }
            });
            imagePromises.push(promise);
        }
    });
    
    // すべての画像の取得が完了するのを待つ
    await Promise.all(imagePromises);
    
    // 更新されたデータをJSONに保存
    zip.file('menu_data.json', JSON.stringify(data, null, 2));
    
    // ZIPファイルを生成してダウンロード
    const zipBlob = await zip.generateAsync({ type: 'blob' });
    const url = URL.createObjectURL(zipBlob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${fileName}.zip`;
    a.click();
    URL.revokeObjectURL(url);
}

// ファイルからデータを読み込み
async function loadDataFromFile(e) {
    const file = e.target.files[0];
    if (!file) return;
    
    try {
        // ZIPファイルかJSONファイルか判定
        if (file.name.endsWith('.zip')) {
            // ZIPファイルの読み込み
            const zip = await JSZip.loadAsync(file);
            
            // JSONファイルの読み込み
            const jsonFile = zip.file('menu_data.json');
            if (!jsonFile) {
                alert('ZIPファイル内にmenu_data.jsonが見つかりません。');
                return;
            }
            const jsonData = await jsonFile.async('text');
            const data = JSON.parse(jsonData);
            
            // 画像ファイルをBase64に変換してデータを更新
            const imageFiles = zip.folder('images');
            if (imageFiles) {
                // メニューアイテムの画像を処理
                for (let item of data.menuItems || []) {
                    if (item.image && item.image.startsWith('images/')) {
                        const fileName = item.image.replace('images/', '');
                        const imageFile = imageFiles.file(fileName);
                        if (imageFile) {
                            const imageBlob = await imageFile.async('blob');
                            const base64 = await new Promise((resolve, reject) => {
                                const reader = new FileReader();
                                reader.onloadend = () => resolve(reader.result);
                                reader.onerror = reject;
                                reader.readAsDataURL(imageBlob);
                            });
                            item.image = base64;
                        }
                    }
                }
                
                // カテゴリの画像を処理
                for (let key of Object.keys(data.categories || {})) {
                    const category = data.categories[key];
                    if (category.image && category.image.startsWith('images/')) {
                        const fileName = category.image.replace('images/', '');
                        const imageFile = imageFiles.file(fileName);
                        if (imageFile) {
                            const imageBlob = await imageFile.async('blob');
                            const base64 = await new Promise((resolve, reject) => {
                                const reader = new FileReader();
                                reader.onloadend = () => resolve(reader.result);
                                reader.onerror = reject;
                                reader.readAsDataURL(imageBlob);
                            });
                            category.image = base64;
                        }
                    }
                }
            }
            
            // データを適用
            if (data.menuItems) {
                menuItems = data.menuItems;
                localStorage.setItem('menuItems', JSON.stringify(menuItems));
            }
            if (data.categories) {
                categoryData = data.categories;
                localStorage.setItem('categoryData', JSON.stringify(categoryData));
            }
            if (data.siteTitle) {
                siteTitle = data.siteTitle;
                localStorage.setItem('siteTitle', siteTitle);
                updateSiteTitle();
            }
            if (data.totalVisitors !== undefined) {
                totalVisitors = data.totalVisitors;
                localStorage.setItem('totalVisitors', totalVisitors);
                updateVisitorDisplay();
            }
            if (data.salesData) {
                salesData = data.salesData;
                localStorage.setItem('salesData', JSON.stringify(salesData));
            }
            if (data.slideData) {
                slideData = data.slideData;
                localStorage.setItem('slideData', JSON.stringify(slideData));
            }
        } else if (file.name.endsWith('.json')) {
            // JSONファイルの読み込み（後方互換性）
            const reader = new FileReader();
            reader.onload = function(event) {
                const data = JSON.parse(event.target.result);
                if (data.menuItems) {
                    menuItems = data.menuItems;
                    localStorage.setItem('menuItems', JSON.stringify(menuItems));
                }
                if (data.categories) {
                    categoryData = data.categories;
                    localStorage.setItem('categoryData', JSON.stringify(categoryData));
                }
                if (data.siteTitle) {
                    siteTitle = data.siteTitle;
                    localStorage.setItem('siteTitle', siteTitle);
                    updateSiteTitle();
                }
                if (data.totalVisitors !== undefined) {
                    totalVisitors = data.totalVisitors;
                    localStorage.setItem('totalVisitors', totalVisitors);
                    updateVisitorDisplay();
                }
                if (data.salesData) {
                    salesData = data.salesData;
                    localStorage.setItem('salesData', JSON.stringify(salesData));
                }
                if (data.slideData) {
                    slideData = data.slideData;
                    localStorage.setItem('slideData', JSON.stringify(slideData));
                }
            };
            reader.readAsText(file);
        } else {
            alert('ZIPまたはJSONファイルを選択してください。');
            return;
        }
        
        // UIを更新
        renderCategoryShowcase();
        renderMenuItems('all');
        renderMenuList();
        renderSlideList();
        populateSlideCategorySelect();
        updateUIText();
        alert('データの読み込みが完了しました！');
    } catch (error) {
        console.error('ファイル読み込みエラー:', error);
        alert('ファイルの読み込みに失敗しました。正しいZIPまたはJSONファイルを選択してください。');
    }
    
    e.target.value = ''; // 入力をリセット
}

// ============ 注文処理の追加機能 ============

// 注文を確定する関数
function confirmOrder() {
    if (!currentOrder) return;
    
    const { item, quantity } = currentOrder;
    
    // 商品名を翻訳
    let itemName;
    if (currentLanguage === 'en') {
        itemName = item.nameEnglish || item.name;
    } else if (currentLanguage === 'ja-hiragana') {
        itemName = item.nameHiragana || item.name;
    } else {
        itemName = item.name;
    }
    
    // ログに記録（管理者が後で確認できるように）
    console.log('注文確定:', itemName, '×', quantity);
    
    // 決済完了画面を表示（既に表示されているはず）
    // 5秒後に自動的に決済完了画面を消す
    setTimeout(() => {
        document.getElementById('paymentComplete').classList.remove('active');
        currentOrder = null;
    }, 5000);
}

// 注文キャンセル関数
function cancelOrder() {
    document.getElementById('paymentComplete').classList.remove('active');
    document.getElementById('closePaymentPasswordModal').classList.remove('active');
    currentOrder = null;
}
