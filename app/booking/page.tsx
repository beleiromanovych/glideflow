"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";

const steps = ["Skate", "Hollow", "Service", "Details"];

export default function BookingPage() {
  const router = useRouter();

  const [step, setStep] = useState(0);

  const [skate, setSkate] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);

  const [hollow, setHollow] = useState<string | null>(null);
  const [service, setService] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const [completed, setCompleted] = useState(false);

  // Pricing (adjust anytime)
  const basePrice = 15; // per pair
  const mobileFee = 25;
  const rinkFee = 15;

  const serviceFee =
    service === "Mobile" ? mobileFee : service === "Rink" ? rinkFee : 0;

  const total = quantity * basePrice + serviceFee;

  // Scroll to top on step change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [step]);

  // Lock scroll when modal open (premium feel)
  useEffect(() => {
    document.body.style.overflow = completed ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [completed]);

  const canProceed =
    (step === 0 && skate) ||
    (step === 1 && hollow) ||
    (step === 2 && service) ||
    (step === 3 && name.trim() && phone.trim());

  const next = () => {
    if (!canProceed) return;

    // On last step, confirm and open thank-you modal
    if (step === 3) {
      setCompleted(true);
      return;
    }

    setStep((prev) => prev + 1);
  };

  const back = () => setStep((prev) => Math.max(prev - 1, 0));

  return (
    <main className="relative min-h-screen bg-black text-white px-6 py-20">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black via-black to-zinc-900" />

      {/* Header */}
      <div className="max-w-4xl mx-auto text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
          Book Appointment
        </h1>
        <p className="mt-4 text-white/60">
          Choose your setup. Transparent pricing. No surprises.
        </p>
      </div>

      {/* Price Preview */}
      <div className="max-w-3xl mx-auto mb-12 text-center">
        <div className="text-white/50 text-sm uppercase tracking-widest">
          Estimated Total
        </div>
        <div className="text-3xl font-bold mt-2">€{total}</div>
        <div className="mt-2 text-white/40 text-sm">
          €{basePrice}/pair{" "}
          {service === "Mobile" ? ` + €${mobileFee} mobile` : ""}
          {service === "Rink" ? ` + €${rinkFee} rink visit` : ""}
        </div>
      </div>

      {/* Progress */}
      <div className="max-w-3xl mx-auto mb-12">
        <div className="flex justify-between text-sm text-white/40 mb-4">
          {steps.map((label, index) => (
            <span
              key={label}
              className={index === step ? "text-white font-medium" : ""}
            >
              {label}
            </span>
          ))}
        </div>

        <div className="h-1 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-white"
            animate={{ width: `${((step + 1) / steps.length) * 100}%` }}
            transition={{ duration: 0.4 }}
          />
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto min-h-[320px]">
        <AnimatePresence mode="wait">
          {/* STEP 1 */}
          {step === 0 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.98 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="space-y-8"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <SelectableCard
                  title="Hockey Skates"
                  selected={skate === "Hockey"}
                  onClick={() => setSkate("Hockey")}
                />
                <SelectableCard
                  title="Figure Skates"
                  selected={skate === "Figure"}
                  onClick={() => setSkate("Figure")}
                />
              </div>

              {skate && (
                <div className="text-center">
                  <div className="text-white/60 mb-4">How many pairs?</div>
                  <div className="flex justify-center gap-3 flex-wrap">
                    {[1, 2, 3, 4, 5].map((num) => (
                      <button
                        key={num}
                        onClick={() => setQuantity(num)}
                        className={`px-5 py-3 rounded-full border transition
                        ${
                          quantity === num
                            ? "border-white bg-white/10"
                            : "border-white/20 hover:border-white"
                        }`}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {/* STEP 2 */}
          {step === 1 && (
            <StepGrid key="step2">
              {["6mm", "10mm", "12.9mm", "16.9mm", '1/2"', "Flat", "FIRE"].map(
                (h) => (
                  <SelectableCard
                    key={h}
                    title={h}
                    selected={hollow === h}
                    onClick={() => setHollow(h)}
                  />
                ),
              )}
            </StepGrid>
          )}

          {/* STEP 3 */}
          {step === 2 && (
            <StepGrid key="step3">
              <SelectableCard
                title="Drop-Off"
                selected={service === "Drop-Off"}
                onClick={() => setService("Drop-Off")}
              />
              <SelectableCard
                title="Mobile (+€25)"
                selected={service === "Mobile"}
                onClick={() => setService("Mobile")}
              />
              <SelectableCard
                title="Rink Visit (+€15)"
                selected={service === "Rink"}
                onClick={() => setService("Rink")}
              />
            </StepGrid>
          )}

          {/* STEP 4 */}
          {step === 3 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.98 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="space-y-6"
            >
              <input
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-white transition"
              />
              <input
                placeholder="Phone Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-white transition"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="max-w-3xl mx-auto mt-16 flex justify-between">
        <button
          onClick={back}
          disabled={step === 0}
          className="text-white/50 hover:text-white transition disabled:opacity-20"
        >
          Back
        </button>

        <button
          onClick={next}
          disabled={!canProceed}
          className="px-8 py-3 bg-white text-black rounded-full font-medium hover:scale-[1.03] transition disabled:opacity-30"
        >
          {step === 3 ? "Confirm" : "Next"}
        </button>
      </div>

      {/* THANK YOU MODAL (small window) */}
      <AnimatePresence>
        {completed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm px-6"
            onClick={() => setCompleted(false)}
          >
            <motion.div
              initial={{ y: 20, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 10, opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="w-full max-w-md rounded-3xl border border-white/10 bg-zinc-900/90 p-10 text-center shadow-[0_30px_80px_rgba(0,0,0,0.75)]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-4 text-white/50 uppercase tracking-[0.35em] text-xs">
                GlideFlow Dublin
              </div>

              <h2 className="text-3xl font-bold tracking-tight mb-4">
                Booking received
              </h2>

              <p className="text-white/60 mb-8 leading-relaxed">
                Total:{" "}
                <span className="text-white font-semibold">€{total}</span>
                <br />
                We’ll contact you shortly to confirm the details.
              </p>

              <button
                onClick={() => router.push("/")}
                className="w-full px-8 py-4 bg-white text-black rounded-full font-semibold hover:scale-[1.02] transition"
              >
                Back to Home
              </button>

              <button
                onClick={() => setCompleted(false)}
                className="mt-4 w-full px-8 py-4 rounded-full border border-white/20 text-white/80 hover:text-white hover:border-white transition"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

function StepGrid({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.98 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="grid grid-cols-1 md:grid-cols-2 gap-6"
    >
      {children}
    </motion.div>
  );
}

function SelectableCard({
  title,
  selected,
  onClick,
}: {
  title: string;
  selected?: boolean;
  onClick?: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className={`p-8 rounded-3xl border cursor-pointer transition duration-500 text-center
      ${
        selected
          ? "border-white bg-white/[0.08] shadow-[0_0_40px_rgba(255,255,255,0.1)]"
          : "border-white/10 bg-white/[0.03] hover:-translate-y-1 hover:scale-[1.02] hover:border-white/20"
      }`}
    >
      <span className="text-lg font-medium">{title}</span>
    </div>
  );
}
