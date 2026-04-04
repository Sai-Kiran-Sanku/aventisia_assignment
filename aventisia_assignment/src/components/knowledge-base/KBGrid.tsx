import React, { useMemo, useState } from 'react';

const mockCards = Array.from({ length: 24 }, (_, index) => ({
  id: index + 1,
  title: `Test - Title ${index + 1}`,
  description:
    'Some dummy text for this knowledge card. You can replace this with your real content later.',
  createdOn: new Date(Date.now() - index * 86400000).toLocaleDateString(),
}));

const rowsPerPageOptions = [10, 20, 30];

const KBGrid = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [cardsPerPage, setCardsPerPage] = useState(10);
  const [openMenuId, setOpenMenuId] = useState<number | null>(null);

  const totalPages = Math.ceil(mockCards.length / cardsPerPage);

  const currentCards = useMemo(() => {
    const startIndex = (currentPage - 1) * cardsPerPage;
    return mockCards.slice(startIndex, startIndex + cardsPerPage);
  }, [currentPage, cardsPerPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    setOpenMenuId(null);
  };

  const handlePerPageChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setCardsPerPage(Number(event.target.value));
    setCurrentPage(1);
    setOpenMenuId(null);
  };

  return (
    <div className="space-y-6 p-6">
      {currentCards.length === 0 ? (
        <div className="flex min-h-[320px] items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-white">
          <p className="text-base font-medium text-gray-500">No KB Found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {currentCards.map((card) => (
            <article
              key={card.id}
              className="relative rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{card.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-500">
                    {card.description}
                  </p>
                </div>

                <div className="relative shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenMenuId((prev) => (prev === card.id ? null : card.id))
                    }
                    className="flex size-9 items-center justify-center rounded-full text-gray-500 transition hover:bg-[#EFEEFF] hover:text-[#4F46E5]"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="size-5"
                    >
                      <path d="M12 6.75a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM12 13.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM12 20.25a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" />
                    </svg>
                  </button>

                  {openMenuId === card.id ? (
                    <div className="absolute right-0 top-11 z-10 w-32 rounded-xl border border-gray-200 bg-white p-1 shadow-lg">
                      <button
                        type="button"
                        className="block w-full rounded-lg px-3 py-2 text-left text-sm text-gray-900 transition hover:bg-[#EFEEFF] hover:text-[#4F46E5]"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="block w-full rounded-lg px-3 py-2 text-left text-sm text-gray-500 transition hover:bg-[#EFEEFF] hover:text-[#4F46E5]"
                      >
                        Delete
                      </button>
                    </div>
                  ) : null}
                </div>
              </div>

              <div className="mt-5 border-t border-dashed border-gray-200 pt-4 text-sm text-gray-500">
                <span className="font-medium text-gray-900">Created On:</span>{' '}
                {card.createdOn}
              </div>
            </article>
          ))}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-gray-200 bg-white px-4 py-3 shadow-sm">
        <p className="text-sm text-gray-500">
          Rows {(currentPage - 1) * cardsPerPage + 1}-
          {Math.min(currentPage * cardsPerPage, mockCards.length)} of {mockCards.length}
        </p>

        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <span><b>Rows Per Page</b></span>
            <select
              value={cardsPerPage}
              onChange={handlePerPageChange}
              className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 focus:outline-none"
            >
              {rowsPerPageOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <p className="text-sm text-gray-500">
            <b>Page {currentPage} of {totalPages}</b>
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => handlePageChange(1)}
              className="rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-900 transition hover:bg-[#EFEEFF] hover:text-[#4F46E5] disabled:cursor-not-allowed disabled:opacity-50"
            >
              &lt;&lt;
            </button>

            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => handlePageChange(currentPage - 1)}
              className="rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-900 transition hover:bg-[#EFEEFF] hover:text-[#4F46E5] disabled:cursor-not-allowed disabled:opacity-50"
            >
              &lt;
            </button>

            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => handlePageChange(currentPage + 1)}
              className="rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-900 transition hover:bg-[#EFEEFF] hover:text-[#4F46E5] disabled:cursor-not-allowed disabled:opacity-50"
            >
              &gt;
            </button>

            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => handlePageChange(totalPages)}
              className="rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-900 transition hover:bg-[#EFEEFF] hover:text-[#4F46E5] disabled:cursor-not-allowed disabled:opacity-50"
            >
              &gt;&gt;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KBGrid;
