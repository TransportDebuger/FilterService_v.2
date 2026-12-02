/**
 * @file config-editor.js
 * @description Обертка над библиотекой JSONEditor для профессионального 
 *              редактирования конфигурации с валидацией по JSON Schema.
 * @version 1.0.0
 */

class ConfigEditor {
    /**
     * @param {string} containerId - ID DOM-элемента для размещения редактора.
     * @param {Object} schema - JSON Schema для валидации конфигурации.
     */
    constructor(containerId, schema) {
        if (typeof JSONEditor === 'undefined') {
            throw new Error('JSONEditor library is not loaded. Check CDN availability.');
        }
        
        this.container = document.getElementById(containerId);
        this.schema = schema;
        this.editor = null;
        this.currentData = null;
        this.lastSavedData = null;
        
        this._init();
    }
    
    /**
     * @private
     * Инициализирует экземпляр JSONEditor с заданной конфигурацией.
     */
    _init() {
        const options = {
            mode: 'tree',
            modes: ['tree', 'code', 'form', 'view'],
            search: true,
            navigationBar: true,
            statusBar: true,
            indentation: 2,
            escapeUnicode: false,
            sortObjectKeys: false,
            schema: this.schema,
            onChange: () => this._onDataChange(),
            onModeChange: (newMode) => this._onModeChange(newMode),
            onError: (err) => this._onError(err),
            onValidationError: (errors) => this._onValidationError(errors)
        };
        
        this.editor = new JSONEditor(this.container, options);
    }
    
    /**
     * Загружает данные в редактор.
     * @param {Object} data - JSON-объект конфигурации.
     */
    loadData(data) {
        this.currentData = JSON.parse(JSON.stringify(data));
        this.lastSavedData = JSON.parse(JSON.stringify(data));
        this.editor.set(data);
        this._hideValidationErrors();
    }
    
    /**
     * Возвращает текущее состояние конфигурации из редактора.
     * @returns {Object} JSON-объект конфигурации.
     * @throws {Error} Если JSON невалиден.
     */
    getData() {
        try {
            return this.editor.get();
        } catch (e) {
            throw new Error(`Невозможно получить данные: ${e.message}`);
        }
    }
    
    /**
     * Проверяет, были ли внесены изменения с момента последней загрузки/сохранения.
     * @returns {boolean}
     */
    hasUnsavedChanges() {
        try {
            const current = this.editor.get();
            return JSON.stringify(current) !== JSON.stringify(this.lastSavedData);
        } catch (e) {
            return true;
        }
    }
    
    /**
     * Переключает режим редактора.
     * @param {string} mode - 'tree' | 'code' | 'form' | 'view'
     */
    switchMode(mode) {
        this.editor.setMode(mode);
    }
    
    /**
     * Форматирует JSON в режиме code.
     */
    format() {
        if (this.editor.getMode() === 'code') {
            const text = this.editor.getText();
            try {
                const parsed = JSON.parse(text);
                this.editor.setText(JSON.stringify(parsed, null, 2));
            } catch (e) {
                throw new Error('Невозможно отформатировать: невалидный JSON');
            }
        } else {
            this.editor.format();
        }
    }
    
    /**
     * Сжимает JSON в режиме code.
     */
    compact() {
        if (this.editor.getMode() === 'code') {
            const text = this.editor.getText();
            try {
                const parsed = JSON.parse(text);
                this.editor.setText(JSON.stringify(parsed));
            } catch (e) {
                throw new Error('Невозможно сжать: невалидный JSON');
            }
        } else {
            this.editor.format();
        }
    }
    
    /**
     * Обновляет метку "последнее сохраненное состояние" после успешного сохранения.
     */
    markAsSaved() {
        try {
            this.lastSavedData = JSON.parse(JSON.stringify(this.editor.get()));
        } catch (e) {
            // Игнорируем, если JSON невалиден
        }
    }
    
    /**
     * Уничтожает экземпляр редактора.
     */
    destroy() {
        if (this.editor) {
            this.editor.destroy();
            this.editor = null;
        }
    }
    
    // =========================================================================
    // Приватные обработчики событий
    // =========================================================================
    
    /** @private */
    _onDataChange() {
        // Визуальная индикация несохраненных изменений
        const saveBtn = document.getElementById('btn-save-config');
        if (saveBtn) {
            if (this.hasUnsavedChanges()) {
                saveBtn.classList.add('has-changes');
                saveBtn.title = 'Есть несохраненные изменения';
            } else {
                saveBtn.classList.remove('has-changes');
                saveBtn.title = '';
            }
        }
    }
    
    /** @private */
    _onModeChange(newMode) {
        // Синхронизируем состояние кнопок переключения режимов
        document.querySelectorAll('.mode-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        const activeBtn = document.getElementById(`mode-${newMode}`);
        if (activeBtn) {
            activeBtn.classList.add('active');
        }
    }
    
    /** @private */
    _onError(err) {
        console.error('[ConfigEditor] Ошибка:', err);
        if (window.showToast) {
            window.showToast(`Ошибка редактора: ${err.message}`, 'error');
        }
    }
    
    /** @private */
    _onValidationError(errors) {
        if (errors && errors.length > 0) {
            this._showValidationErrors(errors);
        } else {
            this._hideValidationErrors();
        }
    }
    
    /** @private */
    _showValidationErrors(errors) {
        const container = document.getElementById('validation-errors');
        if (!container) return;
        
        const uniqueErrors = new Map();
        errors.forEach(err => {
            const key = `${err.path || '/'}: ${err.message}`;
            if (!uniqueErrors.has(key)) {
                uniqueErrors.set(key, err);
            }
        });
        
        const html = Array.from(uniqueErrors.values())
            .slice(0, 10) // Ограничиваем количество отображаемых ошибок
            .map(err => `<div class="error-item">⚠️ <strong>${err.path || '/'}:</strong> ${err.message}</div>`)
            .join('');
        
        container.innerHTML = html + (uniqueErrors.size > 10 
            ? `<div class="error-item">... и еще ${uniqueErrors.size - 10} ошибок</div>` 
            : '');
        container.style.display = 'block';
    }
    
    /** @private */
    _hideValidationErrors() {
        const container = document.getElementById('validation-errors');
        if (container) {
            container.style.display = 'none';
            container.innerHTML = '';
        }
    }
}

// Экспорт в глобальную область для использования в ui.js
window.ConfigEditor = ConfigEditor;