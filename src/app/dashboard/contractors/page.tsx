'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import DashboardNav from '@/components/custom/dashboard-nav';
import { getCurrentUser } from '@/lib/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, Search, UserCog, Mail, Phone, Star, MapPin } from 'lucide-react';

export default function ContractorsPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser) {
      router.push('/login');
    } else {
      setUser(currentUser);
    }
  }, [router]);

  if (!user) return null;

  const contractors = [
    {
      id: 'CONT-001',
      name: 'Mike Johnson',
      company: 'Johnson HVAC Services',
      email: 'mike@johnsonhvac.com',
      phone: '702-555-1001',
      services: ['HVAC', 'Refrigeration'],
      coverageStates: ['NV', 'CA', 'AZ'],
      rating: 4.8,
      completedJobs: 156,
      insurance: true,
      license: 'NV-HVAC-12345',
    },
    {
      id: 'CONT-002',
      name: 'Sarah Williams',
      company: 'Elite Electrical Solutions',
      email: 'sarah@eliteelectrical.com',
      phone: '702-555-1002',
      services: ['Electrical', 'Security Systems'],
      coverageStates: ['NV', 'UT'],
      rating: 4.9,
      completedJobs: 203,
      insurance: true,
      license: 'NV-ELEC-67890',
    },
    {
      id: 'CONT-003',
      name: 'Robert Martinez',
      company: 'Martinez Plumbing Co.',
      email: 'robert@martinezplumbing.com',
      phone: '702-555-1003',
      services: ['Plumbing', 'Water Heaters'],
      coverageStates: ['NV', 'CA'],
      rating: 4.7,
      completedJobs: 189,
      insurance: true,
      license: 'NV-PLMB-54321',
    },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      <DashboardNav />
      
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Contractor Management</h1>
              <p className="text-gray-600 mt-1">Manage your network of service providers</p>
            </div>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="w-5 h-5 mr-2" />
              Add New Contractor
            </Button>
          </div>

          {/* Search */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="relative sm:col-span-2">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input placeholder="Search contractors..." className="pl-10" />
              </div>
              <select className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="">All Services</option>
                <option value="hvac">HVAC</option>
                <option value="electrical">Electrical</option>
                <option value="plumbing">Plumbing</option>
                <option value="general">General Maintenance</option>
              </select>
            </div>
          </div>

          {/* Contractors Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {contractors.map((contractor) => (
              <div key={contractor.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-4">
                    <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                      <UserCog className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-1">{contractor.name}</h3>
                      <p className="text-sm text-gray-600">{contractor.company}</p>
                      <div className="flex items-center gap-1 mt-2">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-semibold text-gray-900">{contractor.rating}</span>
                        <span className="text-sm text-gray-600">({contractor.completedJobs} jobs)</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Mail className="w-4 h-4 flex-shrink-0" />
                    <a href={`mailto:${contractor.email}`} className="hover:text-blue-600">
                      {contractor.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Phone className="w-4 h-4 flex-shrink-0" />
                    <a href={`tel:${contractor.phone}`} className="hover:text-blue-600">
                      {contractor.phone}
                    </a>
                  </div>
                  <div className="flex items-start gap-2 text-sm text-gray-600">
                    <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                    <span>Coverage: {contractor.coverageStates.join(', ')}</span>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-sm font-semibold text-gray-900 mb-2">Services:</p>
                  <div className="flex flex-wrap gap-2">
                    {contractor.services.map((service) => (
                      <span key={service} className="px-2.5 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
                        {service}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-4 py-3 border-t border-gray-200 mb-4">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${contractor.insurance ? 'bg-green-500' : 'bg-red-500'}`} />
                    <span className="text-sm text-gray-600">Insurance</span>
                  </div>
                  <div className="text-sm text-gray-600">
                    License: <span className="font-medium">{contractor.license}</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1">View Profile</Button>
                  <Button size="sm" className="flex-1 bg-blue-600 hover:bg-blue-700">Assign Job</Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
