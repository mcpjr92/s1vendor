'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import DashboardNav from '@/components/custom/dashboard-nav';
import { getCurrentUser } from '@/lib/auth';
import { Button } from '@/components/ui/button';
import { 
  Briefcase, 
  MapPin, 
  Calendar, 
  DollarSign,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Eye,
} from 'lucide-react';
import type { ServiceRequest, Bid } from '@/lib/types';

export default function MyRequestsPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [requests, setRequests] = useState<ServiceRequest[]>([]);
  const [selectedRequest, setSelectedRequest] = useState<ServiceRequest | null>(null);

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser) {
      router.push('/login');
    } else if (currentUser.role !== 'customer') {
      router.push('/dashboard');
    } else {
      setUser(currentUser);
      loadRequests(currentUser.id);
    }
  }, [router]);

  const loadRequests = (customerId: string) => {
    const allRequests = JSON.parse(localStorage.getItem('serviceRequests') || '[]');
    const userRequests = allRequests.filter((req: ServiceRequest) => req.customerId === customerId);
    setRequests(userRequests);
  };

  const handleApproveBid = (requestId: string, bidId: string) => {
    const allRequests = JSON.parse(localStorage.getItem('serviceRequests') || '[]');
    const updatedRequests = allRequests.map((req: ServiceRequest) => {
      if (req.id === requestId) {
        return {
          ...req,
          selectedBidId: bidId,
          status: 'awarded',
          bids: req.bids.map((bid: Bid) => ({
            ...bid,
            status: bid.id === bidId ? 'accepted' : 'rejected',
          })),
        };
      }
      return req;
    });
    
    localStorage.setItem('serviceRequests', JSON.stringify(updatedRequests));
    loadRequests(user.id);
    
    // Create notification for contractor
    const selectedBid = allRequests.find((r: ServiceRequest) => r.id === requestId)?.bids.find((b: Bid) => b.id === bidId);
    if (selectedBid) {
      const notifications = JSON.parse(localStorage.getItem('notifications') || '[]');
      notifications.push({
        id: `NOTIF-${Date.now()}`,
        userId: selectedBid.contractorId,
        type: 'bid_accepted',
        title: 'Bid Accepted!',
        message: `Your bid for "${allRequests.find((r: ServiceRequest) => r.id === requestId)?.title}" has been accepted!`,
        link: `/dashboard/my-bids`,
        read: false,
        createdAt: new Date(),
      });
      localStorage.setItem('notifications', JSON.stringify(notifications));
    }
    
    alert('Bid approved successfully! The contractor has been notified.');
    setSelectedRequest(null);
  };

  const handleRejectBid = (requestId: string, bidId: string) => {
    const allRequests = JSON.parse(localStorage.getItem('serviceRequests') || '[]');
    const updatedRequests = allRequests.map((req: ServiceRequest) => {
      if (req.id === requestId) {
        return {
          ...req,
          bids: req.bids.map((bid: Bid) => ({
            ...bid,
            status: bid.id === bidId ? 'rejected' : bid.status,
          })),
        };
      }
      return req;
    });
    
    localStorage.setItem('serviceRequests', JSON.stringify(updatedRequests));
    loadRequests(user.id);
    alert('Bid rejected.');
  };

  if (!user) return null;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'bg-blue-100 text-blue-800';
      case 'bidding': return 'bg-yellow-100 text-yellow-800';
      case 'awarded': return 'bg-green-100 text-green-800';
      case 'in-progress': return 'bg-purple-100 text-purple-800';
      case 'completed': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-100 text-red-800';
      case 'high': return 'bg-orange-100 text-orange-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <DashboardNav />
      
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">My Service Requests</h1>
            <p className="text-gray-600 mt-1">View and manage your service requests and bids</p>
          </div>

          {/* Requests List */}
          {requests.length === 0 ? (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
              <Briefcase className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No Service Requests Yet</h3>
              <p className="text-gray-600 mb-6">Start by creating your first service request</p>
              <Button 
                onClick={() => router.push('/dashboard/service-requests')}
                className="bg-blue-600 hover:bg-blue-700"
              >
                Request a Service
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {requests.map((request) => (
                <div key={request.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="flex flex-col lg:flex-row justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-xl font-bold text-gray-900">{request.title}</h3>
                            <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(request.status)}`}>
                              {request.status}
                            </span>
                            <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(request.priority)}`}>
                              {request.priority}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600">Request ID: {request.id}</p>
                        </div>
                      </div>
                      
                      <div className="space-y-2 text-sm text-gray-600 mb-4">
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

                      {/* Bids Section */}
                      <div className="border-t pt-4">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-semibold text-gray-900">
                            Bids Received ({request.bids?.length || 0})
                          </h4>
                          {request.bids?.length > 0 && request.status !== 'awarded' && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => setSelectedRequest(request)}
                            >
                              <Eye className="w-4 h-4 mr-2" />
                              View All Bids
                            </Button>
                          )}
                        </div>

                        {request.bids?.length === 0 ? (
                          <p className="text-sm text-gray-500 italic">No bids yet. Contractors will be notified.</p>
                        ) : (
                          <div className="space-y-2">
                            {request.bids.slice(0, 2).map((bid) => (
                              <div key={bid.id} className="bg-gray-50 rounded-lg p-3 text-sm">
                                <div className="flex items-center justify-between">
                                  <div>
                                    <p className="font-semibold text-gray-900">{bid.contractorCompany}</p>
                                    <p className="text-gray-600">{bid.contractorName} • Rating: {bid.contractorRating}/5</p>
                                  </div>
                                  <div className="text-right">
                                    <p className="font-bold text-blue-600">${bid.proposedAmount}</p>
                                    <p className="text-xs text-gray-500">{bid.estimatedDuration}</p>
                                  </div>
                                </div>
                              </div>
                            ))}
                            {request.bids.length > 2 && (
                              <p className="text-sm text-gray-500 text-center">
                                +{request.bids.length - 2} more bids
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Bids Modal */}
          {selectedRequest && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
              <div className="bg-white rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-auto">
                <div className="p-6 border-b border-gray-200 sticky top-0 bg-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">{selectedRequest.title}</h2>
                      <p className="text-sm text-gray-600">Review and approve bids</p>
                    </div>
                    <Button
                      variant="outline"
                      onClick={() => setSelectedRequest(null)}
                    >
                      Close
                    </Button>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  {selectedRequest.bids.map((bid) => (
                    <div key={bid.id} className="border border-gray-200 rounded-lg p-6">
                      <div className="flex flex-col lg:flex-row justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            <h3 className="text-lg font-bold text-gray-900">{bid.contractorCompany}</h3>
                            <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              bid.status === 'accepted' ? 'bg-green-100 text-green-800' :
                              bid.status === 'rejected' ? 'bg-red-100 text-red-800' :
                              'bg-yellow-100 text-yellow-800'
                            }`}>
                              {bid.status}
                            </span>
                          </div>
                          <p className="text-gray-600 mb-2">{bid.contractorName}</p>
                          <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                            <span>⭐ Rating: {bid.contractorRating}/5</span>
                            <span>• {bid.estimatedDuration}</span>
                          </div>
                          <p className="text-gray-700 mb-3">{bid.description}</p>
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Calendar className="w-4 h-4" />
                            <span>Can start: {new Date(bid.startDate).toLocaleDateString()}</span>
                          </div>
                        </div>
                        
                        <div className="flex flex-col items-end gap-3">
                          <div className="text-right">
                            <p className="text-sm text-gray-600">Proposed Amount</p>
                            <p className="text-3xl font-bold text-blue-600">${bid.proposedAmount}</p>
                          </div>
                          
                          {bid.status === 'pending' && selectedRequest.status !== 'awarded' && (
                            <div className="flex gap-2">
                              <Button
                                size="sm"
                                className="bg-green-600 hover:bg-green-700"
                                onClick={() => handleApproveBid(selectedRequest.id, bid.id)}
                              >
                                <CheckCircle className="w-4 h-4 mr-2" />
                                Approve
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                className="text-red-600 hover:bg-red-50"
                                onClick={() => handleRejectBid(selectedRequest.id, bid.id)}
                              >
                                <XCircle className="w-4 h-4 mr-2" />
                                Reject
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
