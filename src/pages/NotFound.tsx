import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { SearchX, Home, ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function NotFound() {
  return (
    <div className="bg-gray-50 min-h-screen flex flex-col">
      {/* Page Header */}
      <section className="bg-blue-700 py-16 text-white">
        <div className="mx-auto max-w-2xl px-4 text-center">
          <SearchX className="mx-auto h-12 w-12 text-blue-200" />
          <h1 className="mt-4 text-4xl font-bold">Page Not Found</h1>
          <p className="mt-3 text-lg text-blue-100">
            We couldn't find the page you were looking for.
          </p>
        </div>
      </section>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center px-4 py-16">
        <ScrollReveal>
          <div className="text-center max-w-md mx-auto">
            <p className="text-gray-600 leading-relaxed">
              The page may have been moved, deleted, or you might have typed the wrong address.
              Let's get you back on track.
            </p>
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