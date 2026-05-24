import type { ReactNode } from "react";

import { DataTable, type DataTableColumn } from "@/components/ui/data-table";
import { TableShell } from "@/components/ui/table-shell";
import { cn } from "@/lib/utils";

const DEFAULT_SHELL_CLASS =
  "overflow-hidden rounded-xl border border-border/80 bg-card md:flex md:min-h-0 md:flex-1 md:flex-col";
const DEFAULT_TABLE_CLASS =
  "[&_thead_th]:h-12 [&_thead_th]:border-b [&_thead_th]:border-border/80 [&_thead_th]:bg-muted/20 [&_thead_th]:px-4 [&_thead_th]:py-3 [&_thead_th]:text-xs [&_thead_th]:font-semibold [&_thead_th]:tracking-[0.04em] [&_thead_th]:text-foreground [&_thead_th]:uppercase";
const DEFAULT_TABLE_CONTAINER_CLASS =
  "overflow-x-auto md:h-full md:min-h-0 md:overflow-y-auto";

type PaginationConfig = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  previousLabel: string;
  nextLabel: string;
  getPageLabel: (page: number) => string;
  pageSize?: number;
  pageSizeOptions?: number[];
  onPageSizeChange?: (pageSize: number) => void;
  pageSizeLabel?: string;
  pageSizeAriaLabel?: string;
};

type PaginatedDataTableProps<T> = {
  rows: T[];
  columns: DataTableColumn<T>[];
  getRowId: (row: T) => string;
  summaryText: string;
  pagination: PaginationConfig;
  emptyMessage?: ReactNode;
  emptyStateClassName?: string;
  rowClassName?: string | ((row: T) => string | undefined);
  tableClassName?: string;
  tableContainerClassName?: string;
  className?: string;
};

export function PaginatedDataTable<T>({
  rows,
  columns,
  getRowId,
  summaryText,
  pagination,
  emptyMessage,
  emptyStateClassName,
  rowClassName,
  tableClassName,
  tableContainerClassName,
  className,
}: PaginatedDataTableProps<T>) {
  return (
    <TableShell
      summaryText={summaryText}
      currentPage={pagination.currentPage}
      totalPages={pagination.totalPages}
      onPageChange={pagination.onPageChange}
      previousLabel={pagination.previousLabel}
      nextLabel={pagination.nextLabel}
      getPageLabel={pagination.getPageLabel}
      pageSize={pagination.pageSize}
      pageSizeOptions={pagination.pageSizeOptions}
      onPageSizeChange={pagination.onPageSizeChange}
      pageSizeLabel={pagination.pageSizeLabel}
      pageSizeAriaLabel={pagination.pageSizeAriaLabel}
      className={cn(DEFAULT_SHELL_CLASS, className)}
    >
      <DataTable
        rows={rows}
        columns={columns}
        getRowId={getRowId}
        emptyMessage={emptyMessage}
        emptyStateClassName={emptyStateClassName}
        rowClassName={rowClassName}
        tableClassName={cn(DEFAULT_TABLE_CLASS, tableClassName)}
        tableContainerClassName={cn(
          DEFAULT_TABLE_CONTAINER_CLASS,
          tableContainerClassName,
        )}
      />
    </TableShell>
  );
}
