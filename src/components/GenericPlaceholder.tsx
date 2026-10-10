import { FileText } from 'lucide-react';

export default function GenericPlaceholder({ title, description }: { title: string, description: string }) {
  return (
    <div className="flex flex-col gap-5 animate-fade-in text-left">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold font-display text-gray-900 dark:text-white">{title}</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{description}</p>
        </div>
      </div>

      <div className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden flex flex-col h-full p-10 items-center justify-center min-h-[350px]">
        <div className="h-12 w-12 bg-gray-100 dark:bg-slate-800 rounded-full flex items-center justify-center text-gray-400 mb-4">
          <FileText className="h-5 w-5" />
        </div>
        <p className="text-sm font-bold text-gray-700 dark:text-gray-200">No data available</p>
        <p className="text-xs text-gray-500 mt-1 text-center max-w-sm">There are no records to display in this view yet.</p>
      </div>
    </div>
  );
}
