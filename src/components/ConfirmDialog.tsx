import React from 'react';
import { useUIStore } from '@/store/useUIStore';

export const ConfirmDialog: React.FC = () => {
  const confirmDialog = useUIStore((s) => s.confirmDialog);
  const closeConfirm = useUIStore((s) => s.closeConfirm);

  if (!confirmDialog) return null;

  return (
    <div
      className="fixed inset-0 z-[85] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm dark:bg-black/75"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="confirm-title"
    >
      <div className="glass-ui w-full max-w-sm rounded-3xl border border-black/15 bg-[#F6F1E7]/95 p-6 text-[#050B14] dark:border-[#E9DCC6]/20 dark:bg-[#050B14]/95 dark:text-[#F6F1E7]">
        <h2 id="confirm-title" className="font-editorial text-2xl">
          {confirmDialog.title || 'Confirm Action'}
        </h2>
        <p className="mt-2 text-sm text-[#0E3A47] dark:text-[#A3C4C7]">
          {confirmDialog.message || 'Are you sure you want to proceed?'}
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={closeConfirm}
            className="rounded-full border border-black/20 px-5 py-2 text-xs uppercase tracking-[0.18em] dark:border-white/20 dark:text-[#E9DCC6]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              confirmDialog.onConfirm();
              closeConfirm();
            }}
            className="rounded-full bg-[#050B14] px-5 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#F6F1E7] dark:bg-[#D9A55B] dark:text-[#050B14]"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};
