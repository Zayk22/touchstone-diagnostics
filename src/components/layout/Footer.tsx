import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="border-t bg-gray-50 text-sm text-gray-600">
      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {/* Services */}
          <div>
            <h4 className="mb-3 font-semibold text-gray-900">Services</h4>
            <ul className="space-y-2">
              <li><Link to="/services" className="hover:text-blue-700 transition-colors">All Services</Link></li>
              <li><Link to="/services/obstetric-ultrasound" className="hover:text-blue-700 transition-colors">Obstetric Ultrasound</Link></li>
              <li><Link to="/services/x-ray" className="hover:text-blue-700 transition-colors">X‑Ray</Link></li>
            </ul>
          </div>

          {/* Patients */}
          <div>
            <h4 className="mb-3 font-semibold text-gray-900">Patients</h4>
            <ul className="space-y-2">
              <li><Link to="/patient-info" className="hover:text-blue-700 transition-colors">Patient Info</Link></li>
              <li><Link to="/report-results" className="hover:text-blue-700 transition-colors">Reports & Results</Link></li>
              <li><Link to="/faq" className="hover:text-blue-700 transition-colors">FAQ</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="mb-3 font-semibold text-gray-900">Company</h4>
            <ul className="space-y-2">
              <li><Link to="/about" className="hover:text-blue-700 transition-colors">About Us</Link></li>
              <li><Link to="/for-doctors" className="hover:text-blue-700 transition-colors">For Doctors</Link></li>
              <li><Link to="/contact" className="hover:text-blue-700 transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="mb-3 font-semibold text-gray-900">Touchstone Diagnostics</h4>
            <p>66 Ogunlana Dr, Surulere, Lagos 101283</p>
            <p className="mt-2">+234 813 501 3424</p>
            <p className="mt-1 text-xs text-gray-400">Open 24 hours, 7 days a week</p>
          </div>
        </div>

        <div className="mt-8 border-t pt-4 text-center text-xs text-gray-500">
          &copy; {new Date().getFullYear()} Touchstone Diagnostics. All rights reserved.
        </div>
      </div>
    </footer>
  );
}