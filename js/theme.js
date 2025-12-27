// Объект для управления темой приложения
const ThemeManager = {
    // Название ключа в localStorage для сохранения состояния тёмного режима
    DARK_MODE_KEY: 'brum-dark-mode',
    
    // Класс который добавляется к body при включении тёмного режима
    DARK_MODE_CLASS: 'dark',

    // Инициализация менеджера темы
    init() {
        // Применяем сохраненную тему при загрузке страницы
        this.applyThemeFromStorage();
        
        // Добавляем стили для тёмного режима в документ
        this.injectDarkModeStyles();
        
        // Подключаем обработчик для кнопки переключения темы
        this.attachToggleButton();
    },

    // Применяет тёмный режим если он был сохранен в localStorage
    applyThemeFromStorage() {
        const isDarkMode = localStorage.getItem(this.DARK_MODE_KEY) === 'true';
        if (isDarkMode) {
            document.body.classList.add(this.DARK_MODE_CLASS);
            this.updateToggleIcon();
        }
    },

    // Добавляет CSS стили для тёмного режима
    injectDarkModeStyles() {
        if (document.getElementById('theme-manager-styles')) return;

        const styleElement = document.createElement('style');
        styleElement.id = 'theme-manager-styles';
        
        styleElement.textContent = `
            /* Основные стили для тёмного режима */
            body.dark {
                background-color: #0A2B04;
                color: #FFFFFF;
            }

            body.dark header {
                background-color: #114807 !important;
            }

            body.dark footer {
                background-color: #114807 !important;
            }

            body.dark .bg-white {
                background-color: #1A3B14 !important;
                color: #FFFFFF !important;
            }

            body.dark .bg-gray-50 {
                background-color: #0A2B04 !important;
            }

            body.dark .text-gray-600 {
                color: #9AC692 !important;
            }

            body.dark .text-gray-700 {
                color: #9AC692 !important;
            }

            body.dark .text-gray-300 {
                color: #9AC692 !important;
            }

            body.dark .text-gray-400 {
                color: #5D7958 !important;
            }

            body.dark .border-gray-300 {
                border-color: #5D7958 !important;
            }

            body.dark .border-gray-700 {
                border-color: #5D7958 !important;
            }

            body.dark .border-gray-200 {
                border-color: #5D7958 !important;
            }

            body.dark .shadow-lg {
                box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.3) !important;
            }
        `;
        
        document.head.appendChild(styleElement);
    },

    // Подключает обработчик к кнопке переключения темы
    attachToggleButton() {
        const toggleButton = document.getElementById('darkModeToggle');
        if (toggleButton) {
            toggleButton.addEventListener('click', () => this.toggleTheme());
            this.updateToggleIcon();
        }
    },

    // Переключает тёмный режим
    toggleTheme() {
        document.body.classList.toggle(this.DARK_MODE_CLASS);
        const isDarkMode = document.body.classList.contains(this.DARK_MODE_CLASS);
        localStorage.setItem(this.DARK_MODE_KEY, isDarkMode);
        this.updateToggleIcon();
    },

    // Обновляет иконку кнопки переключения темы
    updateToggleIcon() {
        const toggleButton = document.getElementById('darkModeToggle');
        if (toggleButton) {
            const isDarkMode = document.body.classList.contains(this.DARK_MODE_CLASS);
            const icon = isDarkMode ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
            toggleButton.innerHTML = icon;
        }
    },

    // Включает тёмный режим
    enableDarkMode() {
        document.body.classList.add(this.DARK_MODE_CLASS);
        localStorage.setItem(this.DARK_MODE_KEY, true);
        this.updateToggleIcon();
    },

    // Проверяет включен ли тёмный режим
    isDarkModeEnabled() {
        return document.body.classList.contains(this.DARK_MODE_CLASS);
    }
};

// Инициализируем при загрузке DOM
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => ThemeManager.init());
} else {
    ThemeManager.init();
}