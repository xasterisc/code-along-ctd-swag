import placeholder from './assets/placeholder.png';

function ProductCard({ id, baseName, baseDescription, handleAddItemToCart }) {
  return (
    <li className="itemCard">
      <div className="itemPreview">
        <img src={placeholder} alt="product preview placeholder" />
      </div>
      <div className="itemCopy">
        <h2>{baseName}</h2>
        <p>{baseDescription}</p>
        <button onClick={() => handleAddItemToCart(id)}>Add to Cart</button>
      </div>
    </li>
  );
}

export default ProductCard;
