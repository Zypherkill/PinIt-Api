import React from 'react';
import './Modal.css';

function Modal({ isOpen, children, onClose }) {
	if (!isOpen) return null;

	return (
		<div className='modal-backdrop' onClick={onClose}>
			<div
				className='modal-inner'
				onClick={(e) => e.stopPropagation()} // förhindra stängning när man klickar på själva modalen
			>
				{children}
			</div>
		</div>
	);
}

export default Modal;
