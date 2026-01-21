import { NextRequest, NextResponse } from 'next/server';
import ogs from 'open-graph-scraper';
import { OGPData } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const { url } = await request.json();

    if (!url || typeof url !== 'string') {
      return NextResponse.json(
        { error: 'URLが指定されていません' },
        { status: 400 }
      );
    }

    // URLの形式チェック
    try {
      new URL(url);
    } catch {
      return NextResponse.json(
        { error: '無効なURL形式です' },
        { status: 400 }
      );
    }

    const { result, error } = await ogs({
      url,
      timeout: 10000,
      fetchOptions: {
        headers: {
          'user-agent':
            'Mozilla/5.0 (compatible; TechTerminalBot/1.0; +https://tech-terminal.example.com)',
        },
      },
    });

    if (error) {
      return NextResponse.json(
        { error: 'OGP情報の取得に失敗しました' },
        { status: 500 }
      );
    }

    const ogpData: OGPData = {
      title: result.ogTitle || result.dcTitle || '',
      description: result.ogDescription || result.dcDescription || '',
      image: result.ogImage?.[0]?.url || '',
      siteName: result.ogSiteName || '',
      favicon: result.favicon || '',
    };

    return NextResponse.json(ogpData);
  } catch (error) {
    console.error('OGP fetch error:', error);
    return NextResponse.json(
      { error: 'OGP情報の取得中にエラーが発生しました' },
      { status: 500 }
    );
  }
}
