import { Button } from "@/components/ui/button";
import { Clock, FileText, MessageCircle, Phone, ClipboardCheck } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Link } from "react-router-dom";

const steps = [
  { label: "Scan Performed", time: "Immediately" },
  { label: "Radiologist Review", time: "Within 2 hours" },
  { label: "Transcription", time: "Same day" },
  { label: "Verification", time: "Same day" },
  { label: "Ready for Collection", time: "Usually same day or next morning" },
];

const reportFaqs = [
  {
    q: "Can I get a digital copy of my report?",
    a: "Not yet, but we are working on providing secure digital access. For now, reports are printed."
  },
  {
    q: "What if I need my report urgently?",
    a: "Please inform reception when you arrive, or call ahead. We will do our best to expedite it."
  },
  {
    q: "How long are reports kept?",
    a: "We maintain records for at least 5 years. You can request a reprint if needed."
  }
];

export default function ReportResults() {
  const whatsappMessage = encodeURIComponent(
    "Hello Touchstone Diagnostics, I would like to check the status of my report. My name is [Your Name] and my scan date was [Date]."
  );

  return (
    <div className="bg-gray-50">
      {/* Page Header */}
      <section className="bg-blue-700 py-16 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <ClipboardCheck className="mx-auto h-12 w-12 text-blue-200" />
          <h1 className="mt-4 text-4xl font-bold">Reports & Results</h1>
          <p className="mt-3 text-lg text-blue-100 max-w-2xl mx-auto">
            Understand how your report is processed and when to expect it. We keep you informed every step of the way.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 py-16">
        {/* Process Timeline */}
        <ScrollReveal>
          <section>
            <div className="flex items-center gap-3 mb-8">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                <Clock className="h-5 w-5" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Report Processing Timeline</h2>
            </div>

            <div className="relative">
              {steps.map((step, index) => (
                <div key={step.label} className="flex gap-4 pb-6 last:pb-0">
                  {/* Timeline node and line */}
                  <div className="flex flex-col items-center">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-700 font-bold text-sm shadow-sm">
                      {index + 1}
                    </div>
                    {index < steps.length - 1 && (
                      <div className="w-0.5 flex-1 bg-blue-200 mt-2" />
                    )}
                  </div>
                  {/* Content */}
                  <div className="pt-1.5">
                    <h3 className="font-semibold text-gray-900">{step.label}</h3>
                    <p className="text-sm text-gray-600">{step.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </ScrollReveal>

        {/* Important Notes */}
        <ScrollReveal className="mt-16">
          <section className="rounded-2xl bg-yellow-50 border border-yellow-200 p-6 md:p-8">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-yellow-100 text-yellow-700">
                <FileText className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Please Note</h3>
                <ul className="mt-2 list-disc list-inside text-sm text-gray-700 space-y-1">
                  <li>Report turnaround times are estimates and may vary based on complexity.</li>
                  <li>You must come in person to collect your report or send someone with written authorization.</li>
                  <li>Digital copies are not currently available but will be offered soon.</li>
                </ul>
              </div>
            </div>
          </section>
        </ScrollReveal>

        {/* Check Status CTA */}
        <ScrollReveal className="mt-16">
          <section className="rounded-2xl bg-blue-50 border border-blue-200 p-8 text-center">
            <h3 className="text-xl font-semibold text-gray-900">Check Your Report Status</h3>
            <p className="mt-3 text-gray-600 max-w-xl mx-auto">
              For now, please use WhatsApp to ask about your report. An online tracker will be available in a future update.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                asChild
                variant="outline"
                className="border-green-600 text-green-700 hover:bg-green-50 shadow-sm"
              >
                <a
                  href={`https://wa.me/2348135013424?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Ask via WhatsApp
                </a>
              </Button>
              <p className="text-sm text-gray-500">
                Or call <Phone className="inline h-3 w-3" /> +234 813 501 3424
              </p>
            </div>
          </section>
        </ScrollReveal>

        {/* FAQ Section */}
        <ScrollReveal className="mt-16">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
            <dl className="space-y-6">
              {reportFaqs.map((item, i) => (
                <div key={i} className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm hover:shadow-md transition-shadow">
                  <dt className="font-semibold text-gray-900">{item.q}</dt>
                  <dd className="mt-2 text-gray-600 leading-relaxed">{item.a}</dd>
                </div>
              ))}
            </dl>
          </section>
        </ScrollReveal>

        {/* Back to Patient Info */}
        <ScrollReveal className="mt-12 text-center">
          <Link
            to="/patient-info"
            className="inline-flex items-center text-sm font-medium text-blue-700 hover:text-blue-800 transition-colors"
          >
            ← Back to Patient Information
          </Link>
        </ScrollReveal>
      </div>
    </div>
  );
}