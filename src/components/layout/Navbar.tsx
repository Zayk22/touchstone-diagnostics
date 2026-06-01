import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems = [
  { label: "Home", path: "/" },
  { label: "Services", path: "/services" },
  { label: "Patients", path: "/patient-info" },
  { label: "Doctors", path: "/for-doctors" },
  { label: "Contact", path: "/contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        {/* Logo – also serves as home link */}
        <Link
          to="/"
          className="text-lg font-extrabold tracking-tight text-blue-700 hover:text-blue-800 transition-colors"
        >
          Touchstone Diagnostics
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex md:items-center md:gap-1">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.path}
              className="px-3 py-2 text-sm font-medium text-gray-600 hover:text-blue-700 hover:bg-blue-50 rounded-md transition-colors"
            >
              {item.label}
            </Link>
          ))}
          <Button asChild className="ml-4 bg-blue-700 hover:bg-blue-800 shadow-sm">
            <Link to="/booking">Book Appointment</Link>
          </Button>
        </nav>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden p-2 text-gray-600 hover:text-blue-700 transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <nav className="border-t bg-white px-4 pb-4 md:hidden animate-in slide-in-from-top-2 duration-200">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.path}
              className="block py-3 text-base font-medium text-gray-700 hover:text-blue-700 hover:bg-blue-50 rounded-md px-2 transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Button
            asChild
            className="mt-3 w-full bg-blue-700 hover:bg-blue-800"
          >
            <Link to="/booking" onClick={() => setMobileOpen(false)}>
              Book Appointment
            </Link>
          </Button>
        </nav>
      )}
    </header>
  );
}