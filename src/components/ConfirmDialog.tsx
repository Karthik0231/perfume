import React from 'react';
import { useUIStore } from '@/store/useUIStore';

export const ConfirmDialog: React.FC = () => {
  const confirmDialog = useUIStore((s) => s.confirmDialog);
  const closeConfirm = useUIStore((s) => s.closeConfirm);

  if (!confirmDialog) return null;

  return (
    <div
      className="fixed inset-0 z-[85] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="confirm-title"
    >
      <div className="glass-ui w-full max-w-sm rounded-3xl border border-[#E9DCC6]/20 bg-[#050B14]/95 p-6 text-[#F6F1E7]">
        <h2 id="confirm-title" className="font-editorial text-2xl">
          {confirmDialog.title || 'Confirm Action'}
        </h2>
        <p className="mt-2 text-sm text-[#A3C4C7]">
          {confirmDialog.message || 'Are you sure you want to proceed?'}
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={closeConfirm}
            className="rounded-full border border-white/20 px-5 py-2 text-xs uppercase tracking-[0.18em] text-[#E9DCC6] hover:border-white/40"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              confirmDialog.onConfirm();
              closeConfirm();
            }}
            className="rounded-full bg-[#D9A55B] px-5 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#050B14]"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};
