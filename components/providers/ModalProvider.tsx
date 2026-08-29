"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

export type ModalKind = "call" | "contact" | null;

type ModalContextValue = {
  modal: ModalKind;
  openCall: () => void;
  openContact: () => void;
  close: () => void;
};

const ModalContext = createContext<ModalContextValue | null>(null);

export function ModalProvider({ children }: { children: React.ReactNode }) {
  const [modal, setModal] = useState<ModalKind>(null);

  const openCall = useCallback(() => setModal("call"), []);
  const openContact = useCallback(() => setModal("contact"), []);
  const close = useCallback(() => setModal(null), []);

  const value = useMemo(
    () => ({ modal, openCall, openContact, close }),
    [modal, openCall, openContact, close],
  );

  return (
    <ModalContext.Provider value={value}>{children}</ModalContext.Provider>
  );
}

export function useModal() {
  const ctx = useContext(ModalContext);
  if (!ctx) {
    throw new Error("useModal must be used within ModalProvider");
  }
  return ctx;
}
