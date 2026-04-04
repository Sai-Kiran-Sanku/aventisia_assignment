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
        className="flex h-full w-full max-w-xl flex-col bg-white px-6 py-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between border-b border-gray-200 pb-4">
          <div>
            <h2 style={{ color: '#111827', fontWeight: 800 }}>
              Create New Knowledge Base
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Best for quick answers from documents, websites and text files.
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-2xl text-gray-500 transition hover:text-[#4F46E5]"
          >
            &times;
          </button>
        </div>

        <form
          className="mt-6 flex flex-1 flex-col overflow-hidden"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="flex flex-1 flex-col gap-5 overflow-y-auto pr-1">
            <div>
              <label className="block text-sm font-semibold text-gray-900">
                Name (Cannot be edited later)*
              </label>
              <input
                type="text"
                name="name"
                placeholder="Name"
                className="mt-1 w-full rounded-md border border-gray-200 p-2.5 text-sm text-gray-900 placeholder:text-gray-500 focus:border-[#4F46E5] focus:outline-none"
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-900">
                Description
              </label>
              <textarea
                name="description"
                placeholder="Description"
                rows={5}
                className="mt-1 w-full rounded-md border border-gray-200 p-2.5 text-sm text-gray-900 placeholder:text-gray-500 focus:border-[#4F46E5] focus:outline-none"
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-900">
                Vector Store*
              </label>
              <select
                name="vectorStore"
                className="mt-1 w-full rounded-md border border-gray-200 p-2.5 text-sm text-gray-900 focus:border-[#4F46E5] focus:outline-none"
                onChange={handleChange}
              >
                <option>Qdrant</option>
                <option>Pinecone</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-900">
                LLM Embedding Model*
              </label>
              <select
                name="embeddingModel"
                className="mt-1 w-full rounded-md border border-gray-200 p-2.5 text-sm text-gray-900 focus:border-[#4F46E5] focus:outline-none"
                onChange={handleChange}
              >
                <option>text-embedding-ada-002</option>
                <option>text-embedding-3-small</option>
              </select>
            </div>
          </div>

          <div className="mt-6 flex justify-end border-t border-gray-200 pt-5">
            <button
              type="submit"
              className="rounded-lg bg-[#4F46E5] px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[#1E1B4B]"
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
