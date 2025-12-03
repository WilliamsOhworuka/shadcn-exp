import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { useEffect, useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Input } from "./ui/input";

const getInitialPages = (totalPages: number) => {
  const length = totalPages / 5 > 1 ? 5 : totalPages;
  return Array.from({ length }, (_, index) => index + 1);
};

interface PaginationComponentProps {
  totalPages: number;
  currentPage: number;
  totalItems: number;
  pageSize: number;
  setPageSize: (pageSize: number) => void;
  setCurrentPage: (currentPage: number) => void;
}

export const PaginationComponent = ({
  totalPages,
  currentPage,
  totalItems,
  pageSize,
  setPageSize,
  setCurrentPage,
}: PaginationComponentProps) => {
  const [value, setValue] = useState(String(currentPage));

  const [visiblePages, setVisiblePages] = useState(getInitialPages(totalPages));

  const handlePageChange = (page?: number | string) => {
    page = page ?? currentPage;

    const roundedPage = Math.floor(Number(page));
    let start = roundedPage - 2;
    let end = roundedPage + 2;

    if (start < 1) {
      const mid = roundedPage + (3 - roundedPage);
      start = 1;
      end = mid + 2 > totalPages ? totalPages : mid + 2;
    } else if (end > totalPages) {
      const mid = roundedPage - (2 - (totalPages - roundedPage));
      start = mid - 2 > 0 ? mid - 2 : 1;
      end = mid + 2 > totalPages ? totalPages : mid + 2;
    }

    setCurrentPage(roundedPage);
    setValue(String(roundedPage));

    const pages = Array.from(
      { length: totalPages < 5 ? totalPages : 5 },
      (_, index) => index + start
    );
    setVisiblePages(pages);
  };

  useEffect(() => {
    setTimeout(() => {
      handlePageChange();
    });
  }, [totalPages]);

  const handleValueChange = (value: string) => {
    if (value === "") {
      setValue("");

      return;
    }

    if (Number(value) < 1 || Number(value) > totalPages) {
      return;
    }

    setValue(value);
    handlePageChange(Number(value));
  };

  return (
    <div className="flex items-center justify-between gap-2 fixed bottom-0 left-0 right-0 bg-white p-4 border-t">
      <div className="flex items-center gap-2 text-sm text-gray-700 font-semibold whitespace-nowrap">
        <span>Showing</span>
        <Select
          value={String(pageSize)}
          onValueChange={(value) => setPageSize(Number(value))}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select a page" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="10">10</SelectItem>
            <SelectItem value="20">20</SelectItem>
            <SelectItem value="30">30</SelectItem>
          </SelectContent>
        </Select>
        <span>{`of ${totalItems}`}</span>
      </div>

      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              onClick={(e) => {
                e.preventDefault();
                if (currentPage - 1 >= 1) {
                  handlePageChange(currentPage - 1);
                }
              }}
            />
          </PaginationItem>
          {visiblePages.map((page) => (
            <PaginationItem key={page}>
              <PaginationLink
                isActive={page === currentPage}
                onClick={(e) => {
                  e.preventDefault();
                  handlePageChange(page);
                }}
              >
                {page}
              </PaginationLink>
            </PaginationItem>
          ))}
          {visiblePages.length > 5 && (
            <PaginationItem>
              <PaginationEllipsis />
            </PaginationItem>
          )}
          <PaginationItem>
            <PaginationNext
              onClick={(e) => {
                e.preventDefault();
                if (currentPage + 1 <= totalPages) {
                  handlePageChange(currentPage + 1);
                }
              }}
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>

      <div className="flex items-center gap-2 whitespace-nowrap text-sm text-gray-700 font-semibold">
        Page
        <Input
          type="number"
          value={value}
          onChange={(e) => handleValueChange(e.target.value.trim())}
          className="w-16"
          max={totalPages}
          min={1}
        />
        of {totalPages}
      </div>
    </div>
  );
};
