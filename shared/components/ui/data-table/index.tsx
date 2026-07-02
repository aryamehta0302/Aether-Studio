import type { ReactNode } from 'react';
import { cn } from '@/shared/lib/cn';
import { EmptyState } from '@/shared/components/dashboard';

export interface Column<T> {
  header: ReactNode;
  accessorKey?: keyof T;
  cell?: (item: T) => ReactNode;
  className?: string;
}

interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  keyExtractor: (item: T) => string;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyAction?: ReactNode;
  onRowClick?: (item: T) => void;
}

export function DataTable<T>({ data, columns, keyExtractor, emptyTitle = 'No data', emptyDescription, emptyAction, onRowClick }: DataTableProps<T>) {
  if (data.length === 0) {
    return <EmptyState title={emptyTitle} description={emptyDescription} action={emptyAction} />;
  }

  return (
    <div className="w-full overflow-hidden rounded-xl border border-border bg-card shadow-soft">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-surface/50 text-muted-foreground">
            <tr>
              {columns.map((col, i) => (
                <th key={i} className={cn('h-11 px-4 font-medium', col.className)}>
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {data.map((item) => (
              <tr 
                key={keyExtractor(item)} 
                onClick={() => onRowClick?.(item)}
                className={cn('group transition-colors hover:bg-surface/50', onRowClick && 'cursor-pointer')}
              >
                {columns.map((col, i) => (
                  <td key={i} className={cn('px-4 py-3', col.className)}>
                    {col.cell ? col.cell(item) : String(col.accessorKey ? item[col.accessorKey] : '')}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
