import React from 'react';
import { Modal, Button } from 'react-bootstrap';

const DeleteConfirmationModal = ({ show, onCancel, onConfirm }) => (
  <Modal show={show} onHide={onCancel} centered backdrop="static">
    <Modal.Body className="text-center bg-light rounded-3 py-4">
      <i class="fas fa-trash cursor-pointer fa-2x"></i>
      <h5 className="fw-semibold text-dark mb-4">
        Are you sure you want<br />to delete this?
      </h5>

      <div className="d-flex">
        <Button
          variant="success"
          className="flex-fill rounded-0 rounded-start fw-bold"
          onClick={onCancel}
        >
          No
        </Button>
        <Button
          variant="danger"
          className="flex-fill rounded-0 rounded-end fw-bold"
          onClick={onConfirm}
        >
          Yes, Delete
        </Button>
      </div>
    </Modal.Body>
  </Modal>
);

export default DeleteConfirmationModal;
<i class="fa-thumbprint fa-light fa-trash"></i>
