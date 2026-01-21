# Tech Terminal 実装チケット

## Phase 1: プロジェクトセットアップ ✅

### 1.1 Next.js プロジェクト初期化
- [x] Next.js 14+ (App Router) プロジェクト作成
- [x] TypeScript 設定
- [x] ESLint / Prettier 設定
- [x] パス エイリアス設定 (`@/`)

### 1.2 shadcn/ui セットアップ
- [x] Tailwind CSS 設定
- [x] shadcn/ui 初期化
- [x] 必要なコンポーネントをインストール
  - [x] Button
  - [x] Card
  - [x] Dialog
  - [x] Input
  - [x] Tabs
  - [x] Badge
  - [x] Select
  - [x] RadioGroup
  - [x] Textarea
  - [x] Skeleton

### 1.3 依存パッケージインストール
- [x] TanStack Query
- [x] React Hook Form
- [x] Zod (@hookform/resolvers)
- [x] Firebase SDK
- [x] date-fns
- [x] nanoid
- [x] sonner (トースト)
- [x] lucide-react (アイコン)
- [x] open-graph-scraper

### 1.4 Firebase セットアップ
- [x] Firebase プロジェクト作成
- [x] Firestore 有効化
- [x] 環境変数設定 (.env.local)
- [x] Firebase 初期化ファイル作成 (`lib/firebase/config.ts`)

---

## Phase 2: 基盤実装 ✅

### 2.1 型定義
- [x] `types/article.ts` - Article, ArticleFormData, ArticleFilters
- [x] `types/comment.ts` - Comment, CommentFormData
- [x] `types/course.ts` - Course, CourseSlug
- [x] `types/tag.ts` - Tag, TagCategory
- [x] `types/ogp.ts` - OgpData, OgpResponse

### 2.2 バリデーションスキーマ
- [x] `lib/validations/article.ts` - 記事バリデーション
- [x] `lib/validations/comment.ts` - コメントバリデーション

### 2.3 ユーティリティ関数
- [x] `lib/utils/cn.ts` - クラス名結合
- [x] `lib/utils/url.ts` - URL正規化（クエリパラメータ除去）
- [x] `lib/utils/date.ts` - 日付フォーマット（相対時間表示）

### 2.4 定数定義
- [x] `constants/courses.ts` - コース一覧
- [x] `constants/tags.ts` - プリセットタグ一覧

### 2.5 プロバイダー設定
- [x] `providers/query-provider.tsx` - TanStack Query Provider
- [x] `app/layout.tsx` にプロバイダー適用

---

## Phase 3: Firebase操作実装 ✅

### 3.1 記事 CRUD
- [x] `lib/firebase/articles.ts`
  - [x] `getArticles()` - 記事一覧取得（フィルター・ページネーション対応）
  - [x] `getArticleById()` - 記事詳細取得
  - [x] `createArticle()` - 記事作成
  - [x] `updateArticle()` - 記事更新
  - [x] `deleteArticle()` - 記事削除（ソフトデリート）
  - [x] `checkDuplicateUrl()` - URL重複チェック

### 3.2 コメント操作
- [x] `lib/firebase/comments.ts`
  - [x] `addComment()` - コメント追加
  - [x] `deleteComment()` - コメント削除（ソフトデリート）

### 3.3 マスタデータ取得
- [x] `lib/firebase/courses.ts`
  - [x] `getCourses()` - コース一覧取得
- [x] `lib/firebase/tags.ts`
  - [x] `getTags()` - タグ一覧取得
  - [x] `createTag()` - 新規タグ追加

### 3.4 Firestore初期データ
- [x] courses コレクション初期データ投入
- [x] tags コレクション初期データ投入（プリセットタグ）

---

## Phase 4: カスタムフック実装 ✅

### 4.1 記事関連フック
- [x] `hooks/use-articles.ts`
  - [x] `useArticles()` - 記事一覧取得
  - [x] `useArticle()` - 記事詳細取得
  - [x] `useCreateArticle()` - 記事作成ミューテーション
  - [x] `useUpdateArticle()` - 記事更新ミューテーション
  - [x] `useDeleteArticle()` - 記事削除ミューテーション

### 4.2 コメント関連フック
- [x] `hooks/use-comments.ts`
  - [x] `useAddComment()` - コメント追加ミューテーション
  - [x] `useDeleteComment()` - コメント削除ミューテーション

### 4.3 マスタデータフック
- [x] `hooks/use-courses.ts` - コース一覧取得
- [x] `hooks/use-tags.ts` - タグ一覧取得・追加

### 4.4 OGP取得フック
- [x] `hooks/use-ogp.ts` - OGP情報取得

### 4.5 ページネーションフック
- [x] `hooks/use-pagination.ts` - ページ状態管理

---

## Phase 5: API Route実装 ✅

### 5.1 OGP取得API
- [x] `app/api/ogp/route.ts`
  - [x] URLパラメータ受け取り
  - [x] open-graph-scraper でOGP取得
  - [x] 成功/失敗レスポンス返却
  - [x] エラーハンドリング

---

## Phase 6: レイアウトコンポーネント実装 ✅

### 6.1 共通レイアウト
- [x] `components/layout/header.tsx` - ヘッダー（ロゴ、記事追加ボタン）
- [x] `components/layout/container.tsx` - コンテナ

### 6.2 共通コンポーネント
- [x] `components/common/loading.tsx` - ローディング表示
- [x] `components/common/empty-state.tsx` - 空状態表示
- [x] `components/common/pagination.tsx` - ページネーション

---

## Phase 7: フィルターコンポーネント実装 ✅

### 7.1 コースタブ
- [x] `components/filter/course-tabs.tsx`
  - [x] All + 各コースタブ表示
  - [x] 選択状態管理
  - [x] URLパラメータ連携

### 7.2 検索バー
- [x] `components/filter/search-bar.tsx`
  - [x] 検索入力フィールド
  - [x] デバウンス処理
  - [x] URLパラメータ連携

### 7.3 タグフィルター
- [x] `components/filter/tag-filter.tsx`
  - [x] タグ複数選択
  - [x] URLパラメータ連携

---

## Phase 8: 記事コンポーネント実装 ✅

### 8.1 記事カード
- [x] `components/article/article-card.tsx`
  - [x] サムネイル表示
  - [x] タイトル表示
  - [x] タグバッジ表示
  - [x] コメントプレビュー
  - [x] クリックで詳細モーダル

### 8.2 記事一覧
- [x] `components/article/article-list.tsx`
  - [x] グリッドレイアウト
  - [x] ローディング状態
  - [x] 空状態

### 8.3 記事フォーム
- [x] `components/article/article-form.tsx`
  - [x] URL入力 + OGP取得ボタン
  - [x] OGPプレビュー表示
  - [x] OGP取得失敗時の手動入力
  - [x] タイトル入力（編集可能）
  - [x] コース選択（ラジオボタン）
  - [x] タグ選択 + 自由追加
  - [x] React Hook Form + Zod バリデーション
  - [x] 送信処理

### 8.4 記事追加・編集モーダル
- [x] `components/article/article-form-dialog.tsx`
  - [x] 追加/編集モード切り替え
  - [x] フォーム組み込み
  - [x] 送信成功時のトースト通知

### 8.5 記事詳細モーダル
- [x] `components/article/article-detail-dialog.tsx`
  - [x] サムネイル表示
  - [x] タイトル・description表示
  - [x] タグ表示
  - [x] コメント一覧
  - [x] コメント追加フォーム
  - [x] 外部リンクボタン
  - [x] 編集ボタン
  - [x] 削除ボタン

### 8.6 削除確認ダイアログ
- [x] `components/article/article-delete-dialog.tsx`
  - [x] 確認メッセージ
  - [x] キャンセル/削除ボタン
  - [x] 削除処理

---

## Phase 9: コメントコンポーネント実装 ✅

### 9.1 コメント一覧
- [x] `components/comment/comment-list.tsx`
  - [x] コメント一覧表示
  - [x] 削除済みコメント非表示

### 9.2 コメントアイテム
- [x] `components/comment/comment-item.tsx`
  - [x] 投稿者名表示
  - [x] コメント本文表示
  - [x] 投稿日時表示（相対時間）
  - [x] 削除ボタン

### 9.3 コメントフォーム
- [x] `components/comment/comment-form.tsx`
  - [x] 投稿者名入力
  - [x] コメント入力
  - [x] React Hook Form + Zod バリデーション
  - [x] 送信処理

---

## Phase 10: ページ実装 ✅

### 10.1 トップページ（記事一覧）
- [x] `app/page.tsx`
  - [x] Header 配置
  - [x] CourseTabs 配置
  - [x] SearchBar 配置
  - [x] TagFilter 配置
  - [x] ArticleList 配置
  - [x] Pagination 配置
  - [x] ArticleFormDialog（追加用）
  - [x] ArticleDetailDialog
  - [x] URLパラメータからフィルター状態復元

---

## Phase 11: レスポンシブ対応 ✅

### 11.1 PC対応
- [x] コースタブ表示
- [x] 3列グリッド

### 11.2 スマホ対応
- [x] コースドロップダウン切り替え
- [x] 1〜2列グリッド
- [x] モーダルのフルスクリーン表示

---

## Phase 12: 仕上げ ✅

### 12.1 エラーハンドリング
- [x] ネットワークエラー時のトースト通知
- [x] バリデーションエラー表示
- [x] OGP取得失敗時のUI

### 12.2 ローディング状態
- [x] 記事一覧のスケルトン表示
- [x] ボタンのローディング状態

### 12.3 パフォーマンス最適化
- [x] 画像の遅延読み込み (Next.js Image)
- [ ] モーダルの動的インポート
- [ ] React.memo によるメモ化

### 12.4 最終確認
- [ ] 全機能の動作確認
- [ ] レスポンシブ確認（PC / スマホ）
- [ ] エラーケースの確認
- [ ] Vercel デプロイ

---

## 依存関係

```
Phase 1 (セットアップ)
    ↓
Phase 2 (基盤)
    ↓
Phase 3 (Firebase) ← Phase 4 (フック) ← Phase 5 (API)
    ↓
Phase 6 (レイアウト)
    ↓
Phase 7 (フィルター) + Phase 8 (記事) + Phase 9 (コメント)
    ↓
Phase 10 (ページ統合)
    ↓
Phase 11 (レスポンシブ)
    ↓
Phase 12 (仕上げ)
```

---

## 見積もり目安

| Phase | 内容 | 規模 |
|-------|------|------|
| 1 | プロジェクトセットアップ | 小 |
| 2 | 基盤実装 | 小 |
| 3 | Firebase操作実装 | 中 |
| 4 | カスタムフック実装 | 中 |
| 5 | API Route実装 | 小 |
| 6 | レイアウトコンポーネント | 小 |
| 7 | フィルターコンポーネント | 中 |
| 8 | 記事コンポーネント | 大 |
| 9 | コメントコンポーネント | 中 |
| 10 | ページ実装 | 中 |
| 11 | レスポンシブ対応 | 小 |
| 12 | 仕上げ | 小 |
