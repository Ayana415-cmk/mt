import React from "react";
import { useDropzone } from "react-dropzone";

export default function UploadZone({ onFilesSelected }) {
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: (acceptedFiles) => onFilesSelected?.(acceptedFiles),
    multiple: true,
    accept: {
      "application/pdf": [".pdf"],
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
      "image/jpeg": [".jpg", ".jpeg"],
      "image/png": [".png"],
    },
    maxSize: 10 * 1024 * 1024,
  });

  return (
    <div
      {...getRootProps()}
      className={`relative overflow-hidden rounded-[2rem] border-2 border-dashed p-10 text-center transition-all duration-300 ${
        isDragActive
          ? "border-indigo-400 bg-indigo-50 shadow-2xl shadow-indigo-200"
          : "border-slate-200 bg-white/80 shadow-xl shadow-slate-200/70 hover:border-indigo-300 hover:bg-indigo-50/40"
      }`}
    >
      <input {...getInputProps()} />
      <div className="absolute -left-20 -top-20 h-56 w-56 rounded-full bg-indigo-200/30 blur-3xl" />
      <div className="absolute -bottom-20 -right-20 h-56 w-56 rounded-full bg-cyan-200/30 blur-3xl" />
      <div className="relative mx-auto max-w-lg">
        <div className="mx-auto grid h-20 w-20 place-items-center rounded-[1.75rem] bg-gradient-to-br from-indigo-600 to-sky-500 text-4xl text-white shadow-2xl shadow-indigo-200">⇧</div>
        <h3 className="mt-5 text-xl font-black text-slate-950">Drop resumes here</h3>
        <p className="mt-2 text-sm font-medium text-slate-500">
          Upload PDF, DOCX, JPG, or PNG files. The AI pipeline will parse, extract, and prepare candidates for ranking.
        </p>
        <button type="button" className="btn-primary mt-6">Browse files</button>
        <p className="mt-3 text-xs font-bold uppercase tracking-wider text-slate-400">Maximum 10 MB per file</p>
      </div>
    </div>
  );
}
