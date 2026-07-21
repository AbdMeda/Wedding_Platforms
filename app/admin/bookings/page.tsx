"use client";

import { Panel } from "@/components/admin/ChartPanel";
import { BookingsTable } from "@/components/admin/BookingsTable";

export default function AdminBookingsPage() {
  return (
    <Panel title="All Bookings" subtitle="Approve, decline and track every celebration request">
      <BookingsTable />
    </Panel>
  );
}
