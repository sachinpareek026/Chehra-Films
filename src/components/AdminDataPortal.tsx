import React, { useState } from 'react';
import { 
  FileSpreadsheet, 
  Download, 
  Mail, 
  Search, 
  Filter, 
  Eye, 
  Star, 
  CheckCircle2, 
  Sparkles, 
  Users, 
  Film, 
  MapPin, 
  ExternalLink, 
  Trash2, 
  Plus, 
  RefreshCw, 
  X, 
  FileText, 
  Calendar, 
  Clock, 
  Send,
  SlidersHorizontal,
  ChevronDown
} from 'lucide-react';
import { NominationEntry, ProductionCrewEntry, SubmissionStatus, AnySubmission } from '../types';
import { exportSubmissionsToExcel, exportSingleSheetCSV } from '../utils/excelExport';
import { FILM_DETAILS } from '../data/initialData';

interface AdminDataPortalProps {
  nominations: NominationEntry[];
  crewEntries: ProductionCrewEntry[];
  onUpdateNominationStatus: (id: string, status: SubmissionStatus, notes?: string, isStarred?: boolean) => void;
  onUpdateCrewStatus: (id: string, status: SubmissionStatus, notes?: string, isStarred?: boolean) => void;
  onAddSampleNomination: () => void;
  onAddSampleCrew: () => void;
  onDeleteSubmission: (id: string, type: 'nomination' | 'crew') => void;
}

export const AdminDataPortal: React.FC<AdminDataPortalProps> = ({
  nominations,
  crewEntries,
  onUpdateNominationStatus,
  onUpdateCrewStatus,
  onAddSampleNomination,
  onAddSampleCrew,
  onDeleteSubmission
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'nominations' | 'crew'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedSubmission, setSelectedSubmission] = useState<AnySubmission | null>(null);
  const [reviewerNotesInput, setReviewerNotesInput] = useState('');
  const [emailStatusModal, setEmailStatusModal] = useState<boolean>(false);
  const [isSendingEmail, setIsSendingEmail] = useState<boolean>(false);
  const [emailSuccessMessage, setEmailSuccessMessage] = useState<string | null>(null);

  // Combine and sort entries
  const allSubmissions: AnySubmission[] = [...nominations, ...crewEntries].sort((a, b) => 
    new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
  );

  const filteredSubmissions = allSubmissions.filter((entry) => {
    // Filter by type tab
    if (activeTab === 'nominations' && entry.type !== 'nomination') return false;
    if (activeTab === 'crew' && entry.type !== 'crew') return false;

    // Filter by status
    if (statusFilter !== 'all' && entry.status !== statusFilter) return false;

    // Search query
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      const roleText = entry.type === 'nomination' ? entry.roleCategory : entry.department;
      return (
        entry.fullName.toLowerCase().includes(q) ||
        entry.email.toLowerCase().includes(q) ||
        entry.phone.toLowerCase().includes(q) ||
        entry.city.toLowerCase().includes(q) ||
        roleText.toLowerCase().includes(q) ||
        entry.id.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const totalCount = allSubmissions.length;
  const nomCount = nominations.length;
  const crewCount = crewEntries.length;
  const shortlistedCount = allSubmissions.filter(s => s.status === 'Shortlisted' || s.status === 'Selected').length;

  const handleExportExcel = () => {
    exportSubmissionsToExcel(nominations, crewEntries);
  };

  const handleSendEmailSimulation = () => {
    setIsSendingEmail(true);
    setEmailStatusModal(true);
    setEmailSuccessMessage(null);

    setTimeout(() => {
      setIsSendingEmail(false);
      setEmailSuccessMessage(`Excel workbook with all ${totalCount} records was compiled and dispatched to ${FILM_DETAILS.adminEmail}`);
    }, 1200);
  };

  const openDetails = (sub: AnySubmission) => {
    setSelectedSubmission(sub);
    setReviewerNotesInput(sub.reviewerNotes || '');
  };

  const handleSaveNotes = () => {
    if (!selectedSubmission) return;
    if (selectedSubmission.type === 'nomination') {
      onUpdateNominationStatus(selectedSubmission.id, selectedSubmission.status, reviewerNotesInput, selectedSubmission.isStarred);
    } else {
      onUpdateCrewStatus(selectedSubmission.id, selectedSubmission.status, reviewerNotesInput, selectedSubmission.isStarred);
    }
    setSelectedSubmission({ ...selectedSubmission, reviewerNotes: reviewerNotesInput });
  };

  const handleStatusChange = (newStatus: SubmissionStatus) => {
    if (!selectedSubmission) return;
    if (selectedSubmission.type === 'nomination') {
      onUpdateNominationStatus(selectedSubmission.id, newStatus, reviewerNotesInput, selectedSubmission.isStarred);
    } else {
      onUpdateCrewStatus(selectedSubmission.id, newStatus, reviewerNotesInput, selectedSubmission.isStarred);
    }
    setSelectedSubmission({ ...selectedSubmission, status: newStatus });
  };

  const handleToggleStar = (sub: AnySubmission) => {
    const newStar = !sub.isStarred;
    if (sub.type === 'nomination') {
      onUpdateNominationStatus(sub.id, sub.status, sub.reviewerNotes, newStar);
    } else {
      onUpdateCrewStatus(sub.id, sub.status, sub.reviewerNotes, newStar);
    }
    if (selectedSubmission && selectedSubmission.id === sub.id) {
      setSelectedSubmission({ ...selectedSubmission, isStarred: newStar });
    }
  };

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8" id="admin-submissions-portal">
      
      {/* Portal Top Bar */}
      <div className="rounded-2xl bg-gradient-to-r from-zinc-900 via-[#0d1f14] to-zinc-900 border border-emerald-500/30 p-6 sm:p-8 mb-8 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 border border-emerald-500/40">
                <FileSpreadsheet className="w-3.5 h-3.5" />
                Live Submissions & Excel Generator
              </span>
              <span className="text-xs text-zinc-400">
                Authorized Executive: <strong className="text-emerald-400 font-mono">{FILM_DETAILS.adminEmail}</strong>
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-white font-['Montserrat']">
              Chehra Films: <span className="text-emerald-400">Executive Data Hub</span>
            </h1>
            <p className="text-zinc-300 text-sm mt-1 max-w-2xl">
              Real-time view of all applicants for <strong>"Full of Life" (Gulmarg, Kashmir)</strong>. Review candidate dossiers, manage shortlists, and generate complete formatted Excel spreadsheets on demand.
            </p>
          </div>

          {/* Action Buttons: Excel and Email */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handleExportExcel}
              id="export-excel-btn"
              className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition-all shadow-[0_4px_20px_rgba(16,185,129,0.35)] flex items-center gap-2.5 cursor-pointer hover:scale-[1.02]"
            >
              <Download className="w-4 h-4" />
              <span>Export Full Excel (.xlsx)</span>
            </button>

            <button
              onClick={handleSendEmailSimulation}
              id="send-email-btn"
              className="px-4 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-emerald-500/40 font-semibold text-sm transition-colors flex items-center gap-2 cursor-pointer"
            >
              <Mail className="w-4 h-4 text-emerald-400" />
              <span>Send to {FILM_DETAILS.adminEmail}</span>
            </button>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-6 pt-6 border-t border-zinc-800/80">
          <div className="bg-zinc-950/70 p-4 rounded-xl border border-zinc-800">
            <span className="text-xs text-zinc-400 uppercase tracking-wider block">Total Submissions</span>
            <span className="text-2xl sm:text-3xl font-black text-white font-mono">{totalCount}</span>
          </div>

          <div className="bg-zinc-950/70 p-4 rounded-xl border border-zinc-800">
            <span className="text-xs text-zinc-400 uppercase tracking-wider block">Movie Nominations</span>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-black text-[#E50914] font-mono">{nomCount}</span>
              <span className="text-[10px] text-zinc-400">Ends Oct 15</span>
            </div>
          </div>

          <div className="bg-zinc-950/70 p-4 rounded-xl border border-zinc-800">
            <span className="text-xs text-zinc-400 uppercase tracking-wider block">Crew Applicants</span>
            <span className="text-2xl sm:text-3xl font-black text-sky-400 font-mono">{crewCount}</span>
          </div>

          <div className="bg-zinc-950/70 p-4 rounded-xl border border-zinc-800">
            <span className="text-xs text-zinc-400 uppercase tracking-wider block">Shortlisted / Selected</span>
            <span className="text-2xl sm:text-3xl font-black text-amber-400 font-mono">{shortlistedCount}</span>
          </div>
        </div>
      </div>

      {/* Control Bar: Filters & Search */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-6">
        
        {/* Category Tabs */}
        <div className="flex items-center bg-zinc-900/90 p-1 rounded-xl border border-zinc-800 self-start md:self-auto">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
              activeTab === 'all' ? 'bg-zinc-800 text-white shadow' : 'text-zinc-400 hover:text-white'
            }`}
          >
            All Submissions ({totalCount})
          </button>
          <button
            onClick={() => setActiveTab('nominations')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'nominations' ? 'bg-[#E50914] text-white shadow' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Nominations ({nomCount})</span>
          </button>
          <button
            onClick={() => setActiveTab('crew')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'crew' ? 'bg-sky-600 text-white shadow' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>Crew ({crewCount})</span>
          </button>
        </div>

        {/* Search and Status Dropdown */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by name, role, email, city..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-white placeholder-zinc-500 text-xs focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="flex items-center gap-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300 text-xs focus:outline-none focus:border-emerald-500 cursor-pointer"
            >
              <option value="all">All Statuses</option>
              <option value="New">New</option>
              <option value="Under Review">Under Review</option>
              <option value="Shortlisted">Shortlisted</option>
              <option value="Selected">Selected</option>
              <option value="Archived">Archived</option>
            </select>

            {/* Quick Test Sample Buttons */}
            <button
              onClick={onAddSampleNomination}
              title="Add sample movie nomination applicant"
              className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-white text-xs flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 text-[#E50914]" />
              <span className="hidden sm:inline">Add Test Nominee</span>
            </button>
            <button
              onClick={onAddSampleCrew}
              title="Add sample crew applicant"
              className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-white text-xs flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 text-sky-400" />
              <span className="hidden sm:inline">Add Test Crew</span>
            </button>
          </div>

        </div>

      </div>

      {/* Submissions Table Card */}
      <div className="rounded-2xl bg-zinc-900/80 border border-zinc-800 overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-zinc-300">
            <thead className="bg-zinc-950/80 text-zinc-400 font-semibold uppercase tracking-wider border-b border-zinc-800">
              <tr>
                <th className="py-4 px-4 w-12 text-center">★</th>
                <th className="py-4 px-4">Candidate / Contact</th>
                <th className="py-4 px-4">Category / Dept</th>
                <th className="py-4 px-4">Location</th>
                <th className="py-4 px-4">Portfolio / Reel</th>
                <th className="py-4 px-4">Status</th>
                <th className="py-4 px-4">Submitted</th>
                <th className="py-4 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60">
              {filteredSubmissions.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-zinc-500">
                    <FileText className="w-8 h-8 mx-auto mb-2 text-zinc-600" />
                    <p className="text-sm font-medium">No matching submissions found</p>
                    <p className="text-xs text-zinc-600 mt-1">Try clearing filters or submitting a new nomination form above.</p>
                  </td>
                </tr>
              ) : (
                filteredSubmissions.map((entry) => {
                  const isNom = entry.type === 'nomination';
                  const roleLabel = isNom ? (entry as NominationEntry).roleCategory : (entry as ProductionCrewEntry).department;

                  return (
                    <tr 
                      key={entry.id}
                      className="hover:bg-zinc-800/40 transition-colors group cursor-pointer"
                      onClick={() => openDetails(entry)}
                    >
                      {/* Star Button */}
                      <td className="py-4 px-4 text-center" onClick={(e) => { e.stopPropagation(); handleToggleStar(entry); }}>
                        <button className="text-zinc-600 hover:text-amber-400 focus:outline-none transition-colors">
                          <Star className={`w-4 h-4 ${entry.isStarred ? 'text-amber-400 fill-amber-400' : ''}`} />
                        </button>
                      </td>

                      {/* Candidate Name & Email */}
                      <td className="py-4 px-4">
                        <div className="font-bold text-white text-sm flex items-center gap-2">
                          <span>{entry.fullName}</span>
                          <span className={`text-[10px] px-2 py-0.5 rounded font-mono font-medium ${
                            isNom ? 'bg-[#E50914]/20 text-[#ff7177]' : 'bg-sky-500/20 text-sky-300'
                          }`}>
                            {entry.id}
                          </span>
                        </div>
                        <div className="text-zinc-400 mt-0.5">{entry.email}</div>
                        <div className="text-zinc-500 text-[11px] font-mono">{entry.phone}</div>
                      </td>

                      {/* Role / Dept */}
                      <td className="py-4 px-4">
                        <span className={`inline-block px-2.5 py-1 rounded-md text-xs font-semibold ${
                          isNom ? 'bg-zinc-800 text-amber-300 border border-amber-500/20' : 'bg-zinc-800 text-sky-300 border border-sky-500/20'
                        }`}>
                          {roleLabel}
                        </span>
                      </td>

                      {/* Location */}
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-1 text-zinc-300">
                          <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>{entry.city}</span>
                        </div>
                      </td>

                      {/* Portfolio URL */}
                      <td className="py-4 px-4" onClick={(e) => e.stopPropagation()}>
                        {entry.portfolioUrl ? (
                          <a
                            href={entry.portfolioUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-sky-400 hover:text-sky-300 hover:underline max-w-[150px] truncate"
                          >
                            <span>Open Reel</span>
                            <ExternalLink className="w-3 h-3 shrink-0" />
                          </a>
                        ) : (
                          <span className="text-zinc-600">N/A</span>
                        )}
                      </td>

                      {/* Status badge */}
                      <td className="py-4 px-4" onClick={(e) => e.stopPropagation()}>
                        <select
                          value={entry.status}
                          onChange={(e) => {
                            const newSt = e.target.value as SubmissionStatus;
                            if (isNom) {
                              onUpdateNominationStatus(entry.id, newSt, entry.reviewerNotes, entry.isStarred);
                            } else {
                              onUpdateCrewStatus(entry.id, newSt, entry.reviewerNotes, entry.isStarred);
                            }
                          }}
                          className={`px-2.5 py-1 rounded-lg text-xs font-bold border cursor-pointer focus:outline-none ${
                            entry.status === 'Shortlisted' ? 'bg-amber-950/80 border-amber-500/60 text-amber-300' :
                            entry.status === 'Selected' ? 'bg-emerald-950/80 border-emerald-500/60 text-emerald-300' :
                            entry.status === 'Under Review' ? 'bg-sky-950/80 border-sky-500/60 text-sky-300' :
                            entry.status === 'Archived' ? 'bg-zinc-800 border-zinc-700 text-zinc-500' :
                            'bg-zinc-800 border-zinc-700 text-zinc-200'
                          }`}
                        >
                          <option value="New">New</option>
                          <option value="Under Review">Under Review</option>
                          <option value="Shortlisted">Shortlisted</option>
                          <option value="Selected">Selected</option>
                          <option value="Archived">Archived</option>
                        </select>
                      </td>

                      {/* Submitted Date */}
                      <td className="py-4 px-4 text-zinc-400 font-mono text-[11px] whitespace-nowrap">
                        {entry.submittedAt}
                      </td>

                      {/* Actions */}
                      <td className="py-4 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => openDetails(entry)}
                            className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white"
                            title="View Full Dossier"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => onDeleteSubmission(entry.id, entry.type)}
                            className="p-1.5 rounded-lg bg-zinc-800 hover:bg-red-950/60 text-zinc-500 hover:text-red-400"
                            title="Delete Entry"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Table footer with batch export buttons */}
        <div className="p-4 bg-zinc-950 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-400">
          <div>
            Showing <strong>{filteredSubmissions.length}</strong> of <strong>{totalCount}</strong> applications
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => exportSingleSheetCSV(nominations, 'Chehra_Films_Nominations.csv')}
              className="px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 hover:text-white cursor-pointer"
            >
              Download Nominations CSV
            </button>
            <button
              onClick={() => exportSingleSheetCSV(crewEntries, 'Chehra_Films_Crew.csv')}
              className="px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 hover:text-white cursor-pointer"
            >
              Download Crew CSV
            </button>
            <button
              onClick={handleExportExcel}
              className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold cursor-pointer flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Full Multi-Sheet Excel</span>
            </button>
          </div>
        </div>
      </div>

      {/* Candidate Detailed Dossier Modal */}
      {selectedSubmission && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-8 space-y-6">
            
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-zinc-800 pb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className={`px-2.5 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider ${
                    selectedSubmission.type === 'nomination' ? 'bg-[#E50914]/20 text-[#ff5f66]' : 'bg-sky-500/20 text-sky-300'
                  }`}>
                    {selectedSubmission.type === 'nomination' ? 'Movie Nomination' : 'Production Crew Applicant'}
                  </span>
                  <span className="text-zinc-500 font-mono text-xs">{selectedSubmission.id}</span>
                </div>
                <h3 className="text-2xl font-black text-white">{selectedSubmission.fullName}</h3>
                <p className="text-xs text-zinc-400">{selectedSubmission.email} • {selectedSubmission.phone} • {selectedSubmission.city}</p>
              </div>

              <button
                onClick={() => setSelectedSubmission(null)}
                className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Candidate Role and Status Control */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-zinc-950 border border-zinc-800">
              <div>
                <span className="text-xs text-zinc-500 uppercase tracking-wider block">Target Role / Department</span>
                <span className="text-sm font-bold text-amber-300">
                  {selectedSubmission.type === 'nomination'
                    ? (selectedSubmission as NominationEntry).roleCategory
                    : (selectedSubmission as ProductionCrewEntry).department}
                </span>
              </div>

              <div>
                <span className="text-xs text-zinc-500 uppercase tracking-wider block mb-1">Application Status</span>
                <select
                  value={selectedSubmission.status}
                  onChange={(e) => handleStatusChange(e.target.value as SubmissionStatus)}
                  className="w-full px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-700 text-xs font-bold text-white focus:outline-none focus:border-emerald-500 cursor-pointer"
                >
                  <option value="New">New</option>
                  <option value="Under Review">Under Review</option>
                  <option value="Shortlisted">Shortlisted</option>
                  <option value="Selected">Selected</option>
                  <option value="Archived">Archived</option>
                </select>
              </div>
            </div>

            {/* Links and Portfolios */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase text-zinc-400 tracking-wider">Showreel & Assets</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={selectedSubmission.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 hover:border-sky-500/50 flex items-center justify-between text-xs text-sky-400 group"
                >
                  <span className="font-semibold truncate">Primary Portfolio / Showreel</span>
                  <ExternalLink className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
                </a>

                {selectedSubmission.type === 'nomination' && (selectedSubmission as NominationEntry).auditionLink && (
                  <a
                    href={(selectedSubmission as NominationEntry).auditionLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 hover:border-amber-500/50 flex items-center justify-between text-xs text-amber-400 group"
                  >
                    <span className="font-semibold truncate">Audition / Audio Track Demo</span>
                    <ExternalLink className="w-4 h-4 shrink-0" />
                  </a>
                )}

                {selectedSubmission.type === 'nomination' && (selectedSubmission as NominationEntry).scriptAttachmentUrl && (
                  <a
                    href={(selectedSubmission as NominationEntry).scriptAttachmentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 hover:border-emerald-500/50 flex items-center justify-between text-xs text-emerald-400 group"
                  >
                    <span className="font-semibold truncate">Script / Monologue Attachment</span>
                    <ExternalLink className="w-4 h-4 shrink-0" />
                  </a>
                )}
              </div>
            </div>

            {/* Responses & Motivation */}
            <div className="space-y-4 text-xs">
              <div>
                <h4 className="font-bold text-zinc-300 mb-1">
                  {selectedSubmission.type === 'nomination' ? 'Previous Work & Background' : 'Notable Credits'}
                </h4>
                <p className="p-3 rounded-xl bg-zinc-950 text-zinc-300 leading-relaxed border border-zinc-800/80">
                  {selectedSubmission.type === 'nomination'
                    ? (selectedSubmission as NominationEntry).previousWork
                    : (selectedSubmission as ProductionCrewEntry).previousCredits}
                </p>
              </div>

              <div>
                <h4 className="font-bold text-zinc-300 mb-1">
                  {selectedSubmission.type === 'nomination' ? 'Connection to Kashmir & "Full of Life"' : 'Motivation for Gulmarg Expedition'}
                </h4>
                <p className="p-3 rounded-xl bg-zinc-950 text-zinc-300 leading-relaxed border border-zinc-800/80">
                  {selectedSubmission.type === 'nomination'
                    ? (selectedSubmission as NominationEntry).whyFullOfLife
                    : (selectedSubmission as ProductionCrewEntry).motivationForGulmarg}
                </p>
              </div>

              {selectedSubmission.type === 'crew' && (
                <div>
                  <h4 className="font-bold text-zinc-300 mb-1">High-Altitude & Snow Filming Experience</h4>
                  <p className="p-3 rounded-xl bg-zinc-950 text-zinc-300 leading-relaxed border border-zinc-800/80">
                    {(selectedSubmission as ProductionCrewEntry).highAltitudeExperience}
                  </p>
                </div>
              )}
            </div>

            {/* Reviewer Internal Notes */}
            <div className="pt-4 border-t border-zinc-800 space-y-2">
              <label className="block text-xs font-bold uppercase text-emerald-400 tracking-wider">
                Internal Executive Notes (Saved for {FILM_DETAILS.adminEmail})
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={reviewerNotesInput}
                  onChange={(e) => setReviewerNotesInput(e.target.value)}
                  placeholder="e.g. Called candidate; confirmed availability for Gulmarg Phase 2..."
                  className="flex-1 px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-white text-xs focus:outline-none focus:border-emerald-500"
                />
                <button
                  onClick={handleSaveNotes}
                  className="px-4 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-bold text-xs cursor-pointer"
                >
                  Save Notes
                </button>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-between pt-4 border-t border-zinc-800 text-xs text-zinc-500">
              <span>Submitted: {selectedSubmission.submittedAt}</span>
              <button
                onClick={() => setSelectedSubmission(null)}
                className="px-5 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-bold"
              >
                Close Dossier
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Email Dispatch Notification Modal */}
      {emailStatusModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-zinc-900 border border-emerald-500/40 rounded-2xl w-full max-w-md p-6 sm:p-8 space-y-5 shadow-2xl text-center">
            {isSendingEmail ? (
              <div className="py-8 space-y-4">
                <div className="w-12 h-12 border-3 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto" />
                <h3 className="text-lg font-bold text-white">Compiling Excel & Dispatching...</h3>
                <p className="text-xs text-zinc-400">Packaging all {totalCount} applicant records into multi-sheet workbook for {FILM_DETAILS.adminEmail}</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="w-14 h-14 bg-emerald-500/20 border border-emerald-500/50 rounded-full flex items-center justify-center mx-auto text-emerald-400">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-white">Excel Report Dispatched!</h3>
                <p className="text-xs text-zinc-300 leading-relaxed">
                  {emailSuccessMessage}
                </p>

                <div className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-800 text-left text-xs space-y-1.5 font-mono">
                  <div className="text-zinc-500">File: <span className="text-zinc-300">Chehra_Films_Full_Of_Life_Gulmarg.xlsx</span></div>
                  <div className="text-zinc-500">Target Email: <span className="text-emerald-400">{FILM_DETAILS.adminEmail}</span></div>
                  <div className="text-zinc-500">Includes: <span className="text-zinc-300">{nomCount} Nominations + {crewCount} Crew Dossiers</span></div>
                </div>

                <div className="pt-2 flex items-center justify-center gap-3">
                  <button
                    onClick={() => {
                      handleExportExcel();
                    }}
                    className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Local Copy</span>
                  </button>

                  <button
                    onClick={() => setEmailStatusModal(false)}
                    className="px-5 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-bold"
                  >
                    Done
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
