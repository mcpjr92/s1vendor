'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import DashboardNav from '@/components/custom/dashboard-nav';
import { getCurrentUser } from '@/lib/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { 
  Briefcase, 
  MapPin, 
  Calendar, 
  DollarSign,
  Send,
  AlertCircle,
} from 'lucide-react';
import type { ServiceRequest, Bid } from '@/lib/types';

export default function AvailableJobsPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [requests, setRequests] = useState<ServiceRequest[]>([]);
  const [selectedRequest, setSelectedRequest] = useState<ServiceRequest | null>(null);
  const [bidForm, setBidForm] = useState({
    proposedAmount: '',
    estimatedDuration: '',
    description: '',
    startDate: '',
  });

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser) {
      router.push('/login');
    } else if (currentUser.role !== 'contractor') {
      router.push('/dashboard');
    } else {
      setUser(currentUser);
      loadAvailableRequests();
    }
  }, [router]);

  const loadAvailableRequests = () => {
    const allRequests = JSON.parse(localStorage.getItem('serviceRequests') || '[]');
    const availableRequests = allRequests.filter((req: ServiceRequest) => 
      req.status === 'open' || req.status === 'bidding'
    );
    setRequests(availableRequests);
  };

  const handleSubmitBid = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedRequest) return;

    const newBid: Bid = {
      id: `BID-${Date.now()}`,
      serviceRequestId: selectedRequest.id,
      contractorId: user.id,
      contractorName: user.name,
      contractorCompany: user.company || 'Independent Contractor',
      contractorRating: 4.5, // In production, this would come from user profile
      proposedAmount: parseFloat(bidForm.proposedAmount),
      estimatedDuration: bidForm.estimatedDuration,
      description: bidForm.description,
      startDate: new Date(bidForm.startDate),
      status: 'pending',
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // Update service request with new bid
    const allRequests = JSON.parse(localStorage.getItem('serviceRequests') || '[]');
    const updatedRequests = allRequests.map((req: ServiceRequest) => {
      if (req.id === selectedRequest.id) {
        return {
          ...req,
          status: 'bidding',
          bids: [...(req.bids || []), newBid],
        };
      }
      return req;
    });

    localStorage.setItem('serviceRequests', JSON.stringify(updatedRequests));

    // Create notification for customer
    const notifications = JSON.parse(localStorage.getItem('notifications') || '[]');
    notifications.push({
      id: `NOTIF-${Date.now()}`,
      userId: selectedRequest.customerId,
      type: 'new_bid',
      title: 'New Bid Received',
      message: `${user.company || user.name} submitted a bid for "${selectedRequest.title}"`,
      link: '/dashboard/my-requests',
      read: false,
      createdAt: new Date(),
    });
    localStorage.setItem('notifications', JSON.stringify(notifications));

    alert('Bid submitted successfully! The customer will be notified.');
    setSelectedRequest(null);
    setBidForm({
      proposedAmount: '',
      estimatedDuration: '',
      description: '',
      startDate: '',
    });
    loadAvailableRequests();
  };

  const handleBidFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setBidForm({
      ...bidForm,
      [e.target.name]: e.target.value,
    });
  };

  if (!user) return null;

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-100 text-red-800';
      case 'high': return 'bg-orange-100 text-orange-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const hasUserBid = (request: ServiceRequest) => {
    return request.bids?.some((bid: Bid) => bid.contractorId === user.id);
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <DashboardNav />
      
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Available Jobs</h1>
            <p className="text-gray-600 mt-1">Browse and bid on service requests</p>
          </div>

          {/* Jobs List */}
          {requests.length === 0 ? (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
              <Briefcase className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No Available Jobs</h3>
              <p className="text-gray-600">Check back later for new service requests</p>
            </div>
          ) : (
            <div className="space-y-4">
              {requests.map((request) => {
                const userHasBid = hasUserBid(request);
                return (
                  <div key={request.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <div className="flex flex-col lg:flex-row justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="text-xl font-bold text-gray-900">{request.title}</h3>
                              <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(request.priority)}`}>
                                {request.priority}
                              </span>
                              {userHasBid && (
                                <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                  You bid on this
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-gray-600">Request ID: {request.id}</p>
                          </div>
                        </div>
                        
                        <div className="space-y-2 text-sm text-gray-600 mb-4">
                          <p><span className="font-semibold">Customer:</span> {request.customerName}</p>
                          <p><span className="font-semibold">Category:</span> {request.category}</p>
                          <div className="flex items-start gap-2">
                            <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                            <span>{request.propertyAddress}, {request.city}, {request.state} {request.zip}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            <span>Desired Start: {new Date(request.desiredStartDate).toLocaleDateString()}</span>
                          </div>
                          {request.budget && (
                            <div className="flex items-center gap-2">
                              <DollarSign className="w-4 h-4" />
                              <span>Budget: ${request.budget}</span>
                            </div>
                          )}
                          <p className="text-gray-700 mt-2">{request.description}</p>
                        </div>

                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <AlertCircle className="w-4 h-4" />
                          <span>{request.bids?.length || 0} bids received</span>
                        </div>
                      </div>
                      
                      <div className="flex flex-col gap-3 lg:items-end">
                        <p className="text-sm text-gray-500">
                          Posted {new Date(request.createdAt).toLocaleDateString()}
                        </p>
                        {!userHasBid ? (
                          <Button
                            className="bg-blue-600 hover:bg-blue-700"
                            onClick={() => setSelectedRequest(request)}
                          >
                            <Send className="w-4 h-4 mr-2" />
                            Submit Bid
                          </Button>
                        ) : (
                          <Button variant="outline" disabled>
                            Bid Submitted
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Bid Modal */}
          {selectedRequest && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
              <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-auto">
                <div className="p-6 border-b border-gray-200">
                  <h2 className="text-2xl font-bold text-gray-900">Submit Your Bid</h2>
                  <p className="text-sm text-gray-600 mt-1">{selectedRequest.title}</p>
                </div>

                <form onSubmit={handleSubmitBid} className="p-6 space-y-6">
                  {/* Service Details Summary */}
                  <div className="bg-gray-50 rounded-lg p-4 space-y-2 text-sm">
                    <p><span className="font-semibold">Customer:</span> {selectedRequest.customerName}</p>
                    <p><span className="font-semibold">Location:</span> {selectedRequest.city}, {selectedRequest.state}</p>
                    <p><span className="font-semibold">Desired Start:</span> {new Date(selectedRequest.desiredStartDate).toLocaleDateString()}</p>
                    {selectedRequest.budget && (
                      <p><span className="font-semibold">Customer Budget:</span> ${selectedRequest.budget}</p>
                    )}
                  </div>

                  {/* Proposed Amount */}
                  <div>
                    <Label htmlFor="proposedAmount">Your Proposed Amount *</Label>
                    <div className="relative mt-1">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                      <Input
                        id="proposedAmount"
                        name="proposedAmount"
                        type="number"
                        placeholder="5000"
                        value={bidForm.proposedAmount}
                        onChange={handleBidFormChange}
                        required
                        className="pl-7"
                      />
                    </div>
                  </div>

                  {/* Estimated Duration */}
                  <div>
                    <Label htmlFor="estimatedDuration">Estimated Duration *</Label>
                    <Input
                      id="estimatedDuration"
                      name="estimatedDuration"
                      placeholder="e.g., 2-3 days, 1 week"
                      value={bidForm.estimatedDuration}
                      onChange={handleBidFormChange}
                      required
                      className="mt-1"
                    />
                  </div>

                  {/* Start Date */}
                  <div>
                    <Label htmlFor="startDate">When Can You Start? *</Label>
                    <Input
                      id="startDate"
                      name="startDate"
                      type="date"
                      value={bidForm.startDate}
                      onChange={handleBidFormChange}
                      required
                      className="mt-1"
                    />
                  </div>

                  {/* Description */}
                  <div>
                    <Label htmlFor="description">Bid Description *</Label>
                    <Textarea
                      id="description"
                      name="description"
                      placeholder="Describe your approach, experience, and what's included in your bid..."
                      value={bidForm.description}
                      onChange={handleBidFormChange}
                      required
                      rows={5}
                      className="mt-1"
                    />
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-4 pt-4">
                    <Button
                      type="submit"
                      className="bg-blue-600 hover:bg-blue-700 flex-1"
                    >
                      <Send className="w-5 h-5 mr-2" />
                      Submit Bid
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        setSelectedRequest(null);
                        setBidForm({
                          proposedAmount: '',
                          estimatedDuration: '',
                          description: '',
                          startDate: '',
                        });
                      }}
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
