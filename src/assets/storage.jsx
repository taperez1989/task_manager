// on page load or when changing themes
if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark')
} else {
    document.documentElement.classList.remove('dark')
}
// whenever the user explicitly chooses light mode
localStorage.theme = 'light'

// whenever users chooses dark mode
localStorage.theme = 'dark'

// whenever the user explicitly chooses to respect the OS preference
localStorage.removeItem('theme')