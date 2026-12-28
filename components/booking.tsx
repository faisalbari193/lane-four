"use client";

import { createContext, useContext, useState } from "react";

type Booking = { choice: string | null; choose: (label: string) => void };

const BookingContext = createContext<Booking>({ choice: null, choose: () => {} });

export const useBooking = () => useContext(BookingContext);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [choice, choose] = useState<string | null>(null);
  return <BookingContext.Provider value={{ choice, choose }}>{children}</BookingContext.Provider>;
}
