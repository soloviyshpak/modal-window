import Button from './Button';
import Modal from './Modal';

export default function Main({ isModalOpen, setIsModalOpen }) {
  return (
    <>
      <h1 className="title">Universal Modal Component</h1>
      <Button
        type="button"
        onClick={() => setIsModalOpen(true)}
        setIsModalOpen={setIsModalOpen}
      >
        Open Modal
      </Button>

      {isModalOpen && <Modal setIsModalOpen={setIsModalOpen} />}
    </>
  );
}
