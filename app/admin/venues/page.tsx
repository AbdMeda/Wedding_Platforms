"use client";

import { useState } from "react";
import Image from "next/image";
import { Plus } from "lucide-react";
import { venues as SEED } from "@/data/venues";
import { useToast } from "@/components/ui/Toaster";
import { useMockAction } from "@/hooks/useMockAction";
import { Panel } from "@/components/admin/ChartPanel";
import { StatusPill } from "@/components/ui/StatusPill";
import { RatingStars } from "@/components/ui/RatingStars";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { FieldWrapper, Input, Select } from "@/components/ui/FormField";
import { formatPrice } from "@/lib/utils";

interface VenueRow {
  id: string;
  name: string;
  city: string;
  category: string;
  price: number;
  rating: number;
  status: string;
  isNew?: boolean;
  thumbnail?: string;
}

export default function AdminVenuesPage() {
  const toast = useToast();
  const { pendingId, run } = useMockAction(800);
  const [rows, setRows] = useState<VenueRow[]>(
    SEED.map((v) => ({
      id: v.id,
      name: v.name,
      city: v.location.city,
      category: v.category,
      price: v.pricing.startingFrom,
      rating: v.rating,
      status: v.availability.status,
      thumbnail: v.thumbnailImage,
    }))
  );
  const [modalOpen, setModalOpen] = useState(false);
  const [draft, setDraft] = useState({ name: "", city: "Dubai", category: "ballroom", price: 20000 });

  const saveVenue = () => {
    if (!draft.name.trim()) {
      toast("error", "Please give the venue a name.");
      return;
    }
    run("new-venue", () => {
      setRows((prev) => [
        {
          id: `venue-new-${Date.now()}`,
          name: draft.name.trim(),
          city: draft.city,
          category: draft.category,
          price: draft.price,
          rating: 0,
          status: "available",
          isNew: true,
        },
        ...prev,
      ]);
      setModalOpen(false);
      setDraft({ name: "", city: "Dubai", category: "ballroom", price: 20000 });
      toast("success", "Venue added to the collection ✓");
    });
  };

  return (
    <>
      <Panel
        title="Venue Collection"
        subtitle={`${rows.length} properties across six countries`}
        action={
          <Button size="sm" onClick={() => setModalOpen(true)}>
            <Plus size={14} aria-hidden /> Add Venue
          </Button>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-sm">
            <thead>
              <tr className="border-b border-ivory-300 text-left text-xs font-medium uppercase tracking-caps text-warm-gray">
                <th className="px-4 py-3 font-medium">Venue</th>
                <th className="px-4 py-3 font-medium">Category</th>
                <th className="px-4 py-3 font-medium">From</th>
                <th className="px-4 py-3 font-medium">Rating</th>
                <th className="px-4 py-3 font-medium">Availability</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((v) => (
                <tr key={v.id} className="border-b border-ivory-200 transition-colors last:border-0 hover:bg-ivory-100">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      {v.thumbnail ? (
                        <Image src={v.thumbnail} alt="" width={40} height={40} className="h-10 w-10 rounded-lg object-cover" />
                      ) : (
                        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-champagne-100 font-display text-champagne-700">
                          {v.name[0]}
                        </span>
                      )}
                      <div>
                        <p className="flex items-center gap-2 font-medium text-soft-black">
                          {v.name}
                          {v.isNew && (
                            <span className="rounded-full bg-sage-100 px-2 py-0.5 text-[10px] font-medium text-sage-500">NEW</span>
                          )}
                        </p>
                        <p className="text-xs text-muted-stone">{v.city}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 capitalize text-warm-gray">{v.category}</td>
                  <td className="px-4 py-3 font-medium text-champagne-700 tabular-nums">{formatPrice(v.price)}</td>
                  <td className="px-4 py-3">
                    {v.rating > 0 ? <RatingStars rating={v.rating} size={11} /> : <span className="text-xs text-muted-stone">Awaiting reviews</span>}
                  </td>
                  <td className="px-4 py-3"><StatusPill status={v.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} label="Add a new venue">
        <div className="p-8 pt-12">
          <h2 className="font-display text-3xl font-medium text-soft-black">Add a Venue</h2>
          <p className="mt-1 text-sm text-warm-gray">New properties enter review before going live.</p>
          <div className="mt-6 space-y-4">
            <FieldWrapper label="Venue Name" htmlFor="nv-name">
              <Input id="nv-name" value={draft.name} onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))} placeholder="e.g. The Amber Pavilion" />
            </FieldWrapper>
            <div className="grid grid-cols-2 gap-4">
              <FieldWrapper label="City" htmlFor="nv-city">
                <Select id="nv-city" value={draft.city} onChange={(e) => setDraft((d) => ({ ...d, city: e.target.value }))}>
                  {["Dubai", "Abu Dhabi", "Riyadh", "Jeddah", "Doha", "Kuwait City", "Muscat", "Manama"].map((c) => <option key={c}>{c}</option>)}
                </Select>
              </FieldWrapper>
              <FieldWrapper label="Category" htmlFor="nv-cat">
                <Select id="nv-cat" value={draft.category} onChange={(e) => setDraft((d) => ({ ...d, category: e.target.value }))}>
                  {["ballroom", "garden", "rooftop", "beachfront", "palace", "villa", "heritage", "modern", "desert"].map((c) => <option key={c}>{c}</option>)}
                </Select>
              </FieldWrapper>
            </div>
            <FieldWrapper label="Starting Price (USD)" htmlFor="nv-price">
              <Input id="nv-price" type="number" min={1000} step={500} value={draft.price} onChange={(e) => setDraft((d) => ({ ...d, price: +e.target.value }))} />
            </FieldWrapper>
            <Button className="w-full" size="lg" onClick={saveVenue} disabled={pendingId === "new-venue"}>
              {pendingId === "new-venue" ? "Saving…" : "Save Venue"}
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
