import placeholder from './assets/placeholder.png';

function Cart({ cart, handleCloseCart }) {
  function getCartPrice() {
    return cart.reduce((acc, item) => acc + item.price, 0).toFixed(2);
  }

  return (
    <>
      <div className="cartScreen"></div>
      <div className="cartListWrapper">
        {cart.length === 0 ? (
          <p>cart is empty</p>
        ) : (
          <ul className="cartList">
            {cart.map((item) => {
              return (
                <li className="cartListItem" key={item.cartItemId}>
                  <img src={placeholder} alt="" />
                  <h2>{item.baseName}</h2>
                  <div className="cartListItemSubtotal">
                    <p>${item.price}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
        <h2>Cart Total: ${getCartPrice()}</h2>
        <button onClick={handleCloseCart}>Close Cart</button>
      </div>
    </>
  );
}

export default Cart;
