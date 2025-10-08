'use-client';

type PaginationProps = {
  page: number;
  totalPages: number;
  setPage: (p: number) => void;
};

const Pagination = ({ page, totalPages, setPage }: PaginationProps) => {
  const prev = () => setPage(Math.max(1, page - 1));
  const next = () => setPage(Math.min(totalPages, page + 1));

  return (
    <div className="flex items-center justify-center gap-2 mt-4">
      <button
        onClick={prev}
        disabled={page === 1}
        className="px-3 py-1 rounded bg-gray-200 disabled:opacity-50 text-black"
      >
        Prev
      </button>

      <span>
        Page {page} of {totalPages}
      </span>

      <button
        onClick={next}
        disabled={page === totalPages}
        className="px-3 py-1 rounded bg-gray-200 disabled:opacity-50  text-black"
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
