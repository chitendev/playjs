<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title><?= htmlspecialchars($pageTitle ?? 'playjs - Belajar JavaScript Brutalist RPG') ?></title>

<!-- Favicons & App Icons -->
<link rel="icon" type="image/svg+xml" href="assets/images/logo.svg">
<link rel="alternate icon" type="image/png" href="assets/images/logo.png">
<link rel="apple-touch-icon" href="assets/images/logo.png">

<!-- Tailwind CSS CDN -->
<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

<!-- CodeMirror 5 CDN (Text Editor) -->
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.16/codemirror.min.css">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.16/theme/dracula.min.css">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.16/addon/fold/foldgutter.min.css">

<script src="https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.16/codemirror.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.16/mode/javascript/javascript.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.16/mode/xml/xml.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.16/mode/htmlmixed/htmlmixed.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.16/addon/edit/closebrackets.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.16/addon/edit/matchbrackets.min.js"></script>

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

    /* CodeMirror custom styling */
    .CodeMirror {
        font-family: 'JetBrains Mono', monospace !important;
        font-size: 13.5px !important;
        line-height: 1.6 !important;
        height: auto;
        min-height: 280px;
        background-color: #0d1117 !important;
        border: 2px solid #262626;
    }
    .CodeMirror-gutters {
        background-color: #080c10 !important;
        border-right: 2px solid #262626 !important;
    }
    .CodeMirror-linenumber {
        color: #525252 !important;
    }
    .CodeMirror-cursor {
        border-left: 2px solid #facc15 !important;
    }
    .CodeMirror-selected {
        background-color: #3b82f644 !important;
    }
</style>
