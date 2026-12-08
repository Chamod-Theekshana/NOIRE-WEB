import { ProductCard } from "./ProductCard";
import type { Product } from "@/types";

interface ProductGridProps {
  products: Product[];
  columns?: 2 | 3 | 4;
}

export function ProductGrid({ products, columns = 4 }: ProductGridProps) {
  const gridColsClass =
    columns === 3
      ? "grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10 max-md:gap-x-3 max-md:gap-y-7"
      : columns === 2
        ? "grid-cols-2 gap-x-6 gap-y-10 max-md:gap-x-3 max-md:gap-y-7"
        : "grid-cols-2 md:grid-cols-4 gap-[25px] max-lg:gap-[15px] max-md:gap-x-[12px] max-md:gap-y-[26px]";

  return (
    <div className={`grid ${gridColsClass}`}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
