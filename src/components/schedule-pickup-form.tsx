"use client";

import type React from "react";
import { useMemo, useState } from "react";
import { useForm, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, Plus, Trash2 } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AddItemDialog } from "./add-item-dialog";
import {
  ReturnPackageSchema,
  type ReturnPackageFormData,
  type ItemFormData,
} from "@/lib/schemas";

/** ===== Pricing & Settings ===== */
const SIZE_PRICING = { small: 15, medium: 20, large: 25 };
const PICKUP_FEE_PER_ITEM = 5;
const TAX_RATE = 0.0;

interface Item extends ItemFormData {
  id: string;
  receiptFile: File | null;
  price: number;
}

export function SchedulePickupForm() {
  const [items, setItems] = useState<Item[]>([]);
  const [addItemDialogOpen, setAddItemDialogOpen] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null); // Declare submitError variable
  const {
    formState: { errors, isSubmitting },
  } = useForm<ReturnPackageFormData>({
    resolver: zodResolver(
      ReturnPackageSchema
    ) as unknown as Resolver<ReturnPackageFormData>,
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      invoiceNumber: "",
      items: [],
      additionalNotes: "",
    },
  });

  const itemPrices = useMemo(() => items.map((it) => it.price), [items]);

  const subtotal = useMemo(
    () => itemPrices.reduce((a, b) => a + b, 0),
    [itemPrices]
  );
  const tax = useMemo(() => subtotal * TAX_RATE, [subtotal]);
  const grandTotal = useMemo(() => subtotal + tax, [subtotal, tax]);

  const addItem = (itemData: ItemFormData & { receiptFile: File | null }) => {
    const price =
      (SIZE_PRICING[itemData.size as keyof typeof SIZE_PRICING] || 0) +
      (itemData.schedulePickup ? PICKUP_FEE_PER_ITEM : 0);

    setItems((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        ...itemData,
        price,
      },
    ]);
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((it) => it.id !== id));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (items.length === 0) {
      setSubmitError("Please add at least one item to schedule a pickup.");
      return;
    }

    const payload = {
      items: items.map((it) => ({
        size: it.size,
        store: it.store,
        schedulePickup: it.schedulePickup,
        pickupDate: it.schedulePickup ? it.pickupDate : null,
        pickupTime: it.schedulePickup ? it.pickupTime : null,
        receipt: it.receiptFile?.name || null,
        refundDestination: it.refundDestination,
        price: it.price,
      })),
      subtotal,
      tax,
      total: grandTotal,
    };

    console.log("Submit payload →", payload);
    alert("Scheduled! (Check console for payload)");
  };

  return (
    <>
      <form onSubmit={onSubmit} className="space-y-6">
        {/* Error Alert */}
        {submitError && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{submitError}</AlertDescription>
          </Alert>
        )}

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <div>
              <CardTitle className="text-lg">Items to Return</CardTitle>
              <CardDescription>
                Add and manage your return items
              </CardDescription>
            </div>
            <Button
              type="button"
              onClick={() => setAddItemDialogOpen(true)}
              size="sm"
              className="gap-2"
            >
              <Plus className="h-4 w-4" />
              Add Item
            </Button>
          </CardHeader>
          <CardContent>
            {items.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground mb-4">No items added yet</p>
                <Button
                  type="button"
                  onClick={() => setAddItemDialogOpen(true)}
                  variant="outline"
                >
                  Add Your First Item
                </Button>
              </div>
            ) : (
              <div className="space-y-3">
                {items.map((it, idx) => (
                  <Card key={it.id} className="relative">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between gap-4">
                        {/* Left: Item number and price */}
                        <div className="flex items-center gap-4 min-w-0">
                          <Badge variant="outline" className="shrink-0">
                            Item {idx + 1}
                          </Badge>
                          <div className="shrink-0">
                            <p className="text-xs text-muted-foreground">
                              Price
                            </p>
                            <p className="text-lg font-bold text-primary">
                              ${it.price.toFixed(2)}
                            </p>
                          </div>
                        </div>

                        {/* Middle: Item details */}
                        <div className="flex items-center gap-6 flex-1 min-w-0">
                          <div className="shrink-0">
                            <p className="text-xs text-muted-foreground">
                              Size
                            </p>
                            <p className="font-medium capitalize">{it.size}</p>
                          </div>
                          <div className="shrink-0">
                            <p className="text-xs text-muted-foreground">
                              Store
                            </p>
                            <p className="font-medium">{it.store}</p>
                          </div>
                          <div className="shrink-0">
                            <p className="text-xs text-muted-foreground">
                              Refund To
                            </p>
                            <p className="font-medium capitalize">
                              {it.refundDestination.replace("-", " ")}
                            </p>
                          </div>
                          {it.schedulePickup && (
                            <>
                              <div className="shrink-0">
                                <p className="text-xs text-muted-foreground">
                                  Date
                                </p>
                                <p className="font-medium">{it.pickupDate}</p>
                              </div>
                              <div className="shrink-0">
                                <p className="text-xs text-muted-foreground">
                                  Time
                                </p>
                                <p className="font-medium">{it.pickupTime}</p>
                              </div>
                            </>
                          )}
                          {it.receiptFile && (
                            <div className="shrink-0 min-w-0">
                              <p className="text-xs text-muted-foreground">
                                Receipt
                              </p>
                              <p className="font-medium truncate text-sm">
                                {it.receiptFile.name}
                              </p>
                            </div>
                          )}
                        </div>

                        {/* Right: Delete button */}
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removeItem(it.id)}
                          className="text-destructive hover:text-destructive h-8 w-8 p-0 shrink-0"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Summary Section */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Notes */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="text-base">Important Notes</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex gap-2">
                  <span className="text-primary">•</span>
                  <span>
                    <strong>Pickup windows</strong> are 2-hour slots on your
                    selected date.
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary">•</span>
                  <span>
                    Each item can have its own refund destination and pickup
                    schedule.
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary">•</span>
                  <span>
                    Prices update in real time. Pickup service includes $
                    {PICKUP_FEE_PER_ITEM} fee per item.
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary">•</span>
                  <span>You can schedule pickups up to 7 days in advance.</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Total Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Total Charges</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tax</span>
                  <span className="font-medium">${tax.toFixed(2)}</span>
                </div>
                <div className="border-t pt-2 flex justify-between">
                  <span className="font-semibold">Total</span>
                  <span className="text-lg font-bold text-primary">
                    ${grandTotal.toFixed(2)}
                  </span>
                </div>
              </div>
              <Button
                type="submit"
                className="w-full"
                size="lg"
                disabled={items.length === 0 || isSubmitting}
              >
                Schedule Pickup
              </Button>
            </CardContent>
          </Card>
        </div>
      </form>

      <AddItemDialog
        open={addItemDialogOpen}
        onOpenChange={setAddItemDialogOpen}
        onAddItem={addItem}
      />
    </>
  );
}
