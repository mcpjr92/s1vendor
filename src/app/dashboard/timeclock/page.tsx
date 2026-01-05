'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import DashboardNav from '@/components/custom/dashboard-nav';
import { getCurrentUser } from '@/lib/auth';
import { Button } from '@/components/ui/button';
import { Clock, LogIn, LogOut, Calendar } from 'lucide-react';

export default function TimeClockPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isClockedIn, setIsClockedIn] = useState(false);
  const [clockInTime, setClockInTime] = useState<Date | null>(null);

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser) {
      router.push('/login');
    } else {
      setUser(currentUser);
    }

    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, [router]);

  if (!user) return null;

  const handleClockIn = () => {
    setIsClockedIn(true);
    setClockInTime(new Date());
  };

  const handleClockOut = () => {
    setIsClockedIn(false);
    setClockInTime(null);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit' 
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const calculateHoursWorked = () => {
    if (!clockInTime) return '0:00:00';
    const diff = currentTime.getTime() - clockInTime.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  const recentEntries = [
    {
      date: '2024-01-15',
      clockIn: '08:00 AM',
      clockOut: '05:00 PM',
      totalHours: '9.0',
      job: 'JOB-001 - HVAC Maintenance',
    },
    {
      date: '2024-01-14',
      clockIn: '08:15 AM',
      clockOut: '04:45 PM',
      totalHours: '8.5',
      job: 'JOB-002 - Electrical Repair',
    },
    {
      date: '2024-01-13',
      clockIn: '09:00 AM',
      clockOut: '06:00 PM',
      totalHours: '9.0',
      job: 'JOB-003 - Plumbing Inspection',
    },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      <DashboardNav />
      
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Time Clock</h1>
            <p className="text-gray-600 mt-1">Track employee work hours</p>
          </div>

          {/* Clock In/Out Card */}
          <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white rounded-2xl shadow-xl p-8 mb-8">
            <div className="text-center mb-8">
              <div className="flex items-center justify-center gap-2 mb-4">
                <Calendar className="w-6 h-6" />
                <p className="text-xl">{formatDate(currentTime)}</p>
              </div>
              <div className="text-6xl font-bold mb-2">{formatTime(currentTime)}</div>
              <p className="text-blue-100">Current Time</p>
            </div>

            {isClockedIn && (
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 mb-6 text-center">
                <p className="text-blue-100 mb-2">Time Worked Today</p>
                <p className="text-4xl font-bold">{calculateHoursWorked()}</p>
                <p className="text-sm text-blue-100 mt-2">Clocked in at {clockInTime && formatTime(clockInTime)}</p>
              </div>
            )}

            <div className="flex gap-4">
              {!isClockedIn ? (
                <Button
                  onClick={handleClockIn}
                  size="lg"
                  className="flex-1 bg-white text-blue-600 hover:bg-blue-50 h-16 text-lg"
                >
                  <LogIn className="w-6 h-6 mr-2" />
                  Clock In
                </Button>
              ) : (
                <Button
                  onClick={handleClockOut}
                  size="lg"
                  className="flex-1 bg-white text-blue-600 hover:bg-blue-50 h-16 text-lg"
                >
                  <LogOut className="w-6 h-6 mr-2" />
                  Clock Out
                </Button>
              )}
            </div>

            {isClockedIn && (
              <div className="mt-4">
                <select className="w-full px-4 py-3 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-white/50">
                  <option value="" className="text-gray-900">Select Job (Optional)</option>
                  <option value="JOB-001" className="text-gray-900">JOB-001 - HVAC Maintenance</option>
                  <option value="JOB-002" className="text-gray-900">JOB-002 - Electrical Repair</option>
                  <option value="JOB-003" className="text-gray-900">JOB-003 - Plumbing Inspection</option>
                </select>
              </div>
            )}
          </div>

          {/* Recent Time Entries */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">Recent Time Entries</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Clock In
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Clock Out
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Total Hours
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Job
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {recentEntries.map((entry, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {entry.date}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        {entry.clockIn}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        {entry.clockOut}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                        {entry.totalHours} hrs
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        {entry.job}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Summary Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center gap-4">
                <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center">
                  <Clock className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">This Week</p>
                  <p className="text-2xl font-bold text-gray-900">42.5 hrs</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center gap-4">
                <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">This Month</p>
                  <p className="text-2xl font-bold text-gray-900">168 hrs</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center gap-4">
                <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center">
                  <Clock className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Average/Day</p>
                  <p className="text-2xl font-bold text-gray-900">8.5 hrs</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
