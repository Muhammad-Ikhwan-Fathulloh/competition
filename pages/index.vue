<script setup lang="ts">
const scope = ref<"" | "nasional" | "internasional">("");
const q = ref("");
const sort = ref<"deadline" | "terbaru">("deadline");

const { data, pending } = await useFetch("/api/lomba", {
  query: computed(() => ({ scope: scope.value || undefined, q: q.value || undefined, sort: sort.value })),
  watch: [scope, q, sort],
  default: () => ({ count: 0, items: [] }),
});

function fmtDate(iso: string | null, raw: string) {
  if (!iso) return raw || "Tanggal belum diketahui";
  return new Date(iso).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta" });
}
</script>

<template>
  <div>
    <h1>Semua lomba</h1>
    <div class="toolbar">
      <input v-model="q" type="search" placeholder="Cari judul, sumber, tema, atau lokasi" />
      <select v-model="scope">
        <option value="">Nasional & internasional</option>
        <option value="nasional">Nasional</option>
        <option value="internasional">Internasional</option>
      </select>
      <select v-model="sort">
        <option value="deadline">Deadline terdekat</option>
        <option value="terbaru">Baru diambil</option>
      </select>
    </div>

    <p v-if="pending" class="empty">Memuat…</p>
    <p v-else-if="data.count === 0" class="empty">Belum ada lomba yang cocok.</p>

    <div v-else class="grid">
      <NuxtLink v-for="l in data.items" :key="l.id" :to="`/lomba/${l.id}`" class="card">
        <span class="tag" :class="l.scope">{{ l.scope }}</span>
        <h2>{{ l.judul }}</h2>
        <div class="meta">
          <span class="deadline">{{ fmtDate(l.deadlineAt, l.deadline) }}</span>
          <span v-if="l.hadiah">Hadiah: {{ l.hadiah }}</span>
          <span v-if="l.lokasi">{{ l.lokasi }}</span>
          <span>{{ l.sumber }}</span>
        </div>
      </NuxtLink>
    </div>
  </div>
</template>
