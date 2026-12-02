/**
 * @file api.js
 * @description Модуль для работы с REST API с автоматической авторизацией.
 * @version 2.0.0
 */

/**
 * Выполняет HTTP-запрос с автоматическим добавлением токена авторизации.
 * @param {string} url - URL эндпоинта
 * @param {Object} options - Опции fetch
 * @returns {Promise<Response>}
 */
async function authenticatedFetch(url, options = {}) {
    // Добавляем заголовок Authorization, если есть токен
    if (window.authManager && window.authManager.isAuthenticated()) {
        options.headers = options.headers || {};
        options.headers['Authorization'] = `Bearer ${window.authManager.getAccessToken()}`;
    }
    
    let response = await fetch(url, options);
    
    // ИСПРАВЛЕНО: Пытаемся обновить токен ТОЛЬКО если он у нас был
    if (response.status === 401 && window.authManager && window.authManager.isAuthenticated()) {
        const refreshed = await window.authManager.refreshToken();
        if (refreshed) {
            // Повторяем запрос с новым токеном
            options.headers['Authorization'] = `Bearer ${window.authManager.getAccessToken()}`;
            response = await fetch(url, options);
        } else {
            // Не удалось обновить токен - выходим
            window.authManager.logout();
            throw new Error('Сессия истекла. Выполните вход заново.');
        }
    }
    
    return response;
}

// Экспорт в глобальную область
window.authenticatedFetch = authenticatedFetch;