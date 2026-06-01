import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowLeft,
  Clock,
  DollarSign,
  ClipboardList,
  FileText,
  Phone,
  MessageCircle,
  SearchX,
} from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const serviceData: Record<string, {
  title: string;
  description: string;
  priceRange: string;
  duration: string;
  preparation: string[];
  whatToBring: string[];
  category: string;
}> = {
  "obstetric-ultrasound": {
    title: "Obstetric Ultrasound",
    description:
      "An obstetric ultrasound uses sound waves to create images of your baby during pregnancy. It is safe, painless, and helps monitor your baby's growth, position, and well-being. Our experienced sonographers and radiologists ensure you receive clear images and a detailed report.",
    priceRange: "₦15,000 – ₦25,000 (depending on type)",
    duration: "20–30 minutes",
    preparation: [
      "Come with a full bladder — drink 4–6 glasses of water about 1 hour before your scan and do not urinate.",
      "Wear comfortable, loose-fitting clothing.",
      "No fasting required unless combined with other tests.",
    ],
    whatToBring: [
      "Referral form or doctor's note (if you have one)",
      "Previous scan reports (if any)",
      "Your hospital card or ID",
    ],
    category: "Pregnancy & Obstetrics",
  },
  "x-ray": {
    title: "X-Ray",
    description:
      "X-ray imaging uses low doses of radiation to create pictures of the inside of your body. It is commonly used for bones, chest, and joints.",
    priceRange: "₦5,000 – ₦15,000 (depending on body part)",
    duration: "15–30 minutes",
    preparation: [
      "No special preparation for most X-rays.",
      "You may be asked to remove jewelry or wear a gown.",
      "Inform the technologist if you are pregnant or might be.",
    ],
    whatToBring: [
      "Referral form or doctor's note (if you have one)",
      "Previous X-ray films for comparison (if any)",
    ],
    category: "Imaging & Scans",
  },
  "ct-scan": {
    title: "CT Scan",
    description:
      "A CT (Computed Tomography) scan uses X-rays and computer processing to create detailed cross-sectional images of the body. It provides more detail than a standard X-ray and is used to diagnose a wide range of conditions.",
    priceRange: "₦40,000 – ₦80,000 (depending on body area)",
    duration: "15–45 minutes",
    preparation: [
      "You may be asked to fast for 4–6 hours before the scan if contrast dye is required.",
      "Remove metal objects (jewelry, glasses, dentures) before the procedure.",
      "Inform the technologist if you are pregnant, have allergies, or kidney problems.",
    ],
    whatToBring: [
      "Referral form or doctor's note (required)",
      "Previous imaging reports (X-ray, ultrasound) if available",
      "Your hospital card or ID",
    ],
    category: "Imaging & Scans",
  },
  "blood-tests": {
    title: "Blood Tests",
    description:
      "We offer a wide range of blood tests including full blood count, blood chemistry, lipid profiles, hormonal assays, and more. Accurate results help diagnose and monitor many health conditions.",
    priceRange: "₦3,000 – ₦20,000 (depending on test panel)",
    duration: "Sample collection: 10–15 minutes. Results: same day or next morning.",
    preparation: [
      "Fasting for 8–12 hours is required for most blood tests (water is allowed).",
      "Avoid alcohol and strenuous exercise for 24 hours before the test.",
      "Inform the technician of any medications you are taking.",
    ],
    whatToBring: [
      "Referral form or doctor's note (if you have one)",
      "Your hospital card or ID",
    ],
    category: "Laboratory Tests",
  },
  "urinalysis": {
    title: "Urinalysis",
    description:
      "Urinalysis is a routine test that examines the appearance, concentration, and content of urine. It helps detect urinary tract infections, kidney disease, diabetes, and other conditions.",
    priceRange: "₦2,500 – ₦5,000",
    duration: "Sample collection: immediate. Results: same day.",
    preparation: [
      "No special preparation is usually required.",
      "You may be asked to collect a mid-stream urine sample for best results.",
      "Inform the technician of any medications or supplements you are taking.",
    ],
    whatToBring: [
      "Referral form or doctor's note (if you have one)",
      "Your hospital card or ID",
    ],
    category: "Laboratory Tests",
  },
};

export default function ServiceDetail() {
  const { serviceId } = useParams<{ serviceId: string }>();
  const service = serviceId ? serviceData[serviceId] : undefined;

  if (!service) {
    return (
      <div className="bg-gray-50 min-h-screen flex flex-col">
        <section className="bg-blue-700 py-16 text-white">
          <div className="mx-auto max-w-3xl px-4 text-center">
            <SearchX className="mx-auto h-12 w-12 text-blue-200" />
            <h1 className="mt-4 text-4xl font-bold">Service Not Found</h1>
            <p className="mt-3 text-lg text-blue-100">
              We couldn't find that service. Please browse all available services.
            </p>
          </div>
        </section>
        <div className="flex-1 flex items-center justify-center py-16">
          <Button asChild size="lg" className="bg-blue-700 hover:bg-blue-800">
            <Link to="/services">View All Services</Link>
          </Button>
        </div>
      </div>
    );
  }

  const whatsappMessage = encodeURIComponent(
    `Hello Touchstone Diagnostics,\n\nI would like to book an appointment for ${service.title}.\n\nPlease let me know available dates and times.\n\nThank you.`
  );

  return (
    <div className="bg-gray-50">
      <section className="bg-blue-700 py-16 text-white">
        <div className="mx-auto max-w-3xl px-4">
          <Link
            to="/services"
            className="inline-flex items-center text-sm font-medium text-blue-200 hover:text-white transition-colors mb-4"
          >
            <ArrowLeft className="mr-1 h-4 w-4" />
            Back to all services
          </Link>
          <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white">
            {service.category}
          </span>
          <h1 className="mt-3 text-4xl font-bold">{service.title}</h1>
          <p className="mt-4 leading-relaxed text-blue-100 max-w-2xl">
            {service.description}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-4 py-12 md:py-16">
        <ScrollReveal>
          <div className="grid gap-4 sm:grid-cols-2 mb-10">
            <Card className="group border border-gray-200 bg-white hover:border-blue-300 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardContent className="flex items-start gap-4 p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700 group-hover:scale-110 transition-transform duration-300">
                  <DollarSign className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 group-hover:text-blue-700 transition-colors">Price Range</h3>
                  <p className="text-gray-600">{service.priceRange}</p>
                </div>
              </CardContent>
            </Card>

            <Card className="group border border-gray-200 bg-white hover:border-blue-300 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardContent className="flex items-start gap-4 p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700 group-hover:scale-110 transition-transform duration-300">
                  <Clock className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 group-hover:text-blue-700 transition-colors">Duration</h3>
                  <p className="text-gray-600">{service.duration}</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </ScrollReveal>

        <ScrollReveal className="mb-10">
          <section className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 md:p-8">
            <div className="flex items-center gap-3 mb-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                <ClipboardList className="h-5 w-5" />
              </div>
              <h2 className="text-xl font-bold text-gray-900">How to Prepare</h2>
            </div>
            <ul className="space-y-3">
              {service.preparation.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-700">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-100 text-blue-700 font-semibold text-xs mt-0.5 flex-shrink-0">
                    {i + 1}
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </ScrollReveal>

        <ScrollReveal className="mb-10">
          <section className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 md:p-8">
            <div className="flex items-center gap-3 mb-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                <FileText className="h-5 w-5" />
              </div>
              <h2 className="text-xl font-bold text-gray-900">What to Bring</h2>
            </div>
            <ul className="space-y-3">
              {service.whatToBring.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-700">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-100 text-blue-700 font-semibold text-xs mt-0.5 flex-shrink-0">
                    {i + 1}
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </ScrollReveal>

        <ScrollReveal>
          <section className="rounded-2xl bg-blue-50 border border-blue-200 p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900">Ready to Book?</h2>
            <p className="mt-3 text-gray-600 max-w-md mx-auto">
              You'll receive a confirmation call or WhatsApp message within <strong>1 hour</strong> during working hours.
            </p>
            <div className="mt-6 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Button asChild size="lg" className="bg-blue-700 hover:bg-blue-800 shadow-md w-full sm:w-auto">
                <Link to={`/booking?scan=${serviceId}`}>Book Online</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="w-full sm:w-auto border-green-600 text-green-700 hover:bg-green-50 shadow-sm"
              >
                <a
                  href={`https://wa.me/2348135013424?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Book via WhatsApp
                </a>
              </Button>
            </div>
            <p className="mt-5 text-sm text-gray-500">
              Prefer to call? <Phone className="inline h-3 w-3" /> +234 813 501 3424
            </p>
          </section>
        </ScrollReveal>
      </div>
    </div>
  );
}