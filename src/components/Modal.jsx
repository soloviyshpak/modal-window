import Button from './Button';

export default function Modal({
  title,
  content,
  showCloseButton,
  setIsModalOpen,
}) {
  return (
    <div className="overlay" onClick={() => setIsModalOpen(false)}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        {showCloseButton && (
          <Button type="closeButton" onClick={() => setIsModalOpen(false)}>
            &times;
          </Button>
        )}

        <h2 className="modalHeader">{title}</h2>
        <div className="modalBody">{content}</div>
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
