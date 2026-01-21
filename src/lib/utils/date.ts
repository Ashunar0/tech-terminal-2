import { formatDistanceToNow } from 'date-fns';
import { ja } from 'date-fns/locale';
import { Timestamp } from 'firebase/firestore';

/**
 * Firestore TimestampをDateに変換
 */
export function timestampToDate(timestamp: Timestamp): Date {
  return timestamp.toDate();
}

/**
 * 相対時間を表示（例: 3日前、1時間前）
 */
export function formatRelativeTime(timestamp: Timestamp): string {
  const date = timestampToDate(timestamp);
  return formatDistanceToNow(date, { addSuffix: true, locale: ja });
}

/**
 * 日付をフォーマット（例: 2024年1月21日）
 */
export function formatDate(timestamp: Timestamp): string {
  const date = timestampToDate(timestamp);
  return date.toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
