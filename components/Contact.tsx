"use client";

import { useForm } from "react-hook-form";
import { Mail, Phone, MapPin, Clock, Check } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

type BookingFormData = {
  name: string;
  phone: string;
  email: string;
  date: string;
  service: string;
  message: string;
};

const services = [
  "Hair Colour & Balayage",
  "Bridal Hair & Makeup",
  "Hydra Facial",
  "Luxury Manicure & Pedicure",
  "Massage & Spa",
  "Something else",
];

export default function Contact() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitSuccessful },
  } = useForm<BookingFormData>();

  const onSubmit = async (data: BookingFormData) => {
    // Wire this up to your booking backend, e.g. a Resend/EmailJS API route.
    console.log("Booking request:", data);
    await new Promise((resolve) => setTimeout(resolve, 400));
  };

  return (
    <section id="contact" className="py-[72px] md:py-28">
      <div className="max-w-container mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Reach Us"
          title="Reserve your appointment."
          subtitle="Tell us what you're dreaming of, and our concierge team will confirm your slot within one business day."
        />

        <div className="grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] gap-10 md:gap-16 items-start">
          <Reveal>
            <div>
              {[
                { icon: Mail, title: "Email", value: "hello@lumiereandco.com", href: "mailto:hello@lumiereandco.com" },
                { icon: Phone, title: "Phone", value: "+39 06 8901 2345", href: "tel:+390689012345" },
                { icon: MapPin, title: "Address", value: "Via dei Condotti 14, 00187 Roma, Italia" },
                { icon: Clock, title: "Hours", value: "Mon – Sat, 9:00 – 20:00 · Sunday by appointment" },
              ].map((info) => (
                <div key={info.title} className="flex gap-4 mb-7">
                  <div className="w-[42px] h-[42px] rounded-full bg-rose dark:bg-[#241f22] flex items-center justify-center text-gold shrink-0">
                    <info.icon size={18} />
                  </div>
                  <div>
                    <h4 className="text-[15px] text-primary dark:text-cream mb-1">{info.title}</h4>
                    {info.href ? (
                      <a href={info.href} className="text-[13.5px] text-bodytext dark:text-[#c9cdd4]">
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-[13.5px] text-bodytext dark:text-[#c9cdd4]">{info.value}</p>
                    )}
                  </div>
                </div>
              ))}

              <a href="tel:+390689012345" className="btn btn-outline-dark btn-sm">
                Call Now
              </a>

              <div className="mt-8 rounded-sm overflow-hidden border border-borderc dark:border-white/10 h-[220px]">
                <iframe
                  src="https://maps.google.com/maps?q=Via%20dei%20Condotti%2014%2C%20Roma&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  loading="lazy"
                  className="w-full h-full border-0 grayscale-[30%]"
                  title="Lumière & Co. location"
                />
              </div>

              <div className="mt-6 px-[18px] py-3.5 bg-rose dark:bg-[#241f22] border-l-2 border-gold text-[12.5px] text-bodytext dark:text-[#c9cdd4]">
                We usually confirm appointments within one business day.
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="bg-white dark:bg-[#1b212b] border border-borderc dark:border-white/10 rounded-sm p-6 sm:p-10">
              {isSubmitSuccessful ? (
                <div className="text-center py-8 px-2.5">
                  <div className="w-[52px] h-[52px] rounded-full bg-rose dark:bg-[#241f22] text-success flex items-center justify-center mx-auto mb-[18px]">
                    <Check size={24} />
                  </div>
                  <h4 className="font-serif text-lg text-primary dark:text-cream mb-2">Request received</h4>
                  <p className="text-[13.5px] text-bodytext dark:text-[#c9cdd4]">
                    Thank you — our concierge team will confirm your appointment within one business day.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-[18px]">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-[18px]">
                    <Field label="Full Name" error={errors.name}>
                      <input {...register("name", { required: "Please enter your name" })} placeholder="Your name" />
                    </Field>
                    <Field label="Phone" error={errors.phone}>
                      <input {...register("phone", { required: "Please enter your phone" })} placeholder="+39 ..." />
                    </Field>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-[18px]">
                    <Field label="Email" error={errors.email}>
                      <input
                        type="email"
                        {...register("email", { required: "Please enter your email" })}
                        placeholder="you@email.com"
                      />
                    </Field>
                    <Field label="Preferred Date">
                      <input type="date" {...register("date")} />
                    </Field>
                  </div>
                  <Field label="Preferred Service">
                    <select {...register("service")}>
                      {services.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Message">
                    <textarea
                      {...register("message")}
                      rows={4}
                      placeholder="Tell us a little about what you're looking for..."
                    />
                  </Field>
                  <button type="submit" className="btn btn-gold w-full">
                    Book Appointment
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  children,
  error,
}: {
  label: string;
  children: React.ReactNode;
  error?: { message?: string };
}) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-[11.5px] tracking-wider uppercase text-bodytext dark:text-[#c9cdd4] font-semibold">
        {label}
      </label>
      <div
        className="[&>input]:w-full [&>input]:border [&>input]:border-borderc [&>input]:dark:border-white/15 [&>input]:bg-cream [&>input]:dark:bg-[#14181f] [&>input]:rounded [&>input]:px-3.5 [&>input]:py-3 [&>input]:text-sm [&>input]:text-primary [&>input]:dark:text-cream [&>input]:focus:outline-none [&>input]:focus:border-gold
        [&>select]:w-full [&>select]:border [&>select]:border-borderc [&>select]:dark:border-white/15 [&>select]:bg-cream [&>select]:dark:bg-[#14181f] [&>select]:rounded [&>select]:px-3.5 [&>select]:py-3 [&>select]:text-sm [&>select]:text-primary [&>select]:dark:text-cream [&>select]:focus:outline-none [&>select]:focus:border-gold
        [&>textarea]:w-full [&>textarea]:border [&>textarea]:border-borderc [&>textarea]:dark:border-white/15 [&>textarea]:bg-cream [&>textarea]:dark:bg-[#14181f] [&>textarea]:rounded [&>textarea]:px-3.5 [&>textarea]:py-3 [&>textarea]:text-sm [&>textarea]:text-primary [&>textarea]:dark:text-cream [&>textarea]:focus:outline-none [&>textarea]:focus:border-gold [&>textarea]:resize-y"
      >
        {children}
      </div>
      {error?.message && <span className="text-xs text-red-500">{error.message}</span>}
    </div>
  );
}
