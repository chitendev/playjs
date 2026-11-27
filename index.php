<?php
/**
 * playjs - Belajar JavaScript Brutalist RPG
 * Native PHP Implementation with Modular Components
 */

$pageTitle = "playjs - Belajar JavaScript Brutalist RPG";
$siteName  = "playjs";
?>
<!DOCTYPE html>
<html lang="id">

<head>
    <?php include __DIR__ . '/components/head.php'; ?>
</head>

<body class="bg-neutral-950 text-neutral-100 min-h-screen flex flex-col selection:bg-amber-400 selection:text-black">

    <!-- Header & HUD Navbar -->
    <?php include __DIR__ . '/components/navbar.php'; ?>

    <!-- Main Container Views -->
    <main class="max-w-7xl mx-auto px-4 py-8 flex-grow w-full">
        <!-- View: Materi Pembelajaran JS -->
        <?php include __DIR__ . '/components/materi-view.php'; ?>

        <!-- View 1: Realm Selection (RPG Quests) -->
        <?php include __DIR__ . '/components/realm-select.php'; ?>

        <!-- View 2: Quests List of Current Realm -->
        <?php include __DIR__ . '/components/quests-view.php'; ?>

        <!-- View 3: Battle Arena & Code Sandbox -->
        <?php include __DIR__ . '/components/battle-arena.php'; ?>

        <!-- View 4: Playground JS Mandiri & Live Console/Preview -->
        <?php include __DIR__ . '/components/playground-view.php'; ?>
    </main>

    <!-- Modals (Victory, Defeat, Shop) -->
    <?php include __DIR__ . '/components/modals.php'; ?>

    <!-- Footer -->
    <?php include __DIR__ . '/components/footer.php'; ?>

    <!-- Client Scripts -->
    <?php include __DIR__ . '/components/scripts.php'; ?>

</body>

</html>
