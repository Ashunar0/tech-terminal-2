import { useMutation } from '@tanstack/react-query';
import { OGPData } from '@/types';

interface FetchOGPError {
  error: string;
}

async function fetchOGP(url: string): Promise<OGPData> {
  const response = await fetch('/api/ogp', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ url }),
  });

  if (!response.ok) {
    const errorData: FetchOGPError = await response.json();
    throw new Error(errorData.error || 'OGP情報の取得に失敗しました');
  }

  return response.json();
}

/**
 * OGP情報を取得するミューテーション
 */
export function useFetchOGP() {
  return useMutation({
    mutationFn: fetchOGP,
  });
}
