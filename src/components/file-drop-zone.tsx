import type { FC } from "react";

import type { FileRejection } from "react-dropzone";

import { useDropzone } from "react-dropzone";

import { useUI } from "@core/contexts/UIContext";

interface FileDropzoneProps {
  onUpload: (files: File[]) => void;
  accept?: Record<string, string[]>;
  maxSizeMB?: number;
  multiple?: boolean;
}

const FileDropzone: FC<FileDropzoneProps> = ({
  onUpload,
  accept = { "image/*": [] },
  maxSizeMB = 10,
  multiple = true,
}) => {
  const { showToast } = useUI();
  const maxSize = maxSizeMB * 1024 * 1024;

  const onDrop = (acceptedFiles: File[], rejectedFiles: FileRejection[]) => {
    if (rejectedFiles.length > 0) {
      rejectedFiles.forEach(({ file, errors }) => {
        errors.forEach((err) => {
          showToast({ type: "error", message: `${file.name}: ${err.code}` });
        });
      });
    }

    if (acceptedFiles.length > 0) onUpload(acceptedFiles);
  };

  const { getRootProps, getInputProps, isDragActive, acceptedFiles } = useDropzone({
    onDrop, accept, maxSize, multiple,
  });

  const selectedFile = acceptedFiles[0];

  return (
    <div
      {...getRootProps()}
      className={`t2c-dropzone${isDragActive ? " t2c-dropzone-active" : ""}`}
    >
      <input {...getInputProps()} />

      <div className="t2c-dropzone-icon">
        {selectedFile ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <polyline points="9 15 12 18 15 15" />
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
            <polyline points="17 8 12 3 7 8" />
            <line x1="12" y1="3" x2="12" y2="15" />
          </svg>
        )}
      </div>

      <p className="t2c-dropzone-title">
        {isDragActive
          ? "Drop your file here"
          : selectedFile
          ? selectedFile.name
          : "Drag & drop a file, or click to browse"}
      </p>
      <p className="t2c-dropzone-meta">
        Accepted: .doc · .docx · .txt · .md &nbsp;·&nbsp; Max {maxSizeMB}MB
      </p>
    </div>
  );
};

export default FileDropzone;
