import { SupportForm } from "../forms";
import { Modal } from "./modal";

export const SupportModal = ({
  open,
  closeAction,
}: {
  open: boolean;
  closeAction: () => void;
}) => {
  return (
    <Modal open={open} closeAction={closeAction} labelledBy="support-title">
      <SupportForm closeAction={closeAction} />
    </Modal>
  );
};
