import React, { useState } from 'react';
import { Shield, Search, Filter, Star, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';

export default function ClientVendors() {
  const [searchTerm, setSearchTerm] = useState('');

  const vendors = [
    { id: 'V-1001', name: 'Techsol Enterprises', tier: 'Tier 1', status: 'Approved', activeConsultants: 45, rating: 4.8 },
    { id: 'V-1002', name: 'Apex Partners', tier: 'Tier 1', status: 'Approved', activeConsultants: 32, rating: 4.7 },
    { id: 'V-1003', name: 'Vanguard IT', tier: 'Tier 2', status: 'Approved', activeConsultants: 15, rating: 4.2 },
    { id: 'V-1004', name: 'Cloud Experts', tier: 'Tier 2', status: 'Approved', activeConsultants: 8, rating: 4.0 },
    { id: 'V-1005', name: 'Innovate Solutions', tier: 'Tier 1', status: 'Approved', activeConsultants: 22, rating: 4.5 },
    { id: 'V-1006', name: 'DataWorks Solutions', tier: 'Tier 2', status: 'Review', activeConsultants: 0, rating: 0 },
    { id: 'V-1007', name: 'Secure IT', tier: 'Tier 2', status: 'Approved', activeConsultants: 5, rating: 3.9 },
    { id: 'V-1008', name: 'Global Staffing', tier: 'Tier 1', status: 'Approved', activeConsultants: 55, rating: 4.9 },
    { id: 'V-1009', name: 'Alpha Tech Group', tier: 'Tier 3', status: 'Suspended', activeConsultants: 0, rating: 2.1 },
    { id: 'V-1010', name: 'Beta Talent Corp', tier: 'Tier 2', status: 'Approved', activeConsultants: 12, rating: 4.1 },
    { id: 'V-1011', name: 'Gamma Software Lab', tier: 'Tier 2', status: 'Review', activeConsultants: 0, rating: 0 },
    { id: 'V-1012', name: 'Enterprise Systems', tier: 'Tier 1', status: 'Approved', activeConsultants: 28, rating: 4.6 }
  ];

  const filtered = vendors.filter(v => v.name.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="flex flex-col gap-5 animate-fade-in text-left">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold font-display text-gray-900 dark:text-white">Vendor Management</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Manage tier-1 and tier-2 vendor relationships, performance, and compliance.</p>
        </div>
      </div>

      <div className="bg-white dark:bg-[#0A1630] border border-gray-100 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden flex flex-col h-full">
        <div className="p-4 border-b border-gray-100 dark:border-slate-800 flex justify-between items-center bg-gray-50/50 dark:bg-slate-900/30">
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search vendors..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-white dark:bg-slate-950 border border-gray-200 dark:border-slate-700 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
          </div>
          <button className="text-xs font-bold text-gray-500 hover:text-gray-900 flex items-center gap-1">
            <Filter className="h-3 w-3" />
            Filter
          </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 dark:bg-slate-900/50 border-b border-gray-100 dark:border-slate-800 text-xs text-gray-500">
                <th className="px-5 py-3 font-bold uppercase tracking-wider">Vendor</th>
                <th className="px-5 py-3 font-bold uppercase tracking-wider">Tier</th>
                <th className="px-5 py-3 font-bold uppercase tracking-wider">Status</th>
                <th className="px-5 py-3 font-bold uppercase tracking-wider text-center">Active Consultants</th>
                <th className="px-5 py-3 font-bold uppercase tracking-wider text-center">Rating</th>
                <th className="px-5 py-3 font-bold uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-slate-800">
              {filtered.map((vendor, i) => (
                <tr key={i} className="hover:bg-gray-50 dark:hover:bg-slate-900/40 transition">
                  <td className="px-5 py-4">
                    <div className="font-bold text-sm text-gray-900 dark:text-white">{vendor.name}</div>
                    <div className="text-[10px] text-gray-400 font-mono mt-0.5">{vendor.id}</div>
                  </td>
                  <td className="px-5 py-4">
                    <span className="text-xs font-bold text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-slate-800 px-2.5 py-1 rounded-lg">
                      {vendor.tier}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    {vendor.status === 'Approved' && <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400"><CheckCircle className="h-4 w-4" /> Approved</span>}
                    {vendor.status === 'Review' && <span className="flex items-center gap-1.5 text-xs font-bold text-amber-600 dark:text-amber-400"><AlertTriangle className="h-4 w-4" /> In Review</span>}
                    {vendor.status === 'Suspended' && <span className="flex items-center gap-1.5 text-xs font-bold text-rose-600 dark:text-rose-400"><XCircle className="h-4 w-4" /> Suspended</span>}
                  </td>
                  <td className="px-5 py-4 text-center">
                    <span className="text-sm font-bold text-gray-900 dark:text-white">{vendor.activeConsultants}</span>
                  </td>
                  <td className="px-5 py-4 text-center">
                    {vendor.rating > 0 ? (
                      <div className="flex items-center justify-center gap-1 text-sm font-bold text-gray-900 dark:text-white">
                        {vendor.rating} <Star className="h-3.5 w-3.5 text-amber-500 fill-amber-500" />
                      </div>
                    ) : (
                      <span className="text-xs text-gray-400">N/A</span>
                    )}
                  </td>
                  <td className="px-5 py-4 text-right">
                    <button className="text-xs font-bold text-blue-600 hover:underline">Manage</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
