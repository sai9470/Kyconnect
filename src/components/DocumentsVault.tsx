import { useEffect, useRef, useState } from 'react';
import { Download, FileSignature, FileText, FolderLock, Upload } from 'lucide-react';
import { resources } from '../api';
import { Button, EmptyState, IntegrationPlaceholder, Spinner, useToast } from '../ui';

export default function DocumentsVault() {
  const toast = useToast();
  const fileRef = useRef<HTMLInputElement>(null);
  const [docs, setDocs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showS3, setShowS3] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const rows = await resources.documents();
      setDocs(rows);
    } catch {
      setDocs([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const onUpload = async (file: File) => {
    setShowS3(true);
    const form = new FormData();
    form.append('file', file);
    try {
      const { api } = await import('../api');
      await api.upload(`/documents?doc_type=resume`, form);
      toast.push('Uploaded (S3 stub storage)', 'success');
      await load();
    } catch {
      toast.push('Upload failed — is API running?', 'error');
    }
  };

  return (
    <div className="flex w-full flex-col gap-5 animate-fade-in text-left" id="documents-vault">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">Documents Vault</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-[#64748B]">
            MSAs, NDAs, offers, RTR letters, and resume packs for your workspace.
          </p>
        </div>
        <Button
          size="sm"
          onClick={() => fileRef.current?.click()}
        >
          <Upload className="h-3.5 w-3.5" />
          Upload
        </Button>
        <input
          ref={fileRef}
          type="file"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) void onUpload(f);
            e.target.value = '';
          }}
        />
      </div>

      {showS3 && (
        <IntegrationPlaceholder
          name="Object storage (S3)"
          description="Files are accepted by the API and stored via a stub URL until S3_ENABLED is configured."
          onDismiss={() => setShowS3(false)}
        />
      )}

      <div className="grid gap-3 sm:grid-cols-3">
        {[
          { icon: FileSignature, label: 'Contracts', count: String(docs.filter((d) => d.doc_type === 'msa' || d.doc_type === 'nda').length || 0) },
          { icon: FileText, label: 'Resumes', count: String(docs.filter((d) => d.doc_type === 'resume').length || docs.length) },
          { icon: FolderLock, label: 'All docs', count: String(docs.length) },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-[#1A2C4E] dark:bg-[#0A1630]"
            >
              <Icon className="h-5 w-5 text-[#2445A6] dark:text-[#1DCBF2]" />
              <p className="mt-3 text-2xl font-black text-slate-900 dark:text-white">{card.count}</p>
              <p className="text-xs font-medium text-slate-500 dark:text-[#64748B]">{card.label}</p>
            </div>
          );
        })}
      </div>

      {loading ? (
        <div className="flex justify-center py-12"><Spinner /></div>
      ) : docs.length === 0 ? (
        <EmptyState title="No documents yet" description="Upload a resume or contract to populate the vault." actionLabel="Upload" onAction={() => fileRef.current?.click()} />
      ) : (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-[#1A2C4E] dark:bg-[#0A1630]">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-[10px] uppercase tracking-wider text-slate-400 dark:bg-[#070B19]">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {docs.map((d) => (
                <tr key={d.id} className="border-t border-slate-100 dark:border-[#1A2C4E]">
                  <td className="px-4 py-3 font-semibold text-slate-800 dark:text-white">{d.file_name || d.id}</td>
                  <td className="px-4 py-3 text-slate-500">{d.doc_type}</td>
                  <td className="px-4 py-3 text-slate-500">{d.status}</td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      className="inline-flex items-center gap-1 text-[#2445A6]"
                      onClick={async () => {
                        try {
                          const { api } = await import('../api');
                          const res = await api.get<any>(`/documents/${d.id}`);
                          toast.push(res.url || 'Signed URL ready (stub)', 'info');
                        } catch {
                          toast.push('Download unavailable', 'error');
                        }
                      }}
                    >
                      <Download className="h-3.5 w-3.5" /> Open
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
