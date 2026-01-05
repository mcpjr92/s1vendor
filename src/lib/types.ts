// Types for Source1 Solutions Platform

export type UserRole = 'admin' | 'employee' | 'contractor' | 'customer';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  phone?: string;
  createdAt: Date;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  type: 'commercial' | 'residential';
  address: string;
  city: string;
  state: string;
  zip: string;
  properties: Property[];
  createdAt: Date;
}

export interface Property {
  id: string;
  customerId: string;
  name: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  type: 'commercial' | 'residential';
}

export interface Contractor {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  services: string[];
  coverageStates: string[];
  insurance: boolean;
  license: string;
  rating: number;
  createdAt: Date;
}

export interface Employee {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  hourlyRate: number;
  hireDate: Date;
}

export interface Job {
  id: string;
  customerId: string;
  customerName: string;
  propertyId: string;
  propertyAddress: string;
  title: string;
  description: string;
  category: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'scheduled' | 'in-progress' | 'completed' | 'cancelled';
  assignedTo: string;
  assignedToName: string;
  scheduledDate: Date;
  completedDate?: Date;
  estimateId?: string;
  invoiceId?: string;
  notes: string;
  createdAt: Date;
}

export interface TimeEntry {
  id: string;
  employeeId: string;
  employeeName: string;
  jobId?: string;
  clockIn: Date;
  clockOut?: Date;
  totalHours?: number;
  notes: string;
}

export interface Estimate {
  id: string;
  customerId: string;
  customerName: string;
  jobId?: string;
  title: string;
  description: string;
  items: EstimateItem[];
  subtotal: number;
  tax: number;
  total: number;
  status: 'draft' | 'sent' | 'approved' | 'rejected';
  validUntil: Date;
  createdAt: Date;
}

export interface EstimateItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Invoice {
  id: string;
  customerId: string;
  customerName: string;
  estimateId?: string;
  jobId?: string;
  invoiceNumber: string;
  items: InvoiceItem[];
  subtotal: number;
  tax: number;
  total: number;
  status: 'draft' | 'sent' | 'paid' | 'overdue';
  dueDate: Date;
  paidDate?: Date;
  createdAt: Date;
}

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Report {
  id: string;
  type: 'revenue' | 'jobs' | 'employees' | 'contractors';
  title: string;
  dateRange: {
    start: Date;
    end: Date;
  };
  data: any;
  generatedAt: Date;
}

// New types for Service Request and Bidding System

export interface ServiceRequest {
  id: string;
  customerId: string;
  customerName: string;
  title: string;
  description: string;
  category: string;
  propertyAddress: string;
  city: string;
  state: string;
  zip: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'open' | 'bidding' | 'awarded' | 'in-progress' | 'completed' | 'cancelled';
  desiredStartDate: Date;
  budget?: number;
  attachments?: string[];
  bids: Bid[];
  selectedBidId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Bid {
  id: string;
  serviceRequestId: string;
  contractorId: string;
  contractorName: string;
  contractorCompany: string;
  contractorRating: number;
  proposedAmount: number;
  estimatedDuration: string;
  description: string;
  startDate: Date;
  status: 'pending' | 'accepted' | 'rejected' | 'withdrawn';
  createdAt: Date;
  updatedAt: Date;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'new_bid' | 'bid_accepted' | 'bid_rejected' | 'service_request_update' | 'job_assigned';
  title: string;
  message: string;
  link?: string;
  read: boolean;
  createdAt: Date;
}
