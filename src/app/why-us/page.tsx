import Navbar from '@/components/custom/navbar';
import { Award, Users, MapPin, Shield, Clock, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function WhyUsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">
              Why Choose Source1 Solutions?
            </h1>
            <p className="text-xl text-blue-100">
              15+ years of excellence in commercial property maintenance consulting
            </p>
          </div>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Award,
                title: '15+ Years Experience',
                description: 'Over a decade and a half of proven expertise in commercial property maintenance and business consulting.',
              },
              {
                icon: MapPin,
                title: 'Nationwide Coverage',
                description: 'Service providers in all 50 United States, ensuring consistent quality wherever your properties are located.',
              },
              {
                icon: Users,
                title: 'Vetted Contractors',
                description: 'All service providers are thoroughly screened, licensed, insured, and proven to deliver quality work.',
              },
              {
                icon: Shield,
                title: 'Single Point of Contact',
                description: 'Simplify your operations with one trusted partner coordinating all your property maintenance needs.',
              },
              {
                icon: Clock,
                title: '24/7 Support',
                description: 'Emergency services available around the clock to handle urgent maintenance issues promptly.',
              },
              {
                icon: TrendingUp,
                title: 'Cost Effective',
                description: 'Competitive pricing and preventive maintenance programs that save you money in the long run.',
              },
            ].map((benefit) => {
              const Icon = benefit.icon;
              return (
                <div key={benefit.title} className="bg-white border border-gray-200 rounded-xl p-8 hover:shadow-lg transition-shadow">
                  <div className="bg-blue-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                    <Icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Our Approach
            </h2>
            <p className="text-lg text-gray-600">
              We believe in building long-term partnerships through transparency, reliability, and exceptional service
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Comprehensive Solutions</h3>
                <p className="text-gray-600">
                  From top to bottom, we handle every aspect of building facilities management. Whether it's routine maintenance, emergency repairs, or preventive programs, we coordinate the right professionals for the job.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Quality Assurance</h3>
                <p className="text-gray-600">
                  Every contractor in our network undergoes rigorous vetting. We verify licenses, insurance, and track performance to ensure you receive consistently excellent service.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Scalable Services</h3>
                <p className="text-gray-600">
                  Whether you manage a single property or a nationwide portfolio, our solutions scale to meet your needs. One point of contact, unlimited locations.
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">What Sets Us Apart</h3>
              <ul className="space-y-4">
                {[
                  'Based in Las Vegas, serving nationwide',
                  'Over 15 years of industry expertise',
                  'Commercial and residential services',
                  'Preventive maintenance programs',
                  'Detailed reporting and documentation',
                  'Competitive pricing',
                  'Emergency response available',
                  'Trusted by property managers nationwide',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <div className="bg-blue-600 rounded-full p-1 mt-1">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Industries Served */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Industries We Serve
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Trusted by property owners and managers across diverse sectors
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {[
              'Office Buildings',
              'Retail Centers',
              'Industrial Facilities',
              'Healthcare Facilities',
              'Educational Institutions',
              'Hospitality',
              'Multi-Family Residential',
              'Government Buildings',
            ].map((industry) => (
              <div key={industry} className="bg-white border border-gray-200 rounded-lg p-6 text-center hover:border-blue-300 transition-colors">
                <p className="font-semibold text-gray-900">{industry}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Experience the Source1 Difference
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join hundreds of satisfied clients who trust us with their property maintenance needs
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
              Get Started Today
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
