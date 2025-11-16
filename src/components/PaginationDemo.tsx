import usePagination from "../hooks/usePagination";

export default function PaginationDemo() {
  const items = Array.from({ length: 100 }, (_, i) => `Item ${i + 1}`);

  const {
    currentPage,
    totalPages,
    startIndex,
    endIndex,
    nextPage,
    prevPage,
    canNextPage,
    canPrevPage,
    setPage,
  } = usePagination({
    totalItems: items.length,
    itemsPerPage: 10,
    initialPage: 1,
  });

  const pageItems = items.slice(startIndex, endIndex + 1);

  return (
    <div className="p-6 max-w-xl mx-auto bg-white rounded-lg shadow">
      <h2 className="text-xl font-semibold mb-4">Pagination Demo</h2>

      <p className="mb-2">
        Page <span className="font-bold">{currentPage}</span> of{" "}
        <span className="font-bold">{totalPages}</span>
      </p>

      <ul className="mb-4 space-y-1">
        {pageItems.map((item) => (
          <li key={item} className="p-2 bg-gray-100 rounded">
            {item}
          </li>
        ))}
      </ul>

      <div className="flex gap-2 mb-4">
        <button
          onClick={prevPage}
          disabled={!canPrevPage}
          className="px-3 py-1 bg-blue-500 text-white rounded disabled:bg-gray-300"
        >
          Previous
        </button>

        <button
          onClick={nextPage}
          disabled={!canNextPage}
          className="px-3 py-1 bg-blue-500 text-white rounded disabled:bg-gray-300"
        >
          Next
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {Array.from({ length: totalPages }, (_, n) => (
          <button
            key={n}
            onClick={() => setPage(n + 1)}
            className={`px-3 py-1 rounded ${
              currentPage === n + 1
                ? "bg-blue-600 text-white"
                : "bg-gray-200 hover:bg-gray-300"
            }`}
          >
            {n + 1}
          </button>
        ))}
      </div>
    </div>
  );
}
