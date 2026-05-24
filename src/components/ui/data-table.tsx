import type { ReactNode } from "react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import { formatUiDisplayValue } from "@/shared/lib/display-format.helpers";

const PHONE_LIKE_COLUMN_KEYWORDS = [
  "phone",
  "fax",
  "mobile",
  "landline",
  "tel",
  "whatsapp",
];

function isPhoneLikeColumn(columnId: string) {
  const normalizedId = columnId.replace(/[\s_-]/g, "").toLowerCase();

  return PHONE_LIKE_COLUMN_KEYWORDS.some((keyword) =>
    normalizedId.includes(keyword),
  );
}

function shouldForceLtrContent(columnId: string, value: ReactNode) {
  if (!isPhoneLikeColumn(columnId)) {
    return false;
  }

  return typeof value === "string" || typeof value === "number";
}

function formatCellContent(columnId: string, value: ReactNode) {
  if (!isPhoneLikeColumn(columnId)) {
    return value;
  }

  if (typeof value === "string" || typeof value === "number") {
    return formatUiDisplayValue(value, {
      isPhoneNumber: true,
      fallback: "-",
    });
  }

  return value;
}

export type DataTableColumn<T> = {
  id: string;
  header: ReactNode;
  renderCell: (row: T) => ReactNode;
  headerClassName?: string;
  cellClassName?: string | ((row: T) => string | undefined);
};

type DataTableProps<T> = {
  rows: T[];
  columns: DataTableColumn<T>[];
  getRowId: (row: T) => string;
  emptyMessage?: ReactNode;
  emptyStateClassName?: string;
  rowClassName?: string | ((row: T) => string | undefined);
  tableClassName?: string;
  tableContainerClassName?: string;
};

export function DataTable<T>({
  rows,
  columns,
  getRowId,
  emptyMessage,
  emptyStateClassName,
  rowClassName,
  tableClassName,
  tableContainerClassName,
}: DataTableProps<T>) {
  return (
    <Table
      className={tableClassName}
      containerClassName={tableContainerClassName}
    >
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          {columns.map((column) => (
            <TableHead
              key={column.id}
              className={cn(
                column.headerClassName,
                "h-11 text-[0.72rem] font-semibold tracking-[0.08em] text-muted-foreground uppercase md:sticky md:top-0 md:z-10 md:bg-card",
              )}
            >
              {column.header}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>

      <TableBody>
        {rows.map((row) => (
          <TableRow
            key={getRowId(row)}
            className={cn(
              typeof rowClassName === "function"
                ? rowClassName(row)
                : rowClassName,
            )}
          >
            {columns.map((column) => {
                const rawCellContent = column.renderCell(row);
                const cellContent = formatCellContent(column.id, rawCellContent);

                return (
                  <TableCell
                    key={column.id}
                    className={cn(
                      typeof column.cellClassName === "function"
                        ? column.cellClassName(row)
                        : column.cellClassName,
                    )}
                  >
                    {shouldForceLtrContent(column.id, cellContent) ? (
                      <span
                        dir="ltr"
                        className="inline-block max-w-full [direction:ltr] [unicode-bidi:isolate]"
                      >
                        {cellContent}
                      </span>
                    ) : (
                      cellContent
                    )}
                  </TableCell>
                );
              })}
          </TableRow>
        ))}

        {rows.length === 0 && emptyMessage ? (
          <TableRow>
            <TableCell
              colSpan={columns.length}
              className={cn(
                "px-4 py-6 text-center text-sm text-muted-foreground",
                emptyStateClassName,
              )}
            >
              {emptyMessage}
            </TableCell>
          </TableRow>
        ) : null}
      </TableBody>
    </Table>
  );
}
