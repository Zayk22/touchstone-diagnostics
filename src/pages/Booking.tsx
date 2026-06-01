import { useSearchParams, Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, MessageCircle, Phone, CalendarCheck } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

// Define form schema
const bookingSchema = z.object({
  fullName: z
    .string()
    .min(2, "Full name is required")
    .max(100, "Name is too long"),
  phoneNumber: z
    .string()
    .min(10, "Enter a valid phone number")
    .max(15, "Phone number is too long"),
  email: z.string().email("Invalid email").optional().or(z.literal("")),
  preferredDate: z.string().optional(),
  scanType: z.string().min(1, "Please select a scan type"),
  referringDoctor: z.string().optional(),
  notes: z.string().max(500, "Notes too long").optional(),
  consent: z.literal(true, {
    errorMap: () => ({ message: "You must agree before submitting" }),
  }),
});

type BookingFormValues = z.infer<typeof bookingSchema>;

const scanTypes = [
  { value: "obstetric-ultrasound", label: "Obstetric Ultrasound" },
  { value: "x-ray", label: "X-Ray" },
  { value: "ct-scan", label: "CT Scan" },
  { value: "blood-tests", label: "Blood Tests" },
  { value: "urinalysis", label: "Urinalysis" },
  { value: "other", label: "Other (specify in notes)" },
];

export default function Booking() {
  const [searchParams] = useSearchParams();
  const preselectedScan = searchParams.get("scan") || "";
  const navigate = useNavigate();

  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      fullName: "",
      phoneNumber: "",
      email: "",
      preferredDate: "",
      scanType: preselectedScan,
      referringDoctor: "",
      notes: "",
      consent: false as unknown as true,
    },
  });

  const onSubmit = (data: BookingFormValues) => {
    console.log("Booking request:", data);
    navigate("/booking-confirmation");
  };

  const whatsappMessage = encodeURIComponent(
    "Hello Touchstone Diagnostics,\n\nI would like to book an appointment. Please assist.\n\nThank you."
  );

  return (
    <div className="bg-gray-50">
      {/* Page Header */}
      <section className="bg-blue-700 py-16 text-white">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <CalendarCheck className="mx-auto h-12 w-12 text-blue-200" />
          <h1 className="mt-4 text-4xl font-bold">Book Appointment</h1>
          <p className="mt-3 text-lg text-blue-100 max-w-xl mx-auto">
            Fill the form below and we'll confirm your appointment via phone or WhatsApp within one hour.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-4 py-12 md:py-20">
        <ScrollReveal>
          {/* Back Link */}
          <Link
            to="/services"
            className="mb-6 inline-flex items-center text-sm font-medium text-gray-600 hover:text-blue-700 transition-colors"
          >
            <ArrowLeft className="mr-1 h-4 w-4" />
            Back to services
          </Link>

          <Card className="border border-gray-200 bg-white shadow-sm">
            <CardContent className="p-6 md:p-8">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  {/* Full Name */}
                  <FormField
                    control={form.control}
                    name="fullName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name *</FormLabel>
                        <FormControl>
                          <Input placeholder="Amina Ibrahim" {...field} className="focus-visible:ring-blue-500" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Phone Number */}
                  <FormField
                    control={form.control}
                    name="phoneNumber"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone Number *</FormLabel>
                        <FormControl>
                          <Input placeholder="+234 812 345 6789" {...field} className="focus-visible:ring-blue-500" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Email (optional) */}
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email (optional)</FormLabel>
                        <FormControl>
                          <Input placeholder="amina@example.com" {...field} className="focus-visible:ring-blue-500" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Preferred Date */}
                  <FormField
                    control={form.control}
                    name="preferredDate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Preferred Date (optional)</FormLabel>
                        <FormControl>
                          <Input type="date" {...field} className="focus-visible:ring-blue-500" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Scan Type */}
                  <FormField
                    control={form.control}
                    name="scanType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Scan Type *</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <SelectTrigger className="focus-visible:ring-blue-500">
                              <SelectValue placeholder="Select a scan type" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {scanTypes.map((type) => (
                              <SelectItem key={type.value} value={type.value}>
                                {type.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Referring Doctor */}
                  <FormField
                    control={form.control}
                    name="referringDoctor"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Referring Doctor / Hospital (optional)</FormLabel>
                        <FormControl>
                          <Input placeholder="Dr. Emeka, City Hospital" {...field} className="focus-visible:ring-blue-500" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Notes */}
                  <FormField
                    control={form.control}
                    name="notes"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Additional Notes (optional)</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Any specific concerns or requests..."
                            className="resize-none focus-visible:ring-blue-500"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Consent Checkbox */}
                  <FormField
                    control={form.control}
                    name="consent"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel className="text-sm font-normal">
                            I understand this is an appointment request, not a confirmed booking. Touchstone Diagnostics will contact me to confirm date and time.
                          </FormLabel>
                          <FormMessage />
                        </div>
                      </FormItem>
                    )}
                  />

                  <Button
                    type="submit"
                    className="w-full bg-blue-700 hover:bg-blue-800 shadow-sm transition-colors"
                  >
                    Submit Appointment Request
                  </Button>
                </form>
              </Form>

              {/* WhatsApp Alternative */}
              <div className="mt-8 border-t pt-8 text-center">
                <p className="text-sm text-gray-600 mb-3">Prefer to book via WhatsApp?</p>
                <Button
                  asChild
                  variant="outline"
                  className="border-green-600 text-green-700 hover:bg-green-50 transition-colors"
                >
                  <a
                    href={`https://wa.me/2348135013424?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="mr-2 h-5 w-5" />
                    Chat on WhatsApp
                  </a>
                </Button>
                <p className="mt-3 text-xs text-gray-500">
                  Or call <Phone className="inline h-3 w-3" /> +234 813 501 3424
                </p>
              </div>
            </CardContent>
          </Card>
        </ScrollReveal>
      </div>
    </div>
  );
}