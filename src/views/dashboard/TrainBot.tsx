"use client";

import { useState, useEffect } from "react";

import Table from '@/components/Table';
import FileDropzone from "@components/file-drop-zone";
import { useUI } from "@core/contexts/UIContext";
import { BotServices } from "@/services/bot";

export default function TrainBotPage() {
  const { setLoading, showToast } = useUI();
  const [formData, setFormData] = useState<FormData | null>(null);
  const [filesList, setFilesList] = useState<[]>([]);

  const handleUpload = (files: File[]) => {
    if (files.length === 0) return;

    const form = new FormData();

    form.append("file", files[0]);
    setFormData(form);
  };

  const handleUploadKnowledge = async () => {
    setLoading(true);

    if (!formData) {
      showToast({ type: "error", message: "No file selected for upload" });
      setLoading(false);

      return;
    }

    const res = await BotServices.knowledgeUpload(formData);

    setFormData(null);

    if (res?.success === false) {
      showToast({ type: "error", message: res?.error });
      setLoading(false);

      return;
    }

    showToast({ type: "success", message: res?.message });
    fetchKnowledgeFilesList();
    setLoading(false);
  };

  const handleTrain = async () => {
    setLoading(true);

    const res = await BotServices.trainBot();

    if (res?.success === false) {
      showToast({ type: "error", message: res?.error });
      setLoading(false);

      return;
    }

    showToast({ type: "success", message: res?.message });
    setLoading(false);
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  async function fetchKnowledgeFilesList() {
    setLoading(true);

    const res = await BotServices.knowledgeFilesList();

    setFilesList(res?.data?.files ?? []);
    setLoading(false);
  }

  useEffect(() => {
    fetchKnowledgeFilesList();
  }, []);

  const handleDeleteFile = async (file: string) => {
    setLoading(true);

    const res = await BotServices.knowledgeFileDelete(file);

    if (res?.success === false) {
      showToast({ type: "error", message: res?.error });
      setLoading(false);

      return;
    }

    showToast({ type: "success", message: res?.message });
    fetchKnowledgeFilesList();
    setLoading(false);
  };

  const columns = [
    { key: "file", header: "Knowledge File" },
    {
      key: "action",
      header: "Action",
      render: (_: string, row: { id: string; file: string }) => (
        <button onClick={() => handleDeleteFile(row.file)} className="t2c-delete-btn">
          Delete
        </button>
      ),
    },
  ];

  return (
    <div className="t2c-train-container">

      {/* Header */}
      <div className="t2c-train-header">
        <h1 className="t2c-train-title">Train Bot</h1>
        <p className="t2c-train-subtitle">
          Upload documents to build your AI knowledge base, then run training.
        </p>
      </div>

      {/* Upload Card */}
      <div className="t2c-train-card">
        <FileDropzone
          accept={{
            "application/msword": [".doc"],
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
            "text/plain": [".txt"],
            "text/markdown": [".md"],
          }}
          maxSizeMB={1}
          onUpload={handleUpload}
        />

        <div className="t2c-train-actions">
          <button onClick={handleUploadKnowledge} className="t2c-upload-btn">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
            Upload Knowledge
          </button>

          <button onClick={handleTrain} className="t2c-train-btn">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
            Train Bot
          </button>
        </div>
      </div>

      {/* Knowledge Files */}
      {filesList.length > 0 && (
        <div className="t2c-files-section">
          <h2 className="t2c-files-title">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
              <polyline points="14 2 14 8 20 8" />
            </svg>
            Knowledge Base
            <span style={{ fontWeight: 400 }}>({filesList.length})</span>
          </h2>
          <Table columns={columns} data={filesList} />
        </div>
      )}

    </div>
  );
}
