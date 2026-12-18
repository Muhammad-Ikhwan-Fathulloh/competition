<script setup lang="ts">
const route = useRoute();
const { data: l, error } = await useFetch(`/api/lomba/${route.params.id}`);

if (error.value) {
  throw createError({ statusCode: 404, statusMessage: "Lomba tidak ditemukan", fatal: true });
}

useHead({ title: computed(() => `${l.value?.judul ?? "Lomba"} · competition`) });

function fmtDate(iso: string | null, raw: string) {
  if (!iso) return raw || "Belum diketahui";
  return new Date(iso).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta" });
}
</script>

<template>
  <div v-if="l">
    <NuxtLink to="/" class="back">← Kembali ke daftar</NuxtLink>
    <article class="detail">
      <span class="tag" :class="l.scope">{{ l.scope }}</span>
      <h1 style="margin-top: 10px">{{ l.judul }}</h1>
      <dl>
        <dt>Deadline</dt>
        <dd>{{ fmtDate(l.deadlineAt, l.deadline) }}</dd>
        <dt v-if="l.hadiah">Hadiah</dt>
        <dd v-if="l.hadiah">{{ l.hadiah }}</dd>
        <dt v-if="l.lokasi">Lokasi</dt>
        <dd v-if="l.lokasi">{{ l.lokasi }}</dd>
        <dt v-if="l.tema">Tema</dt>
        <dd v-if="l.tema">{{ l.tema }}</dd>
        <dt>Sumber</dt>
        <dd>{{ l.sumber }}</dd>
      </dl>
      <a v-if="l.url" :href="l.url" target="_blank" rel="noopener noreferrer" class="btn">Buka halaman resmi</a>
    </article>
  </div>
</template>
