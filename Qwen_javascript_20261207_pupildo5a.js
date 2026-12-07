// Инициализация приложения
class DatingApp {
    constructor() {
        this.currentUser = null;
        this.users = [];
        this.matches = [];
        this.currentIndex = 0;
        
        // Ждем полной загрузки DOM
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.init());
        } else {
            this.init();
        }
    }

    init() {
        console.log('Приложение инициализировано');
        this.setupEventListeners();
        this.loadMockData();
    }

    // Настройка обработчиков событий
    setupEventListeners() {
        // Вход
        const loginBtn = document.getElementById('login-btn');
        if (loginBtn) {
            loginBtn.addEventListener('click', () => {
                console.log('Кнопка входа нажата');
                this.login();
            });
        }

        // Навигация по вкладкам
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const tab = e.target.dataset.tab;
                console.log('Переключение на вкладку:', tab);
                this.switchTab(tab);
            });
        });

        // Лайк/Дизлайк
        const likeBtn = document.getElementById('like-btn');
        const dislikeBtn = document.getElementById('dislike-btn');
        
        if (likeBtn) {
            likeBtn.addEventListener('click', () => {
                console.log('Лайк');
                this.likeUser();
            });
        }

        if (dislikeBtn) {
            dislikeBtn.addEventListener('click', () => {
                console.log('Дизлайк');
                this.dislikeUser();
            });
        }

        // Сохранение профиля
        const profileForm = document.getElementById('edit-profile-form');
        if (profileForm) {
            profileForm.addEventListener('submit', (e) => {
                e.preventDefault();
                console.log('Сохранение профиля');
                this.saveProfile();
            });
        }
    }

    // Авторизация через VK
    login() {
        console.log('Выполняется вход...');
        
        // Для демо используем тестовые данные
        this.currentUser = {
            id: 1,
            name: 'Иван Петров',
            avatar: 'https://via.placeholder.com/150/667eea/ffffff?text=IP',
            age: 25,
            city: 'Москва',
            bio: 'Люблю путешествия и музыку',
            interests: ['музыка', 'спорт', 'путешествия']
        };

        console.log('Пользователь:', this.currentUser);
        this.showMainScreen();
        this.updateUserInfo();
        this.loadNextCard();
    }

    // Показать главный экран
    showMainScreen() {
        const authScreen = document.getElementById('auth-screen');
        const mainScreen = document.getElementById('main-screen');
        
        if (authScreen && mainScreen) {
            authScreen.classList.remove('active');
            mainScreen.classList.add('active');
            console.log('Главный экран отображен');
        }
    }

    // Обновить информацию о пользователе
    updateUserInfo() {
        const userAvatar = document.getElementById('user-avatar');
        const userName = document.getElementById('user-name');
        const profilePhoto = document.getElementById('profile-photo');
        const profileName = document.getElementById('profile-name');
        const profileAge = document.getElementById('profile-age');
        const bioInput = document.getElementById('bio-input');
        const interestsInput = document.getElementById('interests-input');
        const cityInput = document.getElementById('city-input');

        if (userAvatar) userAvatar.src = this.currentUser.avatar;
        if (userName) userName.textContent = this.currentUser.name;
        
        if (profilePhoto) profilePhoto.src = this.currentUser.avatar;
        if (profileName) profileName.textContent = this.currentUser.name;
        if (profileAge) profileAge.textContent = `${this.currentUser.age} лет`;
        if (bioInput) bioInput.value = this.currentUser.bio || '';
        if (interestsInput) interestsInput.value = this.currentUser.interests?.join(', ') || '';
        if (cityInput) cityInput.value = this.currentUser.city || '';
        
        console.log('Информация пользователя обновлена');
    }

    // Переключение вкладок
    switchTab(tabName) {
        // Убрать активность со всех кнопок
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
        });

        // Убрать активность со всех вкладок
        document.querySelectorAll('.tab-content').forEach(tab => {
            tab.classList.remove('active');
        });

        // Активировать выбранную кнопку
        const activeBtn = document.querySelector(`[data-tab="${tabName}"]`);
        if (activeBtn) {
            activeBtn.classList.add('active');
        }

        // Активировать выбранную вкладку
        const activeTab = document.getElementById(`${tabName}-tab`);
        if (activeTab) {
            activeTab.classList.add('active');
        }

        // Загрузить данные для вкладки
        if (tabName === 'matches') {
            this.renderMatches();
        } else if (tabName === 'messages') {
            this.renderConversations();
        }
        
        console.log('Вкладка переключена:', tabName);
    }

    // Загрузка тестовых данных
    loadMockData() {
        this.users = [
            {
                id: 2,
                name: 'Анна Смирнова',
                avatar: 'https://via.placeholder.com/400x350/FF6B9D/FFFFFF?text=Anna',
                age: 23,
                city: 'Санкт-Петербург',
                bio: 'Фотограф и путешественник'
            },
            {
                id: 3,
                name: 'Мария Иванова',
                avatar: 'https://via.placeholder.com/400x350/C44569/FFFFFF?text=Maria',
                age: 26,
                city: 'Москва',
                bio: 'Обожаю кофе и книги'
            },
            {
                id: 4,
                name: 'Елена Козлова',
                avatar: 'https://via.placeholder.com/400x350/786FA6/FFFFFF?text=Elena',
                age: 24,
                city: 'Казань',
                bio: 'Спортсменка и активистка'
            },
            {
                id: 5,
                name: 'Ольга Новикова',
                avatar: 'https://via.placeholder.com/400x350/F8B500/FFFFFF?text=Olga',
                age: 27,
                city: 'Новосибирск',
                bio: 'Художник и мечтатель'
            }
        ];
        console.log('Загружено пользователей:', this.users.length);
    }

    // Загрузить следующую карточку
    loadNextCard() {
        if (this.currentIndex >= this.users.length) {
            this.currentIndex = 0;
        }

        const user = this.users[this.currentIndex];
        
        const cardPhoto = document.getElementById('card-photo');
        const cardName = document.getElementById('card-name');
        const cardAge = document.getElementById('card-age');
        const cardBio = document.getElementById('card-bio');

        if (cardPhoto) cardPhoto.src = user.avatar;
        if (cardName) cardName.textContent = user.name;
        if (cardAge) cardAge.textContent = `${user.age} лет, ${user.city}`;
        if (cardBio) cardBio.textContent = user.bio;
        
        console.log('Загружена карточка:', user.name);
    }

    // Лайк пользователя
    likeUser() {
        const currentUser = this.users[this.currentIndex];
        
        // Добавить в пары
        this.matches.push(currentUser);
        console.log('Добавлен в пары:', currentUser.name);
        
        // Анимация лайка
        this.animateCard('right');
        
        setTimeout(() => {
            this.currentIndex++;
            this.loadNextCard();
        }, 300);
    }

    // Дизлайк пользователя
    dislikeUser() {
        console.log('Дизлайк пользователя');
        
        // Анимация дизлайка
        this.animateCard('left');
        
        setTimeout(() => {
            this.currentIndex++;
            this.loadNextCard();
        }, 300);
    }

    // Анимация карточки
    animateCard(direction) {
        const card = document.getElementById('current-card');
        if (!card) return;
        
        const translateX = direction === 'right' ? 200 : -200;
        const rotate = direction === 'right' ? 30 : -30;
        
        card.style.transition = 'transform 0.3s';
        card.style.transform = `translateX(${translateX}px) rotate(${rotate}deg)`;
        
        setTimeout(() => {
            card.style.transition = 'none';
            card.style.transform = 'translateX(0) rotate(0)';
        }, 300);
    }

    // Отобразить список пар
    renderMatches() {
        const container = document.getElementById('matches-list');
        if (!container) return;
        
        container.innerHTML = '';

        if (this.matches.length === 0) {
            container.innerHTML = '<p style="text-align: center; color: #999;">У вас пока нет пар</p>';
            return;
        }

        this.matches.forEach(match => {
            const matchItem = document.createElement('div');
            matchItem.className = 'match-item';
            matchItem.innerHTML = `
                <img src="${match.avatar}" alt="${match.name}">
                <p>${match.name}</p>
            `;
            container.appendChild(matchItem);
        });
        
        console.log('Отображено пар:', this.matches.length);
    }

    // Отобразить диалоги
    renderConversations() {
        const container = document.getElementById('conversations-list');
        if (!container) return;
        
        container.innerHTML = '';

        if (this.matches.length === 0) {
            container.innerHTML = '<p style="text-align: center; color: #999;">Начните общение, найдя пару!</p>';
            return;
        }

        this.matches.forEach(match => {
            const conversation = document.createElement('div');
            conversation.className = 'conversation-item';
            conversation.innerHTML = `
                <img src="${match.avatar}" alt="${match.name}">
                <div>
                    <h4>${match.name}</h4>
                    <p style="color: #999;">Нажмите, чтобы начать чат</p>
                </div>
            `;
            container.appendChild(conversation);
        });
    }

    // Сохранить профиль
    saveProfile() {
        const bioInput = document.getElementById('bio-input');
        const interestsInput = document.getElementById('interests-input');
        const cityInput = document.getElementById('city-input');

        if (bioInput) this.currentUser.bio = bioInput.value;
        if (interestsInput) this.currentUser.interests = interestsInput.value.split(',').map(i => i.trim());
        if (cityInput) this.currentUser.city = cityInput.value;
        
        alert('Профиль сохранен!');
        console.log('Профиль обновлен');
    }
}

// Запуск приложения
console.log('Скрипт загружен');