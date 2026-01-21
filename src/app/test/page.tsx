'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import {
  seedAll,
  createArticle,
  getArticles,
  getArticleById,
  updateArticle,
  deleteArticle,
  addComment,
  getCourses,
  getTags,
  db,
} from '@/lib/firebase';
import { collection, getDocs } from 'firebase/firestore';
import { Article, Course, Tag } from '@/types';

export default function TestPage() {
  const [loading, setLoading] = useState<string | null>(null);
  const [articles, setArticles] = useState<Article[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [tags, setTags] = useState<Tag[]>([]);
  const [testArticleId, setTestArticleId] = useState<string>('');
  const [logs, setLogs] = useState<string[]>([]);
  const [firebaseStatus, setFirebaseStatus] = useState<'checking' | 'connected' | 'error'>('checking');
  const [envStatus, setEnvStatus] = useState<Record<string, boolean>>({});

  const addLog = (message: string) => {
    console.log(message);
    setLogs((prev) => [...prev, `[${new Date().toLocaleTimeString()}] ${message}`]);
  };

  // 環境変数チェック
  useEffect(() => {
    const envVars = {
      NEXT_PUBLIC_FIREBASE_API_KEY: !!process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
      NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN: !!process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
      NEXT_PUBLIC_FIREBASE_PROJECT_ID: !!process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
      NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET: !!process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
      NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID: !!process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
      NEXT_PUBLIC_FIREBASE_APP_ID: !!process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
    };
    setEnvStatus(envVars);

    const allSet = Object.values(envVars).every(Boolean);
    if (!allSet) {
      addLog('⚠️ 環境変数が未設定です。.env.localを確認してください');
    }
  }, []);

  // Firebase接続テスト
  const handleTestConnection = async () => {
    setLoading('connection');
    addLog('🔄 Firebase接続テスト中...');
    try {
      // 簡単なクエリを実行して接続確認
      const testRef = collection(db, 'courses');
      await getDocs(testRef);
      setFirebaseStatus('connected');
      addLog('✅ Firebase接続成功');
      toast.success('Firebase接続成功');
    } catch (error) {
      setFirebaseStatus('error');
      const errorMessage = error instanceof Error ? error.message : String(error);
      console.error('Firebase接続エラー:', error);
      addLog(`❌ Firebase接続エラー: ${errorMessage}`);
      toast.error('Firebase接続に失敗しました');
    } finally {
      setLoading(null);
    }
  };

  const handleSeed = async () => {
    setLoading('seed');
    addLog('🔄 Seed実行中...');
    try {
      const result = await seedAll();
      addLog(`✅ Seed完了: courses(作成:${result.courses.created}, 更新:${result.courses.updated}, スキップ:${result.courses.skipped}), tags(作成:${result.tags.created}, スキップ:${result.tags.skipped})`);
      toast.success('初期データを投入しました');
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      console.error('Seedエラー:', error);
      addLog(`❌ Seedエラー: ${errorMessage}`);
      toast.error('初期データ投入に失敗しました');
    } finally {
      setLoading(null);
    }
  };

  const handleGetCourses = async () => {
    setLoading('courses');
    try {
      const data = await getCourses();
      setCourses(data);
      addLog(`✅ コース取得: ${data.length}件`);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      console.error('コース取得エラー:', error);
      addLog(`❌ コース取得エラー: ${errorMessage}`);
      toast.error('コース取得に失敗しました');
    } finally {
      setLoading(null);
    }
  };

  const handleGetTags = async () => {
    setLoading('tags');
    try {
      const data = await getTags();
      setTags(data);
      addLog(`✅ タグ取得: ${data.length}件`);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      console.error('タグ取得エラー:', error);
      addLog(`❌ タグ取得エラー: ${errorMessage}`);
      toast.error('タグ取得に失敗しました');
    } finally {
      setLoading(null);
    }
  };

  const handleCreateArticle = async () => {
    setLoading('create');
    try {
      const id = await createArticle(
        {
          url: 'https://example.com/test-article',
          title: 'テスト記事',
          thumbnail: '',
          description: 'これはテスト記事です',
          course: 'web',
          tags: ['React', '初心者向け'],
        },
        {
          text: 'テストコメントです',
          authorName: 'テストユーザー',
        }
      );
      setTestArticleId(id);
      addLog(`✅ 記事作成: ID=${id}`);
      toast.success('記事を作成しました');
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      console.error('記事作成エラー:', error);
      addLog(`❌ 記事作成エラー: ${errorMessage}`);
      toast.error('記事作成に失敗しました');
    } finally {
      setLoading(null);
    }
  };

  const handleGetArticles = async () => {
    setLoading('articles');
    try {
      const result = await getArticles({
        course: 'all',
        tags: [],
        query: '',
        page: 1,
      });
      setArticles(result.articles);
      addLog(`✅ 記事一覧取得: ${result.articles.length}件`);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      console.error('記事一覧取得エラー:', error);
      addLog(`❌ 記事一覧取得エラー: ${errorMessage}`);
      toast.error('記事一覧取得に失敗しました');
    } finally {
      setLoading(null);
    }
  };

  const handleGetArticle = async () => {
    if (!testArticleId) {
      toast.error('先に記事を作成してください');
      return;
    }
    setLoading('article');
    try {
      const article = await getArticleById(testArticleId);
      if (article) {
        addLog(`✅ 記事詳細取得: "${article.title}" (コメント数: ${article.comments.length})`);
      } else {
        addLog(`⚠️ 記事が見つかりません: ${testArticleId}`);
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      console.error('記事詳細取得エラー:', error);
      addLog(`❌ 記事詳細取得エラー: ${errorMessage}`);
      toast.error('記事詳細取得に失敗しました');
    } finally {
      setLoading(null);
    }
  };

  const handleUpdateArticle = async () => {
    if (!testArticleId) {
      toast.error('先に記事を作成してください');
      return;
    }
    setLoading('update');
    try {
      await updateArticle(testArticleId, {
        title: 'テスト記事（更新済み）',
        tags: ['React', 'Next.js', '中級者向け'],
      });
      addLog(`✅ 記事更新: ID=${testArticleId}`);
      toast.success('記事を更新しました');
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      console.error('記事更新エラー:', error);
      addLog(`❌ 記事更新エラー: ${errorMessage}`);
      toast.error('記事更新に失敗しました');
    } finally {
      setLoading(null);
    }
  };

  const handleAddComment = async () => {
    if (!testArticleId) {
      toast.error('先に記事を作成してください');
      return;
    }
    setLoading('comment');
    try {
      const comment = await addComment(testArticleId, {
        text: '追加コメントです！',
        authorName: '別のユーザー',
      });
      addLog(`✅ コメント追加: ID=${comment.id}`);
      toast.success('コメントを追加しました');
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      console.error('コメント追加エラー:', error);
      addLog(`❌ コメント追加エラー: ${errorMessage}`);
      toast.error('コメント追加に失敗しました');
    } finally {
      setLoading(null);
    }
  };

  const handleDeleteArticle = async () => {
    if (!testArticleId) {
      toast.error('先に記事を作成してください');
      return;
    }
    setLoading('delete');
    try {
      await deleteArticle(testArticleId);
      addLog(`✅ 記事削除（ソフトデリート）: ID=${testArticleId}`);
      setTestArticleId('');
      toast.success('記事を削除しました');
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      console.error('記事削除エラー:', error);
      addLog(`❌ 記事削除エラー: ${errorMessage}`);
      toast.error('記事削除に失敗しました');
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="container mx-auto p-8 max-w-4xl">
      <h1 className="text-3xl font-bold mb-8">Firebase テストページ</h1>

      <div className="grid gap-6">
        {/* 0. 環境変数・接続確認 */}
        <Card>
          <CardHeader>
            <CardTitle>0. 環境変数・接続確認</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <strong className="text-sm">環境変数:</strong>
              <div className="grid grid-cols-2 gap-2 mt-2 text-sm">
                {Object.entries(envStatus).map(([key, value]) => (
                  <div key={key} className="flex items-center gap-2">
                    <span className={value ? 'text-green-600' : 'text-red-600'}>
                      {value ? '✓' : '✗'}
                    </span>
                    <span className="font-mono text-xs">{key.replace('NEXT_PUBLIC_FIREBASE_', '')}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Button onClick={handleTestConnection} disabled={loading === 'connection'}>
                {loading === 'connection' ? 'テスト中...' : 'Firebase接続テスト'}
              </Button>
              <span className="text-sm">
                状態:{' '}
                {firebaseStatus === 'checking' && <span className="text-gray-500">未確認</span>}
                {firebaseStatus === 'connected' && <span className="text-green-600">接続済み ✓</span>}
                {firebaseStatus === 'error' && <span className="text-red-600">接続エラー ✗</span>}
              </span>
            </div>
          </CardContent>
        </Card>

        {/* 1. 初期データ投入 */}
        <Card>
          <CardHeader>
            <CardTitle>1. 初期データ投入</CardTitle>
          </CardHeader>
          <CardContent>
            <Button onClick={handleSeed} disabled={loading === 'seed'}>
              {loading === 'seed' ? '実行中...' : 'Seed実行（コース・タグ）'}
            </Button>
          </CardContent>
        </Card>

        {/* マスタデータ取得 */}
        <Card>
          <CardHeader>
            <CardTitle>2. マスタデータ取得</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-4">
              <Button onClick={handleGetCourses} disabled={loading === 'courses'}>
                {loading === 'courses' ? '取得中...' : 'コース取得'}
              </Button>
              <Button onClick={handleGetTags} disabled={loading === 'tags'}>
                {loading === 'tags' ? '取得中...' : 'タグ取得'}
              </Button>
            </div>
            {courses.length > 0 && (
              <div className="text-sm">
                <strong>コース:</strong> {courses.map((c) => c.name).join(', ')}
              </div>
            )}
            {tags.length > 0 && (
              <div className="text-sm">
                <strong>タグ:</strong> {tags.slice(0, 10).map((t) => t.name).join(', ')}
                {tags.length > 10 && ` 他${tags.length - 10}件`}
              </div>
            )}
          </CardContent>
        </Card>

        {/* 記事CRUD */}
        <Card>
          <CardHeader>
            <CardTitle>3. 記事CRUD</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-4 flex-wrap">
              <Button onClick={handleCreateArticle} disabled={loading === 'create'}>
                {loading === 'create' ? '作成中...' : '記事作成'}
              </Button>
              <Button onClick={handleGetArticles} disabled={loading === 'articles'}>
                {loading === 'articles' ? '取得中...' : '記事一覧取得'}
              </Button>
              <Button onClick={handleGetArticle} disabled={loading === 'article' || !testArticleId}>
                {loading === 'article' ? '取得中...' : '記事詳細取得'}
              </Button>
              <Button onClick={handleUpdateArticle} disabled={loading === 'update' || !testArticleId}>
                {loading === 'update' ? '更新中...' : '記事更新'}
              </Button>
              <Button onClick={handleAddComment} disabled={loading === 'comment' || !testArticleId}>
                {loading === 'comment' ? '追加中...' : 'コメント追加'}
              </Button>
              <Button
                onClick={handleDeleteArticle}
                disabled={loading === 'delete' || !testArticleId}
                variant="destructive"
              >
                {loading === 'delete' ? '削除中...' : '記事削除'}
              </Button>
            </div>
            {testArticleId && (
              <div className="flex items-center gap-2">
                <span className="text-sm">テスト記事ID:</span>
                <Input value={testArticleId} readOnly className="flex-1" />
              </div>
            )}
            {articles.length > 0 && (
              <div className="text-sm">
                <strong>取得した記事:</strong>
                <ul className="list-disc ml-4 mt-2">
                  {articles.map((a) => (
                    <li key={a.id}>
                      {a.title} ({a.course}) - コメント{a.comments.filter((c) => !c.deletedAt).length}件
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </CardContent>
        </Card>

        {/* ログ */}
        <Card>
          <CardHeader>
            <CardTitle>ログ</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-gray-900 text-gray-100 p-4 rounded-lg font-mono text-sm max-h-64 overflow-y-auto">
              {logs.length === 0 ? (
                <span className="text-gray-500">ログがありません</span>
              ) : (
                logs.map((log, i) => (
                  <div key={i}>{log}</div>
                ))
              )}
            </div>
            <Button
              variant="outline"
              size="sm"
              className="mt-2"
              onClick={() => setLogs([])}
            >
              ログをクリア
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
