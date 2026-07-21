"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Check, Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { BRAND } from "@/lib/constants";
import { Button } from "@/components/ui/Button";
import { FieldWrapper, Input, Select, Textarea } from "@/components/ui/FormField";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { GlassCard } from "@/components/ui/GlassCard";
import { EASE_SMOOTH } from "@/lib/animations";

const schema = z.object({
  firstName: z.string().min(2, "Please share your first name"),
  lastName: z.string().min(2, "Please share your last name"),
  email: z.string().email("A valid email keeps us in touch"),
  countryCode: z.string().min(1),
  phone: z.string().min(6, "A phone number helps our concierge reach you"),
  eventType: z.string().min(1, "Please choose an event type"),
  eventDate: z.string().min(1, "An approximate date is fine"),
  guestCount: z.string().min(1, "An estimate helps us prepare"),
  budgetRange: z.string().min(1, "This helps us tailor the proposal"),
  source: z.string().optional(),
  notes: z.string().optional(),
  consent: z.literal(true, { errorMap: () => ({ message: "Please agree so we may contact you" }) }),
});

type FormData = z.infer<typeof schema>;

const FAQ = [
  { question: "How quickly will someone contact us?", answer: "Within 24 hours, usually far sooner. Your enquiry lands directly with a senior concierge — never a call centre." },
  { question: "Is the consultation really free?", answer: "Completely. The first conversation is about your vision, your date and your budget. You'll leave with honest guidance whether or not you book with us." },
  { question: "We live abroad — can you plan remotely?", answer: "Most of our couples do. We run video walkthroughs of venues, courier menu tastings where possible, and compress in-person decisions into one or two visits." },
  { question: "Do you handle events other than weddings?", answer: "Yes — engagements, henna nights, anniversaries, milestone birthdays and refined corporate occasions all pass through the same curation standard." },
  { question: "Can we use our own vendors alongside yours?", answer: "Of course. Your photographer-cousin is welcome. We simply coordinate everyone into one seamless run sheet." },
  { question: "What budgets do you work with?", answer: "Our packages begin at $8,500 and rise to fully bespoke productions. What matters is transparency: every proposal is itemised to the last candle." },
  { question: "How far ahead should we enquire?", answer: "Peak-season dates (October to March) reserve 9–14 months out. But we have produced beautiful weddings in eight weeks — ask, always." },
  { question: "Which cities do you cover?", answer: "The UAE, Saudi Arabia, Qatar, Kuwait, Oman and Bahrain, with destination productions beyond by arrangement." },
];

export function ConsultationForm() {
  const [submitted, setSubmitted] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    mode: "onTouched",
    defaultValues: { countryCode: "+971", eventType: "", guestCount: "", budgetRange: "", source: "" },
  });

  const onSubmit = (data: FormData) => setSubmitted(data.firstName);

  return (
    <div className="container-luxe section-padding !pt-16">
      <div className="grid gap-12 lg:grid-cols-[1fr,360px]">
        {/* Form / success */}
        <div>
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_SMOOTH } }}
                className="rounded-xl bg-pearl p-10 text-center shadow-warm-md"
              >
                <motion.span
                  initial={{ scale: 0, rotate: -30 }}
                  animate={{ scale: 1, rotate: 0, transition: { type: "spring", stiffness: 240, damping: 15, delay: 0.15 } }}
                  className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gradient-gold text-ivory-50 shadow-gold-lg"
                >
                  <Check size={40} strokeWidth={2.5} aria-hidden />
                </motion.span>
                <h2 className="mt-8 font-display text-4xl font-medium text-soft-black">
                  Thank You, {submitted}!
                </h2>
                <p className="mx-auto mt-4 max-w-md text-base font-light text-warm-gray">
                  Your consultation request is with our concierge team. The next beautiful thing
                  that happens will be an email from us.
                </p>
                <div className="mx-auto mt-8 max-w-sm rounded-lg bg-ivory-200 p-6 text-left">
                  <p className="text-sm font-medium tracking-caps text-charcoal">What happens next</p>
                  <ul className="mt-3 space-y-2 text-sm text-warm-gray">
                    <li>· A senior concierge reviews your vision (today)</li>
                    <li>· We respond within 24 hours with first thoughts</li>
                    <li>· A call or visit is scheduled at your convenience</li>
                    <li>· You receive a tailored proposal — no obligations</li>
                  </ul>
                </div>
                <Button href="/" variant="secondary" className="mt-8">
                  Return to Home
                </Button>
              </motion.div>
            ) : (
              <motion.div key="form" exit={{ opacity: 0, y: -16, transition: { duration: 0.3 } }}>
                <h2 className="font-display text-4xl font-medium text-soft-black">Begin Your Journey</h2>
                <p className="mt-2 max-w-lg text-base font-light text-warm-gray">
                  Our concierge team will reach out within 24 hours to discuss your vision.
                </p>

                <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5" noValidate>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <FieldWrapper label="First Name" htmlFor="firstName" error={errors.firstName?.message}>
                      <Input id="firstName" invalid={!!errors.firstName} placeholder="Sarah" {...register("firstName")} />
                    </FieldWrapper>
                    <FieldWrapper label="Last Name" htmlFor="lastName" error={errors.lastName?.message}>
                      <Input id="lastName" invalid={!!errors.lastName} placeholder="Al Rashid" {...register("lastName")} />
                    </FieldWrapper>
                  </div>

                  <FieldWrapper label="Email Address" htmlFor="email" error={errors.email?.message}>
                    <Input id="email" type="email" invalid={!!errors.email} placeholder="you@example.com" {...register("email")} />
                  </FieldWrapper>

                  <div className="grid grid-cols-[110px,1fr] gap-3">
                    <FieldWrapper label="Code" htmlFor="countryCode">
                      <Select id="countryCode" {...register("countryCode")}>
                        {["+971", "+966", "+974", "+965", "+968", "+973", "+44", "+1", "+33"].map((c) => (
                          <option key={c}>{c}</option>
                        ))}
                      </Select>
                    </FieldWrapper>
                    <FieldWrapper label="Phone Number" htmlFor="phone" error={errors.phone?.message}>
                      <Input id="phone" type="tel" invalid={!!errors.phone} placeholder="50 000 0000" {...register("phone")} />
                    </FieldWrapper>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <FieldWrapper label="Event Type" htmlFor="eventType" error={errors.eventType?.message}>
                      <Select id="eventType" invalid={!!errors.eventType} {...register("eventType")}>
                        <option value="">Select…</option>
                        <option>Wedding</option>
                        <option>Engagement</option>
                        <option>Corporate Event</option>
                        <option>Private Party</option>
                        <option>Anniversary</option>
                      </Select>
                    </FieldWrapper>
                    <FieldWrapper label="Event Date" htmlFor="eventDate" error={errors.eventDate?.message} helper="An estimate is perfectly fine.">
                      <Input id="eventDate" type="date" invalid={!!errors.eventDate} {...register("eventDate")} />
                    </FieldWrapper>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <FieldWrapper label="Estimated Guest Count" htmlFor="guestCount" error={errors.guestCount?.message}>
                      <Select id="guestCount" invalid={!!errors.guestCount} {...register("guestCount")}>
                        <option value="">Select…</option>
                        <option>1–50</option>
                        <option>51–100</option>
                        <option>101–200</option>
                        <option>201–500</option>
                        <option>500+</option>
                      </Select>
                    </FieldWrapper>
                    <FieldWrapper label="Budget Range" htmlFor="budgetRange" error={errors.budgetRange?.message}>
                      <Select id="budgetRange" invalid={!!errors.budgetRange} {...register("budgetRange")}>
                        <option value="">Select…</option>
                        <option>Under $10K</option>
                        <option>$10K–$25K</option>
                        <option>$25K–$50K</option>
                        <option>$50K–$100K</option>
                        <option>$100K+</option>
                      </Select>
                    </FieldWrapper>
                  </div>

                  <FieldWrapper label="How did you hear about us?" htmlFor="source">
                    <Select id="source" {...register("source")}>
                      <option value="">Select…</option>
                      <option>Instagram</option>
                      <option>A friend or family member</option>
                      <option>Google search</option>
                      <option>A venue or vendor</option>
                      <option>Press feature</option>
                    </Select>
                  </FieldWrapper>

                  <FieldWrapper label="Additional Notes" htmlFor="notes" helper="Traditions, themes, dreams — everything helps.">
                    <Textarea id="notes" placeholder="Tell us about the celebration you're imagining…" {...register("notes")} />
                  </FieldWrapper>

                  <div>
                    <label className="flex cursor-pointer items-start gap-3 text-sm text-warm-gray">
                      <input
                        type="checkbox"
                        className="mt-0.5 h-4 w-4 rounded border-ivory-400 accent-champagne-500"
                        {...register("consent")}
                      />
                      I agree to receive information about Maison Éternel&apos;s services.
                    </label>
                    {errors.consent && (
                      <p className="mt-1.5 text-xs text-error" role="alert">{errors.consent.message}</p>
                    )}
                  </div>

                  <Button type="submit" variant="luxury" size="lg" className="w-full">
                    Send Consultation Request
                  </Button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Info cards */}
        <aside className="space-y-5" aria-label="Contact information">
          {[
            { icon: Phone, title: "Speak With Us", lines: [BRAND.phone, BRAND.hours] },
            { icon: Mail, title: "Write to Us", lines: [BRAND.email, "Replies within one business day"] },
            { icon: MapPin, title: "Visit the Maison", lines: [BRAND.address, "By appointment"] },
          ].map(({ icon: Icon, title, lines }) => (
            <GlassCard key={title} className="!rounded-xl p-6 shadow-warm-sm">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-champagne-100 text-champagne-700">
                <Icon size={17} aria-hidden />
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold text-soft-black">{title}</h3>
              {lines.map((l) => (
                <p key={l} className="mt-1 text-sm font-light text-warm-gray">{l}</p>
              ))}
            </GlassCard>
          ))}

          <a
            href={`https://wa.me/${BRAND.whatsapp.replace(/\D/g, "")}`}
            className="flex items-center justify-center gap-2.5 rounded-xl bg-[#1FAF62] px-6 py-4 font-body text-sm font-medium uppercase tracking-caps text-white shadow-warm-md transition-all duration-normal hover:-translate-y-0.5 hover:shadow-warm-lg"
          >
            <MessageCircle size={17} aria-hidden /> WhatsApp Us Now
          </a>

          <GlassCard variant="gold" className="!rounded-xl p-6">
            <p className="flex items-center gap-2 text-sm font-medium text-charcoal">
              <Clock size={14} className="text-champagne-700" aria-hidden /> Concierge hours
            </p>
            <p className="mt-2 text-sm font-light text-warm-gray">{BRAND.hours}</p>
            <p className="mt-1 text-xs text-muted-stone">Urgent event-week matters: 24/7 line for booked couples.</p>
          </GlassCard>
        </aside>
      </div>

      {/* FAQ */}
      <div className="mx-auto mt-24 max-w-3xl">
        <h2 className="mb-8 text-center font-display text-3xl font-medium text-soft-black">
          Before You Write — Perhaps We&apos;ve Answered It
        </h2>
        <FAQAccordion items={FAQ} />
      </div>
    </div>
  );
}
