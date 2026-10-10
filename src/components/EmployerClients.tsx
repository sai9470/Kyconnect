import { useState, FormEvent } from 'react';
import { 
  Building2, 
  Search, 
  Filter, 
  Plus, 
  Check, 
  X, 
  Mail, 
  Phone, 
  Calendar, 
  FileText, 
  DollarSign, 
  Users, 
  Briefcase, 
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  Edit2
} from 'lucide-react';
import { ClientAccount } from '../types';

interface EmployerClientsProps {
  clients: ClientAccount[];
  onAddClient: (newClient: ClientAccount) => void;
  onUpdateClient: (updatedClient: ClientAccount) => void;
}

export default function EmployerClients({
  clients,
  onAddClient,
  onUpdateClient
}: EmployerClientsProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingClient, setEditingClient] = useState<ClientAccount | null>(null);
  const [toastNotice, setToastNotice] = useState<string | null>(null);

  // Form state for add/edit client
  const [formName, setFormName] = useState('');
  const [formType, setFormType] = useState<ClientAccount['type']>('Direct End Client');
  const [formAccountAdmin, setFormAccountAdmin] = useState('Surendra Kumar (Account Admin)');
  const [formStatus, setFormStatus] = useState<ClientAccount['status']>('Active MSA');
  const [formPaymentTerms, setFormPaymentTerms] = useState('Net 30');
  const [formPocName, setFormPocName] = useState('');
  const [formPocEmail, setFormPocEmail] = useState('');
  const [formPocPhone, setFormPocPhone] = useState('');
  const [formPocRole, setFormPocRole] = useState('Vendor Management Lead');
  const [formContractExpiry, setFormContractExpiry] = useState('Dec 31, 2027');
  const [formNotes, setFormNotes] = useState('');

  const showToast = (msg: string) => {
    setToastNotice(msg);
    setTimeout(() => setToastNotice(null), 3500);
  };

  const handleOpenAdd = () => {
    setEditingClient(null);
    setFormName('');
    setFormType('Direct End Client');
    setFormAccountAdmin('Surendra Kumar (Account Admin)');
    setFormStatus('Active MSA');
    setFormPaymentTerms('Net 30');
    setFormPocName('');
    setFormPocEmail('');
    setFormPocPhone('');
    setFormPocRole('Talent Acquisition Lead');
    setFormContractExpiry('Dec 31, 2027');
    setFormNotes('');
    setIsAddModalOpen(true);
  };

  const handleOpenEdit = (client: ClientAccount) => {
    setEditingClient(client);
    setFormName(client.companyName);
    setFormType(client.type);
    setFormAccountAdmin(client.accountAdmin);
    setFormStatus(client.status);
    setFormPaymentTerms(client.paymentTerms);
    setFormPocName(client.primaryContact.name);
    setFormPocEmail(client.primaryContact.email);
    setFormPocPhone(client.primaryContact.phone);
    setFormPocRole(client.primaryContact.role);
    setFormContractExpiry(client.contractExpiry);
    setFormNotes(client.notes || '');
    setIsAddModalOpen(true);
  };

  const handleSaveClient = (e: FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) return;

    if (editingClient) {
      const updated: ClientAccount = {
        ...editingClient,
        companyName: formName.trim(),
        type: formType,
        accountAdmin: formAccountAdmin,
        status: formStatus,
        paymentTerms: formPaymentTerms,
        contractExpiry: formContractExpiry,
        primaryContact: {
          name: formPocName.trim() || 'Key POC',
          email: formPocEmail.trim() || 'poc@client.com',
          phone: formPocPhone.trim() || '(555) 000-0000',
          role: formPocRole.trim()
        },
        notes: formNotes
      };
      onUpdateClient(updated);
      showToast(`Updated account details for ${formName}.`);
    } else {
      const initials = formName.split(' ').map(w => w[0]).join('').substring(0, 4).toUpperCase();
      const newClient: ClientAccount = {
        id: `CLI-${Math.floor(100 + Math.random() * 900)}`,
        companyName: formName.trim(),
        logoText: initials || 'CORP',
        logoBg: 'bg-[#2445A6] text-white',
        type: formType,
        accountAdmin: formAccountAdmin,
        status: formStatus,
        activeRequisitionsCount: 0,
        activeBenchPlacementsCount: 0,
        paymentTerms: formPaymentTerms,
        contractExpiry: formContractExpiry,
        primaryContact: {
          name: formPocName.trim() || 'Vendor Lead',
          email: formPocEmail.trim() || 'poc@client.com',
          phone: formPocPhone.trim() || '(555) 123-4567',
          role: formPocRole.trim()
        },
        notes: formNotes
      };
      onAddClient(newClient);
      showToast(`Added ${formName} to Client Accounts directory.`);
    }

    setIsAddModalOpen(false);
  };

  const filteredClients = clients.filter(c => {
    const matchesType = typeFilter === 'All' || c.type === typeFilter;
    const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
    const matchesSearch = 
      c.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.accountAdmin.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.primaryContact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.primaryContact.email.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesType && matchesStatus && matchesSearch;
  });

  const totalRequisitions = clients.reduce((acc, c) => acc + c.activeRequisitionsCount, 0);
  const totalPlacements = clients.reduce((acc, c) => acc + c.activeBenchPlacementsCount, 0);

  return (
    <div className="w-full flex flex-col gap-5 animate-fade-in text-left" id="account-admin-clients-root">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold font-sans tracking-tight text-slate-900 dark:text-white">
              Client Accounts & Partner Companies
            </h2>
            <span className="text-[10px] bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 font-bold px-2 py-0.5 rounded-md border border-emerald-200 dark:border-emerald-800 font-mono">
              ACCOUNT ADMIN DIRECTORY
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-sans">
            Direct list of corporate clients, MSP programs, and partner companies that this company is actively doing business with.
          </p>
        </div>

        <button 
          onClick={handleOpenAdd}
          className="flex items-center gap-1.5 bg-[#2445A6] hover:bg-[#1C388C] text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-xs transition cursor-pointer self-start sm:self-auto"
        >
          <Plus className="h-4 w-4" />
          Add Client / Company
        </button>
      </div>

      {/* Toast Notice */}
      {toastNotice && (
        <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs px-4 py-2.5 rounded-xl flex items-center justify-between animate-fade-in font-medium">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>{toastNotice}</span>
          </div>
          <button onClick={() => setToastNotice(null)} className="text-emerald-600 hover:text-emerald-900 text-[11px] font-bold">Dismiss</button>
        </div>
      )}

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-white dark:bg-[#0A1630] p-3.5 rounded-xl border border-slate-200 dark:border-[#1A2C4E] shadow-2xs">
          <span className="text-[10px] font-mono font-bold uppercase text-slate-400 dark:text-[#64748B] block mb-1">
            Active Accounts
          </span>
          <div className="flex items-center justify-between">
            <span className="text-xl font-bold text-slate-900 dark:text-white font-mono">
              {clients.length}
            </span>
            <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-1.5 py-0.5 rounded">
              MSAs On File
            </span>
          </div>
        </div>

        <div className="bg-white dark:bg-[#0A1630] p-3.5 rounded-xl border border-blue-200 dark:border-blue-900/40 shadow-2xs">
          <span className="text-[10px] font-mono font-bold uppercase text-blue-600 dark:text-blue-400 block mb-1">
            Open Requisitions
          </span>
          <div className="flex items-center justify-between">
            <span className="text-xl font-bold text-blue-600 dark:text-blue-400 font-mono">
              {totalRequisitions}
            </span>
            <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 px-1.5 py-0.5 rounded">
              Active Reqs
            </span>
          </div>
        </div>

        <div className="bg-white dark:bg-[#0A1630] p-3.5 rounded-xl border border-emerald-200 dark:border-emerald-900/40 shadow-2xs">
          <span className="text-[10px] font-mono font-bold uppercase text-emerald-600 dark:text-emerald-400 block mb-1">
            Bench Placements
          </span>
          <div className="flex items-center justify-between">
            <span className="text-xl font-bold text-emerald-600 dark:text-emerald-400 font-mono">
              {totalPlacements}
            </span>
            <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-1.5 py-0.5 rounded">
              Billing Now
            </span>
          </div>
        </div>

        <div className="bg-white dark:bg-[#0A1630] p-3.5 rounded-xl border border-purple-200 dark:border-purple-900/40 shadow-2xs">
          <span className="text-[10px] font-mono font-bold uppercase text-purple-600 dark:text-purple-400 block mb-1">
            Account Managers
          </span>
          <div className="flex items-center justify-between">
            <span className="text-xl font-bold text-purple-600 dark:text-purple-400 font-mono">
              {new Set(clients.map(c => c.accountAdmin)).size}
            </span>
            <span className="text-[10px] font-bold text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/40 px-1.5 py-0.5 rounded">
              Assigned Admins
            </span>
          </div>
        </div>
      </div>

      {/* Main Filter & Clients List */}
      <div className="bg-white dark:bg-[#0A1630] border border-slate-200 dark:border-[#1A2C4E] rounded-2xl shadow-xs p-4 flex flex-col gap-4">
        {/* Search & Filters */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="relative flex-1">
            <Search className="h-3.5 w-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text"
              placeholder="Search by company name, Account Admin, contact person..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 dark:bg-[#070B19] border border-slate-200 dark:border-[#1A2C4E] rounded-lg text-slate-900 dark:text-white focus:outline-hidden focus:border-[#2445A6] dark:focus:border-[#1DCBF2]"
            />
          </div>

          <div className="flex items-center gap-2">
            <select 
              value={typeFilter}
              onChange={e => setTypeFilter(e.target.value)}
              className="text-xs px-2.5 py-1.5 bg-slate-50 dark:bg-[#070B19] border border-slate-200 dark:border-[#1A2C4E] rounded-lg text-slate-700 dark:text-slate-300 focus:outline-hidden"
            >
              <option value="All">All Types</option>
              <option value="Direct End Client">Direct End Client</option>
              <option value="MSP Partner">MSP Partner</option>
              <option value="Tier-1 Vendor">Tier-1 Vendor</option>
              <option value="Implementation Partner">Implementation Partner</option>
            </select>

            <select 
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              className="text-xs px-2.5 py-1.5 bg-slate-50 dark:bg-[#070B19] border border-slate-200 dark:border-[#1A2C4E] rounded-lg text-slate-700 dark:text-slate-300 focus:outline-hidden"
            >
              <option value="All">All Statuses</option>
              <option value="Active MSA">Active MSA</option>
              <option value="Preferred Tier-1">Preferred Tier-1</option>
              <option value="Pending Renewal">Pending Renewal</option>
              <option value="Under Review">Under Review</option>
            </select>
          </div>
        </div>

        {/* Clients Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {filteredClients.map(client => (
            <div 
              key={client.id}
              className="bg-white dark:bg-[#070B19]/60 hover:bg-slate-50/80 dark:hover:bg-[#070B19] border border-slate-200 dark:border-[#1A2C4E] rounded-xl p-4 transition-all duration-150 flex flex-col justify-between shadow-2xs group"
            >
              <div>
                {/* Header row */}
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className={`h-10 w-10 rounded-xl font-bold flex items-center justify-center shrink-0 text-xs shadow-xs ${client.logoBg}`}>
                      {client.logoText}
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white font-sans truncate">
                        {client.companyName}
                      </h4>
                      <span className="text-[10px] font-mono text-slate-400 block truncate">
                        {client.type}
                      </span>
                    </div>
                  </div>

                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full font-mono shrink-0 ${
                    client.status === 'Active MSA' || client.status === 'Preferred Tier-1'
                      ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800'
                      : 'bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800'
                  }`}>
                    {client.status}
                  </span>
                </div>

                {/* Account Admin Assigned */}
                <div className="bg-slate-50 dark:bg-[#0A1630] border border-slate-200 dark:border-[#1A2C4E] rounded-lg p-2.5 mb-3 text-xs">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-mono font-bold uppercase text-slate-400 dark:text-[#64748B]">
                      Assigned Account Admin
                    </span>
                    <span className="text-[10px] font-mono font-bold text-slate-500">
                      Terms: {client.paymentTerms}
                    </span>
                  </div>
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200 font-sans">
                    {client.accountAdmin}
                  </p>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-2 gap-2 mb-3 text-center">
                  <div className="bg-blue-50/50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/30 rounded-lg p-2">
                    <span className="text-[9px] font-mono font-bold uppercase text-blue-600 dark:text-blue-400 block">
                      Active Reqs
                    </span>
                    <span className="text-base font-bold text-blue-700 dark:text-blue-300 font-mono">
                      {client.activeRequisitionsCount}
                    </span>
                  </div>

                  <div className="bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/30 rounded-lg p-2">
                    <span className="text-[9px] font-mono font-bold uppercase text-emerald-600 dark:text-emerald-400 block">
                      Bench Placed
                    </span>
                    <span className="text-base font-bold text-emerald-700 dark:text-emerald-300 font-mono">
                      {client.activeBenchPlacementsCount}
                    </span>
                  </div>
                </div>

                {/* Primary POC */}
                <div className="text-[11px] text-slate-600 dark:text-slate-400 mb-2">
                  <div className="flex items-center gap-1 font-semibold text-slate-800 dark:text-slate-200 mb-0.5">
                    <span>{client.primaryContact.name}</span>
                    <span className="text-[10px] text-slate-400 font-normal">({client.primaryContact.role})</span>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] font-mono text-slate-400">
                    <span className="truncate">{client.primaryContact.email}</span>
                    <span>•</span>
                    <span>{client.primaryContact.phone}</span>
                  </div>
                </div>

                {client.notes && (
                  <p className="text-[10.5px] text-slate-500 dark:text-slate-400 italic line-clamp-2 mb-3">
                    "{client.notes}"
                  </p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="border-t border-slate-200 dark:border-[#1A2C4E] pt-2.5 flex items-center justify-between">
                <span className="text-[9px] font-mono text-slate-400">
                  Exp: {client.contractExpiry}
                </span>

                <button 
                  onClick={() => handleOpenEdit(client)}
                  className="flex items-center gap-1 text-[11px] font-bold text-[#2445A6] dark:text-[#1DCBF2] hover:underline cursor-pointer"
                >
                  <Edit2 className="h-3 w-3" />
                  Edit Terms
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add / Edit Client Modal */}
      {isAddModalOpen && (
        <div 
          className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/60 backdrop-blur-xs p-3 sm:p-4 overflow-y-auto animate-fade-in"
          onClick={() => setIsAddModalOpen(false)}
        >
          <div 
            className="bg-white dark:bg-[#0A1630] border border-slate-200 dark:border-[#1A2C4E] rounded-2xl w-full max-w-2xl max-h-[92vh] overflow-y-auto shadow-2xl flex flex-col text-left transition-colors duration-250 my-auto"
            onClick={e => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 bg-white/95 dark:bg-[#0A1630]/95 backdrop-blur-md px-5 py-4 border-b border-slate-200 dark:border-[#1A2C4E] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Building2 className="h-5 w-5 text-[#2445A6] dark:text-[#1DCBF2]" />
                <h3 className="text-base font-bold text-slate-900 dark:text-white font-sans">
                  {editingClient ? 'Edit Client Account & Terms' : 'Add New Client / Partner Company'}
                </h3>
              </div>
              <button onClick={() => setIsAddModalOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveClient} className="p-5 flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] font-mono font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1">
                    Company Name *
                  </label>
                  <input 
                    type="text"
                    required
                    placeholder="e.g. JPMorgan Chase & Co."
                    value={formName}
                    onChange={e => setFormName(e.target.value)}
                    className="w-full text-xs font-semibold px-3 py-2 bg-slate-50 dark:bg-[#070B19] border border-slate-300 dark:border-[#1A2C4E] rounded-lg text-slate-900 dark:text-white focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-mono font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1">
                    Relationship Type
                  </label>
                  <select 
                    value={formType}
                    onChange={e => setFormType(e.target.value as any)}
                    className="w-full text-xs px-2.5 py-2 bg-slate-50 dark:bg-[#070B19] border border-slate-300 dark:border-[#1A2C4E] rounded-lg text-slate-900 dark:text-white focus:outline-hidden"
                  >
                    <option value="Direct End Client">Direct End Client</option>
                    <option value="MSP Partner">MSP Partner</option>
                    <option value="Tier-1 Vendor">Tier-1 Vendor</option>
                    <option value="Implementation Partner">Implementation Partner</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-mono font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1">
                    Assigned Account Admin / Manager
                  </label>
                  <input 
                    type="text"
                    value={formAccountAdmin}
                    onChange={e => setFormAccountAdmin(e.target.value)}
                    className="w-full text-xs font-semibold px-3 py-2 bg-slate-50 dark:bg-[#070B19] border border-slate-300 dark:border-[#1A2C4E] rounded-lg text-slate-900 dark:text-white focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-mono font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1">
                    Contract / MSA Status
                  </label>
                  <select 
                    value={formStatus}
                    onChange={e => setFormStatus(e.target.value as any)}
                    className="w-full text-xs px-2.5 py-2 bg-slate-50 dark:bg-[#070B19] border border-slate-300 dark:border-[#1A2C4E] rounded-lg text-slate-900 dark:text-white focus:outline-hidden"
                  >
                    <option value="Active MSA">Active MSA</option>
                    <option value="Preferred Tier-1">Preferred Tier-1</option>
                    <option value="Pending Renewal">Pending Renewal</option>
                    <option value="Under Review">Under Review</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-mono font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1">
                    Payment Terms
                  </label>
                  <select 
                    value={formPaymentTerms}
                    onChange={e => setFormPaymentTerms(e.target.value)}
                    className="w-full text-xs px-2.5 py-2 bg-slate-50 dark:bg-[#070B19] border border-slate-300 dark:border-[#1A2C4E] rounded-lg text-slate-900 dark:text-white focus:outline-hidden"
                  >
                    <option value="Net 30">Net 30</option>
                    <option value="Net 45">Net 45</option>
                    <option value="Net 60">Net 60</option>
                    <option value="Net 15">Net 15</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-mono font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1">
                    Contract Expiry Date
                  </label>
                  <input 
                    type="text"
                    value={formContractExpiry}
                    onChange={e => setFormContractExpiry(e.target.value)}
                    className="w-full text-xs px-3 py-2 bg-slate-50 dark:bg-[#070B19] border border-slate-300 dark:border-[#1A2C4E] rounded-lg text-slate-900 dark:text-white focus:outline-hidden"
                  />
                </div>
              </div>

              {/* Contact POC */}
              <div className="bg-slate-50 dark:bg-[#070B19] p-3.5 rounded-xl border border-slate-200 dark:border-[#1A2C4E] flex flex-col gap-3">
                <span className="text-[11px] font-mono font-bold uppercase text-slate-400 dark:text-[#64748B]">
                  Client Point of Contact (POC)
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] font-mono text-slate-500 block mb-0.5">POC Name</label>
                    <input 
                      type="text"
                      placeholder="e.g. Thomas Reynolds"
                      value={formPocName}
                      onChange={e => setFormPocName(e.target.value)}
                      className="w-full text-xs px-2.5 py-1.5 bg-white dark:bg-[#0A1630] border border-slate-300 dark:border-[#1A2C4E] rounded-lg text-slate-900 dark:text-white focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-mono text-slate-500 block mb-0.5">POC Role / Title</label>
                    <input 
                      type="text"
                      placeholder="e.g. Director of Vendor Management"
                      value={formPocRole}
                      onChange={e => setFormPocRole(e.target.value)}
                      className="w-full text-xs px-2.5 py-1.5 bg-white dark:bg-[#0A1630] border border-slate-300 dark:border-[#1A2C4E] rounded-lg text-slate-900 dark:text-white focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-mono text-slate-500 block mb-0.5">POC Email</label>
                    <input 
                      type="email"
                      placeholder="poc@client.com"
                      value={formPocEmail}
                      onChange={e => setFormPocEmail(e.target.value)}
                      className="w-full text-xs px-2.5 py-1.5 bg-white dark:bg-[#0A1630] border border-slate-300 dark:border-[#1A2C4E] rounded-lg text-slate-900 dark:text-white focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-mono text-slate-500 block mb-0.5">POC Phone</label>
                    <input 
                      type="text"
                      placeholder="(212) 622-4091"
                      value={formPocPhone}
                      onChange={e => setFormPocPhone(e.target.value)}
                      className="w-full text-xs px-2.5 py-1.5 bg-white dark:bg-[#0A1630] border border-slate-300 dark:border-[#1A2C4E] rounded-lg text-slate-900 dark:text-white focus:outline-hidden"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="text-[11px] font-mono font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1">
                  Account Notes / Submittal Guidelines
                </label>
                <textarea 
                  rows={2}
                  value={formNotes}
                  onChange={e => setFormNotes(e.target.value)}
                  placeholder="e.g. Submittals routed via VMS portal Fieldglass. Rate cap $95/hr strict..."
                  className="w-full text-xs p-2.5 bg-slate-50 dark:bg-[#070B19] border border-slate-300 dark:border-[#1A2C4E] rounded-lg text-slate-900 dark:text-white focus:outline-hidden resize-none"
                />
              </div>

              <div className="pt-3 border-t border-slate-200 dark:border-[#1A2C4E] flex items-center justify-end gap-2.5">
                <button 
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-white px-4 py-2"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-4 py-2 bg-[#2445A6] hover:bg-[#1C388C] text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-md cursor-pointer transition"
                >
                  <Check className="h-4 w-4" />
                  {editingClient ? 'Save Changes' : 'Create Account'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
