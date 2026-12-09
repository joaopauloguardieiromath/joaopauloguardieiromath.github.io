
(()=>{
    const btn = document.getElementById('language-toggle');
    if (!btn) return;

    // Recupera o idioma salvo ou inicia em português
    let lang = localStorage.getItem('site-language') || 'pt';

    // Função para aplicar o idioma
    function setLanguage() {
        document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';

        document.querySelectorAll('[data-pt][data-en]').forEach(el => {
            el.innerHTML = el.dataset[lang];
        });

        btn.textContent = lang === 'pt' ? 'EN' : 'PT';
    }

    // Aplica o idioma ao carregar a página
    setLanguage();

    // Alterna o idioma ao clicar no botão
    btn.addEventListener('click', () => {
        lang = lang === 'pt' ? 'en' : 'pt';

        // Salva a preferência
        localStorage.setItem('site-language', lang);

        // Atualiza a página
        setLanguage();
    });
})();
