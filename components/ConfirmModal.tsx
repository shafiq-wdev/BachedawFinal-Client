"use client";

import Modal from "./Modal";

export default function ConfirmModal({ open, title, message, confirmText = "Confirm", onConfirm, onCancel, loading }: {
  open: boolean; title: string; message: string; confirmText?: string; onConfirm: () => void; onCancel: () => void; loading?: boolean;
}) {
  return (
    <Modal open={open} onClose={onCancel} title={title}>
      <p className="text-sm text-slate-600">{message}</p>
      <div className="mt-5 flex justify-end gap-2">
        <button onClick={onCancel} className="rounded-lg border px-3 py-1.5">Cancel</button>
        <button onClick={onConfirm} disabled={loading} className="rounded-lg bg-rose-600 px-3 py-1.5 text-white disabled:opacity-50">
          {loading ? "Working…" : confirmText}
        </button>
      </div>
    </Modal>
  );
}
