/* eslint-disable @typescript-eslint/no-unused-vars */

"use client";

import { flexRender, type RowData, type Row } from "@tanstack/react-table";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";
import { Checkbox } from "./ui/checkbox";
import { useTableContext } from "./table-context";
import { ChevronsUpDownIcon, ChevronUpIcon, FileCode2Icon } from "lucide-react";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "./ui/empty";
import LoadingScreen from "./loading";

export interface DataTableProps<TData> {
  enableSelection?: boolean;
  loading?: boolean;
  onClick?: (row: Row<TData>) => void;
  className?: string;
}

declare module "@tanstack/react-table" {
  interface ColumnMeta<TData extends RowData, TValue> {
    action?: boolean;
    allowClick?: boolean;
    key?: string | ((data: TData) => string | React.ReactNode);
  }
}

export function DataTable<TData>({
  enableSelection,
  loading,
  onClick,
  className,
}: DataTableProps<TData>) {
  const table = useTableContext<TData>();

  return (
    <Table className={cn("relative", className)}>
      <TableHeader>
        {table.getHeaderGroups().map((headerGroup) => (
          <TableRow
            key={headerGroup.id}
            className="bg-[#f7f7f7] text-[#344054] font-bold sticky top-0"
          >
            {enableSelection ? (
              <TableHead className="bg-slate-100">
                <span className="flex items-center">
                  <Checkbox
                    checked={
                      table.getIsAllPageRowsSelected() ||
                      (table.getIsSomePageRowsSelected() && "indeterminate")
                    }
                    onCheckedChange={(value) =>
                      table.toggleAllPageRowsSelected(!!value)
                    }
                    aria-label="Select all"
                  />
                </span>
              </TableHead>
            ) : null}
            <>
              {headerGroup.headers.map((header) => {
                const isAsc = header.column.getIsSorted() === "asc";
                const isDesc = header.column.getIsSorted() === "desc";

                return (
                  <TableHead
                    key={header.id}
                    className="text-base whitespace-nowrap"
                  >
                    {header.column.columnDef.enableSorting ? (
                      <Button
                        variant="ghost"
                        onClick={() => {
                          if (isDesc) {
                            header.column.clearSorting();
                          } else {
                            header.column.toggleSorting(
                              header.column.getIsSorted() === "asc"
                            );
                          }
                        }}
                        className="px-0 gap-1 text-sm whitespace-nowrap"
                      >
                        {header.isPlaceholder
                          ? null
                          : flexRender(
                              header.column.columnDef.header,
                              header.getContext()
                            )}
                        {!isAsc && !isDesc ? (
                          <ChevronsUpDownIcon size={16} />
                        ) : (
                          <ChevronUpIcon
                            size={16}
                            className={cn(
                              { "rotate-180": isDesc },
                              "transition-transform duration-200"
                            )}
                          />
                        )}
                      </Button>
                    ) : (
                      <>
                        {header.isPlaceholder
                          ? null
                          : flexRender(
                              header.column.columnDef.header,
                              header.getContext()
                            )}
                      </>
                    )}
                  </TableHead>
                );
              })}
            </>
          </TableRow>
        ))}
      </TableHeader>
      <TableBody>
        {table.getRowModel().rows?.length && !loading
          ? table.getRowModel().rows.map((row) => (
              <TableRow
                key={row.id}
                data-state={
                  enableSelection && row.getIsSelected() && "selected"
                }
                className="fi-text-sm fi-font-medium fi-text-[#28282B]"
              >
                <>
                  {enableSelection ? (
                    <TableCell>
                      <span className="flex items-center">
                        <Checkbox
                          checked={row.getIsSelected()}
                          onCheckedChange={(value) =>
                            row.toggleSelected(!!value)
                          }
                          aria-label="Select row"
                        />
                      </span>
                    </TableCell>
                  ) : null}
                  {row.getVisibleCells().map((cell) => (
                    <TableCell
                      key={cell.id}
                      className={cn("py-1", {
                        "max-w-3": cell.column.columnDef.meta?.action,
                        "cursor-pointer":
                          cell.column.columnDef.meta?.allowClick,
                      })}
                      onClick={
                        cell.column.columnDef.meta?.allowClick
                          ? () => onClick?.(row)
                          : undefined
                      }
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </>
              </TableRow>
            ))
          : null}

        {!loading && !table.getRowModel().rows?.length ? (
          <TableRow>
            <TableCell
              colSpan={table.getAllColumns().length}
              className="h-24 text-center"
            >
              <Empty>
                <EmptyHeader>
                  <EmptyMedia variant="icon">
                    <FileCode2Icon />
                  </EmptyMedia>
                  <EmptyTitle>No records found</EmptyTitle>
                  <EmptyDescription>
                    You don&apos;t have any records yet. Create a new one to get
                    started.
                  </EmptyDescription>
                </EmptyHeader>
              </Empty>
            </TableCell>
          </TableRow>
        ) : null}

        {loading ? (
          <TableRow>
            <TableCell
              colSpan={table.getAllColumns().length}
              className="h-24 text-center"
            >
              <LoadingScreen
                title="Fetching data..."
                description="Please wait while we fetch the data..."
              />
            </TableCell>
          </TableRow>
        ) : null}
      </TableBody>
    </Table>
  );
}
