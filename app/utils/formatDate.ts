// 日付の表示。どこで実行しても日本時間になるように固定している
export function formatDate(date: string) {
  return new Date(date).toLocaleDateString('ja-JP', { timeZone: 'Asia/Tokyo' })
}
