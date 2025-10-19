"use client";

import useSWR from "swr";
import { useState } from "react";
import {
  ColumnFiltersState,
  SortingState,
  VisibilityState,
} from "@tanstack/react-table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown, Loader2 } from "lucide-react";
import { orders } from "@/api/orderService";
import { Order } from "@/types";

export default function OrdersPage() {
  const { data, error, isLoading } = useSWR("return_orders", orders);

  const [page, setPage] = useState(1);
  const [pageSize] = useState(50);
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});

  const ordersData = data?.data?.data ?? [];

  // filtering logic
  const emailFilter =
    (columnFilters.find((f) => f.id === "email")?.value as string) ?? "";
  const filteredData = ordersData.filter((order: any) =>
    order.email.toLowerCase().includes(emailFilter.toLowerCase())
  );

  const totalPages = Math.ceil(filteredData.length / pageSize);
  const pagedData = filteredData.slice((page - 1) * pageSize, page * pageSize);

  if (error)
    return (
      <p className="text-center text-red-500 mt-10">Failed to load orders.</p>
    );

  return (
    <div className="container mx-auto p-6">
      {/* --- Top Controls --- */}
      {/* <div className="flex items-center gap-4 py-4 flex-wrap">
        <Input
          placeholder="Filter by email..."
          value={emailFilter}
          onChange={(event) =>
            setColumnFilters([{ id: "email", value: event.target.value }])
          }
          className="max-w-sm"
        />

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="ml-auto">
              Columns <ChevronDown className="ml-2 h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {[
              "firstName",
              "lastName",
              "email",
              "phone",
              "invoiceNumber",
              "itemName",
              "status",
            ].map((col) => (
              <DropdownMenuCheckboxItem
                key={col}
                checked={columnVisibility[col] ?? true}
                onCheckedChange={(value) =>
                  setColumnVisibility((prev) => ({ ...prev, [col]: !!value }))
                }
                className="capitalize"
              >
                {col}
              </DropdownMenuCheckboxItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div> */}

      {/* --- Cards List --- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
        {isLoading ? (
          [...Array(6)].map((_, i) => (
            <Card key={i} className="p-6 animate-pulse border-muted">
              <Loader2 className="mx-auto h-6 w-6 animate-spin text-muted-foreground" />
            </Card>
          ))
        ) : pagedData.length === 0 ? (
          <p className="col-span-full text-center text-muted-foreground py-10">
            No results found.
          </p>
        ) : (
          pagedData.map((order: any) => (
            <Card
              key={order.id}
              className="border rounded-2xl shadow-sm hover:shadow-md transition-all duration-200"
            >
              <CardHeader className="pb-2">
                <h3 className="text-lg font-semibold text-gray-800">
                  {order.firstName} {order.lastName}
                </h3>
                <p className="text-sm text-muted-foreground">{order.email}</p>
              </CardHeader>
              <CardContent className="text-sm space-y-1">
                {columnVisibility.phone !== false && (
                  <p>
                    <span className="font-medium text-gray-600">📞</span>{" "}
                    {order.phone}
                  </p>
                )}
                {columnVisibility.invoiceNumber !== false && (
                  <p>
                    <span className="font-medium text-gray-600">Invoice:</span>{" "}
                    {order.invoiceNumber}
                  </p>
                )}
                {columnVisibility.itemName !== false && (
                  <p>
                    <span className="font-medium text-gray-600">Item:</span>{" "}
                    {order.itemName}
                  </p>
                )}
                {columnVisibility.status !== false && (
                  <p>
                    <span className="font-medium text-gray-600">Status:</span>{" "}
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs ${
                        order.status === "Completed"
                          ? "bg-green-100 text-green-700"
                          : order.status === "Pending"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {order.status}
                    </span>
                  </p>
                )}
              </CardContent>
              <CardFooter className="flex justify-between items-center text-xs text-muted-foreground">
                <span>📅 {order.pickupDate}</span>
                <span>⏰ {order.pickupTime}</span>
              </CardFooter>
            </Card>
          ))
        )}
      </div>

      {/* --- Pagination --- */}
      <div className="flex justify-end items-center gap-2 mt-8">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setPage((p) => Math.max(p - 1, 1))}
          disabled={page === 1}
        >
          Previous
        </Button>
        <span className="text-sm text-muted-foreground">
          Page {page} of {totalPages || 1}
        </span>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
          disabled={page === totalPages}
        >
          Next
        </Button>
      </div>
    </div>
  );
}
