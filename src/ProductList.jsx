import ProductCard from './ProductCard';

function ProductList({ inventory, handleAddItemToCart }) {
  return (
    <ul className="productList">
      {inventory.map((item) => {
        return (
          <ProductCard
            key={item.id}
            id={item.id}
            baseName={item.baseName}
            baseDescription={item.baseDescription}
            handleAddItemToCart={handleAddItemToCart}
          />
        );
      })}
    </ul>
  );
}

export default ProductList;
