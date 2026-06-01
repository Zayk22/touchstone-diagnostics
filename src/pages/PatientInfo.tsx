import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import {
  ClipboardList,
  HelpCircle,
  CreditCard,
  Clock,
  FileText,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const steps = [
  "Arrive at the center and check in at reception.",
  "Present your referral form or doctor's note if you have one.",
  "Complete any necessary registration.",
  "Proceed for your scan or sample collection.",
  "Receive information about when your report will be ready.",
];

export default function PatientInfo() {
  return (
    <div className="bg-gray-50">
      {/* Page Header */}
      <section className="bg-blue-700 py-16 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h1 className="text-4xl font-bold">Patient Information</h1>
          <p className="mt-3 text-lg text-blue-100 max-w-2xl mx-auto">
            Everything you need to know before your visit — preparation, costs, and what to expect.
          </p>
        </div>
      </section>

      {/* Key Info Cards */}
      <div className="mx-auto max-w-7xl px-4 py-16">
        <ScrollReveal>
          <div className="grid gap-6 sm:grid-cols-3">
            {/* Preparation */}
            <Card className="group border border-gray-200 bg-white hover:border-blue-300 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700 group-hover:scale-110 transition-transform duration-300">
                  <ClipboardList className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-gray-900 group-hover:text-blue-700 transition-colors">
                  How to Prepare
                </h3>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                  Different scans require different preparation. Fasting, full bladder, or no
                  preparation at all. Check the specific service page for instructions.
                </p>
                <Link
                  to="/services"
                  className="mt-4 inline-flex items-center text-sm font-medium text-blue-700 hover:text-blue-800 transition-colors"
                >
                  View services
                  <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </CardContent>
            </Card>

            {/* Costs */}
            <Card className="group border border-gray-200 bg-white hover:border-blue-300 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700 group-hover:scale-110 transition-transform duration-300">
                  <CreditCard className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-gray-900 group-hover:text-blue-700 transition-colors">
                  Costs & Payment
                </h3>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                  We provide transparent pricing. Most services have a fixed price range, and we
                  accept cash, transfer, and some insurance plans.
                </p>
                <Link
                  to="/services"
                  className="mt-4 inline-flex items-center text-sm font-medium text-blue-700 hover:text-blue-800 transition-colors"
                >
                  View pricing
                  <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </CardContent>
            </Card>

            {/* FAQs */}
            <Card className="group border border-gray-200 bg-white hover:border-blue-300 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700 group-hover:scale-110 transition-transform duration-300">
                  <HelpCircle className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-gray-900 group-hover:text-blue-700 transition-colors">
                  FAQs
                </h3>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                  Get quick answers about reports, appointments, and more.
                </p>
                <Link
                  to="/faq"
                  className="mt-4 inline-flex items-center text-sm font-medium text-blue-700 hover:text-blue-800 transition-colors"
                >
                  Read FAQs
                  <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </CardContent>
            </Card>
          </div>
        </ScrollReveal>

        {/* What to Expect Timeline */}
        <ScrollReveal className="mt-20">
          <section>
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
                What to Expect During Your Visit
              </h2>
              <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
                From check‑in to results, we've designed every step to be as smooth as possible.
              </p>
            </div>
            <div className="mt-12 max-w-3xl mx-auto">
              {steps.map((step, index) => (
                <div key={index} className="flex gap-4 pb-8 last:pb-0">
                  <div className="flex flex-col items-center">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-700 font-bold text-sm shadow-sm">
                      {index + 1}
                    </div>
                    {index < steps.length - 1 && (
                      <div className="w-0.5 flex-1 bg-blue-200 mt-2" />
                    )}
                  </div>
                  <div className="pt-1.5">
                    <p className="text-gray-700 font-medium">{step}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </ScrollReveal>

        {/* Additional Trust Note */}
        <ScrollReveal className="mt-20">
          <div className="rounded-2xl bg-blue-50 border border-blue-200 p-8 text-center">
            <FileText className="mx-auto h-10 w-10 text-blue-700" />
            <h3 className="mt-4 text-xl font-semibold text-gray-900">
              Forgot Your Referral?
            </h3>
            <p className="mt-2 text-gray-600 max-w-xl mx-auto">
              No problem. You can still visit us without a referral. Our radiologists will discuss
              your needs and recommend the appropriate tests.
            </p>
            <Link
              to="/booking"
              className="mt-5 inline-flex items-center text-sm font-medium text-blue-700 hover:text-blue-800"
            >
              Book without referral <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}