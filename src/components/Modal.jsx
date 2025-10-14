import Button from './Button';

export default function Modal({ setIsModalOpen }) {
  return (
    <div className="overlay" onClick={() => setIsModalOpen(false)}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <Button type="closeButton" onClick={() => setIsModalOpen(false)}>
          &times;
        </Button>
        <h2 className="modalHeader">Confirm Your Action</h2>
        <div className="modalBody">
          Are you sure you want to proceed? This action cannot be undone.
        </div>
        <div className="modalFooter">
          <Button type="secondaryButton" onClick={() => setIsModalOpen(false)}>
            Cancel
          </Button>
          <Button
            type="primaryButton"
            onClick={() => {
              alert('Ok');
              setIsModalOpen(false);
            }}
          >
            Yes, Continue
          </Button>
        </div>
      </div>
    </div>
  );
}
