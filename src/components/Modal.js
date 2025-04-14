import React from 'react';

const Modal = ({ product, closeModal }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-lg w-11/12 max-w-lg">
        <button onClick={closeModal} className="absolute top-4 right-4 text-gray-500">X</button>
        <h2 className="text-2xl font-semibold mb-4">{product.name}</h2>
        <img src={product.image} alt={product.name} className="w-full h-64 object-cover mb-4 rounded-lg" />
        <p className="text-gray-600 mb-4">{product.description}</p>
        <p className="text-xl font-bold">{product.price}</p>
        <button className="bg-slate-600 text-white px-6 py-2 mt-4 rounded-md hover:bg-zinc-950 transition">
          Buy Now
        </button>
      </div>
    </div>
  );
};

export default Modal;
