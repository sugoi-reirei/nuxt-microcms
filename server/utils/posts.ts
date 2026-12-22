// microCMSから記事を取ってくる係。サーバー側だけで動く。
import { createClient } from 'microcms-js-sdk'

export type Post = {
  id: string
  title: string
  content: string
  publishedAt: string
  mainVisual?: { url: string }
}

// .env が未設定でも画面を試せるようにするサンプル（開発中だけ使う）
const samplePosts: Post[] = [
  { id: 'sample-2', title: 'サンプル記事2', content: '<p>.env を設定すると本物の記事に変わります。</p>', publishedAt: '2024-07-02T00:00:00.000Z' },
  { id: 'sample-1', title: 'サンプル記事1', content: '<p>これはサンプルです。</p>', publishedAt: '2024-07-01T00:00:00.000Z' },
]

// 設定が空なら null を返す
function getClient() {
  const { microcmsServiceDomain, microcmsApiKey } = useRuntimeConfig()
  if (microcmsServiceDomain && microcmsApiKey) {
    return createClient({ serviceDomain: microcmsServiceDomain, apiKey: microcmsApiKey })
  }
  if (import.meta.dev) return null
  throw createError({ statusCode: 500, message: '.env に microCMS の設定を入れてください' })
}

export async function getPosts(): Promise<Post[]> {
  const client = getClient()
  if (!client) return samplePosts
  // getAllContents は10件を超えても全部取ってくれる
  return client.getAllContents<Post>({
    endpoint: 'blog',
    queries: { fields: 'id,title,publishedAt', orders: '-publishedAt' },
  })
}

export async function getPost(id: string): Promise<Post | undefined> {
  const client = getClient()
  if (!client) return samplePosts.find(post => post.id === id)
  return client.get<Post>({ endpoint: 'blog', contentId: id })
}
