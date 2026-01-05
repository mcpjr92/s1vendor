'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import DashboardNav from '@/components/custom/dashboard-nav';
import { getCurrentUser } from '@/lib/auth';
import { Button } from '@/components/ui/button';
import { 
  Gavel,
  Calendar,
  DollarSign,
  CheckCircle,
  XCircle,
  Clock,
  MapPin,
} from 'lucide-react';
import type { ServiceRequest, Bid } from '@/lib/types';

export default function MyBidsPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [myBids, setMyBids] = useState<Array<Bid & { serviceRequest: ServiceRequest }>>([]);

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser) {
      router.push('/login');
    } else if (currentUser.role !== 'contractor') {
      router.push('/dashboard');
    } else {
      setUser(currentUser);
      loadMyBids(currentUser.id);
    }
  }, [router]);

  const loadMyBids = (contractorId: string) => {
    const allRequests = JSON.parse(localStorage.getItem('serviceRequests') || '[]');
    const bidsWithRequests: Array<Bid & { serviceRequest: ServiceRequest }> = [];

    allRequests.forEach((request: ServiceRequest) => {
      request.bids?.forEach((bid: Bid) => {
        if (bid.contractorId === contractorId) {
          bidsWithRequests.push({
            ...bid,
            serviceRequest: request,
          });
        }
      });
    });

    // Sort by date, newest first
    bidsWithRequests.sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    setMyBids(bidsWithRequests);
  };

  if (!user) return null;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'accepted': return 'bg-green-100 text-green-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'withdrawn': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'accepted': return <CheckCircle className="w-4 h-4" />;
      case 'rejected': return <XCircle className="w-4 h-4" />;
      case 'pending': return <Clock className="w-4 h-4" />;
      default: return null;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <DashboardNav />
      
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">My Bids</h1>
            <p className="text-gray-600 mt-1">Track the status of your submitted bids</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-8">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <p className="text-sm text-gray-600 mb-1">Total Bids</p>
              <p className="text-2xl font-bold text-gray-900">{myBids.length}</p>
            </div>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <p className="text-sm text-gray-600 mb-1">Pending</p>
              <p className="text-2xl font-bold text-yellow-600">
                {myBids.filter(b => b.status === 'pending').length}
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <p className="text-sm text-gray-600 mb-1">Accepted</p>
              <p className="text-2xl font-bold text-green-600">
                {myBids.filter(b => b.status === 'accepted').length}
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <p className="text-sm text-gray-600 mb-1">Rejected</p>
              <p className="text-2xl font-bold text-red-600">
                {myBids.filter(b => b.status === 'rejected').length}
              </p>
            </div>
          </div>

          {/* Bids List */}
          {myBids.length === 0 ? (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
              <Gavel className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No Bids Yet</h3>
              <p className="text-gray-600 mb-6">Start bidding on available jobs to grow your business</p>
              <Button 
                onClick={() => router.push('/dashboard/available-jobs')}
                className="bg-blue-600 hover:bg-blue-700"
              >
                Browse Available Jobs
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {myBids.map((bidData) => (
                <div key={bidData.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="flex flex-col lg:flex-row justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-xl font-bold text-gray-900">
                              {bidData.serviceRequest.title}
                            </h3>
                            <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(bidData.status)}`}>
                              {getStatusIcon(bidData.status)}
                              {bidData.status}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600">Bid ID: {bidData.id}</p>
                        </div>
                      </div>
                      
                      <div className="space-y-2 text-sm text-gray-600 mb-4">
                        <p><span className="font-semibold">Customer:</span> {bidData.serviceRequest.customerName}</p>
                        <p><span className="font-semibold">Category:</span> {bidData.serviceRequest.category}</p>
                        <div className="flex items-start gap-2">
                          <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                          <span>
                            {bidData.serviceRequest.propertyAddress}, {bidData.serviceRequest.city}, {bidData.serviceRequest.state}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          <span>Your Start Date: {new Date(bidData.startDate).toLocaleDateString()}</span>
                        </div>
                        <p className="text-gray-700 mt-2">{bidData.description}</p>
                      </div>

                      {bidData.status === 'accepted' && (
                        <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-sm text-green-800">
                          <CheckCircle className="w-4 h-4 inline mr-2" />
                          Congratulations! Your bid was accepted. The customer will contact you soon.
                        </div>
                      )}

                      {bidData.status === 'rejected' && (
                        <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-sm text-red-800">
                          <XCircle className="w-4 h-4 inline mr-2" />
                          This bid was not selected. Keep bidding on other opportunities!
                        </div>
                      )}
                    </div>
                    
                    <div className="flex flex-col gap-3 lg:items-end">
                      <div className="text-right">
                        <p className="text-sm text-gray-600">Your Bid Amount</p>
                        <p className="text-3xl font-bold text-blue-600">${bidData.proposedAmount}</p>
                        <p className="text-xs text-gray-500 mt-1">{bidData.estimatedDuration}</p>
                      </div>
                      
                      <div className="text-right text-sm text-gray-500">
                        <p>Submitted on</p>
                        <p>{new Date(bidData.createdAt).toLocaleDateString()}</p>
                      </div>

                      {bidData.status === 'pending' && (
                        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-2 text-xs text-yellow-800">
                          <Clock className="w-3 h-3 inline mr-1" />
                          Awaiting customer decision
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Competing Bids Info */}
                  {bidData.status === 'pending' && (
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <p className="text-sm text-gray-600">
                        <span className="font-semibold">Competition:</span> {bidData.serviceRequest.bids?.length || 0} total bids on this job
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
