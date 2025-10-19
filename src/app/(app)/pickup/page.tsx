// app/pickup/page.tsx
"use client";

import { useState } from "react";
// import { SchedulePickupForm } from "@/components/SchedulePickupForm";
import { placeOrder } from "@/api/orderService";
import { SchedulePickupForm } from "@/components/schedule-pickup-form";

export default function PickupPage() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (data: any) => {
    console.log(data)
    const res = await placeOrder(data)
    console.log(res);
  };

  return (
    <>
      <div className="min-h-screen mx-auto p-10" style={{
        maxWidth: '900px'
      }} >
        {/* <ModeToggle /> */}
        <SchedulePickupForm />
      </div>
    </>
  );
}
