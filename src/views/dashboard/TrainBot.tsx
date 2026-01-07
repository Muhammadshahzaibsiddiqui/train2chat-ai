"use client";

import { useState, useEffect } from "react";

import Typography from '@mui/material/Typography';

import Button from '@mui/material/Button';

import Table from '@/components/Table'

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
      showToast({
        type: "error",
        message: "No file selected for upload",
      });
      setLoading(false);

      return;
    }

    const res = await BotServices.knowledgeUpload(formData);

    setFormData(null);

    if (res?.success === false) {
      showToast({
        type: "error",
        message: res?.error,
      });
      setLoading(false);

      return;
    }

    showToast({
      type: "success",
      message: res?.message,
    });

    fetchKnowledgeFilesList();
    setLoading(false);
  };

  const handleTrain = async () => {
    setLoading(true);

    const res = await BotServices.trainBot()

    if (res?.success === false) {
      showToast({
        type: "error",
        message: res?.error,
      });
      setLoading(false);

      return;
    }

    showToast({
      type: "success",
      message: res?.message,
    });

    setLoading(false);
  };

  async function fetchKnowledgeFilesList() {
    setLoading(true);

    const res = await BotServices.knowledgeFilesList()

    setFilesList(res?.data?.files ?? []);
    setLoading(false);
  }

  useEffect(() => {
    fetchKnowledgeFilesList()
  }, []);

  const handleDeleteFile = async (file: string) => {
    setLoading(true);

    const res = await BotServices.knowledgeFileDelete(file)

    if (res?.success === false) {
      showToast({
        type: "error",
        message: res?.error,
      });
      setLoading(false);

      return;
    }

    showToast({
      type: "success",
      message: res?.message,
    });

    fetchKnowledgeFilesList();

    setLoading(false);
  };

  const columns = [
    {
      key: "file",
      header: "Knowledge File",
    },
    {
      key: "action",
      header: "Action",
      render: (_: string, row: { id: string; file: string }) => {
        return (
          <button
            onClick={() => handleDeleteFile(row.file)}
            className="rounded cursor-pointer bg-red-500 px-3 py-1 text-xs font-medium text-white hover:bg-red-600"
          >
            Delete
          </button>
        );
      },
    },
  ]

  return (
    <div className="px-5">
      <Typography variant='h4' align="center" className="font-bold mt-8 mb-8">Train Bot</Typography>

      <FileDropzone
        accept={{
          "application/msword": [".doc"],
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
          "text/plain": [".txt"],
          "text/markdown": [".md"]
        }}
        maxSizeMB={1}
        onUpload={handleUpload}
      />

      {/* Train Button */}
      <Button variant="contained" className="mt-4 w-full" onClick={handleUploadKnowledge}>
        Upload Knowledge
      </Button>

      <Button variant="outlined" className="mt-4 w-full" onClick={handleTrain}>
        🚀 Train Bot
      </Button>

      <div className="mt-5">
        <Table columns={columns} data={filesList} />
      </div>
    </div>
  );
}
