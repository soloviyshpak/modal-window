import Button from './Button';
import Modal from './Modal';

export default function Main({ isModalOpen, openModal, closeModal }) {
  return (
    <>
      <h1 className="title">Universal Modal Component</h1>
      <Button type="button" onClick={() => openModal()}>
        Open Modal
      </Button>

      {isModalOpen && (
        <Modal
          title="Confirm Your Action"
          content="Are you sure you want to proceed? This action cannot be undone."
          showCloseButton
          closeModal={closeModal}
        />
      )}
    </>
  );
}
