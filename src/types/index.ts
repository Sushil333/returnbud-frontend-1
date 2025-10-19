import { LucideIcon } from "lucide-react";
import { ReactElement } from "react";

/**
 * Defines the expected structure of the decoded Google JWT payload.
 */
export interface GoogleDecodedPayload {
    email: string;
    given_name: string;
    family_name: string;
    picture: string;
    // Index signature to allow other properties without strict definition
    [key: string]: any;
}

/**
 * Defines the data structure required by your custom 'login' function.
 * This is based on the object constructed inside the onSuccess handler.
 */
export interface LoginData {
    email: string;
    firstName: string;
    lastName: string;
    providerName: "Google";
    providerToken: string;
    profilePicture: string;
}


// --- Type Definitions ---

/**
 * Defines the structure of a single step in the "How It Works" section.
 */
export interface StepData {
  icon: ReactElement<LucideIcon>;
  title: string;
  desc: string;
}

/**
 * Defines the structure of a single feature item.
 */
export interface FeatureData {
  icon: ReactElement<LucideIcon>;
  title: string;
  desc: string;
}

/**
 * Defines the structure of a single testimonial.
 */
export interface TestimonialData {
  name: string;
  role: string;
  text: string;
  rating: number;
}

/**
 * Defines the structure of a single statistic item.
 */
export interface StatData {
  value: string;
  label: string;
}


export type ReturnOrder = {
  id: string;
  order_number: string;
  product_name: string;
  reason: string | null;
  status: "requested" | "picked_up" | "received" | "refunded";
  created_at: string;
};

export type Order = {
  id: string;
  userId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  invoiceNumber: string;
  itemName: string;
  pickupAddress: string;
  pickupDate: string;
  pickupTime: string;
  additionalNotes: string;
  status: string;
}