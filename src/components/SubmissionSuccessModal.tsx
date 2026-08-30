import React from 'react';
import { CheckCircle2, FileSpreadsheet, Sparkles, Download, ArrowRight, ShieldCheck, Mail } from 'lucide-react';
import { AnySubmission, NominationEntry, ProductionCrewEntry } from '../types';
import { exportSingleSheetCSV } from '../utils/excelExport';
import { FILM_DETAILS } from '../data/initialData';

interface SubmissionSuccessModalProps {
  submission: AnySubmission | null;
  onClose: () => void;
  onViewInPortal: () => void;
}

export const SubmissionSuccessModal: React.FC<SubmissionSuccessModalProps> = ({
  submission,
  onClose,
  onViewInPortal
}) => {
  if (!submission) return null;

  const isNom = submission.type === 'nomination';
  const roleLabel = isNom ? (submission as NominationEntry).roleCategory : (submission as ProductionCrewEntry).department;

  const handleDownloadPersonalRecord = () => {
    exportSingleSheetCSV([submission], `Chehra_Films_${submission.id}_Record.csv`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="bg-gradient-to-b from-zinc-900 via-zinc-900 to-zinc-950 border border-emerald-500/40 rounded-3xl w-full max-w-lg p-6 sm:p-8 space-y-6 shadow-2xl relative overflow-hidden">
        
        {/* Glow effect */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />

        {/* Top Check icon */}
        <div className="w-16 h-16 bg-emerald-500/20 border border-emerald-500/50 rounded-2xl flex items-center justify-center mx-auto text-emerald-400 shadow-[0_0_25px_rgba(16,185,129,0.3)]">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950 border border-emerald-500/40 text-emerald-400 text-xs font-bold font-mono">
            <span>APPLICATION ID: {submission.id}</span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-black text-white font-['Montserrat']">
            Submission Received!
          </h3>

          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
            Thank you, <strong className="text-white">{submission.fullName}</strong>. Your entry for <strong>"Full of Life"</strong> ({isNom ? 'Nomination' : 'Production Crew'}) in <strong>Gulmarg, Kashmir</strong> has been registered in the official Chehra Films system.
          </p>
        </div>

        {/* Transmission & Data Confirmation Box */}
        <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-3 text-xs">
          <div className="flex items-center justify-between border-b border-zinc-800/80 pb-2">
            <span className="text-zinc-400">Position / Dept:</span>
            <span className="font-bold text-amber-300">{roleLabel}</span>
          </div>
          <div className="flex items-center justify-between border-b border-zinc-800/80 pb-2">
            <span className="text-zinc-400">Submission Timestamp:</span>
            <span className="font-mono text-zinc-300">{submission.submittedAt}</span>
          </div>
          <div className="flex items-start gap-2 pt-1 text-emerald-400">
            <Mail className="w-4 h-4 shrink-0 mt-0.5" />
            <span className="text-[11px] leading-tight text-zinc-300">
              Your record is queued and accessible on the website by <strong className="text-emerald-400 font-mono">{FILM_DETAILS.adminEmail}</strong> for real-time Excel spreadsheet generation.
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3 pt-2">
          <button
            onClick={() => {
              onClose();
              onViewInPortal();
            }}
            id="view-in-portal-btn"
            className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition-all shadow-[0_4px_20px_rgba(16,185,129,0.3)] flex items-center justify-center gap-2 cursor-pointer"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>View in Live Submissions & Excel Hub</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={handleDownloadPersonalRecord}
              className="py-2.5 px-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer border border-zinc-700"
            >
              <Download className="w-3.5 h-3.5 text-zinc-400" />
              <span>Download Receipt</span>
            </button>

            <button
              onClick={onClose}
              className="py-2.5 px-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs font-semibold cursor-pointer border border-zinc-800"
            >
              Close
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
