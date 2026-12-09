"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
  Gift,
  Percent,
  CalendarClock,
  Building2,
  Calculator,
  CheckCircle2,
  Plus,
  Trash2,
  Loader2,
  Send,
  ChevronDown,
  ChevronUp,
  UserCheck,
  Landmark,
} from "lucide-react";

interface ReferredBusiness {
  businessName: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  serviceInterest: string;
  website: string;
  context: string;
}

const emptyBusiness = (): ReferredBusiness => ({
  businessName: "",
  contactName: "",
  contactEmail: "",
  contactPhone: "",
  serviceInterest: "",
  website: "",
  context: "",
});

const SERVICE_OPTIONS = [
  "Marketing Services",
  "Branding & Creative",
  "Recruitment & Talent",
  "Employee Training",
  "CAC Business Registration & Advisory",
  "Other",
];

export default function ReferAndEarnPage() {
  const [referrer, setReferrer] = useState({
    fullName: "",
    email: "",
    phone: "",
    category: "",
    bankName: "",
    accountNumber: "",
    accountName: "",
  });

  const [showBankDetails, setShowBankDetails] = useState(false);
  const [businesses, setBusinesses] = useState<ReferredBusiness[]>([emptyBusiness()]);
  const [confirmPermission, setConfirmPermission] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [submittedCount, setSubmittedCount] = useState<number | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const updateBusiness = (index: number, field: keyof ReferredBusiness, value: string) => {
    setBusinesses((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: value } : item))
    );
  };

  const addBusiness = () => {
    setBusinesses((prev) => [...prev, emptyBusiness()]);
  };

  const removeBusiness = (index: number) => {
    setBusinesses((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/referrals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          referrer,
          businesses,
          confirmations: {
            permission: confirmPermission,
            terms: agreeTerms,
          },
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json?.error || "Failed to submit referral.");
      }
      setSubmittedCount(businesses.length);
    } catch (err: any) {
      setErrorMsg(err?.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleReferAnother = () => {
    setSubmittedCount(null);
    setBusinesses([emptyBusiness()]);
    setConfirmPermission(false);
    setAgreeTerms(false);
    setErrorMsg(null);
  };

  return (
    <>
      <Navbar />

      <main className="w-full pt-28 pb-20 bg-background">
        {/* Hero */}
        <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-14 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-badge-gold-bg text-badge-gold-text text-xs font-semibold uppercase tracking-wider mb-4">
            <Gift className="w-3.5 h-3.5" />
            <span>XC Global Referral Programme</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-text-primary max-w-3xl mx-auto leading-tight">
            Refer &amp; Earn
          </h1>
          <p className="mt-4 text-base sm:text-lg font-semibold text-text-primary max-w-2xl mx-auto">
            Earn recurring rewards by referring businesses to XC Global Limited.
          </p>
          <p className="mt-3 text-sm sm:text-base text-text-secondary max-w-2xl mx-auto leading-relaxed">
            Our referral programme is open to both employees and non-employees. When you refer a business that becomes a paying client, you earn <strong className="text-text-primary">10% of the amount the client pays for our services every month</strong>.
          </p>
        </section>

        {/* How It Works */}
        <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-14">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-text-primary">How It Works</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-surface-white rounded-2xl border border-border shadow-card p-7 space-y-3">
              <div className="w-11 h-11 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center">
                <Percent className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-text-primary">Earn 10% Monthly</h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                Receive 10% of each referred client&apos;s monthly service payment.
              </p>
            </div>

            <div className="bg-surface-white rounded-2xl border border-border shadow-card p-7 space-y-3">
              <div className="w-11 h-11 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center">
                <CalendarClock className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-text-primary">Earn for Up to 12 Months</h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                Continue earning as long as the client remains active, for a maximum of one year.
              </p>
            </div>

            <div className="bg-surface-white rounded-2xl border border-border shadow-card p-7 space-y-3">
              <div className="w-11 h-11 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center">
                <Building2 className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-text-primary">Refer Multiple Businesses</h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                Earn 10% separately from every client you successfully refer.
              </p>
            </div>
          </div>

          {/* Example Card */}
          <div className="mt-8 bg-surface-white rounded-2xl border border-border shadow-card p-7 sm:p-9">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-secondary">
                  <Calculator className="w-4 h-4" />
                  <span>Earnings Example</span>
                </div>
                <p className="text-sm sm:text-base font-semibold text-text-primary">
                  If you refer 2 clients paying ₦350,000 monthly for Social Media Management:
                </p>
                <p className="text-xs text-text-secondary leading-relaxed">
                  For clients on fixed-term contracts of 1, 3, 6 or 9 months, referral bonuses are paid only for the duration of the contract.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 shrink-0">
                <div className="bg-surface-container-low rounded-xl border border-border p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-text-muted">
                    Monthly Referral Bonus
                  </p>
                  <p className="text-lg font-bold text-text-primary mt-1">
                    ₦35,000 × 2 = ₦70,000
                  </p>
                </div>
                <div className="bg-badge-gold-bg/60 rounded-xl border border-secondary/30 p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-badge-gold-text">
                    Potential Annual Earnings
                  </p>
                  <p className="text-lg font-bold text-text-primary mt-1">
                    ₦840,000
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How to Get Started & Form */}
        <section className="max-w-4xl mx-auto px-6 lg:px-12 pb-16">
          <div className="text-center mb-8 space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-text-primary">How to Get Started</h2>
            <p className="text-sm text-text-secondary max-w-2xl mx-auto leading-relaxed">
              Complete the referral form with all the required information about yourself (the referrer) and the business you are referring (the referred business) and we&apos;ll onboard you in the coming days.
            </p>
          </div>

          <div className="bg-surface-white rounded-2xl border border-border shadow-card p-6 sm:p-10">
            {submittedCount !== null ? (
              <div className="text-center py-10 space-y-4">
                <div className="w-16 h-16 rounded-full bg-status-success/10 text-status-success mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-text-primary">
                  Referral{submittedCount > 1 ? "s" : ""} Submitted
                </h3>
                <p className="text-sm text-text-secondary max-w-md mx-auto">
                  Thank you, <span className="font-semibold text-text-primary">{referrer.fullName}</span>. We&apos;ve received your {submittedCount > 1 ? `${submittedCount} business referrals` : "business referral"} and will onboard you in the coming days.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleReferAnother}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-white text-xs font-bold hover:bg-primary/90 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Refer Another Business</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="border-b border-border pb-4">
                  <h3 className="text-xl font-bold text-text-primary">
                    XC Global Referral Programme Form
                  </h3>
                  <p className="text-xs text-text-muted mt-1">
                    Fields marked with * are required.
                  </p>
                </div>

                {errorMsg && (
                  <div className="p-3.5 rounded-lg bg-status-error/10 border border-status-error/20 text-status-error text-xs font-semibold">
                    {errorMsg}
                  </div>
                )}

                {/* Referrer Information */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-sm font-bold text-text-primary">
                    <UserCheck className="w-4 h-4 text-secondary" />
                    <span>Referrer Information</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold uppercase tracking-wider text-text-primary">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={referrer.fullName}
                        onChange={(e) => setReferrer({ ...referrer, fullName: e.target.value })}
                        placeholder="Your full name"
                        className="w-full px-4 py-2.5 rounded-lg border border-border text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/20"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold uppercase tracking-wider text-text-primary">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={referrer.email}
                        onChange={(e) => setReferrer({ ...referrer, email: e.target.value })}
                        placeholder="you@example.com"
                        className="w-full px-4 py-2.5 rounded-lg border border-border text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/20"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold uppercase tracking-wider text-text-primary">
                        Phone Number / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={referrer.phone}
                        onChange={(e) => setReferrer({ ...referrer, phone: e.target.value })}
                        placeholder="+234 800 000 0000"
                        className="w-full px-4 py-2.5 rounded-lg border border-border text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/20"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold uppercase tracking-wider text-text-primary">
                        Referral Category *
                      </label>
                      <div className="relative">
                        <select
                          required
                          value={referrer.category}
                          onChange={(e) => setReferrer({ ...referrer, category: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-lg border border-border text-sm bg-background appearance-none focus:outline-none focus:ring-2 focus:ring-primary/20"
                        >
                          <option value="" disabled>
                            Select Referral Category
                          </option>
                          <option value="Employee">Employee</option>
                          <option value="Non-Employee">Non-Employee</option>
                        </select>
                        <ChevronDown className="w-4 h-4 text-text-muted absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                    </div>
                  </div>

                  {/* Optional Bank Details */}
                  <div className="rounded-xl border border-border bg-surface-container-low/60 p-4">
                    <button
                      type="button"
                      onClick={() => setShowBankDetails(!showBankDetails)}
                      className="w-full flex items-center justify-between text-left"
                    >
                      <div className="flex items-center gap-2">
                        <Landmark className="w-4 h-4 text-text-muted" />
                        <span className="text-xs font-bold text-text-primary">
                          Payout Bank Details (Optional at Registration)
                        </span>
                      </div>
                      {showBankDetails ? (
                        <ChevronUp className="w-4 h-4 text-text-muted" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-text-muted" />
                      )}
                    </button>
                    <p className="text-[11px] text-text-muted mt-1">
                      You don&apos;t need to provide bank details now — we will collect them when you become eligible for your first referral payout.
                    </p>

                    {showBankDetails && (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
                        <input
                          type="text"
                          value={referrer.bankName}
                          onChange={(e) => setReferrer({ ...referrer, bankName: e.target.value })}
                          placeholder="Bank Name"
                          className="w-full px-3.5 py-2 rounded-lg border border-border text-xs bg-surface-white focus:outline-none focus:ring-2 focus:ring-primary/20"
                        />
                        <input
                          type="text"
                          value={referrer.accountNumber}
                          onChange={(e) => setReferrer({ ...referrer, accountNumber: e.target.value })}
                          placeholder="Account Number"
                          className="w-full px-3.5 py-2 rounded-lg border border-border text-xs bg-surface-white focus:outline-none focus:ring-2 focus:ring-primary/20"
                        />
                        <input
                          type="text"
                          value={referrer.accountName}
                          onChange={(e) => setReferrer({ ...referrer, accountName: e.target.value })}
                          placeholder="Account Name"
                          className="w-full px-3.5 py-2 rounded-lg border border-border text-xs bg-surface-white focus:outline-none focus:ring-2 focus:ring-primary/20"
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* Referred Business Information */}
                <div className="space-y-5 pt-2 border-t border-border">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm font-bold text-text-primary">
                      <Building2 className="w-4 h-4 text-secondary" />
                      <span>Referred Business Information</span>
                    </div>
                    <span className="text-[11px] font-semibold text-text-muted">
                      {businesses.length} {businesses.length === 1 ? "business" : "businesses"}
                    </span>
                  </div>

                  {businesses.map((biz, index) => (
                    <div
                      key={index}
                      className="rounded-xl border border-border p-5 space-y-4 bg-surface-container-low/30"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold uppercase tracking-wider text-text-secondary">
                          Business #{index + 1}
                        </span>
                        {businesses.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeBusiness(index)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-status-error hover:underline"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Remove</span>
                          </button>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold uppercase tracking-wider text-text-primary">
                            Business / Company Name *
                          </label>
                          <input
                            type="text"
                            required
                            value={biz.businessName}
                            onChange={(e) => updateBusiness(index, "businessName", e.target.value)}
                            placeholder="Acme Technologies Ltd"
                            className="w-full px-4 py-2.5 rounded-lg border border-border text-sm bg-surface-white focus:outline-none focus:ring-2 focus:ring-primary/20"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-xs font-bold uppercase tracking-wider text-text-primary">
                            Contact Person&apos;s Full Name *
                          </label>
                          <input
                            type="text"
                            required
                            value={biz.contactName}
                            onChange={(e) => updateBusiness(index, "contactName", e.target.value)}
                            placeholder="Contact full name"
                            className="w-full px-4 py-2.5 rounded-lg border border-border text-sm bg-surface-white focus:outline-none focus:ring-2 focus:ring-primary/20"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-xs font-bold uppercase tracking-wider text-text-primary">
                            Contact Person&apos;s Email Address *
                          </label>
                          <input
                            type="email"
                            required
                            value={biz.contactEmail}
                            onChange={(e) => updateBusiness(index, "contactEmail", e.target.value)}
                            placeholder="contact@company.com"
                            className="w-full px-4 py-2.5 rounded-lg border border-border text-sm bg-surface-white focus:outline-none focus:ring-2 focus:ring-primary/20"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-xs font-bold uppercase tracking-wider text-text-primary">
                            Contact Person&apos;s Phone Number *
                          </label>
                          <input
                            type="tel"
                            required
                            value={biz.contactPhone}
                            onChange={(e) => updateBusiness(index, "contactPhone", e.target.value)}
                            placeholder="+234 800 000 0000"
                            className="w-full px-4 py-2.5 rounded-lg border border-border text-sm bg-surface-white focus:outline-none focus:ring-2 focus:ring-primary/20"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-xs font-bold uppercase tracking-wider text-text-primary">
                            Service(s) of Interest *
                          </label>
                          <div className="relative">
                            <select
                              required
                              value={biz.serviceInterest}
                              onChange={(e) => updateBusiness(index, "serviceInterest", e.target.value)}
                              className="w-full px-4 py-2.5 rounded-lg border border-border text-sm bg-surface-white appearance-none focus:outline-none focus:ring-2 focus:ring-primary/20"
                            >
                              <option value="" disabled>
                                Select Service(s) of Interest
                              </option>
                              {SERVICE_OPTIONS.map((opt) => (
                                <option key={opt} value={opt}>
                                  {opt}
                                </option>
                              ))}
                            </select>
                            <ChevronDown className="w-4 h-4 text-text-muted absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-xs font-bold uppercase tracking-wider text-text-primary">
                            Business Website / Social Media Link (Optional)
                          </label>
                          <input
                            type="text"
                            value={biz.website}
                            onChange={(e) => updateBusiness(index, "website", e.target.value)}
                            placeholder="https://company.com or @handle"
                            className="w-full px-4 py-2.5 rounded-lg border border-border text-sm bg-surface-white focus:outline-none focus:ring-2 focus:ring-primary/20"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold uppercase tracking-wider text-text-primary">
                          Additional Information / Referral Context (Optional)
                        </label>
                        <textarea
                          rows={3}
                          value={biz.context}
                          onChange={(e) => updateBusiness(index, "context", e.target.value)}
                          placeholder="Share any context about their needs, timeline, or your relationship with the contact..."
                          className="w-full px-4 py-2.5 rounded-lg border border-border text-sm bg-surface-white focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none"
                        />
                      </div>
                    </div>
                  ))}

                  <button
                    type="button"
                    onClick={addBusiness}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-primary text-text-primary text-xs font-bold hover:bg-primary/5 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Another Business</span>
                  </button>
                </div>

                {/* Confirmation Checkboxes */}
                <div className="space-y-3 pt-4 border-t border-border">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      required
                      checked={confirmPermission}
                      onChange={(e) => setConfirmPermission(e.target.checked)}
                      className="mt-0.5 w-4 h-4 rounded border-border accent-primary shrink-0"
                    />
                    <span className="text-xs text-text-secondary leading-relaxed">
                      <strong className="text-text-primary">*</strong> I confirm that the information provided is accurate and that I have permission to share the referred business&apos;s contact details with XC Global Limited.
                    </span>
                  </label>

                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      required
                      checked={agreeTerms}
                      onChange={(e) => setAgreeTerms(e.target.checked)}
                      className="mt-0.5 w-4 h-4 rounded border-border accent-primary shrink-0"
                    />
                    <span className="text-xs text-text-secondary leading-relaxed">
                      <strong className="text-text-primary">*</strong> I have read and agreed to the XC Global Referral Programme terms and conditions.
                    </span>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 px-6 rounded-lg bg-primary text-white text-sm font-bold hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 shadow-sm disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting Referral...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Submit Referral{businesses.length > 1 ? "s" : ""}</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
