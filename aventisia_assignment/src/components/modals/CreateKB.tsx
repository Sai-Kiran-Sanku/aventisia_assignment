import { useState, type ChangeEvent } from 'react';

type CreateKBModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

type FormData = {
  name: string;
  description: string;
  vectorStore: string;
  embeddingModel: string;
};

const CreateKBModal = ({ isOpen, onClose }: CreateKBModalProps) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    vectorStore: 'Qdrant',
    embeddingModel: 'text-embedding-ada-002'
  } satisfies FormData);

  if (!isOpen) return null;

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-2xl flex-col bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header */}
        <div className="flex items-start justify-between border-b pb-4">
          <div>
            <h2 className="text-xl font-bold text-gray-800">Create New Knowledge Base</h2>
            <p className="mt-1 text-sm text-gray-500">
              Best for quick answers from documents, websites and text files.
            </p>
          </div>
          <button 
            onClick={onClose} 
            className="text-gray-400 hover:text-gray-600 text-2xl"
          >
            &times;
          </button>
        </div>

        {/* Form */}
        <form className="mt-6 flex flex-1 flex-col space-y-4 overflow-y-auto" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="block text-sm font-semibold text-gray-700">Name (Cannot be edited later)*</label>
            <input
              type="text"
              name="name"
              placeholder="Name"
              className="mt-1 w-full rounded-md border border-gray-300 p-2.5 text-sm focus:border-indigo-500 focus:outline-none"
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700">Description</label>
            <textarea
              name="description"
              placeholder="Description"
              rows={3}
              className="mt-1 w-full rounded-md border border-gray-300 p-2.5 text-sm focus:border-indigo-500 focus:outline-none"
              onChange={handleChange}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-semibold text-gray-700">Vector Store*</label>
              <select 
                name="vectorStore"
                className="mt-1 w-full rounded-md border border-gray-300 p-2.5 text-sm focus:border-indigo-500 focus:outline-none"
                onChange={handleChange}
              >
                <option>Qdrant</option>
                <option>Pinecone</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700">LLM Embedding Model*</label>
              <select 
                name="embeddingModel"
                className="mt-1 w-full rounded-md border border-gray-300 p-2.5 text-sm focus:border-indigo-500 focus:outline-none"
                onChange={handleChange}
              >
                <option>text-embedding-ada-002</option>
                <option>text-embedding-3-small</option>
              </select>
            </div>
          </div>

          {/* Footer Buttons */}
          <div className="mt-auto flex justify-end border-t pt-6">
            <button
              type="submit"
              className="rounded-lg bg-indigo-600 px-6 py-2.5 text-sm font-bold text-white transition hover:bg-indigo-700"
            >
              Create
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateKBModal;
