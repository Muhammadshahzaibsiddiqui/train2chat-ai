# 🤖 Train2Chat AI

**Train2Chat AI** is a Next.js-based chatbot application that allows users to **train an AI using their own files** and then **chat with the bot based on that trained knowledge**. It features a clean, scalable **admin-style dashboard built with Material UI (MUI)**.

## 🚀 Features

- Upload files to train the chatbot on custom data
- Chat interface powered by trained knowledge
- Retrieval-Augmented Generation (RAG) for accurate responses
- Modern, responsive MUI Dashboard UI

## 🧠 AI Overview

- Custom document ingestion with chunking and embeddings
- Semantic search using Hugging Face embedding models
- Low-latency inference via (Groq, GPT & Ollama) LLM APIs
- Modular architecture supporting.
  - FAISS / Pinecone vector databases
  - User authentication
  - Multi-tenant knowledge bases
  - Cloud storage (S3 / GCS)
- File upload → chunking → embeddings → semantic search

## 🛠 Tech Stack

- **Framework:** Next.js
- **UI:** Material UI (MUI)
- **AI:** Groq, Hugging Face
- **Backend:** Next.js API Routes

## ⚙️ Installation

```bash
npm install
npm run dev
```

## 🏗 System Architecture

![System Architecture Diagram](./public/images/architecture-diagram.png)

## 🖼 Demo Screenshots

### 📁 Train Bot – Upload & Training

![Train Bot Screenshot](./public/images/demo/train-bot.png)

### 💬 Chat Bot – AI Conversation

![Chat Bot Screenshot](./public/images/demo/chat-bot.png)
