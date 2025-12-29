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
import {
  ArrowUpDownIcon,
  ArrowUpIcon,
  ChevronsUpDownIcon,
  FileCode2Icon,
} from "lucide-react";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "./ui/empty";
import LoadingScreen from "./loading";
import { type Table as TableType } from "@tanstack/react-table";

export interface DataTableProps<TData> {
  enableSelection?: boolean;
  loading?: boolean;
  onClick?: (row: Row<TData>) => void;
  className?: string;
  table: TableType<TData>;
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
  table,
}: DataTableProps<TData>) {
  return (
    <Table className={cn("relative", className)}>
      <TableHeader>
        {table.getHeaderGroups().map((headerGroup) => (
          <TableRow
            key={headerGroup.id}
            className="font-bold border-none [&>th:first-child]:rounded-l-md [&>th]:text-gray-700
            [&>th:last-child]:rounded-r-md [&>th]:py-2.5 [&>th]:bg-[#F6F8FA] [&>th]:px-4"
          >
            {enableSelection ? (
              <TableHead>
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
                    className="text-sm whitespace-nowrap font-medium"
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
                        className="p-0! gap-1 text-sm whitespace-nowrap size-auto cursor-pointer"
                      >
                        {header.isPlaceholder
                          ? null
                          : flexRender(
                              header.column.columnDef.header,
                              header.getContext()
                            )}
                        {!isAsc && !isDesc ? (
                          <ChevronsUpDownIcon />
                        ) : (
                          <ArrowUpIcon
                            size={16}
                            className={cn({ "rotate-180": isDesc })}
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
                className="[&>td]:px-4"
              >
                <>
                  {enableSelection ? (
                    <TableCell
                      onClick={() => row.toggleSelected()}
                      className="cursor-pointer px-0!"
                    >
                      <div className="bg-white px-4 py-2">
                        <Checkbox
                          checked={row.getIsSelected()}
                          aria-label="Select row"
                        />
                      </div>
                    </TableCell>
                  ) : null}
                  {row.getVisibleCells().map((cell) => (
                    <TableCell
                      key={cell.id}
                      className={cn("px-0!", {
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
                      <div className="bg-white px-4 py-2">
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </div>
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
