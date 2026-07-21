"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft, ArrowRight, Check, PartyPopper } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { FieldWrapper, Input, Select, Textarea } from "@/components/ui/FormField";
import { cn } from "@/lib/utils";
import { EASE_SMOOTH } from "@/lib/animations";
import { useIsDesktop } from "@/hooks/useMediaQuery";

const schema = z.object({
  eventDate: z.string().min(1, "Please choose your preferred date"),
  eventType: z.string().min(1, "Please choose an event type"),
  guestCount: z.string().min(1, "An estimate helps us prepare"),
  names: z.string().min(2, "We'd love to know your names"),
  email: z.string().email("A valid email keeps us in touch"),
  phone: z.string().min(6, "A phone number helps our concierge reach you"),
  country: z.string().min(1, "Please select your country"),
  notes: z.string().optional(),
});

type BookingForm = z.infer<typeof schema>;

const STEPS = ["Event Details", "Contact Info", "Your Vision", "Confirmed"] as const;

interface BookingModalProps {
  open: boolean;
  onClose: () => void;
  contextName?: string;
}

export function BookingModal({ open, onClose, contextName }: BookingModalProps) {
  const [step, setStep] = useState(0);
  const isDesktop = useIsDesktop();

  const {
    register,
    trigger,
    getValues,
    reset,
    formState: { errors },
  } = useForm<BookingForm>({
    resolver: zodResolver(schema),
    mode: "onTouched",
    defaultValues: { eventType: "", guestCount: "", country: "" },
  });

  const close = () => {
    onClose();
    // Let the exit animation finish before resetting.
    window.setTimeout(() => {
      setStep(0);
      reset();
    }, 400);
  };

  const nextFrom = async (fields: (keyof BookingForm)[]) => {
    const valid = await trigger(fields);
    if (valid) setStep((s) => s + 1);
  };

  return (
    <Modal
      open={open}
      onClose={close}
      variant={isDesktop ? "drawer-right" : "sheet-bottom"}
      label={`Request a booking${contextName ? ` at ${contextName}` : ""}`}
    >
      <div className="flex min-h-full flex-col p-6 pt-14 md:p-10 md:pt-16">
        {/* Progress dots */}
        <div className="mb-8 flex items-center justify-center gap-3" aria-label={`Step ${step + 1} of 4`}>
          {STEPS.map((label, i) => (
            <div key={label} className="flex items-center gap-3">
              <span
                className={cn(
                  "h-2.5 w-2.5 rounded-full transition-all duration-slow",
                  i < step ? "bg-champagne-600" : i === step ? "w-7 bg-champagne-500" : "bg-ivory-400"
                )}
                aria-hidden
              />
            </div>
          ))}
        </div>

        <div className="mb-2 text-center">
          <p className="eyebrow">{contextName ?? "Maison Éternel"}</p>
          <h2 className="mt-2 font-display text-3xl font-medium text-soft-black">
            {step < 3 ? STEPS[step] : "Your request has been sent"}
          </h2>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0, transition: { duration: 0.35, ease: EASE_SMOOTH } }}
            exit={{ opacity: 0, x: -16, transition: { duration: 0.2 } }}
            className="mt-6 flex-1"
          >
            {step === 0 && (
              <div className="space-y-5">
                <FieldWrapper label="Preferred Date" htmlFor="eventDate" error={errors.eventDate?.message}>
                  <Input id="eventDate" type="date" invalid={!!errors.eventDate} {...register("eventDate")} />
                </FieldWrapper>
                <FieldWrapper label="Event Type" htmlFor="eventType" error={errors.eventType?.message}>
                  <Select id="eventType" invalid={!!errors.eventType} {...register("eventType")}>
                    <option value="">Select event type…</option>
                    <option>Wedding</option>
                    <option>Engagement</option>
                    <option>Henna Night</option>
                    <option>Anniversary</option>
                    <option>Private Party</option>
                    <option>Corporate Event</option>
                  </Select>
                </FieldWrapper>
                <FieldWrapper label="Estimated Guests" htmlFor="guestCount" error={errors.guestCount?.message}>
                  <Select id="guestCount" invalid={!!errors.guestCount} {...register("guestCount")}>
                    <option value="">Select guest range…</option>
                    <option>1–50</option>
                    <option>51–100</option>
                    <option>101–200</option>
                    <option>201–500</option>
                    <option>500+</option>
                  </Select>
                </FieldWrapper>
                <Button className="w-full" size="lg" onClick={() => nextFrom(["eventDate", "eventType", "guestCount"])}>
                  Continue <ArrowRight size={15} aria-hidden />
                </Button>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-5">
                <FieldWrapper label="Your Names" htmlFor="names" error={errors.names?.message}>
                  <Input id="names" placeholder="e.g. Sarah & Ahmed" invalid={!!errors.names} {...register("names")} />
                </FieldWrapper>
                <FieldWrapper label="Email Address" htmlFor="email" error={errors.email?.message}>
                  <Input id="email" type="email" placeholder="you@example.com" invalid={!!errors.email} {...register("email")} />
                </FieldWrapper>
                <FieldWrapper label="Phone Number" htmlFor="phone" error={errors.phone?.message}>
                  <Input id="phone" type="tel" placeholder="+971 50 000 0000" invalid={!!errors.phone} {...register("phone")} />
                </FieldWrapper>
                <FieldWrapper label="Country" htmlFor="country" error={errors.country?.message}>
                  <Select id="country" invalid={!!errors.country} {...register("country")}>
                    <option value="">Select country…</option>
                    <option>United Arab Emirates</option>
                    <option>Saudi Arabia</option>
                    <option>Qatar</option>
                    <option>Kuwait</option>
                    <option>Oman</option>
                    <option>Bahrain</option>
                    <option>Other</option>
                  </Select>
                </FieldWrapper>
                <div className="flex gap-3">
                  <Button variant="ghost" onClick={() => setStep(0)} aria-label="Back">
                    <ArrowLeft size={15} aria-hidden /> Back
                  </Button>
                  <Button className="flex-1" onClick={() => nextFrom(["names", "email", "phone", "country"])}>
                    Continue <ArrowRight size={15} aria-hidden />
                  </Button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-5">
                <FieldWrapper
                  label="Additional Requests"
                  htmlFor="notes"
                  helper="Themes, traditions, must-haves — the more you share, the better we prepare."
                >
                  <Textarea
                    id="notes"
                    placeholder="Tell us about the celebration you're imagining…"
                    {...register("notes")}
                  />
                </FieldWrapper>
                <div className="flex gap-3">
                  <Button variant="ghost" onClick={() => setStep(1)} aria-label="Back">
                    <ArrowLeft size={15} aria-hidden /> Back
                  </Button>
                  <Button variant="luxury" className="flex-1" size="lg" onClick={() => setStep(3)}>
                    Send Request
                  </Button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="flex flex-col items-center py-6 text-center">
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1, transition: { type: "spring", stiffness: 260, damping: 16, delay: 0.1 } }}
                  className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-gold text-ivory-50 shadow-gold-lg"
                >
                  <Check size={34} strokeWidth={2.5} aria-hidden />
                </motion.span>
                <p className="mt-6 max-w-sm text-base font-light text-warm-gray">
                  Thank you{getValues("names") ? `, ${getValues("names")}` : ""}. Your request
                  {contextName ? ` for ${contextName}` : ""} is on its way to our concierge team.
                </p>
                <div className="mt-8 w-full max-w-sm rounded-lg bg-ivory-200 p-5 text-left">
                  <p className="flex items-center gap-2 font-body text-sm font-medium tracking-caps text-charcoal">
                    <PartyPopper size={14} className="text-champagne-600" aria-hidden /> What happens next
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-warm-gray">
                    <li>· A concierge responds within 24 hours</li>
                    <li>· We confirm availability for your date</li>
                    <li>· You receive a tailored proposal & viewing invitation</li>
                  </ul>
                </div>
                <Button variant="secondary" className="mt-8" onClick={close}>
                  Close
                </Button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {step < 3 && (
          <p className="mt-6 text-center text-xs text-muted-stone">
            Our concierge will respond within 24 hours.
          </p>
        )}
      </div>
    </Modal>
  );
}
