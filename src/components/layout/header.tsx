'use client';

import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HeaderProps {
  onAddArticle?: () => void;
}

export function Header({ onAddArticle }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center justify-between">
        <div className="flex items-center gap-2">
          <h1 className="text-xl font-bold">Tech Terminal</h1>
        </div>
        <Button onClick={onAddArticle} size="sm">
          <Plus className="mr-2 h-4 w-4" />
          記事を追加
        </Button>
      </div>
    </header>
  );
}
