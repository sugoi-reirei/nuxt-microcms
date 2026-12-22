<!-- 記事ページ  URL: /posts/記事ID  （single.php に相当） -->
<script setup lang="ts">
const route = useRoute()
const { data: post, error } = await useFetch(`/api/posts/${route.params.id}`)
if (error.value) throw createError({ ...error.value, fatal: true })

useHead({ title: () => `${post.value?.title} | Reiki's Blog` })
</script>

<template>
  <article v-if="post">
    <h1>{{ post.title }}</h1>
    <p class="post-date">公開日: {{ formatDate(post.publishedAt) }}</p>
    <img v-if="post.mainVisual" :src="post.mainVisual.url" alt="">
    <div v-html="post.content" />
    <p><NuxtLink to="/">← 記事一覧へ戻る</NuxtLink></p>
  </article>
</template>
