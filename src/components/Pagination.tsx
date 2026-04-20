import { useProductStore } from "../store/productStore";

export default function Pagination() {
  const { page, nextPage, prevPage } = useProductStore();

  return (
    <div className="pagination">
      <button
        className="page_btn"
        onClick={prevPage}
        disabled={page === 0}
      >
        ← Prev
      </button>

      <span className="page_info">Page {page + 1}</span>

      <button className="page_btn" onClick={nextPage}>
        Next →
      </button>
    </div>
  );
}