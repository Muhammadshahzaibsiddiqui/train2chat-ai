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
          showToast({
            type: "error",
            message: `${file.name}: ${err.code}`,
          });
        });
      });
    }

    if (acceptedFiles.length > 0) {
      onUpload(acceptedFiles);
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept,
    maxSize,
    multiple,
  });

  return (
    <div
      {...getRootProps()}
      style={{
        border: "2px dashed #aaa",
        padding: 50,
        textAlign: "center",
        borderRadius: 8,
        backgroundColor: 'transparent',
        cursor: "pointer",
      }}
    >
      <input {...getInputProps()} />

      <p>
        {isDragActive
          ? "Drop the files here..."
          : "Drag & drop files here, or click to select"}
      </p>
      <small>Accepted file types: .doc, .docx, .txt, .md</small><br />
      <small>Max size: {maxSizeMB}MB</small>
    </div>
  );
};

export default FileDropzone;
