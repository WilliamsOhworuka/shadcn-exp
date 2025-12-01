/* eslint-disable react-hooks/incompatible-library */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import axios from "axios";
import {
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type SortingState,
} from "@tanstack/react-table";
import { TableProvider } from "@/components/table-proider";
import { DataTable } from "@/components/table";

const Home = () => {
  const [sorting, setSorting] = useState<SortingState>([]);

  const getCountries = async () => {
    const response = await axios.get(
      `https://restcountries.com/v3.1/all?fields=name,flags,capital,region`
    );

    return response.data;
  };

  const { data, isLoading } = useQuery({
    queryKey: ["countries"],
    queryFn: getCountries,
  });

  const columns = useMemo<ColumnDef<any>[]>(
    () => [
      {
        header: "Common Name",
        accessorKey: "name.common",
      },
      {
        header: "Official Name",
        accessorKey: "name.official",
      },
      {
        header: "Capital",
        accessorKey: "capital",
        cell: ({ getValue }) => {
          const capital = getValue() as string[];
          return <div>{capital?.join(", ") || "-"}</div>;
        },
      },
      {
        header: "Region",
        accessorKey: "region",
      },
      {
        header: "Flag",
        cell: ({ row }) => {
          return (
            <img
              src={row.original.flags.png}
              alt={row.original.name.common}
              className="size-5"
            />
          );
        },
      },
    ],
    []
  );

  const table = useReactTable({
    data: data ?? [],
    columns,
    getCoreRowModel: getCoreRowModel(),
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    state: {
      sorting,
    },
  });

  return (
    <TableProvider options={table}>
      <div className="max-h-[80vh] overflow-auto">
        <DataTable loading={isLoading} />
      </div>
    </TableProvider>
  );
};

export default Home;
