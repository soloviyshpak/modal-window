import Button from './Button';

export default function Modal({ setIsModalOpen }) {
  return (
    <div className="overlay" onClick={() => setIsModalOpen(false)}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <Button
          text="&times;"
          type="closeButton"
          onClick={() => setIsModalOpen(false)}
        />
        <h2 className="modalHeader">Confirm Your Action</h2>
        <div className="modalBody">
          Are you sure you want to proceed? This action cannot be undone.
        </div>
        <div className="modalFooter">
          <Button
            text="Cancel"
            type="secondaryButton"
            onClick={() => setIsModalOpen(false)}
          />
          <Button
            text="Yes, Continue"
            type="primaryButton"
            onClick={() => {
              alert('Ok');
              setIsModalOpen(false);
            }}
          />
        </div>
      </div>
    </div>
  );
}
