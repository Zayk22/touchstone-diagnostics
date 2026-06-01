import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, MapPin, Clock, ArrowRight, Shield, CheckCircle, Star } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

const quickLinks = [
  {
    label: "Obstetric Ultrasound",
    path: "/services/obstetric-ultrasound",
    desc: "Pregnancy scans with clear reports",
  },
  {
    label: "X-Ray Services",
    path: "/services/x-ray",
    desc: "Fast bone and chest imaging",
  },
  {
    label: "Cardiovascular Screening",
    path: "/services",
    desc: "Heart health assessments",
  },
  {
    label: "Wellness Checkups",
    path: "/services",
    desc: "Full body preventive screenings",
  },
];

const trustHighlights = [
  {
    icon: Shield,
    title: "Licensed & Accredited",
    text: "Registered diagnostic center with certified radiologists",
  },
  {
    icon: Clock,
    title: "24/7 Availability",
    text: "Open all day, every day — when you need us most",
  },
  {
    icon: CheckCircle,
    title: "Fast, Accurate Reports",
    text: "Most results ready same day, reviewed by specialists",
  },
];

const trustSignals = [
  { icon: MapPin, text: "66 Ogunlana Dr, Surulere, Lagos 101283" },
  { icon: Clock, text: "Open 24 Hours, 7 Days a Week" },
  { icon: Phone, text: "+234 813 501 3424" },
];

// Typewriter taglines
const taglines = [
  "Your Health, Our Priority",
  "Reliable, Fast & Affordable Care",
  "Compassionate Diagnostics",
];

export default function Home() {
  const [taglineIndex, setTaglineIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTaglineIndex((prev) => (prev + 1) % taglines.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-gray-50">
      {/* ── Hero ── */}
      <section className="relative w-full h-[80vh] md:h-[90vh] overflow-hidden mt-0">
        {/* Hero Image */}
        <img
          src="/images/hero-bg.jpg"
          alt="Touchstone Diagnostics facility"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Overlay – slightly stronger for readability, but still natural */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70" />
        {/* Content */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 text-center text-white">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tight drop-shadow-lg">
            Welcome to Touchstone Diagnostics
          </h1>

          <AnimatePresence mode="wait">
            <motion.p
              key={taglineIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.8 }}
              className="mt-6 text-xl md:text-3xl font-light text-white drop-shadow-md max-w-2xl"
            >
              {taglines[taglineIndex]}
            </motion.p>
          </AnimatePresence>

          <p className="mx-auto mt-8 max-w-3xl text-base md:text-lg leading-relaxed text-white drop-shadow-md">
            Cardiovascular screening, cancer prevention, diabetes wellness, fertility screening,
            imaging, lab tests, and specialized diagnostics — all in Surulere, Lagos.
          </p>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button asChild size="lg" className="bg-white text-blue-900 hover:bg-blue-50 shadow-lg">
              <Link to="/booking">
                Book Appointment <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              className="border-2 border-white text-white bg-transparent hover:bg-white/20"
            >
              <Link to="/services">Explore Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ── Why Choose Us ── */}
      <ScrollReveal>
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
                Why Patients & Doctors Trust Us
              </h2>
              <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
                We combine modern equipment, experienced professionals, and a patient-first approach
                to deliver diagnostics you can rely on.
              </p>
            </div>
            <div className="mt-12 grid gap-8 sm:grid-cols-3">
              {trustHighlights.map((item) => (
                <div key={item.title} className="text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                    <item.icon className="h-7 w-7" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-gray-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* ── Services ── */}
      <ScrollReveal>
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">Our Services</h2>
              <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
                Select a service to learn more, view pricing, and book your appointment.
              </p>
            </div>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {quickLinks.map((link) => (
                <Card
                  key={link.label}
                  className="group border border-gray-200 bg-white hover:border-blue-300 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  <CardContent className="p-6">
                    <div className="w-10 h-1 rounded-full bg-blue-700 mb-4 group-hover:w-14 transition-all duration-300" />
                    <h3 className="font-semibold text-gray-900 group-hover:text-blue-700 transition-colors">
                      {link.label}
                    </h3>
                    <p className="mt-2 text-sm text-gray-500">{link.desc}</p>
                    <Link
                      to={link.path}
                      className="mt-4 inline-flex items-center text-sm font-medium text-blue-700 hover:text-blue-800 transition-colors"
                    >
                      Learn more
                      <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* ── Trust Bar ── */}
      <ScrollReveal>
        <section className="bg-blue-700 py-14 text-white">
          <div className="mx-auto max-w-7xl px-4">
            <div className="grid gap-8 text-center sm:grid-cols-3">
              {trustSignals.map((item) => (
                <div key={item.text} className="flex flex-col items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <p className="font-medium text-white">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* ── Facility ── */}
      <ScrollReveal>
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 text-center">
            <h2 className="text-3xl font-bold text-gray-900">Our Facility</h2>
            <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
              A modern, clean, and comfortable environment designed with your comfort in mind.
            </p>
            <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
              {["facility1", "facility2", "facility3", "facility4"].map((img, i) => (
                <div key={img} className="overflow-hidden rounded-xl">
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

      {/* ── Final CTA ── */}
      <ScrollReveal>
        <section className="py-20 bg-gray-100">
          <div className="mx-auto max-w-4xl px-4 text-center">
            <Star className="mx-auto h-10 w-10 text-blue-700" />
            <h2 className="mt-5 text-3xl font-bold text-gray-900">Ready to Visit Us?</h2>
            <p className="mt-3 text-gray-600 max-w-xl mx-auto">
              Book online or send us a WhatsApp message. We'll confirm your appointment within one hour.
            </p>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Button asChild size="lg" className="bg-blue-700 hover:bg-blue-800 shadow-md">
                <Link to="/booking">Book Appointment</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-green-600 text-green-700 hover:bg-green-50">
                <a href="https://wa.me/2348135013424" target="_blank" rel="noopener noreferrer">
                  Chat on WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
}