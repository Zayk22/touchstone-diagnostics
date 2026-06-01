import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CheckCircle, ArrowRight, Home } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { motion } from "framer-motion";

export default function BookingConfirmation() {
  return (
    <div className="bg-gray-50">
      {/* Page Header */}
      <section className="bg-blue-700 py-16 text-white">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <CheckCircle className="mx-auto h-12 w-12 text-blue-200" />
          <h1 className="mt-4 text-4xl font-bold">Request Submitted!</h1>
          <p className="mt-3 text-lg text-blue-100 max-w-xl mx-auto">
            We've received your appointment request. Here's what happens next.
          </p>
        </div>
      </section>

      {/* Confirmation Content */}
      <div className="mx-auto max-w-3xl px-4 py-16 md:py-20">
        <ScrollReveal>
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8 md:p-12 text-center">
            {/* Animated Success Icon */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 10, delay: 0.2 }}
              className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100"
            >
              <CheckCircle className="h-10 w-10 text-green-600" />
            </motion.div>

            <h2 className="mt-6 text-2xl font-bold text-gray-900">
              Thank you for choosing Touchstone Diagnostics
            </h2>

            <p className="mt-4 text-gray-600 leading-relaxed max-w-md mx-auto">
              You will receive a call or WhatsApp message within <strong>1 hour</strong> during working hours
              to confirm your appointment date and time.
            </p>

            <div className="mt-6 rounded-lg bg-blue-50 border border-blue-100 p-4 text-left mx-auto max-w-md">
              <p className="text-sm font-medium text-gray-900">What to expect:</p>
              <ul className="mt-2 space-y-1 text-sm text-gray-600">
                <li>• We'll review your request and check availability</li>
                <li>• You'll get a confirmation via phone or WhatsApp</li>
                <li>• If you need to reach us urgently, call <strong>+234 813 501 3424</strong></li>
              </ul>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
              <Button asChild variant="outline" className="shadow-sm">
                <Link to="/">
                  <Home className="mr-2 h-5 w-5" />
                  Go Home
                </Link>
              </Button>
              <Button asChild className="bg-blue-700 hover:bg-blue-800 shadow-sm">
                <Link to="/services">
                  View Services
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}