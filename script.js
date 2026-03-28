/* ========== GERENCIADOR DE DARK/LIGHT MODE ========== */

/**
 * Obtém o tema armazenado no localStorage ou a preferência do sistema
 * @returns {string} 'light' ou 'dark'
 */
function getStoredTheme() {
    return localStorage.getItem('theme') || 'light';
}

/**
 * Obtém a preferência de tema do sistema operacional
 * @returns {string} 'light' ou 'dark'
 */
function getSystemTheme() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

/**
 * Define o tema aplicado ao documento
 * @param {string} theme - 'light' ou 'dark'
 */
function setTheme(theme) {
    /* Adiciona o atributo data-theme ao elemento html */
    document.documentElement.setAttribute('data-theme', theme);
    
    /* Salva a preferência do usuário no localStorage */
    localStorage.setItem('theme', theme);
    
    /* Atualiza o ícone do botão */
    updateThemeIcon(theme);
}

/**
 * Alterna entre os temas light e dark
 */
function toggleTheme() {
    /* Obtém o tema atual */
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    
    /* Define o novo tema (oposto do atual) */
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    /* Aplica o novo tema */
    setTheme(newTheme);
}

/**
 * Atualiza o ícone do botão dependendo do tema
 * @param {string} theme - 'light' ou 'dark'
 */
function updateThemeIcon(theme) {
    /* Obtém o elemento do ícone */
    const themeIcon = document.querySelector('.theme-icon');
    
    /* Muda o emoji dependendo do tema */
    if (theme === 'dark') {
        themeIcon.textContent = '☀️'; /* Sol para voltar ao light mode */
    } else {
        themeIcon.textContent = '🌙'; /* Lua para ativar dark mode */
    }
}

/**
 * Inicializa o sistema de temas
 */
function initTheme() {
    /* Obtém o tema armazenado */
    const storedTheme = getStoredTheme();
    
    /* Aplica o tema armazenado */
    setTheme(storedTheme);
    
    /* Obtém o botão de toggle */
    const themeToggle = document.getElementById('theme-toggle');
    
    /* Adiciona o evento de click ao botão */
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
}

/* ========== MONITORAR MUDANÇAS NO TEMA DO SISTEMA ========== */
/**
 * Detecta quando o usuário muda a preferência de tema no SO
 */
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    /* Se não houver tema armazenado, usa a preferência do sistema */
    if (!localStorage.getItem('theme')) {
        setTheme(e.matches ? 'dark' : 'light');
    }
});

/* ========== EXECUTAR INICIALIZAÇÃO QUANDO O DOM ESTIVER PRONTO ========== */
/**
 * Aguarda o carregamento completo do DOM até executar a inicialização
 */
if (document.readyState === 'loading') {
    /* DOM ainda está carregando */
    document.addEventListener('DOMContentLoaded', initTheme);
} else {
    /* DOM já está carregado */
    initTheme();
}
