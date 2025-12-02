

(function() {
    'use strict';
    
 
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = document.querySelector('.theme-icon');
    const body = document.body;
    
   
    const THEME_KEY = 'retro-blog-theme';
    const THEME_LIGHT = 'light';
    const THEME_DARK = 'dark';
    const ICON_LIGHT = '☀️';
    const ICON_DARK = '🌙';
    
    /**
     * @returns {string} 
     */
    function getSavedTheme() {
        const savedTheme = localStorage.getItem(THEME_KEY);
        
        if (savedTheme) {
            return savedTheme;
        }
               
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            return THEME_DARK;
        }
        
        return THEME_LIGHT;
    }
    
    /**
     * @param {string} theme - 
     */
    function applyTheme(theme) {
        body.setAttribute('data-theme', theme);
        localStorage.setItem(THEME_KEY, theme);
        
        if (themeIcon) {
            themeIcon.textContent = theme === THEME_LIGHT ? ICON_DARK : ICON_LIGHT;
        }
        
        if (themeToggle) {
            const label = theme === THEME_LIGHT 
                ? 'Cambiar a tema oscuro' 
                : 'Cambiar a tema claro';
            themeToggle.setAttribute('aria-label', label);
        }
    }
    
    /**
     */
    function toggleTheme() {
        const currentTheme = body.getAttribute('data-theme') || THEME_LIGHT;
        const newTheme = currentTheme === THEME_LIGHT ? THEME_DARK : THEME_LIGHT;
        
        applyTheme(newTheme);
    }
    
    /**
     */
    function init() {
        const savedTheme = getSavedTheme();
        applyTheme(savedTheme);
        
        if (themeToggle) {
            themeToggle.addEventListener('click', toggleTheme);
        }
        
        if (window.matchMedia) {
            window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
                    if (!localStorage.getItem(THEME_KEY)) {
                    const newTheme = e.matches ? THEME_DARK : THEME_LIGHT;
                    applyTheme(newTheme);
                }
            });
        }
    }
    
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();