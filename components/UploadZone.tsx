"use client";

import { useRef, useState } from "react";
import { UploadCloud, FileText } from "lucide-react";

interface UploadZoneProps {
  onFileSelect: (file: File) => void;
  disabled?: boolean;
  selectedFileName?: string | null;
}

export default function UploadZone({
  onFileSelect,
  disabled,
  selectedFileName,
}: UploadZoneProps) {
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  function handleFiles(files: FileList | null) {
    if (files && files.length > 0) {
      onFileSelect(files[0]);
    }
  }

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setDragOver(true);
      }}
      onDragLeave={() => setDragOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragOver(false);
        handleFiles(e.dataTransfer.files);
      }}
      className={`rounded-2xl border-2 border-dashed p-10 sm:p-14 text-center transition-colors duration-200 ${
        dragOver
          ? "border-[var(--good)] bg-[var(--good-soft)]"
          : "border-[var(--border)] bg-[var(--card)]"
      }`}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.docx"
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />

      <div className="flex flex-col items-center gap-4">
        {selectedFileName ? (
          <>
            <FileText size={40} className="text-[var(--good)]" />
            <p className="text-sm text-[var(--muted)]">{selectedFileName}</p>
          </>
        ) : (
          <UploadCloud size={40} className="text-[var(--muted)]" />
        )}

        <button
          onClick={() => inputRef.current?.click()}
          disabled={disabled}
          className="font-display font-semibold text-base bg-[var(--ink)] text-[var(--bg)] rounded-full px-7 py-3.5 hover:opacity-90 active:scale-[0.98] transition disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {selectedFileName ? "Upload a different resume" : "Upload your resume"}
        </button>

        <p className="text-xs text-[var(--muted)]">
          PDF or DOCX, up to 5MB — or drag and drop
        </p>
      </div>
    </div>
  );
}
