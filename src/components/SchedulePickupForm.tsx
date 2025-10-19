"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { CalendarIcon, Loader2, Package } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils"; // helper for className concat
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";

const timeSlots = [
  "10:00 AM - 12:00 PM",
  "12:00 PM - 2:00 PM",
  "2:00 PM - 4:00 PM",
  "4:00 PM - 6:00 PM",
];

const ReturnPackageSchema = z.object({
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  email: z.string().email("Invalid email"),
  phone: z.string().min(10, "Phone is required"),
  invoiceNumber: z.string().min(1, "Invoice number is required"),
  itemName: z.string().min(1, "Item name is required"),
  pickupAddress: z.string().min(5, "Address is required"),
  pickupDate: z.date({ error: "Pickup date required" }),
  pickupTime: z.string().min(1, "Select a time slot"),
  additionalNotes: z.string().optional(),
});

type ReturnPackageFormValues = z.infer<typeof ReturnPackageSchema>;

interface ReturnPackageFormProps {
  onSubmit: (data: ReturnPackageFormValues) => void;
  loading?: boolean;
}

export const SchedulePickupForm: React.FC<ReturnPackageFormProps> = ({
  onSubmit,
  loading,
}) => {
  const form = useForm<ReturnPackageFormValues>({
    resolver: zodResolver(ReturnPackageSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      invoiceNumber: "",
      itemName: "",
      pickupAddress: "",
      pickupDate: undefined,
      pickupTime: "",
      additionalNotes: "",
    },
  });

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <Card className="max-w-xl mx-auto shadow-lg border border-gray-100">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Package className="w-6 h-6 text-blue-600" />
            <CardTitle>Return Package Pickup</CardTitle>
          </div>
          <CardDescription>
            Schedule a pickup for your return item easily below
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* First Name */}
              <Controller
                name="firstName"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="firstName">Full Name</FieldLabel>
                    <Input
                      {...field}
                      id="firstName"
                      placeholder="Enter your first name"
                    />
                    {fieldState.error && (
                      <FieldError>{fieldState.error.message}</FieldError>
                    )}
                  </Field>
                )}
              />

              {/* Last Name */}
              <Controller
                name="lastName"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="lastName">Full Name</FieldLabel>
                    <Input
                      {...field}
                      id="lastName"
                      placeholder="Enter your last name"
                    />
                    {fieldState.error && (
                      <FieldError>{fieldState.error.message}</FieldError>
                    )}
                  </Field>
                )}
              />
            </div>

            {/* Email */}
            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="email">Email</FieldLabel>
                  <Input {...field} id="email" placeholder="Enter your email" />
                  {fieldState.error && (
                    <FieldError>{fieldState.error.message}</FieldError>
                  )}
                </Field>
              )}
            />

            {/* Phone */}
            <Controller
              name="phone"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="phone">Phone</FieldLabel>
                  <Input
                    {...field}
                    id="phone"
                    placeholder="Enter your phone number"
                  />
                  {fieldState.error && (
                    <FieldError>{fieldState.error.message}</FieldError>
                  )}
                </Field>
              )}
            />

            {/* Invoice & Item */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Controller
                name="invoiceNumber"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="invoiceNumber">
                      Invoice Number
                    </FieldLabel>
                    <Input
                      {...field}
                      id="invoiceNumber"
                      placeholder="e.g. INV-12345"
                    />
                    {fieldState.error && (
                      <FieldError>{fieldState.error.message}</FieldError>
                    )}
                  </Field>
                )}
              />

              <Controller
                name="itemName"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="itemName">Item Name</FieldLabel>
                    <Input
                      {...field}
                      id="itemName"
                      placeholder="e.g. Bluetooth Headphones"
                    />
                    {fieldState.error && (
                      <FieldError>{fieldState.error.message}</FieldError>
                    )}
                  </Field>
                )}
              />
            </div>

            {/* Pickup Address */}
            <Controller
              name="pickupAddress"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="pickupAddress">
                    Pickup Address
                  </FieldLabel>
                  <Textarea
                    {...field}
                    id="pickupAddress"
                    placeholder="Complete pickup address"
                  />
                  {fieldState.error && (
                    <FieldError>{fieldState.error.message}</FieldError>
                  )}
                </Field>
              )}
            />

            {/* Pickup Date & Time */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Controller
                name="pickupDate"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel>Pickup Date</FieldLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full justify-start text-left font-normal",
                            !field.value && "text-muted-foreground"
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {field.value
                            ? format(field.value, "PPP")
                            : "Select date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar
                          mode="single"
                          selected={form.watch("pickupDate")}
                          onSelect={(date) => {
                            if (date) form.setValue("pickupDate", date);
                          }}
                        />
                      </PopoverContent>
                    </Popover>
                    {fieldState.error && (
                      <FieldError>{fieldState.error.message}</FieldError>
                    )}
                  </Field>
                )}
              />

              <Controller
                name="pickupTime"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="pickupTime">Pickup Time</FieldLabel>
                    <select
                      {...field}
                      id="pickupTime"
                      className="w-full border rounded-md p-2"
                    >
                      <option value="">Select a time slot</option>
                      {timeSlots.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                    {fieldState.error && (
                      <FieldError>{fieldState.error.message}</FieldError>
                    )}
                  </Field>
                )}
              />
            </div>

            {/* Notes */}
            <Controller
              name="additionalNotes"
              control={form.control}
              render={({ field }) => (
                <Field>
                  <FieldLabel htmlFor="notes">
                    Additional Notes (optional)
                  </FieldLabel>
                  <Textarea
                    {...field}
                    id="notes"
                    placeholder="Any extra details for driver"
                  />
                </Field>
              )}
            />
          </div>
        </CardContent>

        <CardFooter>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="animate-spin w-4 h-4 mr-2" /> Scheduling...
              </>
            ) : (
              "Schedule Pickup"
            )}
          </Button>
        </CardFooter>
      </Card>
    </form>
  );
};
