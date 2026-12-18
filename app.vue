<template>
  <div class="shell">
    <header class="top">
      <NuxtLink to="/" class="brand">competition</NuxtLink>
      <nav>
        <NuxtLink to="/">Semua lomba</NuxtLink>
        <NuxtLink to="/terdekat">Terdekat</NuxtLink>
      </nav>
    </header>
    <main>
      <NuxtPage />
    </main>
    <footer>Data dikumpulkan dari sumber publik. Cek kembali info resmi penyelenggara sebelum mendaftar.</footer>
  </div>
</template>

<style>
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, -apple-system, Segoe UI, sans-serif; color: #1a1a1a; background: #f7f7f5; }
.shell { min-height: 100vh; display: flex; flex-direction: column; }
.top { display: flex; justify-content: space-between; align-items: center; padding: 14px 24px; background: #111; color: #fff; }
.brand { color: #fff; font-weight: 700; font-size: 1.15rem; text-decoration: none; letter-spacing: .02em; }
.top nav a { color: #ddd; margin-left: 18px; text-decoration: none; }
.top nav a.router-link-active { color: #fff; font-weight: 600; }
main { flex: 1; width: min(960px, 100%); margin: 0 auto; padding: 24px 16px; }
footer { text-align: center; font-size: .8rem; color: #777; padding: 16px; }
h1 { margin: 0 0 16px; font-size: 1.6rem; }
.toolbar { display: flex; gap: 10px; flex-wrap: wrap; margin-bottom: 18px; }
.toolbar input, .toolbar select { padding: 9px 12px; border: 1px solid #ccc; border-radius: 8px; font: inherit; background: #fff; }
.toolbar input { flex: 1; min-width: 200px; }
.grid { display: grid; gap: 12px; }
.card { display: block; background: #fff; border: 1px solid #e3e3df; border-radius: 12px; padding: 16px; color: inherit; text-decoration: none; }
.card:hover { border-color: #111; }
.card h2 { margin: 6px 0; font-size: 1.05rem; }
.meta { font-size: .85rem; color: #555; display: flex; gap: 12px; flex-wrap: wrap; }
.tag { display: inline-block; font-size: .72rem; text-transform: uppercase; letter-spacing: .05em; padding: 2px 8px; border-radius: 999px; background: #eee; }
.tag.nasional { background: #e3f1e6; }
.tag.internasional { background: #e4ecfb; }
.deadline { font-weight: 600; color: #b03a2e; }
.empty { color: #777; padding: 24px 0; }
.back { display: inline-block; margin-bottom: 14px; color: #111; }
.detail { background: #fff; border: 1px solid #e3e3df; border-radius: 12px; padding: 24px; }
.detail dt { font-weight: 600; color: #555; margin-top: 12px; }
.detail dd { margin: 2px 0 0; }
.btn { display: inline-block; margin-top: 18px; background: #111; color: #fff; padding: 10px 16px; border-radius: 8px; text-decoration: none; }
</style>
