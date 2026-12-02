/**
 * @file main.js
 * @description Точка входа приложения. Инициализирует авторизацию.
 * @version 2.0.0
 */

document.addEventListener('DOMContentLoaded', async () => {
    // Инициализируем менеджер авторизации
    if (window.authManager) {
        await window.authManager.init();
    } else {
        console.error('AuthManager not loaded');
    }
});