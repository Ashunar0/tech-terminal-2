/**
 * URLからクエリパラメータを除去して正規化する
 * 重複チェック用
 */
export function normalizeUrl(url: string): string {
  try {
    const urlObj = new URL(url);
    // クエリパラメータとハッシュを除去
    return `${urlObj.origin}${urlObj.pathname}`;
  } catch {
    return url;
  }
}

/**
 * URLが有効かどうかをチェック
 */
export function isValidUrl(url: string): boolean {
  try {
    const urlObj = new URL(url);
    return urlObj.protocol === 'https:';
  } catch {
    return false;
  }
}
