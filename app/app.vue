<!-- 全ページ共通の枠（header.php + footer.php に相当） -->
<template>
  <div>
    <header>
      <p class="site-title"><NuxtLink to="/">Reiki's Blog</NuxtLink></p>
    </header>
    <main>
      <!-- ここに pages/ の中身が入る -->
      <NuxtPage />
    </main>
    <footer>Reiki's Blog</footer>
  </div>
</template>
