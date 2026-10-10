import React from 'react';
import { Candidate, UserRole } from '../../types';
import VisaBadge from './VisaBadge';
import { 
  Heart, 
  Bookmark, 
  Share2, 
  MessageSquare, 
  Building2, 
  MapPin, 
  FileText, 
  User, 
  Sparkles,
  ExternalLink
} from 'lucide-react';

interface CandidateCardProps {
  candidate: Candidate;
  currentRole?: UserRole;
  isLiked?: boolean;
  onSelectCandidate: (id: string) => void;
  onToggleSave: (id: string) => void;
  onToggleLike: (id: string) => void;
  onStartChat: (postedBy: string, company: string) => void;
  onViewCompanyProfile?: (company: string) => void;
}

export const CandidateCard: React.FC<CandidateCardProps> = ({
  candidate,
  currentRole = 'Recruiter',
  isLiked = false,
  onSelectCandidate,
  onToggleSave,
  onToggleLike,
  onStartChat,
  onViewCompanyProfile
}) => {
  return (
    <div 
      className="bg-white dark:bg-[#0E171B] border border-gray-150 dark:border-slate-800/80 rounded-2xl p-4 sm:p-5 shadow-xs hover:shadow-md transition-all duration-200 group relative flex flex-col justify-between"
      id={`candidate-card-${candidate.id}`}
    >
      <div>
        {/* Card Top Header: Recruiter Info + Timestamp (Anonymized for Job Seeker) */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-blue-600/10 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-xs uppercase tracking-wide border border-blue-500/10">
              {currentRole === 'Job Seeker' ? 'CP' : (candidate.postedByInitials || 'SK')}
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                {currentRole === 'Job Seeker' ? (
                  <span className="text-xs font-bold text-gray-700 dark:text-gray-300">
                    Hiring Team
                  </span>
                ) : (
                  <span className="text-xs font-bold text-gray-900 dark:text-white hover:text-blue-600 transition cursor-pointer" onClick={() => onSelectCandidate(candidate.id)}>
                    {candidate.postedBy}
                  </span>
                )}
                <span className="text-[10px] text-gray-400">•</span>
                <button 
                  type="button"
                  onClick={() => onViewCompanyProfile && onViewCompanyProfile(candidate.company)}
                  className="text-[11px] text-gray-500 dark:text-gray-400 font-medium hover:text-blue-600 dark:hover:text-blue-400 transition flex items-center gap-1"
                >
                  <Building2 className="h-3 w-3 text-gray-400 shrink-0" />
                  <span className="truncate max-w-[120px]">{candidate.company}</span>
                </button>
              </div>
              <span className="text-[10px] text-gray-400 font-mono block mt-0.5">
                Posted {candidate.timestamp}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <VisaBadge status={candidate.visaStatus} size="sm" />
          </div>
        </div>

        {/* Candidate Image Post View or Profile Summary */}
        {candidate.isImagePost && candidate.postImage ? (
          <div className="my-3 rounded-xl overflow-hidden border border-gray-100 dark:border-slate-800 max-h-60 bg-slate-950">
            <img 
              src={candidate.postImage} 
              alt={candidate.jobTitle} 
              className="w-full h-full object-cover group-hover:scale-102 transition duration-300"
              referrerPolicy="no-referrer"
            />
          </div>
        ) : null}

        {/* Candidate Title & Key Details */}
        <div className="mt-1">
          <h3 
            className="text-sm sm:text-base font-extrabold text-gray-900 dark:text-white font-display hover:text-blue-600 dark:hover:text-blue-400 transition cursor-pointer leading-snug"
            onClick={() => onSelectCandidate(candidate.id)}
          >
            {candidate.jobTitle}
          </h3>

          <div className="flex flex-wrap items-center gap-2 mt-2 text-xs text-gray-600 dark:text-gray-350">
            <span className="flex items-center gap-1 bg-gray-100 dark:bg-slate-850 px-2.5 py-0.5 rounded-md font-medium text-[11px]">
              <MapPin className="h-3 w-3 text-gray-400 shrink-0" />
              {candidate.location}
            </span>
            <span className="flex items-center gap-1 bg-gray-100 dark:bg-slate-850 px-2.5 py-0.5 rounded-md font-medium text-[11px]">
              <User className="h-3 w-3 text-gray-400 shrink-0" />
              {candidate.experienceYears} Yrs Exp
            </span>
            <span className="bg-gray-100 dark:bg-slate-850 px-2.5 py-0.5 rounded-md font-medium text-[11px]">
              {candidate.education}
            </span>
          </div>
        </div>

        {/* Candidate Skills List */}
        {candidate.skills && candidate.skills.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-3">
            {candidate.skills.slice(0, 5).map((skill, idx) => (
              <span 
                key={idx} 
                className="text-[10px] font-semibold bg-blue-50/80 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 px-2 py-0.5 rounded-md border border-blue-100 dark:border-blue-900/40"
              >
                {skill}
              </span>
            ))}
            {candidate.skills.length > 5 && (
              <span className="text-[10px] text-gray-400 font-medium px-1 py-0.5">
                +{candidate.skills.length - 5} more
              </span>
            )}
          </div>
        )}

        {/* Notes if present */}
        {candidate.notes && (
          <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-2.5 line-clamp-2 italic bg-gray-50 dark:bg-slate-900/60 p-2 rounded-lg border border-gray-100 dark:border-slate-800">
            "{candidate.notes}"
          </p>
        )}
      </div>

      {/* Card Action Footer */}
      <div className="pt-4 mt-4 border-t border-gray-100 dark:border-slate-800/80 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1">
          <button 
            type="button"
            onClick={() => onToggleLike(candidate.id)}
            className={`p-1.5 rounded-lg transition ${isLiked ? 'text-rose-600 bg-rose-50 dark:bg-rose-950/40' : 'text-gray-400 hover:text-rose-600 hover:bg-gray-100 dark:hover:bg-slate-800'}`}
            title="Like candidate"
          >
            <Heart className={`h-4 w-4 ${isLiked ? 'fill-current' : ''}`} />
          </button>

          <button 
            type="button"
            onClick={() => onToggleSave(candidate.id)}
            className={`p-1.5 rounded-lg transition ${candidate.isSaved ? 'text-amber-500 bg-amber-50 dark:bg-amber-950/40' : 'text-gray-400 hover:text-amber-500 hover:bg-gray-100 dark:hover:bg-slate-800'}`}
            title={candidate.isSaved ? 'Remove from saved' : 'Save job post'}
          >
            <Bookmark className={`h-4 w-4 ${candidate.isSaved ? 'fill-current' : ''}`} />
          </button>

          {currentRole !== 'Job Seeker' && (
            <button 
              type="button"
              onClick={() => onStartChat(candidate.postedBy, candidate.company)}
              className="p-1.5 rounded-lg text-gray-400 hover:text-blue-600 hover:bg-gray-100 dark:hover:bg-slate-800 transition"
              title="Start direct B2B chat"
            >
              <MessageSquare className="h-4 w-4" />
            </button>
          )}
        </div>

        <button 
          type="button"
          onClick={() => onSelectCandidate(candidate.id)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-3.5 py-1.5 rounded-xl transition flex items-center gap-1.5 shadow-xs"
        >
          <span>{currentRole === 'Bench Sales' ? 'Match & Review' : 'View Hotlist Profile'}</span>
          <ExternalLink className="h-3 w-3" />
        </button>
      </div>
    </div>
  );
};

export default CandidateCard;
