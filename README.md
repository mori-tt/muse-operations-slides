# 「秘書ではなく運用担当」のその後 — Muse実運用レポート

非公式MuseMeetup「Meet Muse, Meet the Future」向けLTスライド。
Museに定期実行とダッシュボードを任せた2週間の実運用を、全16枚で解説するサイト。

- **公開URL**: https://mori-tt.github.io/muse-operations-slides/
- **前回**: [Muse × Grok Bot 活用ガイド](https://mori-tt.github.io/muse-grokbot/) / [前回記事](https://zenn.dev/mmmot/articles/83a7275e9e2de8)
- **記事版**: Zenn下書き（mori-tt/muse-articles、Privateリポジトリで管理）

## 構成

- `src/slides.jsx` — 全スライドのコンテンツ（修正はここだけ）
- `src/App.jsx` — スライドデッキ（キー操作・ハッシュ遷移・一覧モード）
- `src/index.css` — テーマ色・アニメーション

## 操作

`←` `→` で移動 / `O` または `Esc` で一覧 / `#番号` で直リンク / スワイプ対応

## 開発・デプロイ

```bash
npm run dev      # 開発サーバー
npm run build    # 本番ビルド(dist/)
npx gh-pages -d dist  # GitHub Pagesへデプロイ
```

## 出典

製品仕様・連携上限は一次情報で検証済み（詳細はスライド「出典・参考リンク」）:
Meta公式発表（Muse日本提供開始／Introducing Muse）/ Zenn公式（Markdown記法一覧、GitHubリポジトリ2つまで連携）/
実運用の数字・経緯は筆者の実測（2026年12月24日時点）。
