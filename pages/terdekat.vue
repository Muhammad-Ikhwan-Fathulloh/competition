<script setup lang="ts">
const { data, pending } = await useFetch("/api/lomba/terdekat", {
  query: { limit: 10 },
  default: () => ({ count: 0, items: [] }),
});

function fmtDate(iso: string | null) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta" });
}
</script>

<template>
  <div>
    <h1>Lomba terdekat</h1>
    <p class="meta">Lomba yang deadline-nya paling dekat dan belum lewat.</p>
    <p v-if="pending" class="empty">Memuat…</p>
    <p v-else-if="data.count === 0" class="empty">Belum ada lomba dengan deadline yang diketahui.</p>
    <div v-else class="grid" style="margin-top: 14px">
      <NuxtLink v-for="l in data.items" :key="l.id" :to="`/lomba/${l.id}`" class="card">
        <span class="tag" :class="l.scope">{{ l.scope }}</span>
        <h2>{{ l.judul }}</h2>
        <div class="meta">
          <span class="deadline">Deadline {{ fmtDate(l.deadlineAt) }}</span>
          <span v-if="l.hadiah">Hadiah: {{ l.hadiah }}</span>
          <span>{{ l.sumber }}</span>
        </div>
      </NuxtLink>
    </div>
  </div>
</template>
