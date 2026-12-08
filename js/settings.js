// Save settings
localStorage.setItem('language', 'nl');

// Load settings on each page
document.addEventListener('DOMContentLoaded', () => {
  const font = localStorage.getItem('fontPreference') || 'sans-serif';
  const language = localStorage.getItem('language') || 'en';

  document.body.style.fontFamily = font;
  // Apply language-specific logic (e.g., translate content)
});