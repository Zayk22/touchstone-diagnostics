import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Stethoscope, Scan, Activity } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const serviceCategories = [
  {
    title: "Pregnancy & Obstetrics",
    icon: Stethoscope,
    services: [
      {
        name: "Obstetric Ultrasound",
        path: "/services/obstetric-ultrasound",
        description: "Monitor your baby's growth and well-being during pregnancy.",
      },
    ],
  },
  {
    title: "Imaging & Scans",
    icon: Scan,
    services: [
      {
        name: "X-Ray",
        path: "/services/x-ray",
        description: "Quick imaging for bones, chest, and more.",
      },
      {
        name: "CT Scan",
        path: "/services/ct-scan",
        description: "Detailed cross-sectional imaging for diagnosis.",
      },
    ],
  },
  {
    title: "Laboratory Tests",
    icon: Activity,
    services: [
      {
        name: "Blood Tests",
        path: "/services/blood-tests",
        description: "Full blood count, chemistry, and specialized panels.",
      },
      {
        name: "Urinalysis",
        path: "/services/urinalysis",
        description: "Routine urine testing for infections and health screening.",
      },
    ],
  },
];

export default function Services() {
  return (
    <div className="bg-gray-50">
      {/* Page Header */}
      <section className="bg-blue-700 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h1 className="text-4xl font-bold">Our Diagnostic Services</h1>
          <p className="mt-3 text-lg text-blue-100 max-w-2xl mx-auto">
            From pregnancy scans to advanced imaging and lab tests, we provide accurate, timely, and affordable diagnostics.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="space-y-16">
          {serviceCategories.map((category) => (
            <ScrollReveal key={category.title}>
              <section>
                {/* Category Title */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
                    <category.icon className="h-5 w-5" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">{category.title}</h2>
                </div>

                {/* Service Cards */}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {category.services.map((service) => (
                    <Card
                      key={service.name}
                      className="group border border-gray-200 bg-white hover:border-blue-300 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                    >
                      <CardContent className="p-6">
                        {/* Colored accent bar */}
                        <div className="w-12 h-1 rounded-full bg-blue-700 mb-4 group-hover:w-16 transition-all duration-300" />

                        <h3 className="text-xl font-semibold text-gray-900 group-hover:text-blue-700 transition-colors">
                          {service.name}
                        </h3>
                        <p className="mt-2 text-gray-600 leading-relaxed">
                          {service.description}
                        </p>
                        <Link
                          to={service.path}
                          className="mt-4 inline-flex items-center text-sm font-medium text-blue-700 hover:text-blue-800 transition-colors"
                        >
                          Learn more & book
                          <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                        </Link>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  );
}