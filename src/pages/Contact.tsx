import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, Phone, MessageCircle, Navigation, ExternalLink } from "lucide-react";

export default function Contact() {
  const whatsappMessage = encodeURIComponent(
    "Hello Touchstone Diagnostics, I have a question."
  );

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 md:py-16">
      <h1 className="text-3xl font-bold text-gray-900">Contact Us</h1>
      <p className="mt-2 text-gray-600">
        We're here to help. Reach us by phone, WhatsApp, or visit our center in Surulere.
      </p>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        {/* Contact Details */}
        <div className="space-y-6">
          <Card>
            <CardContent className="p-6 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-blue-700 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-gray-900">Address</h3>
                  <p className="text-gray-600">66 Ogunlana Dr, Surulere, Lagos 101283</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-blue-700 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-gray-900">Working Hours</h3>
                  <p className="text-gray-600">Monday – Sunday: Open 24 hours</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-blue-700 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-gray-900">Phone</h3>
                  <p className="text-gray-600">+234 813 501 3424</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MessageCircle className="h-5 w-5 text-green-600 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-gray-900">WhatsApp</h3>
                  <p className="text-gray-600">+234 813 501 3424</p>
                  <Button
                    asChild
                    variant="link"
                    className="p-0 h-auto text-blue-700"
                  >
                    <a
                      href={`https://wa.me/2348135013424?text=${whatsappMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Start a chat
                    </a>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                <Navigation className="h-5 w-5 text-blue-700" />
                Directions
              </h3>
              <p className="mt-2 text-gray-600">
                We are located on Ogunlana Drive, easily accessible from [Add a well-known landmark]. Ample parking available.
              </p>
              <Button asChild variant="outline" className="mt-4 w-full">
                <a
                  href="https://maps.app.goo.gl/qNmsYgLdFsCaf4aK7"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Get Directions on Google Maps
                </a>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Google Maps Embed */}
        <div className="rounded-xl overflow-hidden shadow-md border border-gray-200 h-64 md:h-full min-h-[300px]">
          <iframe
            title="Touchstone Diagnostics Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.0060!2d3.3500!3d6.4500!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b8b2e6e2a8e1b%3A0x0!2s66%20Ogunlana%20Drive%2C%20Surulere%2C%20Lagos!5e0!3m2!1sen!2sng!4v1690000000000"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  );
}