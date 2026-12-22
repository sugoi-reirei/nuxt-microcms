// /api/posts/記事ID → 記事1件
export default defineEventHandler(async (event) => {
  const post = await getPost(getRouterParam(event, 'id')!)
  if (!post) throw createError({ statusCode: 404, message: '記事が見つかりません' })
  return post
})
