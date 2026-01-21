# Tech Terminal アーキテクチャ設計

## 1. ディレクトリ構成

```
src/
├── app/                          # Next.js App Router
│   ├── layout.tsx                # ルートレイアウト
│   ├── page.tsx                  # トップページ（記事一覧）
│   ├── globals.css               # グローバルスタイル
│   └── api/                      # API Routes
│       └── ogp/
│           └── route.ts          # OGP取得API
│
├── components/                   # コンポーネント
│   ├── ui/                       # shadcn/ui コンポーネント
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── dialog.tsx
│   │   ├── input.tsx
│   │   ├── select.tsx
│   │   ├── tabs.tsx
│   │   ├── badge.tsx
│   │   └── ...
│   │
│   ├── layout/                   # レイアウトコンポーネント
│   │   ├── header.tsx            # ヘッダー
│   │   └── container.tsx         # コンテナ
│   │
│   ├── article/                  # 記事関連コンポーネント
│   │   ├── article-card.tsx      # 記事カード
│   │   ├── article-list.tsx      # 記事一覧
│   │   ├── article-form.tsx      # 記事追加・編集フォーム
│   │   ├── article-detail.tsx    # 記事詳細モーダル
│   │   └── article-delete-dialog.tsx  # 削除確認ダイアログ
│   │
│   ├── comment/                  # コメント関連コンポーネント
│   │   ├── comment-list.tsx      # コメント一覧
│   │   ├── comment-item.tsx      # コメントアイテム
│   │   └── comment-form.tsx      # コメント追加フォーム
│   │
│   ├── filter/                   # フィルター関連コンポーネント
│   │   ├── course-tabs.tsx       # コースタブ
│   │   ├── search-bar.tsx        # 検索バー
│   │   └── tag-filter.tsx        # タグフィルター
│   │
│   └── common/                   # 共通コンポーネント
│       ├── pagination.tsx        # ページネーション
│       ├── loading.tsx           # ローディング
│       └── empty-state.tsx       # 空状態
│
├── hooks/                        # カスタムフック
│   ├── use-articles.ts           # 記事データ取得・操作
│   ├── use-comments.ts           # コメント操作
│   ├── use-courses.ts            # コースデータ取得
│   ├── use-tags.ts               # タグデータ取得・操作
│   ├── use-ogp.ts                # OGP取得
│   └── use-pagination.ts         # ページネーション
│
├── lib/                          # ユーティリティ・設定
│   ├── firebase/                 # Firebase関連
│   │   ├── config.ts             # Firebase初期化
│   │   ├── articles.ts           # 記事のCRUD操作
│   │   ├── comments.ts           # コメント操作
│   │   ├── courses.ts            # コース取得
│   │   └── tags.ts               # タグ取得・追加
│   │
│   ├── utils/                    # ユーティリティ関数
│   │   ├── url.ts                # URL正規化
│   │   ├── date.ts               # 日付フォーマット
│   │   └── cn.ts                 # クラス名結合（shadcn/ui）
│   │
│   └── validations/              # バリデーションスキーマ
│       ├── article.ts            # 記事バリデーション
│       └── comment.ts            # コメントバリデーション
│
├── types/                        # 型定義
│   ├── article.ts                # 記事の型
│   ├── comment.ts                # コメントの型
│   ├── course.ts                 # コースの型
│   ├── tag.ts                    # タグの型
│   └── ogp.ts                    # OGPの型
│
├── constants/                    # 定数
│   ├── courses.ts                # コース定数
│   └── tags.ts                   # プリセットタグ
│
└── providers/                    # プロバイダー
    └── query-provider.tsx        # TanStack Query Provider
```

---

## 2. レイヤー構成

```
┌─────────────────────────────────────────────────────────────┐
│                      Presentation Layer                      │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │  Components (UI)                                        │ │
│  │  - shadcn/ui コンポーネント                              │ │
│  │  - 記事・コメント・フィルターコンポーネント                │ │
│  └─────────────────────────────────────────────────────────┘ │
├─────────────────────────────────────────────────────────────┤
│                      Application Layer                       │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │  Hooks                                                  │ │
│  │  - useArticles, useComments, useTags                   │ │
│  │  - TanStack Query によるデータ取得・キャッシュ           │ │
│  └─────────────────────────────────────────────────────────┘ │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │  Validations                                            │ │
│  │  - Zod スキーマによるバリデーション                      │ │
│  └─────────────────────────────────────────────────────────┘ │
├─────────────────────────────────────────────────────────────┤
│                      Infrastructure Layer                    │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │  Firebase (lib/firebase/)                               │ │
│  │  - Firestore CRUD操作                                   │ │
│  │  - データ変換・正規化                                    │ │
│  └─────────────────────────────────────────────────────────┘ │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │  API Routes (app/api/)                                  │ │
│  │  - OGP取得API                                           │ │
│  └─────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

---

## 3. コンポーネント設計

### 3.1 コンポーネント分類

| 分類 | 説明 | 例 |
|------|------|-----|
| **ui** | shadcn/ui ベースコンポーネント | Button, Card, Dialog |
| **layout** | レイアウト構成 | Header, Container |
| **feature** | 機能単位のコンポーネント | ArticleCard, CommentForm |
| **common** | 汎用コンポーネント | Pagination, Loading |

### 3.2 主要コンポーネント構成

```
page.tsx (トップページ)
├── Header
│   ├── Logo
│   └── Button (記事追加)
│
├── CourseTabs
│   └── Tab × 7 (All, Web, Game, ...)
│
├── SearchBar
│   └── Input
│
├── TagFilter
│   └── Select (複数選択)
│
├── ArticleList
│   └── ArticleCard × n
│       ├── Image (サムネイル)
│       ├── Title
│       ├── Badge (タグ) × n
│       └── Comment (プレビュー)
│
├── Pagination
│   └── Button (前へ / 次へ)
│
├── ArticleFormDialog (モーダル)
│   ├── Input (URL)
│   ├── Button (OGP取得)
│   ├── Preview (サムネイル + タイトル)
│   ├── Input (タイトル編集)
│   ├── RadioGroup (コース選択)
│   ├── TagInput (タグ選択 + 追加)
│   ├── CommentList
│   └── CommentForm
│
├── ArticleDetailDialog (モーダル)
│   ├── Image
│   ├── Title
│   ├── Description
│   ├── Badge (タグ) × n
│   ├── CommentList
│   ├── CommentForm
│   └── ActionButtons (編集 / 削除 / 外部リンク)
│
└── DeleteConfirmDialog
    └── Button (キャンセル / 削除)
```

---

## 4. 状態管理

### 4.1 状態の分類

| 種類 | 管理方法 | 例 |
|------|----------|-----|
| サーバー状態 | TanStack Query | 記事一覧、コース、タグ |
| UIローカル状態 | useState | モーダル開閉、フォーム入力 |
| URL状態 | URLSearchParams | コースフィルター、ページ番号 |

### 4.2 TanStack Query キー設計

```typescript
// Query Keys
const queryKeys = {
  articles: {
    all: ['articles'] as const,
    list: (filters: ArticleFilters) => ['articles', 'list', filters] as const,
    detail: (id: string) => ['articles', 'detail', id] as const,
  },
  courses: {
    all: ['courses'] as const,
  },
  tags: {
    all: ['tags'] as const,
    byCategory: (category: string) => ['tags', category] as const,
  },
} as const;
```

### 4.3 URLパラメータ設計

```
/?course=web&tag=React&tag=初心者向け&page=2&q=検索キーワード
```

| パラメータ | 説明 | デフォルト |
|-----------|------|-----------|
| course | コースフィルター | all |
| tag | タグフィルター（複数可） | なし |
| page | ページ番号 | 1 |
| q | 検索キーワード | なし |

---

## 5. データフロー

### 5.1 記事取得フロー

```
┌─────────┐     ┌──────────────┐     ┌─────────────┐     ┌───────────┐
│  User   │────▶│  CourseTabs  │────▶│ useArticles │────▶│ Firestore │
│         │     │  SearchBar   │     │  (Query)    │     │           │
└─────────┘     │  TagFilter   │     └─────────────┘     └───────────┘
                └──────────────┘            │
                       ▲                    │
                       │                    ▼
                       │            ┌─────────────┐
                       └────────────│ ArticleList │
                                    └─────────────┘
```

### 5.2 記事追加フロー

```
┌─────────┐     ┌─────────────┐     ┌──────────┐     ┌───────────┐
│  User   │────▶│ ArticleForm │────▶│  useOgp  │────▶│ API Route │
│ URL入力  │     │             │     │          │     │  /api/ogp │
└─────────┘     └─────────────┘     └──────────┘     └───────────┘
                       │                                    │
                       │◀───────────── OGP情報 ─────────────┘
                       │
                       ▼
                ┌─────────────┐     ┌───────────────┐     ┌───────────┐
                │   Submit    │────▶│  useArticles  │────▶│ Firestore │
                │             │     │  (Mutation)   │     │           │
                └─────────────┘     └───────────────┘     └───────────┘
                                           │
                                           ▼
                                    ┌─────────────┐
                                    │ Cache更新    │
                                    │ Toast通知    │
                                    └─────────────┘
```

### 5.3 コメント追加フロー

```
┌─────────┐     ┌─────────────┐     ┌──────────────┐     ┌───────────┐
│  User   │────▶│ CommentForm │────▶│ useComments  │────▶│ Firestore │
│         │     │             │     │  (Mutation)  │     │           │
└─────────┘     └─────────────┘     └──────────────┘     └───────────┘
                                           │
                                           ▼
                                    ┌─────────────┐
                                    │ 楽観的更新   │
                                    │ Cache更新   │
                                    └─────────────┘
```

---

## 6. API設計

### 6.1 OGP取得API

**エンドポイント**: `GET /api/ogp`

**リクエスト**:
```typescript
// Query Parameters
{
  url: string;  // OGP取得対象URL
}
```

**レスポンス（成功）**:
```typescript
{
  success: true;
  data: {
    title: string;
    description: string | null;
    image: string | null;
  }
}
```

**レスポンス（失敗）**:
```typescript
{
  success: false;
  error: string;
}
```

---

## 7. 型定義

### 7.1 Article

```typescript
// types/article.ts
import { Timestamp } from 'firebase/firestore';
import { Comment } from './comment';

export type CourseSlug =
  | 'web'
  | 'game'
  | 'python'
  | 'webexpert'
  | 'portfolio'
  | 'ai';

export interface Article {
  id: string;
  url: string;
  normalizedUrl: string;
  title: string;
  thumbnail: string;
  description: string;
  course: CourseSlug;
  tags: string[];
  comments: Comment[];
  createdAt: Timestamp;
  updatedAt: Timestamp;
  deletedAt: Timestamp | null;
}

export interface ArticleFormData {
  url: string;
  title: string;
  thumbnail: string;
  description: string;
  course: CourseSlug;
  tags: string[];
}

export interface ArticleFilters {
  course: CourseSlug | 'all';
  tags: string[];
  query: string;
  page: number;
}
```

### 7.2 Comment

```typescript
// types/comment.ts
import { Timestamp } from 'firebase/firestore';

export interface Comment {
  id: string;
  text: string;
  authorName: string;
  createdAt: Timestamp;
  deletedAt: Timestamp | null;
}

export interface CommentFormData {
  text: string;
  authorName: string;
}
```

### 7.3 Course

```typescript
// types/course.ts
export interface Course {
  id: string;
  name: string;
  slug: string;
  order: number;
}
```

### 7.4 Tag

```typescript
// types/tag.ts
export type TagCategory = 'tech' | 'phase' | 'difficulty' | 'other';

export interface Tag {
  id: string;
  name: string;
  category: TagCategory;
  isPreset: boolean;
}
```

### 7.5 OGP

```typescript
// types/ogp.ts
export interface OgpData {
  title: string;
  description: string | null;
  image: string | null;
}

export interface OgpResponse {
  success: boolean;
  data?: OgpData;
  error?: string;
}
```

---

## 8. バリデーションスキーマ

### 8.1 Article

```typescript
// lib/validations/article.ts
import { z } from 'zod';

export const articleSchema = z.object({
  url: z
    .string()
    .min(1, 'URLを入力してください')
    .url('有効なURLを入力してください')
    .startsWith('https://', 'https://で始まるURLを入力してください'),
  title: z
    .string()
    .min(1, 'タイトルを入力してください')
    .max(200, 'タイトルは200文字以内で入力してください'),
  course: z.enum(['web', 'game', 'python', 'webexpert', 'portfolio', 'ai'], {
    required_error: 'コースを選択してください',
  }),
  tags: z
    .array(z.string())
    .max(10, 'タグは10個以内で選択してください'),
});

export type ArticleFormValues = z.infer<typeof articleSchema>;
```

### 8.2 Comment

```typescript
// lib/validations/comment.ts
import { z } from 'zod';

export const commentSchema = z.object({
  text: z
    .string()
    .min(1, 'コメントを入力してください')
    .max(500, 'コメントは500文字以内で入力してください'),
  authorName: z
    .string()
    .min(1, '名前を入力してください')
    .max(20, '名前は20文字以内で入力してください'),
});

export type CommentFormValues = z.infer<typeof commentSchema>;
```

---

## 9. 命名規則

### 9.1 ファイル名

| 種類 | 規則 | 例 |
|------|------|-----|
| コンポーネント | kebab-case | `article-card.tsx` |
| フック | kebab-case + use- | `use-articles.ts` |
| 型定義 | kebab-case | `article.ts` |
| ユーティリティ | kebab-case | `url.ts` |

### 9.2 コンポーネント・関数名

| 種類 | 規則 | 例 |
|------|------|-----|
| コンポーネント | PascalCase | `ArticleCard` |
| フック | camelCase + use | `useArticles` |
| 関数 | camelCase | `normalizeUrl` |
| 定数 | SCREAMING_SNAKE_CASE | `DEFAULT_PAGE_SIZE` |

### 9.3 型・インターフェース

| 種類 | 規則 | 例 |
|------|------|-----|
| 型 | PascalCase | `CourseSlug` |
| インターフェース | PascalCase | `Article` |
| Props | PascalCase + Props | `ArticleCardProps` |

---

## 10. エラーハンドリング

### 10.1 エラー種別

| 種別 | 対応 | UI表現 |
|------|------|--------|
| ネットワークエラー | リトライ可能 | Toast + リトライボタン |
| バリデーションエラー | フォーム修正 | フィールドエラー表示 |
| OGP取得失敗 | 手動入力へ | 警告メッセージ |
| Firestore書き込み失敗 | リトライ | Toast通知 |
| 404 (記事が見つからない) | 一覧に戻る | エラーメッセージ |

### 10.2 TanStack Query エラーハンドリング

```typescript
const { data, error, isError } = useQuery({
  queryKey: queryKeys.articles.list(filters),
  queryFn: () => getArticles(filters),
  retry: 3,
  retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
});

if (isError) {
  toast.error('記事の取得に失敗しました');
}
```

---

## 11. パフォーマンス最適化

### 11.1 データ取得

- TanStack Query によるキャッシュ活用
- ページネーションで1回の取得を20件に制限
- Firestoreのインデックス最適化

### 11.2 レンダリング

- `React.memo` でカードコンポーネントをメモ化
- `useMemo` で派生データをメモ化
- 画像の遅延読み込み（Next.js Image）

### 11.3 バンドルサイズ

- shadcn/ui の必要なコンポーネントのみインポート
- dynamic import でモーダルを遅延読み込み
