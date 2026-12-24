(() => {
    const device = window.matchMedia('(prefers-color-scheme: dark)');
    const deviceTheme = () => device.matches ? 'dark' : 'light';
    let override;
    try {
        const saved = localStorage.getItem('theme');
        if (saved === 'dark' || saved === 'light') override = saved;
    } catch {
        // Storage may be blocked by browser privacy settings.
    }

    function applyTheme() {
        const theme = override || deviceTheme();
        document.documentElement.dataset.theme = theme;
        const button = document.querySelector('.theme-btn');
        if (!button) return;

        const next = theme === 'dark' ? 'light' : 'dark';
        const label = 'Switch to ' + next + ' mode' +
            (next === deviceTheme() ? ' and follow device settings' : '');
        button.title = label;
        button.setAttribute('aria-label', label);
        button.querySelector('i').className = next === 'dark' ? 'fa fa-moon-o' : 'fa fa-sun-o';
    }

    // Set the palette before first paint, then initialize the button when parsed.
    applyTheme();
    device.addEventListener('change', applyTheme);
    document.addEventListener('DOMContentLoaded', () => {
        applyTheme();
        document.querySelector('.theme-btn').addEventListener('click', () => {
            const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
            override = next === deviceTheme() ? null : next;
            applyTheme();
            try {
                if (override) localStorage.setItem('theme', override);
                else localStorage.removeItem('theme');
            } catch {
                // The toggle still works for this page visit.
            }
        });
    });
})();
