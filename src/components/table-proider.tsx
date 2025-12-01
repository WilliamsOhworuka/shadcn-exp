/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Table } from "@tanstack/react-table";
import { TableContext } from "./table-context";

interface TableProviderProps<TData = any> {
  children: React.ReactNode;
  options: Table<TData>;
}

export function TableProvider<TData = any>({
  children,
  options,
}: TableProviderProps<TData>) {
  return (
    <TableContext.Provider value={options}>{children}</TableContext.Provider>
  );
}
