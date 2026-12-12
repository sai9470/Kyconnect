import { api } from './client';

export const resources = {
  publicJobs: (q?: string) => api.get<any[]>(`/public/jobs${q ? `?q=${encodeURIComponent(q)}` : ''}`, false),
  publicTalent: (q?: string) => api.get<any[]>(`/public/talent${q ? `?q=${encodeURIComponent(q)}` : ''}`, false),
  candidates: (hotlisted?: boolean) =>
    api.get<any[]>(`/candidates${hotlisted != null ? `?hotlisted=${hotlisted}` : ''}`),
  createCandidate: (body: unknown) => api.post<any>('/candidates', body),
  onboardCandidate: (body: unknown) => api.post<any>('/candidates/onboard', body),
  updateCandidate: (id: string, body: unknown) => api.patch<any>(`/candidates/${id}`, body),
  jobs: (q?: string) => api.get<any[]>(`/jobs${q ? `?q=${encodeURIComponent(q)}` : ''}`),
  createJob: (body: unknown) => api.post<any>('/jobs', body),
  updateJob: (id: string, body: unknown) => api.patch<any>(`/jobs/${id}`, body),
  applyJob: (id: string) => api.post<any>(`/jobs/${id}/applicants`),
  myApplications: () => api.get<any[]>('/jobs/applications/mine'),
  submittals: () => api.get<any[]>('/submittals'),
  createSubmittal: (body: unknown) => api.post<any>('/submittals', body),
  advanceSubmittal: (id: string, stage: string) => api.patch<any>(`/submittals/${id}?stage=${encodeURIComponent(stage)}`),
  companies: () => api.get<any[]>('/companies'),
  connections: () => api.get<any[]>('/network/connections'),
  partnerRequests: () => api.get<any[]>('/network/requests'),
  createPartnerRequest: (message: string) =>
    api.post<any>(`/network/requests?message=${encodeURIComponent(message)}`),
  saved: () => api.get<any[]>('/saved'),
  saveItem: (item_type: string, item_id: string) =>
    api.post<any>(`/saved?item_type=${encodeURIComponent(item_type)}&item_id=${encodeURIComponent(item_id)}`),
  threads: () => api.get<any[]>('/chats/threads'),
  createThread: (subject: string) =>
    api.post<any>(`/chats/threads?subject=${encodeURIComponent(subject)}`),
  messages: (threadId: string) => api.get<any[]>(`/chats/threads/${threadId}/messages`),
  sendMessage: (threadId: string, text: string) =>
    api.post<any>(`/chats/threads/${threadId}/messages`, { text }),
  notifications: () => api.get<any[]>('/notifications'),
  readAllNotifications: () => api.post<any>('/notifications/read-all'),
  documents: () => api.get<any[]>('/documents'),
  analytics: () => api.get<any>('/analytics/overview'),
  settings: () => api.get<any>('/settings'),
  assessments: () => api.get<any[]>('/assessments/mine'),
  startAssessment: (id: string) => api.post<any>(`/assessments/${id}/start`),
  submitAssessment: (id: string, score = 85) =>
    api.post<any>(`/assessments/${id}/submit?score=${score}`),
  timesheets: () => api.get<any[]>('/timesheets'),
  submitTimesheet: (hours: number) => api.post<any>(`/timesheets?hours=${hours}`),
  approveTimesheet: (id: string, status = 'Approved') =>
    api.patch<any>(`/timesheets/${id}?status_value=${encodeURIComponent(status)}`),
  employerApprovals: () => api.get<any[]>('/employer/approvals'),
  decideApproval: (id: string, status = 'Approved') =>
    api.patch<any>(`/employer/approvals/${id}?status_value=${encodeURIComponent(status)}`),
  employerClients: () => api.get<any[]>('/employer/clients'),
  employerTeam: () => api.get<any[]>('/employer/team'),
  employerSubscription: () => api.get<any>('/employer/subscription'),
  subscriptionCheckout: (plan = 'Growth') =>
    api.post<any>(`/employer/subscription/checkout?plan=${encodeURIComponent(plan)}`),
  hmShortlists: () => api.get<any[]>('/hm/shortlists'),
  hmScorecards: () => api.get<any[]>('/hm/scorecards'),
  createScorecard: (candidate_name: string, score: number, feedback: string) =>
    api.post<any>(
      `/hm/scorecards?candidate_name=${encodeURIComponent(candidate_name)}&score=${score}&feedback=${encodeURIComponent(feedback)}`,
    ),
  clientReqs: () => api.get<any[]>('/client/reqs'),
  clientVendors: () => api.get<any[]>('/client/vendors'),
  adminTrust: () => api.get<any[]>('/admin/trust'),
  startIdv: () => api.post<any>('/admin/trust/idv'),
  adminDisputes: () => api.get<any[]>('/admin/disputes'),
  helpArticles: () => api.get<any[]>('/help/articles', false),
  integrations: () => api.get<any>('/integrations/status', false),
};
