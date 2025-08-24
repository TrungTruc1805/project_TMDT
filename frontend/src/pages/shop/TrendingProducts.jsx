import React, { useState } from 'react';
import ProductCards from './ProductCards';
import { useFetchAllProductsQuery } from '../../redux/features/products/productsApi';

const TrendingProducts = () => {
  const [visibleProducts, setVisibleProducts] = useState(8);

  const { data, isLoading, isError } = useFetchAllProductsQuery({
    featured: true,     // chỉ lấy sản phẩm đã Make Trending
    page: 1,
    limit: visibleProducts,
  });

  const items = data?.products ?? [];
  const total = data?.totalProducts ?? 0;

  const loadMoreProducts = () => setVisibleProducts((prev) => prev + 4);

  return (
    <section id="trending" className="section__container product__container">
      <h2 className="section__header">Trending Products</h2>
      <p className="section__subheader mb-12">
        Discover the Hottest Picks: Elevate Your Style with Our Curated
        Collection of Trending Women&apos;s Fashion Products.
      </p>

      {isLoading && <p>Loading...</p>}
      {isError && <p>Error loading products.</p>}
      {items.length > 0 && <ProductCards products={items} />}

      <div className="product__btn">
        {items.length < total && (
          <button className="btn" onClick={loadMoreProducts}>
            Load More
          </button>
        )}
      </div>
    </section>
  );
};

export default TrendingProducts;