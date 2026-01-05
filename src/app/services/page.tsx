import Navbar from '@/components/custom/navbar';
import { Building2, Wrench, Shield, Clock, CheckCircle, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function ServicesPage() {
  const services = [
    {
      icon: Wrench,
      title: 'Facility Repairs',
      description: 'Comprehensive repair services for all building systems including electrical, plumbing, HVAC, and structural repairs.',
      features: ['Emergency repairs', '24/7 availability', 'Licensed contractors', 'Quality guaranteed'],
    },
    {
      icon: Shield,
      title: 'Preventive Maintenance',
      description: 'Scheduled maintenance programs to prevent costly breakdowns and extend the life of your building systems.',
      features: ['Custom schedules', 'Detailed reports', 'Cost savings', 'Extended equipment life'],
    },
    {
      icon: Clock,
      title: 'Property Inspections',
      description: 'Thorough property inspections to identify potential issues before they become major problems.',
      features: ['Comprehensive reports', 'Photo documentation', 'Priority recommendations', 'Compliance checks'],
    },
    {
      icon: Zap,
      title: 'HVAC Services',
      description: 'Complete heating, ventilation, and air conditioning services for optimal comfort and efficiency.',
      features: ['Installation', 'Maintenance', 'Repairs', 'Energy audits'],
    },
    {
      icon: Building2,
      title: 'Electrical Services',
      description: 'Professional electrical services from routine maintenance to complex installations and upgrades.',
      features: ['Code compliance', 'Safety inspections', 'Upgrades', 'Emergency service'],
    },
    {
      icon: Wrench,
      title: 'Plumbing Services',
      description: 'Full-service plumbing solutions for commercial and residential properties nationwide.',
      features: ['Leak detection', 'Pipe repairs', 'Installations', 'Water heaters'],
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">
              Comprehensive Property Maintenance Services
            </h1>
            <p className="text-xl text-blue-100">
              From routine maintenance to emergency repairs, we coordinate expert service providers across all 50 states
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <div key={service.title} className="bg-white border border-gray-200 rounded-xl p-8 hover:shadow-lg transition-shadow">
                  <div className="bg-blue-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                    <Icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                  <p className="text-gray-600 mb-6">{service.description}</p>
                  <ul className="space-y-3">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-gray-700">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Additional Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We coordinate a wide range of specialized services to meet all your property needs
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              'General Maintenance',
              'Landscaping',
              'Snow Removal',
              'Janitorial Services',
              'Painting',
              'Roofing',
              'Flooring',
              'Carpentry',
              'Locksmith Services',
              'Fire Safety Systems',
              'Security Systems',
              'Pest Control',
            ].map((service) => (
              <div key={service} className="bg-white p-4 rounded-lg border border-gray-200 text-center hover:border-blue-300 transition-colors">
                <p className="font-medium text-gray-900">{service}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Simple, efficient process to get your property maintenance needs handled
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '1', title: 'Contact Us', description: 'Reach out via phone, email, or our contact form' },
              { step: '2', title: 'Assessment', description: 'We evaluate your needs and provide a detailed estimate' },
              { step: '3', title: 'Coordination', description: 'We connect you with qualified service providers' },
              { step: '4', title: 'Completion', description: 'Work is completed to your satisfaction' },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="bg-blue-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Contact us today for a free consultation and estimate
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
              Request Service
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
