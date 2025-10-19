"use client";
import { useState } from "react";
import { useForm, Controller, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Upload, AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { ItemSchema, type ItemFormData } from "@/lib/schemas";

const SIZE_PRICING = { small: 15, medium: 20, large: 25 };
const PICKUP_FEE_PER_ITEM = 5;
const STORES = [
  "Amazon",
  "Walmart",
  "Target",
  "Best Buy",
  "UPS Store",
  "USPS",
  "FedEx",
  "Apple",
  "Nike",
];

function generateDates() {
  const dates = [];
  for (let i = 0; i < 7; i++) {
    const date = new Date();
    date.setDate(date.getDate() + i);
    dates.push({
      value: date.toISOString().split("T")[0],
      label: date.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
      }),
    });
  }
  return dates;
}

function buildTwoHourSlots(startHour = 8, endHour = 20, locale = "en-US") {
  const slots = [];
  for (let h = startHour; h < endHour; h += 2) {
    const start = new Date();
    start.setHours(h, 0, 0, 0);
    const end = new Date();
    end.setHours(h + 2, 0, 0, 0);
    const label =
      start.toLocaleTimeString(locale, { hour: "numeric", minute: "2-digit" }) +
      " – " +
      end.toLocaleTimeString(locale, { hour: "numeric", minute: "2-digit" });
    slots.push({ value: `${h}-${h + 2}`, label });
  }
  return slots;
}

const DATES = generateDates();
const TIME_SLOTS = buildTwoHourSlots();

interface AddItemDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAddItem: (item: ItemFormData & { receiptFile: File | null }) => void;
}

export function AddItemDialog({
  open,
  onOpenChange,
  onAddItem,
}: AddItemDialogProps) {
  const [receiptFile, setReceiptFile] = useState<File | null>(null);
  const {
    control,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(ItemSchema),
    defaultValues: {
      size: "large",
      store: "Amazon",
      refundDestination: "original",
      schedulePickup: true,
      pickupDate: DATES[0]?.value || "",
      pickupTime: TIME_SLOTS[0]?.value || "",
    },
  });

  const size = watch("size");
  const schedulePickup = watch("schedulePickup");
  const price =
    (SIZE_PRICING[size as keyof typeof SIZE_PRICING] || 0) +
    (schedulePickup ? PICKUP_FEE_PER_ITEM : 0);

  const onSubmit: SubmitHandler<any> = (data) => {
    onAddItem({ ...data, receiptFile });
    reset();
    setReceiptFile(null);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add Item & Select Refund Destination</DialogTitle>
          <DialogDescription>
            Configure your return item and refund preferences
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {Object.keys(errors).length > 0 && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>Please fix the errors below</AlertDescription>
            </Alert>
          )}

          {/* Refund Destination */}
          <div className="space-y-3 border-b pb-6">
            <Label className="text-base font-semibold">
              Refund Destination
            </Label>
            <Controller
              name="refundDestination"
              control={control}
              render={({ field }) => (
                <div>
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger
                      className={
                        errors.refundDestination ? "border-destructive" : ""
                      }
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="original">
                        Original payment method
                      </SelectItem>
                      <SelectItem value="store-credit">Store credit</SelectItem>
                      <SelectItem value="gift-card">Gift card</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.refundDestination && (
                    <p className="text-xs text-destructive mt-1">
                      {errors.refundDestination.message}
                    </p>
                  )}
                </div>
              )}
            />
          </div>

          {/* Item Details */}
          <div className="space-y-4 border-b pb-6">
            <Label className="text-base font-semibold">Item Details</Label>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="add-size">Item Size</Label>
                <Controller
                  name="size"
                  control={control}
                  render={({ field }) => (
                    <div>
                      <Select
                        value={field.value}
                        onValueChange={field.onChange}
                      >
                        <SelectTrigger
                          id="add-size"
                          className={errors.size ? "border-destructive" : ""}
                        >
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="small">
                            Small (~≤10 lbs) - ${SIZE_PRICING.small}
                          </SelectItem>
                          <SelectItem value="medium">
                            Medium (~≤20 lbs) - ${SIZE_PRICING.medium}
                          </SelectItem>
                          <SelectItem value="large">
                            Large (~≥20 lbs) - ${SIZE_PRICING.large}
                          </SelectItem>
                        </SelectContent>
                      </Select>
                      {errors.size && (
                        <p className="text-xs text-destructive mt-1">
                          {errors.size.message}
                        </p>
                      )}
                    </div>
                  )}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="add-store">Drop-off Store</Label>
                <Controller
                  name="store"
                  control={control}
                  render={({ field }) => (
                    <div>
                      <Select
                        value={field.value}
                        onValueChange={field.onChange}
                      >
                        <SelectTrigger
                          id="add-store"
                          className={errors.store ? "border-destructive" : ""}
                        >
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {STORES.map((s) => (
                            <SelectItem key={s} value={s}>
                              {s}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {errors.store && (
                        <p className="text-xs text-destructive mt-1">
                          {errors.store.message}
                        </p>
                      )}
                    </div>
                  )}
                />
              </div>
            </div>

            <div className="rounded-md bg-muted p-3 text-sm">
              <div className="font-semibold">Price: ${price.toFixed(2)}</div>
              {schedulePickup && (
                <div className="text-xs text-muted-foreground">
                  includes pickup fee ${PICKUP_FEE_PER_ITEM}
                </div>
              )}
            </div>
          </div>

          {/* Pickup Schedule */}
          <div className="space-y-4 border-b pb-6">
            <Controller
              name="schedulePickup"
              control={control}
              render={({ field }) => (
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="schedule-pickup"
                    checked={field.value}
                    onCheckedChange={(checked) =>
                      field.onChange(Boolean(checked))
                    }
                  />
                  <Label
                    htmlFor="schedule-pickup"
                    className="font-semibold cursor-pointer"
                  >
                    Schedule Pick Up
                  </Label>
                </div>
              )}
            />

            {schedulePickup && (
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="pickup-date">Pickup Date</Label>
                  <Controller
                    name="pickupDate"
                    control={control}
                    render={({ field }) => (
                      <Select
                        value={field.value || ""}
                        onValueChange={field.onChange}
                      >
                        <SelectTrigger id="pickup-date">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {DATES.map((date) => (
                            <SelectItem key={date.value} value={date.value}>
                              {date.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="pickup-time">Pickup Time</Label>
                  <Controller
                    name="pickupTime"
                    control={control}
                    render={({ field }) => (
                      <Select
                        value={field.value || ""}
                        onValueChange={field.onChange}
                      >
                        <SelectTrigger id="pickup-time">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {TIME_SLOTS.map((t) => (
                            <SelectItem key={t.value} value={t.value}>
                              {t.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Receipt Upload */}
          <div className="space-y-3">
            <Label className="font-semibold">Receipt / Return Label</Label>
            <label className="flex cursor-pointer items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/25 px-6 py-8 transition-colors hover:border-muted-foreground/50">
              <input
                type="file"
                accept="image/*,.pdf"
                onChange={(e) => setReceiptFile(e.target.files?.[0] || null)}
                className="hidden"
              />
              <div className="text-center">
                <Upload className="mx-auto h-8 w-8 text-muted-foreground/50" />
                <p className="mt-2 text-sm font-medium">
                  {receiptFile
                    ? receiptFile.name
                    : "Click to upload or drag and drop"}
                </p>
                <p className="text-xs text-muted-foreground">
                  Receipt / return label (optional)
                </p>
              </div>
            </label>
          </div>

          <DialogFooter className="gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit">Add Item</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
