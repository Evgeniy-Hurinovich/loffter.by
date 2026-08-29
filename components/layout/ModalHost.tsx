"use client";

import LeadForm from "@/components/forms/LeadForm";
import Modal from "@/components/ui/Modal";
import { useModal } from "@/components/providers/ModalProvider";

export default function ModalHost() {
  const { modal, close } = useModal();

  return (
    <>
      <Modal
        open={modal === "call"}
        onClose={close}
        kicker="Уровень 04 · Связь"
        title="Запросить звонок"
      >
        <LeadForm variant="call" />
      </Modal>
      <Modal
        open={modal === "contact"}
        onClose={close}
        kicker="Уровень 04 · Связь"
        title="Связаться с нами"
      >
        <LeadForm variant="contact" />
      </Modal>
    </>
  );
}
