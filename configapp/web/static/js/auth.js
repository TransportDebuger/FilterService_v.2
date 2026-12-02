/**
 * @file auth.js
 * @description Модуль управления авторизацией и JWT-токенами.
 * @version 1.0.1
 */
class AuthManager {
    constructor() {
        this.accessToken = null;
        this.refreshTokenValue = null; // <-- ПЕРЕИМЕНОВАНО для избежания конфликта с методом
        this.tokenExpiry = null;
        
        this._loadFromStorage();
        this._initEventListeners();
    }

    /**
     * Загружает токены из localStorage при инициализации.
     * @private
     */
    _loadFromStorage() {
        this.accessToken = localStorage.getItem('accessToken');
        this.refreshTokenValue = localStorage.getItem('refreshToken'); // <-- Обновлено
        this.tokenExpiry = localStorage.getItem('tokenExpiry');
    }

    /**
     * Сохраняет токены в localStorage.
     * @private
     */
    _saveToStorage() {
        if (this.accessToken) {
            localStorage.setItem('accessToken', this.accessToken);
        }
        if (this.refreshTokenValue) { // <-- Обновлено
            localStorage.setItem('refreshToken', this.refreshTokenValue); // <-- Обновлено
        }
        if (this.tokenExpiry) {
            localStorage.setItem('tokenExpiry', this.tokenExpiry);
        }
    }

    /**
     * Очищает токены из localStorage.
     * @private
     */
    _clearStorage() {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('tokenExpiry');
        this.accessToken = null;
        this.refreshTokenValue = null; // <-- Обновлено
        this.tokenExpiry = null;
    }

    /**
     * Инициализирует обработчики событий формы авторизации.
     * @private
     */
    _initEventListeners() {
        const loginForm = document.getElementById('login-form');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => this._handleLogin(e));
        }
        const logoutBtn = document.getElementById('btn-logout');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => this.logout());
        }
    }

    /**
     * Обрабатывает отправку формы авторизации.
     * @private
     */
    async _handleLogin(event) {
        event.preventDefault();
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        const errorDiv = document.getElementById('login-error');
        
        try {
            const response = await fetch('/api/v1/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ username, password })
            });
            
            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.error || 'Неверные учетные данные');
            }
            
            const data = await response.json();
            
            // Сохраняем токены
            this.accessToken = data.access_token;
            this.refreshTokenValue = data.refresh_token; // <-- Обновлено
            
            // Декодируем токен для получения времени истечения
            const payload = JSON.parse(atob(this.accessToken.split('.')[1]));
            this.tokenExpiry = payload.exp * 1000; // Конвертируем в миллисекунды
            
            this._saveToStorage();
            
            // Скрываем модальное окно и показываем интерфейс
            this._showInterface();
            
            // Инициализируем UI
            if (window.initUI) {
                await window.initUI();
            }
        } catch (e) {
            errorDiv.textContent = e.message;
            errorDiv.style.display = 'block';
        }
    }

    /**
     * Проверяет наличие валидного токена.
     * @returns {boolean}
     */
    isAuthenticated() {
        if (!this.accessToken) {
            return false;
        }
        // Проверяем время истечения
        if (this.tokenExpiry && Date.now() >= this.tokenExpiry) {
            return false;
        }
        return true;
    }

    /**
     * Возвращает access-токен для использования в запросах.
     * @returns {string|null}
     */
    getAccessToken() {
        return this.accessToken;
    }

    /**
     * Пытается обновить токен используя refresh-токен.
     * @returns {Promise<boolean>}
     */
    async refreshToken() {
        if (!this.refreshTokenValue) { // <-- Обновлено
            return false;
        }
        
        try {
            const response = await fetch('/api/v1/auth/refresh', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ refresh_token: this.refreshTokenValue }) // <-- Обновлено
            });
            
            if (!response.ok) {
                return false;
            }
            
            const data = await response.json();
            this.accessToken = data.access_token;
            this.refreshTokenValue = data.refresh_token; // <-- Обновлено
            
            const payload = JSON.parse(atob(this.accessToken.split('.')[1]));
            this.tokenExpiry = payload.exp * 1000;
            
            this._saveToStorage();
            return true;
        } catch (e) {
            console.error('Token refresh failed:', e);
            return false;
        }
    }

    /**
     * Выполняет выход из системы.
     */
    logout() {
    this.accessToken = null;
    this.refreshTokenValue = null;
    this.tokenExpiry = null;
    this._clearStorage();
    
    // ИСПРАВЛЕНО: Останавливаем фоновый опрос перед скрытием интерфейса
    if (window.stopServiceStatusPolling) {
        window.stopServiceStatusPolling();
    }
    
    // Скрываем интерфейс и показываем форму авторизации
    this._showAuthModal();
    
    if (window.showToast) {
        window.showToast('Вы вышли из системы', 'info');
    }
}

    /**
     * Показывает модальное окно авторизации.
     * @private
     */
    _showAuthModal() {
        document.getElementById('auth-modal').style.display = 'flex';
        document.getElementById('main-interface').style.display = 'none';
    }

    /**
     * Показывает основной интерфейс.
     * @private
     */
    _showInterface() {
        document.getElementById('auth-modal').style.display = 'none';
        document.getElementById('main-interface').style.display = 'block';
    }

    /**
     * Инициализирует состояние интерфейса при загрузке страницы.
     */
    async init() {
        if (this.isAuthenticated()) {
            this._showInterface();
            if (window.initUI) {
                await window.initUI();
            }
        } else {
            this._showAuthModal();
        }
    }
}

// Глобальный экземпляр менеджера авторизации
window.authManager = new AuthManager();