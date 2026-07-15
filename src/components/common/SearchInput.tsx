import React, { forwardRef } from 'react';
import { Search, X } from 'lucide-react';
import { cn } from '../../utils/cn';
import { Input } from './Input';

interface SearchInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  onClear?: () => void;
  showClear?: boolean;
}

const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(({ className, onClear, showClear, ...props }, ref) => {
  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
      <Input ref={ref} className={cn('pl-10 pr-10', className)} {...props} />
      {showClear && (
        <button onClick={onClear} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors">
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
});

SearchInput.displayName = 'SearchInput';

export { SearchInput };
