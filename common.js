// Shared by every page: the light / dark theme and the sun / moon button in the dock.
const themeToggleBtn = document.getElementById('theme-toggle-btn');
const sunIcon = document.querySelector('.sun-icon');
const moonIcon = document.querySelector('.moon-icon');

// Apply a theme and keep the sun/moon icons in sync
function applyTheme(isDark) {
    document.body.classList.toggle('classic-dark', isDark);
    // Dark mode shows the sun (to switch to light); light mode shows the moon
    sunIcon.classList.toggle('hidden-icon', !isDark);
    moonIcon.classList.toggle('hidden-icon', isDark);
    themeToggleBtn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
}

// Restore the saved theme on load (defaults to dark, matching the markup)
function readTheme() {
    try { return localStorage.getItem('theme'); } catch { return null; }
}

const savedTheme = readTheme();
applyTheme(savedTheme ? savedTheme === 'dark' : true);

// Flip to the opposite of the current theme and remember it.
// Used by the dock button and by the terminal's `theme` command.
function toggleTheme() {
    const isDark = !document.body.classList.contains('classic-dark');
    // Pause the CSS fades for one frame so every colour changes at once (see style.css)
    document.body.classList.add('theme-switching');
    applyTheme(isDark);
    requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.remove('theme-switching')));
    try { localStorage.setItem('theme', isDark ? 'dark' : 'light'); } catch { /* storage blocked */ }
    return isDark;
}

themeToggleBtn.addEventListener('click', () => toggleTheme());
