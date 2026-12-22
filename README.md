# nuxt-blog

    npm install        # 最初の1回だけ
    npm run dev        # 開発（http://localhost:3000）
    npm run generate   # 公開用のHTMLを .output/public に作る
    npm run preview    # 作ったHTMLを確認する

- `.env` が空のうちは、`npm run dev` でサンプル記事が出ます。
- `.env` にはAPIキーが入るので、公開したり共有したりしないでください。
- 記事を更新したら、もう一度 `npm run generate` して公開し直します。
