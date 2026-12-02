/**
 * @file ui.js
 * @description Управление пользовательским интерфейсом.
 * @version 2.1.0
 */

// Глобальный экземпляр редактора конфигурации
let configEditor = null;
let statusPollingInterval = null; // <-- ДОБАВЛЕНО: Хранение ID интервала

/**
 * Инициализирует вкладки и обработчики событий.
 */
async function initUI() {
    initTabs();
    await initConfigEditor();
    initServiceStatusPolling();
}

/**
 * Инициализирует переключение вкладок.
 */
function initTabs() {
    const tabs = document.querySelectorAll('.tab-btn');
    const contents = document.querySelectorAll('.tab-content');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Сброс активных классов
            tabs.forEach(t => t.classList.remove('active'));
            contents.forEach(c => c.classList.remove('active'));
            
            // Активация выбранной вкладки
            tab.classList.add('active');
            const targetId = tab.getAttribute('data-tab');
            document.getElementById(targetId).classList.add('active');
            
            // Ленивая загрузка данных при переключении вкладок
            // ИСПРАВЛЕНО: строки теперь совпадают с data-tab в index.html
            if (targetId === 'comparison') {
                this.comparisonManager.loadLists();
            } else if (targetId === 'export-profiles') {
                this.profilesManager.loadProfiles();
            } else if (targetId === 'export-manifest') {
                this.manifestManager.loadManifest();
            }
        });
    });
}

/**
 * Инициализирует JSONEditor для вкладки конфигурации.
 */
async function initConfigEditor() {
    try {
        // Загружаем схему
        const schemaResponse = await authenticatedFetch('/api/v1/config/schema');
        if (!schemaResponse.ok) {
            throw new Error('Failed to load schema');
        }
        const schema = await schemaResponse.json();
        
        // Загружаем текущую конфигурацию
        const configResponse = await authenticatedFetch('/api/v1/config');
        if (!configResponse.ok) {
            throw new Error('Failed to load configuration');
        }
        const config = await configResponse.json();
        
        // Инициализируем редактор
        configEditor = new ConfigEditor('jsoneditor-container', schema);
        configEditor.loadData(config);
        
        // Привязываем обработчики кнопок
        document.getElementById('mode-tree').addEventListener('click', () => configEditor.switchMode('tree'));
        document.getElementById('mode-code').addEventListener('click', () => configEditor.switchMode('code'));
        document.getElementById('mode-form').addEventListener('click', () => configEditor.switchMode('form'));
        
        document.getElementById('btn-format').addEventListener('click', () => {
            try {
                configEditor.format();
                showToast('JSON отформатирован', 'success');
            } catch (e) {
                showToast(e.message, 'error');
            }
        });
        
        document.getElementById('btn-compact').addEventListener('click', () => {
            try {
                configEditor.compact();
                showToast('JSON сжат', 'success');
            } catch (e) {
                showToast(e.message, 'error');
            }
        });
        
        document.getElementById('btn-reload').addEventListener('click', async () => {
            if (configEditor.hasUnsavedChanges()) {
                if (!confirm('Есть несохраненные изменения. Перезагрузить из сервера?')) {
                    return;
                }
            }
            await reloadConfig();
        });
        
        document.getElementById('btn-save-config').addEventListener('click', saveConfig);
        
    } catch (e) {
        console.error('Failed to initialize config editor:', e);
        showToast(`Ошибка инициализации редактора: ${e.message}`, 'error');
    }
}

/**
 * Перезагружает конфигурацию из сервера.
 */
async function reloadConfig() {
    try {
        const response = await authenticatedFetch('/api/v1/config');
        if (!response.ok) {
            throw new Error('Failed to load configuration');
        }
        const config = await response.json();
        configEditor.loadData(config);
        showToast('Конфигурация перезагружена', 'success');
    } catch (e) {
        showToast(`Ошибка перезагрузки: ${e.message}`, 'error');
    }
}

/**
 * Сохраняет конфигурацию на сервер.
 */
async function saveConfig() {
    try {
        // Получаем текущий ETag
        const getResponse = await authenticatedFetch('/api/v1/config');
        if (!getResponse.ok) {
            throw new Error('Failed to get current ETag');
        }
        const etag = getResponse.headers.get('ETag');
        
        // Получаем данные из редактора
        const config = configEditor.getData();
        
        // Отправляем PUT-запрос
        const saveBtn = document.getElementById('btn-save-config');
        saveBtn.disabled = true;
        saveBtn.textContent = '⏳ Сохранение...';
        
        const putResponse = await authenticatedFetch('/api/v1/config', {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'If-Match': etag
            },
            body: JSON.stringify(config)
        });
        
        if (putResponse.ok) {
            configEditor.markAsSaved();
            showToast('Конфигурация сохранена. Сервис перезапускается...', 'success');
            
            // Отправляем сигнал перезапуска
            const restartResponse = await authenticatedFetch('/api/v1/service/restart', {
                method: 'POST'
            });
            
            if (restartResponse.ok) {
                showToast('Сервис успешно перезапущен', 'success');
            } else {
                showToast('Конфигурация сохранена, но перезапуск сервиса не удался', 'warning');
            }
        } else {
            const error = await putResponse.json();
            if (putResponse.status === 412) {
                showToast('Конфигурация была изменена другим пользователем. Перезагрузите и повторите.', 'error');
            } else {
                showToast(`Ошибка сохранения: ${error.error}`, 'error');
            }
        }
    } catch (e) {
        showToast(`Ошибка сохранения: ${e.message}`, 'error');
    } finally {
        const saveBtn = document.getElementById('btn-save-config');
        saveBtn.disabled = false;
        saveBtn.textContent = '💾 Сохранить и перезапустить сервис';
    }
}

/**
 * Загружает данные для вкладки.
 */
async function loadTabData(tabName) {
    try {
        switch (tabName) {
            case 'comparison':
                if (window.loadComparisonData) {
                    await window.loadComparisonData();
                }
                break;
            case 'export-profiles':
                if (window.loadExportProfiles) {
                    await window.loadExportProfiles();
                }
                break;
            case 'export-manifest':
                if (window.loadExportManifest) {
                    await window.loadExportManifest();
                }
                break;
        }
    } catch (e) {
        console.error(`Failed to load data for tab ${tabName}:`, e);
    }
}

/**
 * Инициализирует периодический опрос статуса сервиса.
 */
function initServiceStatusPolling() {
    updateServiceStatus();
    // Сохраняем ID интервала для возможности остановки
    statusPollingInterval = setInterval(updateServiceStatus, 5000);
}

/**
 * Останавливает периодический опрос статуса сервиса.
 */
function stopServiceStatusPolling() {
    if (statusPollingInterval) {
        clearInterval(statusPollingInterval);
        statusPollingInterval = null;
    }
}

/**
 * Обновляет индикатор статуса сервиса.
 */
async function updateServiceStatus() {
    // ИСПРАВЛЕНО: Проверяем наличие токена перед запросом
    if (!window.authManager || !window.authManager.isAuthenticated()) {
        stopServiceStatusPolling();
        return;
    }
    
    try {
        const response = await authenticatedFetch('/api/v1/service/status');
        if (!response.ok) {
            // Если получили 401, останавливаем опрос
            if (response.status === 401) {
                stopServiceStatusPolling();
            }
            throw new Error('Failed to get service status');
        }
        const status = await response.json();
        
        const statusIndicator = document.getElementById('service-status');
        const statusDot = statusIndicator.querySelector('.status-dot');
        const statusText = statusIndicator.querySelector('.status-text');
        
        if (status.is_active) {
            statusDot.classList.add('active');
            statusDot.classList.remove('inactive');
            statusText.textContent = `Сервис активен (PID: ${status.pid || 'N/A'})`;
        } else {
            statusDot.classList.add('inactive');
            statusDot.classList.remove('active');
            statusText.textContent = 'Сервис неактивен';
        }
    } catch (e) {
        console.error('Failed to update service status:', e);
    }
}

// Экспорт функций в глобальную область
window.initUI = initUI;
window.showToast = showToast;
window.stopServiceStatusPolling = stopServiceStatusPolling; 

/**
 * Отображает toast-уведомление.
 */
function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    
    container.appendChild(toast);
    
    // Автоматическое удаление через 5 секунд
    setTimeout(() => {
        toast.classList.add('fade-out');
        setTimeout(() => toast.remove(), 300);
    }, 5000);
}