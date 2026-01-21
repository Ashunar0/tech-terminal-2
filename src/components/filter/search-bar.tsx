'use client';

import { useCallback, useEffect, useState } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { Search, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const SEARCH_PARAM = 'q';
const DEBOUNCE_MS = 300;

interface SearchBarProps {
  className?: string;
  placeholder?: string;
}

export function SearchBar({
  className,
  placeholder = '記事を検索...',
}: SearchBarProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const [inputValue, setInputValue] = useState(
    searchParams.get(SEARCH_PARAM) || ''
  );

  // URLパラメータの変更を監視
  const currentSearchParam = searchParams.get(SEARCH_PARAM) || '';
  useEffect(() => {
    setInputValue(currentSearchParam);
  }, [currentSearchParam]);

  // デバウンス処理
  useEffect(() => {
    // 現在のURL値と同じなら何もしない
    if (inputValue.trim() === currentSearchParam) {
      return;
    }

    const timer = setTimeout(() => {
      const newParams = new URLSearchParams(searchParams.toString());
      if (inputValue.trim()) {
        newParams.set(SEARCH_PARAM, inputValue.trim());
      } else {
        newParams.delete(SEARCH_PARAM);
      }
      // ページもリセット
      newParams.delete('page');
      router.push(`${pathname}?${newParams.toString()}`);
    }, DEBOUNCE_MS);

    return () => clearTimeout(timer);
  }, [inputValue, currentSearchParam, searchParams, router, pathname]);

  const handleClear = useCallback(() => {
    setInputValue('');
  }, []);

  return (
    <div className={cn('relative', className)}>
      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder={placeholder}
        className="pl-10 pr-10"
      />
      {inputValue && (
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={handleClear}
          className="absolute right-1 top-1/2 h-7 w-7 -translate-y-1/2"
        >
          <X className="h-4 w-4" />
          <span className="sr-only">検索をクリア</span>
        </Button>
      )}
    </div>
  );
}
