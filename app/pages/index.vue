<!-- 記事一覧  URL: /  （home.php に相当） -->
<script setup lang="ts">
const { data: posts, error } = await useFetch('/api/posts')
if (error.value) throw createError({ ...error.value, fatal: true })

useHead({ title: "Reiki's Blog" })
</script>

<template>
  <div>
    <h1>記事一覧</h1>
    <ul class="post-list">
      <li v-for="post in posts" :key="post.id">
        <p class="post-date">{{ formatDate(post.publishedAt) }}</p>
        <NuxtLink :to="`/posts/${post.id}`">{{ post.title }}</NuxtLink>
      </li>
    </ul>
  </div>
</template>
