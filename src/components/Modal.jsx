import Button from './Button';

export default function Modal({ title, content, showCloseButton, closeModal }) {
  return (
    <div className="overlay" onClick={() => closeModal()}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        {showCloseButton && (
          <Button type="closeButton" onClick={() => closeModal()}>
            &times;
          </Button>
        )}

        <h2 className="modalHeader">{title}</h2>
        <div className="modalBody">{content}</div>
        <div className="modalFooter">
          <Button type="secondaryButton" onClick={() => closeModal()}>
            Cancel
          </Button>
          <Button
            type="primaryButton"
            onClick={() => {
              alert('Ok');
              closeModal();
            }}
          >
            Yes, Continue
          </Button>
        </div>
      </div>
    </div>
  );
}
