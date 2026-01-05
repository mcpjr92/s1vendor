'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import DashboardNav from '@/components/custom/dashboard-nav';
import { getCurrentUser } from '@/lib/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { ClipboardList, Send } from 'lucide-react';

export default function ServiceRequestsPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    propertyAddress: '',
    city: '',
    state: '',
    zip: '',
    priority: 'medium',
    desiredStartDate: '',
    budget: '',
  });

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser) {
      router.push('/login');
    } else if (currentUser.role !== 'customer') {
      router.push('/dashboard');
    } else {
      setUser(currentUser);
    }
  }, [router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create service request
    const serviceRequest = {
      id: `SR-${Date.now()}`,
      customerId: user.id,
      customerName: user.name,
      ...formData,
      status: 'open',
      bids: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // Save to localStorage (in production, this would be an API call)
    const existingRequests = JSON.parse(localStorage.getItem('serviceRequests') || '[]');
    localStorage.setItem('serviceRequests', JSON.stringify([...existingRequests, serviceRequest]));

    alert('Service request submitted successfully! Contractors will be notified.');
    router.push('/dashboard/my-requests');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  if (!user) return null;

  const categories = [
    'HVAC',
    'Electrical',
    'Plumbing',
    'General Maintenance',
    'Roofing',
    'Painting',
    'Landscaping',
    'Cleaning',
    'Security',
    'Other',
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      <DashboardNav />
      
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <ClipboardList className="w-8 h-8 text-blue-600" />
              <h1 className="text-3xl font-bold text-gray-900">Request a Service</h1>
            </div>
            <p className="text-gray-600">Submit a service request and receive bids from qualified contractors</p>
          </div>

          {/* Form */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 max-w-3xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Title */}
              <div>
                <Label htmlFor="title">Service Title *</Label>
                <Input
                  id="title"
                  name="title"
                  placeholder="e.g., HVAC System Repair"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  className="mt-1"
                />
              </div>

              {/* Description */}
              <div>
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  name="description"
                  placeholder="Provide detailed information about the service you need..."
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="mt-1"
                />
              </div>

              {/* Category and Priority */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="category">Service Category *</Label>
                  <select
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                    className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select a category</option>
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <Label htmlFor="priority">Priority *</Label>
                  <select
                    id="priority"
                    name="priority"
                    value={formData.priority}
                    onChange={handleChange}
                    required
                    className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="urgent">Urgent</option>
                  </select>
                </div>
              </div>

              {/* Property Address */}
              <div>
                <Label htmlFor="propertyAddress">Property Address *</Label>
                <Input
                  id="propertyAddress"
                  name="propertyAddress"
                  placeholder="123 Main Street"
                  value={formData.propertyAddress}
                  onChange={handleChange}
                  required
                  className="mt-1"
                />
              </div>

              {/* City, State, ZIP */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="city">City *</Label>
                  <Input
                    id="city"
                    name="city"
                    placeholder="Las Vegas"
                    value={formData.city}
                    onChange={handleChange}
                    required
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="state">State *</Label>
                  <Input
                    id="state"
                    name="state"
                    placeholder="NV"
                    value={formData.state}
                    onChange={handleChange}
                    required
                    maxLength={2}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="zip">ZIP Code *</Label>
                  <Input
                    id="zip"
                    name="zip"
                    placeholder="89101"
                    value={formData.zip}
                    onChange={handleChange}
                    required
                    className="mt-1"
                  />
                </div>
              </div>

              {/* Desired Start Date and Budget */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="desiredStartDate">Desired Start Date *</Label>
                  <Input
                    id="desiredStartDate"
                    name="desiredStartDate"
                    type="date"
                    value={formData.desiredStartDate}
                    onChange={handleChange}
                    required
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="budget">Budget (Optional)</Label>
                  <Input
                    id="budget"
                    name="budget"
                    type="number"
                    placeholder="5000"
                    value={formData.budget}
                    onChange={handleChange}
                    className="mt-1"
                  />
                  <p className="text-xs text-gray-500 mt-1">Leave blank if unsure</p>
                </div>
              </div>

              {/* Submit Button */}
              <div className="flex gap-4 pt-4">
                <Button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 flex-1"
                >
                  <Send className="w-5 h-5 mr-2" />
                  Submit Service Request
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.push('/dashboard')}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
