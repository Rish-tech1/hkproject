'use client';

import React, { useState, useEffect } from 'react';
import { 
  ShieldAlert, Loader2, Search, Filter, AlertCircle, RefreshCw, 
  Trash2, Mail, Phone, Calendar, Landmark, DollarSign, Clock, Layers
} from 'lucide-react';

interface LeadItem {
  _id: string;
  name: string;
  email: string;
  phone: string;
  organization?: string;
  service: string;
  budget: string;
  timeline: string;
  description: string;
  status: 'new' | 'contacted' | 'in_progress' | 'completed' | 'rejected';
  createdAt: string;
}

interface Metrics {
  total: number;
  new: number;
  contacted: number;
  inProgress: number;
  completed: number;
}

export default function AdminDashboard() {
  const [leads, setLeads] = useState<LeadItem[]>([]);
  const [metrics, setMetrics] = useState<Metrics>({ total: 0, new: 0, contacted: 0, inProgress: 0, completed: 0 });
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [error, setError] = useState('');

  // Filtering states
  const [search, setSearch] = useState('');
  const [serviceFilter, setServiceFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  
  // Selected Lead to inspect
  const [activeLeadId, setActiveLeadId] = useState<string | null>(null);

  const fetchLeads = async () => {
    setLoading(true);
    setError('');
    try {
      const query = new URLSearchParams({
        search,
        service: serviceFilter,
        status: statusFilter
      });
      const response = await fetch(`/api/admin/leads?${query}`);
      const data = await response.json();

      if (response.ok) {
        setLeads(data.leads);
        setMetrics(data.metrics);
      } else {
        setError(data.error || 'Failed to fetch leads list.');
      }
    } catch (err) {
      setError('Network failure. Please refresh database.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [serviceFilter, statusFilter]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchLeads();
  };

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    setActionLoading(id);
    try {
      const response = await fetch(`/api/admin/leads/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });

      if (response.ok) {
        // Update local list
        setLeads(prev => prev.map(lead => lead._id === id ? { ...lead, status: newStatus as any } : lead));
        // Recalculate metrics locally
        fetchLeads();
      } else {
        const data = await response.json();
        alert(data.error || 'Failed to modify status.');
      }
    } catch (err) {
      alert('Error updating status.');
    } finally {
      setActionLoading(null);
    }
  };

  const handleDeleteLead = async (id: string) => {
    if (!confirm('Are you sure you want to delete this lead? This action is permanent.')) return;
    setActionLoading(id);
    try {
      const response = await fetch(`/api/admin/leads/${id}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        setLeads(prev => prev.filter(lead => lead._id !== id));
        if (activeLeadId === id) setActiveLeadId(null);
        fetchLeads();
      } else {
        const data = await response.json();
        alert(data.error || 'Failed to delete record.');
      }
    } catch (err) {
      alert('Error deleting lead record.');
    } finally {
      setActionLoading(null);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'contacted': return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'in_progress': return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      case 'completed': return 'bg-green-500/10 text-green-400 border-green-500/20';
      case 'rejected': return 'bg-red-500/10 text-red-400 border-red-500/20';
      default: return 'bg-slate-500/10 text-slate-400 border-white/5';
    }
  };

  const activeLead = leads.find(l => l._id === activeLeadId);

  return (
    <div className="min-h-screen py-10 relative">
      <div className="absolute top-10 left-1/4 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Title */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10 border-b border-white/5 pb-8">
          <div>
            <h1 className="text-white font-heading text-3xl font-bold">Inquiry Dashboard</h1>
            <p className="text-slate-500 text-xs mt-1">Manage, search, and update consulting requests</p>
          </div>
          <button 
            onClick={fetchLeads}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-white/5 text-slate-300 hover:text-white rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors"
          >
            <RefreshCw className="w-4.5 h-4.5" />
            Refresh Data
          </button>
        </div>

        {error && (
          <div className="p-4 bg-red-950/20 border border-red-500/20 rounded-xl text-red-400 text-xs flex items-center gap-3 mb-8">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mb-10">
          {[
            { label: 'Total Inquiries', val: metrics.total, color: 'text-white' },
            { label: 'Unprocessed New', val: metrics.new, color: 'text-blue-400' },
            { label: 'Contacted Leads', val: metrics.contacted, color: 'text-amber-400' },
            { label: 'In Progress', val: metrics.inProgress, color: 'text-purple-400' },
            { label: 'Completed Deliveries', val: metrics.completed, color: 'text-green-400' }
          ].map((card, idx) => (
            <div key={idx} className="glass p-5 rounded-2xl border-white/5 flex flex-col gap-1">
              <span className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold">{card.label}</span>
              <span className={`text-2xl font-bold font-heading ${card.color}`}>{loading ? '...' : card.val}</span>
            </div>
          ))}
        </div>

        {/* Filter and Search controls */}
        <div className="glass p-6 rounded-2xl border-white/5 mb-8">
          <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            
            {/* Search Input */}
            <div className="lg:col-span-6 relative">
              <input
                type="text"
                placeholder="Search by client name, email, or requirements details..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-[#030610]/40 border border-white/5 rounded-xl text-white text-xs focus:outline-none focus:border-blue-500/50"
              />
              <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>

            {/* Service Filter */}
            <div className="lg:col-span-2.5">
              <select
                value={serviceFilter}
                onChange={(e) => setServiceFilter(e.target.value)}
                className="w-full px-3 py-2.5 bg-[#030610] border border-white/5 rounded-xl text-white text-xs focus:outline-none focus:border-blue-500/50"
              >
                <option value="all">All Services</option>
                <option value="programming">Programming & Dev</option>
                <option value="data-analysis">Data Analysis & Viz</option>
                <option value="research">Research & Academics</option>
                <option value="ai-ml">AI & Machine Learning</option>
                <option value="custom">Bespoke Custom Solutions</option>
                <option value="documentation">Project Documentation</option>
              </select>
            </div>

            {/* Status Filter */}
            <div className="lg:col-span-2.5">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-3 py-2.5 bg-[#030610] border border-white/5 rounded-xl text-white text-xs focus:outline-none focus:border-blue-500/50"
              >
                <option value="all">All Statuses</option>
                <option value="new">New</option>
                <option value="contacted">Contacted</option>
                <option value="in_progress">In Progress</option>
                <option value="completed">Completed</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>

            {/* Submit Button */}
            <div className="lg:col-span-1">
              <button 
                type="submit" 
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold transition-colors"
              >
                Search
              </button>
            </div>

          </form>
        </div>

        {/* Dashboard Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Leads List Table */}
          <div className={`lg:col-span-${activeLeadId ? '7' : '12'} glass rounded-2xl border-white/5 overflow-hidden`}>
            {loading ? (
              <div className="py-24 text-center text-slate-500 flex flex-col items-center gap-3">
                <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
                <span className="text-xs">Loading database records...</span>
              </div>
            ) : leads.length === 0 ? (
              <div className="py-24 text-center text-slate-500 flex flex-col items-center gap-3">
                <ShieldAlert className="w-8 h-8 text-slate-600" />
                <span className="text-xs">No project inquiries match search query.</span>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-900/60 border-b border-white/5 text-[10px] text-slate-500 uppercase tracking-widest font-semibold">
                      <th className="p-4 pl-6">Client / Org</th>
                      <th className="p-4">Service</th>
                      <th className="p-4">Budget / Time</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 pr-6 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {leads.map((lead) => (
                      <tr 
                        key={lead._id}
                        onClick={() => setActiveLeadId(lead._id)}
                        className={`hover:bg-slate-900/40 transition-colors cursor-pointer text-xs ${
                          activeLeadId === lead._id ? 'bg-slate-900/60' : ''
                        }`}
                      >
                        <td className="p-4 pl-6">
                          <div className="font-semibold text-white">{lead.name}</div>
                          <div className="text-[10px] text-slate-500 mt-0.5">{lead.email}</div>
                          {lead.organization && (
                            <div className="text-[10px] text-amber-500/80 mt-0.5 font-medium">{lead.organization}</div>
                          )}
                        </td>
                        <td className="p-4 text-slate-300 font-medium">
                          {lead.service === 'programming' ? 'Dev & Code' : lead.service === 'data-analysis' ? 'Data Analytics' : lead.service === 'research' ? 'Research' : lead.service === 'ai-ml' ? 'AI & ML' : lead.service === 'custom' ? 'Custom' : 'Documentation'}
                        </td>
                        <td className="p-4 text-slate-400">
                          <div>{lead.budget}</div>
                          <div className="text-[10px] text-slate-500 mt-0.5">{lead.timeline}</div>
                        </td>
                        <td className="p-4">
                          <span className={`px-2 py-0.5 rounded border text-[9px] font-bold uppercase whitespace-nowrap ${getStatusColor(lead.status)}`}>
                            {lead.status.replace('_', ' ')}
                          </span>
                        </td>
                        <td className="p-4 pr-6 text-right" onClick={(e) => e.stopPropagation()}>
                          <div className="flex items-center justify-end gap-3">
                            {/* Update Status Dropdown */}
                            <select
                              value={lead.status}
                              disabled={actionLoading === lead._id}
                              onChange={(e) => handleUpdateStatus(lead._id, e.target.value)}
                              className="px-2 py-1 bg-[#030610] border border-white/5 rounded text-[10px] text-slate-300 focus:outline-none"
                            >
                              <option value="new">New</option>
                              <option value="contacted">Contacted</option>
                              <option value="in_progress">In Progress</option>
                              <option value="completed">Completed</option>
                              <option value="rejected">Rejected</option>
                            </select>

                            {/* Delete Button */}
                            <button
                              disabled={actionLoading === lead._id}
                              onClick={() => handleDeleteLead(lead._id)}
                              className="p-1 text-slate-500 hover:text-red-400 transition-colors"
                              aria-label="Delete inquiry"
                            >
                              <Trash2 className="w-4.5 h-4.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Details Sidebar panel (visible when lead selected) */}
          {activeLeadId && activeLead && (
            <div className="lg:col-span-5 glass rounded-2xl border-white/5 p-6 flex flex-col gap-6 relative">
              <button 
                onClick={() => setActiveLeadId(null)}
                className="absolute top-4 right-4 text-slate-500 hover:text-white text-xs font-semibold"
              >
                Close Panel
              </button>

              <div>
                <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Selected Inquiry</span>
                <h2 className="text-white font-heading text-xl font-bold mt-1">{activeLead.name}</h2>
                <span className={`mt-2 inline-block px-2 py-0.5 rounded border text-[9px] font-bold uppercase ${getStatusColor(activeLead.status)}`}>
                  {activeLead.status.replace('_', ' ')}
                </span>
              </div>

              {/* Specs Grid */}
              <div className="grid grid-cols-2 gap-4 border-t border-b border-white/5 py-4 text-xs">
                <div className="flex flex-col gap-1">
                  <span className="text-slate-500 font-medium">Email Address</span>
                  <a href={`mailto:${activeLead.email}`} className="text-blue-400 hover:underline flex items-center gap-1.5 break-all">
                    <Mail className="w-3.5 h-3.5 flex-shrink-0" />
                    {activeLead.email}
                  </a>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-slate-500 font-medium">Phone Number</span>
                  <span className="text-slate-300 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
                    {activeLead.phone}
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-slate-500 font-medium">Organization</span>
                  <span className="text-slate-300 flex items-center gap-1.5">
                    <Landmark className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
                    {activeLead.organization || 'Not provided'}
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-slate-500 font-medium">Submitted On</span>
                  <span className="text-slate-300 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
                    {new Date(activeLead.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-slate-500 font-medium">Budget Target</span>
                  <span className="text-amber-500 flex items-center gap-1.5 font-semibold">
                    <DollarSign className="w-3.5 h-3.5 flex-shrink-0" />
                    {activeLead.budget}
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-slate-500 font-medium">Expected Timeline</span>
                  <span className="text-slate-300 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
                    {activeLead.timeline}
                  </span>
                </div>
              </div>

              {/* Requirement Description */}
              <div className="flex flex-col gap-2">
                <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5" />
                  Client Project Specifications
                </span>
                <div className="bg-[#030610]/50 rounded-xl p-4 border border-white/5 text-xs text-slate-300 leading-relaxed max-h-64 overflow-y-auto whitespace-pre-wrap">
                  {activeLead.description}
                </div>
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
}
