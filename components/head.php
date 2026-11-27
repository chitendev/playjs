<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title><?= htmlspecialchars($pageTitle ?? 'playjs - Belajar JavaScript Brutalist RPG') ?></title>

<!-- Favicons & App Icons -->
<link rel="icon" type="image/svg+xml" href="assets/images/logo.svg">
<link rel="alternate icon" type="image/png" href="assets/images/logo.png">
<link rel="apple-touch-icon" href="assets/images/logo.png">

<!-- Tailwind CSS CDN -->
<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

<!-- Neo-Brutalist Retro Fonts & Custom Styles -->
<style>
    @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700;800&family=Syne:wght@700;800;900&display=swap');

    body {
        font-family: 'JetBrains Mono', monospace;
        background-color: #0c0c0c;
        color: #f5f5f5;
    }

    h1, h2, h3, h4, .font-heading {
        font-family: 'Syne', sans-serif;
    }

    /* Custom scrollbar for brutalist terminal */
    ::-webkit-scrollbar {
        width: 8px;
        height: 8px;
    }
    ::-webkit-scrollbar-track {
        background: #171717;
        border-left: 2px solid #333;
    }
    ::-webkit-scrollbar-thumb {
        background: #facc15;
        border: 2px solid #000;
    }
</style>
