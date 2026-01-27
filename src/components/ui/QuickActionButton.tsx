
import { ComponentType } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

interface QuickActionButtonProps {
  icon: ComponentType<{ className?: string }>;
  label: string;
  onClick: () => void;
  variant?: 'default' | 'outline' | 'secondary' | 'ghost';
  className?: string;
  isLoading?: boolean;
}

export function QuickActionButton({
  icon: Icon,
  label,
  onClick,
  variant = 'outline',
  className,
  isLoading = false,
}: QuickActionButtonProps) {
  return (
    <Button
      variant={variant}
      onClick={onClick}
      className={cn("flex flex-col items-center h-auto py-3 px-4 space-y-1 text-center", className)}
      disabled={isLoading}
    >
      <div className="relative">
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center">
            <Loader2 className="h-5 w-5 animate-spin" />
          </div>
        )}
        <Icon className={cn("h-5 w-5", isLoading && "invisible")} />
      </div>
      <span className={cn("text-xs", isLoading && "invisible")}>{label}</span>
    </Button>
  );
}
