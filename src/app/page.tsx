import Link from 'next/link';
import { Building2, CheckCircle, MapPin, Phone, Mail, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Navbar from '@/components/custom/navbar';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Nationwide Commercial Property Maintenance Solutions
            </h1>
            <p className="text-xl sm:text-2xl text-blue-100 mb-8">
              From top to bottom, we connect you with trusted service providers across all 50 states
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 w-full sm:w-auto">
                  Request Service
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="/services">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-blue-700 w-full sm:w-auto">
                  View Services
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">15+</div>
              <div className="text-gray-600">Years of Experience</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">50</div>
              <div className="text-gray-600">States Covered</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">24/7</div>
              <div className="text-gray-600">Support Available</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                Your Single Point of Contact for Property Maintenance
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Source1 Solutions is a leading business consulting firm specializing in commercial property maintenance. Based in Las Vegas, NV, we coordinate trusted service providers nationwide to handle all your facility needs.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                With over 15 years of industry experience, we provide comprehensive solutions for building facilities repairs, preventive maintenance programs, and property inspections.
              </p>
              <Link href="/why-us">
                <Button className="bg-blue-600 hover:bg-blue-700">
                  Learn More About Us
                </Button>
              </Link>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Commercial & Residential</h3>
                    <p className="text-gray-600">Serving both commercial properties and residential clients</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Nationwide Network</h3>
                    <p className="text-gray-600">Vetted contractors in all 50 United States</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Full-Service Solutions</h3>
                    <p className="text-gray-600">From repairs to preventive maintenance and inspections</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Experienced Team</h3>
                    <p className="text-gray-600">15+ years of property maintenance expertise</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Comprehensive Property Maintenance Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We coordinate all aspects of building facilities management, from routine maintenance to emergency repairs
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              'Facility Repairs',
              'Preventive Maintenance',
              'Property Inspections',
              'HVAC Services',
              'Electrical Work',
              'Plumbing Services',
              'General Maintenance',
              'Emergency Services',
            ].map((service) => (
              <div key={service} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <Building2 className="w-8 h-8 text-blue-600 mb-3" />
                <h3 className="font-semibold text-gray-900">{service}</h3>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/services">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                View All Services
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Contact us today to discuss your property maintenance needs and discover how we can help
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <div className="flex items-center gap-2">
              <Phone className="w-5 h-5" />
              <a href="tel:7029540083" className="text-lg font-semibold hover:underline">
                702-954-0083
              </a>
            </div>
            <div className="hidden sm:block text-blue-300">|</div>
            <div className="flex items-center gap-2">
              <Mail className="w-5 h-5" />
              <a href="mailto:contact@source1.pro" className="text-lg font-semibold hover:underline">
                contact@source1.pro
              </a>
            </div>
          </div>
          <div className="mt-8">
            <Link href="/contact">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                Contact Us Today
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2 text-xl font-bold mb-4">
                <Building2 className="w-8 h-8 text-blue-400" />
                <span>Source1 Solutions</span>
              </div>
              <p className="text-gray-400">
                Nationwide commercial property maintenance consulting services
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Contact</h3>
              <div className="space-y-2 text-gray-400">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>Las Vegas, NV</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <a href="tel:7029540083" className="hover:text-white">702-954-0083</a>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <a href="mailto:contact@source1.pro" className="hover:text-white">contact@source1.pro</a>
                </div>
              </div>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <div className="space-y-2 text-gray-400">
                <Link href="/services" className="block hover:text-white">Services</Link>
                <Link href="/why-us" className="block hover:text-white">Why Us</Link>
                <Link href="/contact" className="block hover:text-white">Contact</Link>
                <Link href="/login" className="block hover:text-white">Portal Login</Link>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} Source1 Solutions. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
