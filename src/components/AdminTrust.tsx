import React, { useEffect, useState } from 'react';
import { ShieldCheck, Search, Filter, Fingerprint, FileText, CheckCircle, XCircle } from 'lucide-react';
import { resources } from '../api';
import { Button, IntegrationPlaceholder, useToast } from '../ui';

export default function AdminTrust() {
  const toast = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [showIdvStub, setShowIdvStub] = useState(false);
  const [records, setRecords] = useState([
    { id: 'TR-1001', entity: 'Techsol Enterprises', type: 'Company KYC', status: 'Pending Review', submitted: '2 hours ago', riskScore: 'Low' },
    { id: 'TR-1002', entity: 'Ravi Kumar', type: 'Identity Check (SSN/Visa)', status: 'Pending Review', submitted: '3 hours ago', riskScore: 'Medium' },
    { id: 'TR-1003', entity: 'Global Staffing', type: 'Company KYC', status: 'Verified', submitted: '1 day ago', riskScore: 'Low' },
    { id: 'TR-1004', entity: 'Sarah Jenkins', type: 'Identity Check (SSN/Visa)', status: 'Verified', submitted: '1 day ago', riskScore: 'Low' },
    { id: 'TR-1005', entity: 'Cloud Experts', type: 'Company KYC', status: 'Verified', submitted: '2 days ago', riskScore: 'Low' },
    { id: 'TR-1006', entity: 'Michael Chen', type: 'Identity Check (SSN/Visa)', status: 'Rejected', submitted: '2 days ago', riskScore: 'High' },
    { id: 'TR-1007', entity: 'Vanguard IT', type: 'Company KYC', status: 'Verified', submitted: '3 days ago', riskScore: 'Low' },
    { id: 'TR-1008', entity: 'Amanda Smith', type: 'Identity Check (SSN/Visa)', status: 'Verified', submitted: '4 days ago', riskScore: 'Low' },
    { id: 'TR-1009', entity: 'Innovate Solutions', type: 'Company KYC', status: 'Verified', submitted: '5 days ago', riskScore: 'Medium' },
    { id: 'TR-1010', entity: 'David Lee', type: 'Identity Check (SSN/Visa)', status: 'Verified', submitted: '6 days ago', riskScore: 'Low' }
  ]);

  useEffect(() => {
    void resources
      .adminTrust()
      .then((rows) => {
        if (!rows?.length) return;
        setRecords(
          rows.map((r: any) => ({
            id: r.id,
            entity: r.user_id || r.organization_id || 'Entity',
            type: r.kind || 'KYC',
            status: r.status,
            submitted: 'API',
            riskScore: 'Low',
          })),
        );
      })
      .catch(() => undefined);
  }, []);

  const filtered = records.filter(r => r.entity.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="flex flex-col gap-5 animate-fade-in text-left">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold font-display text-gray-900 dark:text-white">Trust & Verification</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Manage ID checks, company KYC, 2FA status, and data compliance.</p>
        </div>
        <Button
          size="sm"
          onClick={async () => {
            setShowIdvStub(true);
            try {
              const res = await resources.startIdv();
              toast.push(res.message || 'IDV session created (stub)', 'info');
            } catch {
              toast.push('IDV placeholder unavailable', 'error');
            }
          }}
        >
          Start IDV
        </Button>
      </div>
      {showIdvStub && (
        <IntegrationPlaceholder
          name="Identity verification vendor"
          description="IDV is a typed backend port. Enable IDV_ENABLED when a provider is wired; until then sessions are stubbed."
          onDismiss={() => setShowIdvStub(false)}
        />
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-2">
        <div className="bg-white dark:bg-[#0A1630] p-5 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
          <div className="h-12 w-12 rounded-full bg-blue-50 dark:bg-slate-800 text-blue-600 dark:text-blue-400 flex items-center justify-center">
            <Fingerprint className="h-6 w-6" />
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold text-gray-500">ID Verification Queue</p>
            <p className="text-2xl font-black text-gray-900 dark:text-white">14</p>
          </div>
        </div>
        <div className="bg-white dark:bg-[#0A1630] p-5 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
          <div className="h-12 w-12 rounded-full bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold text-gray-500">2FA Adoption</p>
            <p className="text-2xl font-black text-gray-900 dark:text-white">92%</p>
          </div>
        </div>
        <div className="bg-white dark:bg-[#0A1630] p-5 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
          <div className="h-12 w-12 rounded-full bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 flex items-center justify-center">
            <FileText className="h-6 w-6" />
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold text-gray-500">GDPR/CCPA Requests</p>
            <p className="text-2xl font-black text-gray-900 dark:text-white">2</p>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-[#0A1630] border border-gray-100 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden flex flex-col h-full">
        <div className="p-4 border-b border-gray-100 dark:border-slate-800 flex justify-between items-center bg-gray-50/50 dark:bg-slate-900/30">
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search verifications..." 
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
                <th className="px-5 py-3 font-bold uppercase tracking-wider">Entity</th>
                <th className="px-5 py-3 font-bold uppercase tracking-wider">Type</th>
                <th className="px-5 py-3 font-bold uppercase tracking-wider">Submitted</th>
                <th className="px-5 py-3 font-bold uppercase tracking-wider text-center">Risk</th>
                <th className="px-5 py-3 font-bold uppercase tracking-wider">Status</th>
                <th className="px-5 py-3 font-bold uppercase tracking-wider text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-slate-800">
              {filtered.map((record, i) => (
                <tr key={i} className="hover:bg-gray-50 dark:hover:bg-slate-900/40 transition">
                  <td className="px-5 py-4">
                    <div className="font-bold text-sm text-gray-900 dark:text-white">{record.entity}</div>
                    <div className="text-[10px] text-gray-400 font-mono mt-0.5">{record.id}</div>
                  </td>
                  <td className="px-5 py-4">
                    <span className="text-xs text-gray-600 dark:text-gray-300 font-medium">{record.type}</span>
                  </td>
                  <td className="px-5 py-4">
                    <span className="text-xs text-gray-500">{record.submitted}</span>
                  </td>
                  <td className="px-5 py-4 text-center">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      record.riskScore === 'Low' ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20' : 
                      record.riskScore === 'Medium' ? 'bg-amber-50 text-amber-600 dark:bg-amber-900/20' : 
                      'bg-rose-50 text-rose-600 dark:bg-rose-900/20'
                    }`}>
                      {record.riskScore}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    {record.status === 'Verified' && <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400"><CheckCircle className="h-4 w-4" /> Verified</span>}
                    {record.status === 'Pending Review' && <span className="flex items-center gap-1.5 text-xs font-bold text-blue-600 dark:text-blue-400">Pending Review</span>}
                    {record.status === 'Rejected' && <span className="flex items-center gap-1.5 text-xs font-bold text-rose-600 dark:text-rose-400"><XCircle className="h-4 w-4" /> Rejected</span>}
                  </td>
                  <td className="px-5 py-4 text-right">
                    <button className="text-xs font-bold text-blue-600 hover:underline">Review</button>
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
