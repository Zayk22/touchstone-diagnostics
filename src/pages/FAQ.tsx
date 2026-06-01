import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { HelpCircle, MessageCircle, Phone } from "lucide-react";
import { Link } from "react-router-dom";

const faqs = [
  {
    question: "Do I need an appointment?",
    answer:
      "Walk-ins are welcome, but we recommend booking an appointment to reduce waiting time. You can book online or via WhatsApp.",
  },
  {
    question: "Do I need to fast before my test?",
    answer:
      "It depends on the test. For abdominal ultrasounds and some blood tests, fasting for 6–8 hours is required. Obstetric ultrasounds usually require a full bladder instead. Check the specific service page for instructions.",
  },
  {
    question: "How much does a scan cost?",
    answer:
      "Prices vary by scan type. Obstetric ultrasounds range from ₦15,000 to ₦25,000. X-rays start at around ₦5,000. Please see the individual service pages or call us for exact quotes.",
  },
  {
    question: "Do I need a doctor's referral?",
    answer:
      "A referral is helpful but not always required. You can come directly, and our radiologist will perform the scan based on your needs.",
  },
  {
    question: "How long until my report is ready?",
    answer:
      "Most X-ray and ultrasound reports are ready same day. CT scans and specialized tests may take 24–48 hours. See our Reports & Results page for details.",
  },
  {
    question: "Can I get a digital copy of my report?",
    answer:
      "Currently, reports are printed. We are working on a secure digital delivery system and will announce when available.",
  },
  {
    question: "What are your working hours?",
    answer:
      "We are open 24 hours, 7 days a week, including weekends and holidays.",
  },
  {
    question: "Where are you located?",
    answer:
      "We are at 66 Ogunlana Drive, Surulere, Lagos. Visit our Contact page for directions and a map.",
  },
];

export default function FAQ() {
  return (
    <div className="bg-gray-50">
      {/* Page Header */}
      <section className="bg-blue-700 py-16 text-white">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <HelpCircle className="mx-auto h-12 w-12 text-blue-200" />
          <h1 className="mt-4 text-4xl font-bold">Frequently Asked Questions</h1>
          <p className="mt-3 text-lg text-blue-100 max-w-xl mx-auto">
            Quick answers to the questions we hear most often. Can't find what you're looking for? Just ask.
          </p>
        </div>
      </section>

      {/* FAQ Accordion */}
      <div className="mx-auto max-w-3xl px-4 py-16">
        <ScrollReveal>
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="rounded-xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition-shadow duration-200 px-1"
              >
                <AccordionTrigger className="px-4 py-4 text-left text-base font-semibold text-gray-900 hover:text-blue-700 transition-colors">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="px-4 pb-4 text-gray-600 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </ScrollReveal>
      </div>

      {/* Still have questions? */}
      <ScrollReveal>
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-3xl px-4 text-center">
            <h2 className="text-2xl font-bold text-gray-900">Still have questions?</h2>
            <p className="mt-2 text-gray-600">
              We're happy to help. Reach out via WhatsApp or give us a call.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button asChild variant="outline" className="border-green-600 text-green-700 hover:bg-green-50">
                <a href="https://wa.me/2348135013424" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Chat on WhatsApp
                </a>
              </Button>
              <Button asChild className="bg-blue-700 hover:bg-blue-800">
                <Link to="/contact">
                  <Phone className="mr-2 h-5 w-5" />
                  Contact Us
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
}