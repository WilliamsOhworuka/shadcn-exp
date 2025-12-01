/* eslint-disable @typescript-eslint/no-explicit-any */
import { type Table } from "@tanstack/react-table";
import { createContext, useContext } from "react";

export const TableContext = createContext<Table<any> | undefined>(undefined);

export function useTableContext<TData = any>(): Table<TData> {
  const context = useContext(TableContext);

  if (!context) {
    throw new Error("useTableContext must be used within a TableProvider");
  }

  return context;
}
