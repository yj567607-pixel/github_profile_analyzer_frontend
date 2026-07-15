import React from 'react';
import { cn } from '../../utils/cn';
import { SearchX, FolderOpen, AlertCircle } from 'lucide-react';
import { Button } from './Button';

interface EmptyStateProps {
  type?: 'search' | 'data' | 'error';
  title: string;
  description: string;
  action?: { label: string; onClick: () => void };
  className?: string;
}

const icons = { search: SearchX, data: FolderOpen, error: AlertCircle };

function EmptyState({ type = 'data', title, description, action, className }: EmptyStateProps) {
  const Icon = icons[type];
  return (
    <div className={cn('flex flex-col items-center justify-center py-16 text-center', className)}>
      <div className="rounded-full bg-muted p-4 mb-4">
        <Icon className="h-8 w-8 text-muted-foreground" />
      </div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground max-w-sm mb-6">{description}</p>
      {action && <Button onClick={action.onClick}>{action.label}</Button>}
    </div>
  );
}

export { EmptyState };
