import { Shield, Award, Users, MapPin, Star } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const values = [
  {
    icon: Shield,
    title: "Accuracy",
    description:
      "We use modern equipment and rigorous quality checks to ensure every report is reliable. Our radiologists review every image with care.",
  },
  {
    icon: Award,
    title: "Professionalism",
    description:
      "Our team includes licensed radiologists, experienced sonographers, and caring lab scientists committed to high standards.",
  },
  {
    icon: Users,
    title: "Compassion",
    description:
      "We understand medical visits can be stressful. We treat every patient with dignity, patience, and respect.",
  },
];

export default function About() {
  return (
    <div className="bg-gray-50">
      {/* Page Header */}
      <section className="bg-blue-700 py-16 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <MapPin className="mx-auto h-12 w-12 text-blue-200" />
          <h1 className="mt-4 text-4xl font-bold">About Touchstone Diagnostics</h1>
          <p className="mt-3 text-lg text-blue-100 max-w-2xl mx-auto">
            Your trusted diagnostic center in Surulere, Lagos — combining modern technology with genuine care.
          </p>
        </div>
      </section>

      {/* Story Section – two‑column with team photo */}
      <div className="mx-auto max-w-7xl px-4 py-20">
        <ScrollReveal>
          <div className="grid gap-12 md:grid-cols-2 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Our Story</h2>
              <p className="mt-4 text-gray-600 leading-relaxed">
                Touchstone Diagnostics was founded to fill a critical need in Surulere: a diagnostic center that delivers <strong>reliable, fast, and affordable</strong> services without compromising on compassion. We specialize in cardiovascular health screening, cancer prevention, diabetes wellness checks, male & female fertility screening, imaging, laboratory tests, and specialized diagnostics.
              </p>
              <p className="mt-4 text-gray-600 leading-relaxed">
                From day one, our focus has been on accuracy and patient trust. Our reports are reviewed by licensed radiologists, and we invest in modern equipment to ensure every result is something you can rely on. Today, we are proud to serve hundreds of patients and partner with clinics across Lagos.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild className="bg-blue-700 hover:bg-blue-800">
                  <Link to="/booking">Book an Appointment</Link>
                </Button>
                <Button asChild variant="outline">
                  <Link to="/contact">Get Directions</Link>
                </Button>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <img
                src="/images/facility9.jpg"
                alt="Touchstone Diagnostics team"
                className="w-full h-80 object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* Our Values */}
      <ScrollReveal>
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-900">What We Stand For</h2>
              <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
                Three principles guide every patient interaction and every report we produce.
              </p>
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {values.map((item) => (
                <div
                  key={item.title}
                  className="group text-center bg-gray-50 rounded-2xl p-8 hover:bg-white hover:shadow-xl border border-gray-100 hover:border-blue-200 transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-blue-700 group-hover:scale-110 transition-transform duration-300">
                    <item.icon className="h-8 w-8" />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-gray-900 group-hover:text-blue-700 transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-gray-600 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Facility Gallery – facility5 to facility8 */}
      <ScrollReveal>
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4 text-center">
            <h2 className="text-3xl font-bold text-gray-900">Inside Our Center</h2>
            <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
              A clean, modern, and welcoming environment for every patient.
            </p>
            <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
              {["facility5", "facility6", "facility7", "facility8"].map((img, i) => (
                <div key={img} className="overflow-hidden rounded-xl shadow-sm">
                  <img
                    src={`/images/${img}.jpg`}
                    alt={`Facility photo ${i + 1}`}
                    className="w-full h-52 object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Final Trust Banner */}
      <ScrollReveal>
        <section className="bg-blue-700 py-16 text-white">
          <div className="mx-auto max-w-4xl px-4 text-center">
            <Star className="mx-auto h-10 w-10 text-blue-200" />
            <h2 className="mt-4 text-3xl font-bold">Ready to experience the Touchstone difference?</h2>
            <p className="mt-3 text-blue-100 max-w-xl mx-auto">
              Schedule your appointment today or visit our center — we’re open 24/7 for your convenience.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Button asChild size="lg" className="bg-white text-blue-900 hover:bg-blue-50 shadow-lg">
                <Link to="/booking">Book Appointment</Link>
              </Button>
              <Button
                asChild
                size="lg"
                className="border-2 border-white text-white bg-transparent hover:bg-white/20"
              >
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
}