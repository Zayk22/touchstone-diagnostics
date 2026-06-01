import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Download,
  Clock,
  CheckCircle,
  Phone,
  MessageCircle,
  Stethoscope,
  FileText,
  Users,
  ArrowRight,
} from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const turnaroundTimes = [
  { test: "X-Ray", time: "Same day" },
  { test: "Ultrasound", time: "Same day" },
  { test: "CT Scan", time: "24–48 hours" },
  { test: "Lab Tests (routine)", time: "Same day or next morning" },
];

const referralSteps = [
  "Write a referral note with the required test and clinical history.",
  "Give the note to your patient to bring to our center.",
  "Alternatively, ask the patient to book via our website and mention your name.",
  "We will send the report to you (electronic or physical) if requested.",
];

export default function ForDoctors() {
  const whatsappMessage = encodeURIComponent(
    "Hello Touchstone Diagnostics, I am Dr. [Name] from [Hospital/Clinic]. I would like to refer a patient."
  );

  return (
    <div className="bg-gray-50">
      {/* Page Header */}
      <section className="bg-blue-700 py-16 text-white">
        <div className="mx-auto max-w-5xl px-4 text-center">
          <h1 className="text-4xl font-bold">For Referring Doctors</h1>
          <p className="mt-3 text-lg text-blue-100 max-w-3xl mx-auto">
            Partner with a diagnostics center that treats your patients like family.
            Accurate reports, fast turnaround, and clear communication.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-16">
        {/* Why Refer to Us */}
        <ScrollReveal>
          <div className="grid gap-6 sm:grid-cols-3">
            <Card className="group border border-gray-200 bg-white hover:border-blue-300 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700 group-hover:scale-110 transition-transform duration-300">
                  <CheckCircle className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-gray-900 group-hover:text-blue-700 transition-colors">
                  Trusted Reports
                </h3>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                  All images are reviewed by licensed radiologists. Our reports are detailed and
                  diagnosis-ready.
                </p>
              </CardContent>
            </Card>

            <Card className="group border border-gray-200 bg-white hover:border-blue-300 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700 group-hover:scale-110 transition-transform duration-300">
                  <Clock className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-gray-900 group-hover:text-blue-700 transition-colors">
                  Fast Turnaround
                </h3>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                  We understand time matters. Most routine reports are ready the same day.
                </p>
              </CardContent>
            </Card>

            <Card className="group border border-gray-200 bg-white hover:border-blue-300 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700 group-hover:scale-110 transition-transform duration-300">
                  <Phone className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-gray-900 group-hover:text-blue-700 transition-colors">
                  Direct Communication
                </h3>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                  Call us directly to discuss urgent findings or to coordinate patient care.
                </p>
              </CardContent>
            </Card>
          </div>
        </ScrollReveal>

        {/* Turnaround Times Table */}
        <ScrollReveal className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900">Report Turnaround Times</h2>
          <p className="mt-2 text-gray-600">
            Typical processing times from scan completion to report delivery.
          </p>
          <div className="mt-6 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left">
                <tr>
                  <th className="px-6 py-4 font-semibold text-gray-900">Test</th>
                  <th className="px-6 py-4 font-semibold text-gray-900">Typical Turnaround</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {turnaroundTimes.map((item) => (
                  <tr key={item.test} className="hover:bg-blue-50/50 transition-colors">
                    <td className="px-6 py-4 text-gray-700 font-medium">{item.test}</td>
                    <td className="px-6 py-4 text-gray-600">{item.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ScrollReveal>

        {/* How to Refer – Timeline */}
        <ScrollReveal className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900">How to Refer a Patient</h2>
          <p className="mt-2 text-gray-600">
            A simple, streamlined process designed to save you time.
          </p>
          <div className="mt-8 max-w-3xl">
            {referralSteps.map((step, index) => (
              <div key={index} className="flex gap-4 pb-6 last:pb-0">
                <div className="flex flex-col items-center">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-700 font-bold text-sm shadow-sm">
                    {index + 1}
                  </div>
                  {index < referralSteps.length - 1 && (
                    <div className="w-0.5 flex-1 bg-blue-200 mt-2" />
                  )}
                </div>
                <div className="pt-1.5">
                  <p className="text-gray-700 font-medium">{step}</p>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Doctor's Direct Line */}
        <ScrollReveal className="mt-16">
          <div className="rounded-2xl bg-blue-50 border border-blue-200 p-8 text-center">
            <Stethoscope className="mx-auto h-10 w-10 text-blue-700" />
            <h3 className="mt-4 text-xl font-semibold text-gray-900">Doctor's Direct Line</h3>
            <p className="mt-2 text-gray-600 max-w-xl mx-auto">
              For urgent consultations or to coordinate complex cases, call or WhatsApp us directly.
            </p>
            <div className="mt-5 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                asChild
                variant="outline"
                className="border-green-600 text-green-700 hover:bg-green-50"
              >
                <a
                  href={`https://wa.me/2348135013424?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="mr-2 h-5 w-5" />
                  WhatsApp
                </a>
              </Button>
              <Button asChild className="bg-blue-700 hover:bg-blue-800 shadow-sm">
                <a href="tel:+2348135013424">
                  <Phone className="mr-2 h-5 w-5" />
                  Call Now
                </a>
              </Button>
            </div>
            <p className="mt-4 text-sm text-gray-500">
              Phone: +234 813 501 3424
            </p>
          </div>
        </ScrollReveal>

        {/* Referral Form Download (placeholder) */}
        <ScrollReveal className="mt-12 text-center">
          <Button variant="outline" disabled className="shadow-sm">
            <Download className="mr-2 h-4 w-4" />
            Download Referral Form (Coming Soon)
          </Button>
          <p className="mt-3 text-xs text-gray-400">
            A printable referral form will be available here shortly.
          </p>
        </ScrollReveal>
      </div>
    </div>
  );
}