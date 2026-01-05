'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import DashboardNav from '@/components/custom/dashboard-nav';
import { getCurrentUser } from '@/lib/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, Search, Filter, Calendar, MapPin } from 'lucide-react';

export default function JobsPage() {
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

  const jobs = [
    {
      id: 'JOB-001',
      customer: 'ABC Corporation',
      property: '123 Main St, Las Vegas, NV',
      title: 'HVAC Maintenance',
      category: 'HVAC',
      status: 'in-progress',
      priority: 'high',
      assignedTo: 'Mike Contractor',
      scheduledDate: '2024-01-15',
      description: 'Annual HVAC system maintenance and inspection',
    },
    {
      id: 'JOB-002',
      customer: 'XYZ Properties',
      property: '456 Oak Ave, Henderson, NV',
      title: 'Electrical Repair',
      category: 'Electrical',
      status: 'scheduled',
      priority: 'medium',
      assignedTo: 'John Employee',
      scheduledDate: '2024-01-16',
      description: 'Fix electrical outlet issues in office building',
    },
    {
      id: 'JOB-003',
      customer: 'Smith Building',
      property: '789 Pine Rd, Las Vegas, NV',
      title: 'Plumbing Inspection',
      category: 'Plumbing',
      status: 'completed',
      priority: 'low',
      assignedTo: 'Mike Contractor',
      scheduledDate: '2024-01-14',
      description: 'Routine plumbing system inspection',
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
              <h1 className="text-3xl font-bold text-gray-900">Jobs Management</h1>
              <p className="text-gray-600 mt-1">Schedule and track all maintenance jobs</p>
            </div>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="w-5 h-5 mr-2" />
              Create New Job
            </Button>
          </div>

          {/* Filters */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input placeholder="Search jobs..." className="pl-10" />
              </div>
              <select className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="">All Statuses</option>
                <option value="scheduled">Scheduled</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
              <select className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="">All Priorities</option>
                <option value="urgent">Urgent</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
              <Button variant="outline">
                <Filter className="w-5 h-5 mr-2" />
                More Filters
              </Button>
            </div>
          </div>

          {/* Jobs List */}
          <div className="space-y-4">
            {jobs.map((job) => (
              <div key={job.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                <div className="flex flex-col lg:flex-row justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-xl font-bold text-gray-900">{job.title}</h3>
                          <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            job.status === 'completed' ? 'bg-green-100 text-green-800' :
                            job.status === 'in-progress' ? 'bg-blue-100 text-blue-800' :
                            job.status === 'scheduled' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {job.status}
                          </span>
                          <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            job.priority === 'high' ? 'bg-red-100 text-red-800' :
                            job.priority === 'medium' ? 'bg-orange-100 text-orange-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {job.priority} priority
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-1">Job ID: {job.id}</p>
                      </div>
                    </div>
                    
                    <div className="space-y-2 text-sm text-gray-600">
                      <p><span className="font-semibold">Customer:</span> {job.customer}</p>
                      <div className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                        <span>{job.property}</span>
                      </div>
                      <p><span className="font-semibold">Category:</span> {job.category}</p>
                      <p><span className="font-semibold">Assigned to:</span> {job.assignedTo}</p>
                      <p className="text-gray-700">{job.description}</p>
                    </div>
                  </div>
                  
                  <div className="flex flex-col gap-3 lg:items-end">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Calendar className="w-4 h-4" />
                      <span>{job.scheduledDate}</span>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">View Details</Button>
                      <Button size="sm" className="bg-blue-600 hover:bg-blue-700">Edit</Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
