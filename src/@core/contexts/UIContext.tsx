"use client";

import {
  createContext,
  useContext,
  useState
} from "react";

import type {
  ReactNode
} from "react";

import Alert from '@mui/material/Alert';

import Snackbar from '@mui/material/Snackbar';

import GradientCircularProgress from "@core/components/mui/GradientCircularProgress";

import { useSettings } from '@core/hooks/useSettings'

type ToastType = "success" | "error" | "info" | "warning";

type Toast = {
  message: string;
  type: ToastType;
};

type UIContextType = {
  loading: boolean;
  setLoading: (value: boolean) => void;
  showToast: (toast: Toast) => void;
};

const UIContext = createContext<UIContextType | undefined>(undefined);

export function UIProvider({ children }: { children: ReactNode }) {

  // Hooks
  const { settings } = useSettings()

  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<Toast | null>(null);

  const showToast = (toast: Toast) => {
    setToast(toast);
    setTimeout(() => setToast(null), 5000);
  };

  return (
    <UIContext.Provider value={{ loading, setLoading, showToast }}>
      {children}

      {/* 🔔 Toast */}
      {toast && (<Snackbar
        open={true}
        autoHideDuration={5000}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert variant="filled" severity={
          toast.type === "success"
            ? "success"
            : toast.type === "error"
              ? "error"
              : toast.type === "warning"
                ? "warning"
                : "info"
        }>
          {toast.message}
        </Alert>
      </Snackbar>)
      }

      {/* ⏳ Global Loader */}
      {
        loading && (
          <div className={`fixed inset-0 z-[2000] flex items-center justify-center bg-${settings.mode == 'dark' ? 'white' : 'black'}/30 backdrop-blur-sm`}>
            <GradientCircularProgress />
          </div>
        )
      }
    </UIContext.Provider >
  );
}

export function useUI() {
  const context = useContext(UIContext);

  if (!context) {
    throw new Error("useUI must be used inside UIProvider");
  }

  return context;
}
