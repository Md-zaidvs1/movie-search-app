function Pagination({ page, setPage, totalResults }) {
  const totalPages = Math.ceil(totalResults / 10);

  return (
    <div className="flex justify-center gap-4 mt-6">
      <button
        disabled={page === 1}
        onClick={() => setPage(page - 1)}
        className="bg-gray-300 px-4 py-2"
      >
        Prev
      </button>

      <span className="px-4 py-2">{page}</span>

      <button
        disabled={page === totalPages}
        onClick={() => setPage(page + 1)}
        className="bg-gray-300 px-4 py-2"
      >
        Next
      </button>
    </div>
  );
}

export default Pagination;