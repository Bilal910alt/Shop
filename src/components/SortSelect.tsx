
import { useProductStore } from "../store/productStore";

export default function SortSelect() {
  const setSort = useProductStore((s) => s.setSort);

  return (
    <select className="selet" onChange={(e) => setSort(e.target.value)}>
      <option value="">Default</option>
      <option value="price">Price</option>
      <option value="stock">Stock</option>
    </select>
  );
}