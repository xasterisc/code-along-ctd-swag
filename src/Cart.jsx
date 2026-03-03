import { useState } from 'react';
import placeholder from './assets/placeholder.png';

function Cart({ cart, handleCloseCart, setCart }) {
  const [workingCart, setWorkingCart] = useState(cart);
  const [isFormDirty, setIsFormDirty] = useState(false);

  function getWorkingCartPrice() {
    return workingCart
      .reduce((acc, item) => acc + item.price * item.itemCount, 0)
      .toFixed(2);
  }

  function removeEmptyItems(cartArray) {
    return cartArray.filter((item) => item.itemCount > 0);
  }

  function handleUpdateField({ event, id }) {
    event.preventDefault();
    if (!isFormDirty) {
      setIsFormDirty(true);
    }
    const targetProduct = workingCart.find((item) => item.id === id);
    const targetIndex = workingCart.findIndex((item) => item.id === id);
    if (!targetProduct) {
      console.error('cart error: item not found');
      return;
    }
    if (event.target.value < 0 || event.target.value === '') {
      return;
    }
    const updatedProduct = {
      ...targetProduct,
      itemCount: parseInt(event.target.value, 10),
    };
    setWorkingCart([
      ...workingCart.slice(0, targetIndex),
      updatedProduct,
      ...workingCart.slice(targetIndex + 1),
    ]);
  }

  function handleCancel(e) {
    e.preventDefault();
    setIsFormDirty(false);
    setWorkingCart([...cart]);
  }

  function handleConfirm(e) {
    e.preventDefault();
    setCart(removeEmptyItems(workingCart));
    setIsFormDirty(false);
  }

  return (
    <>
      <div className="cartScreen"></div>
      <div className="cartListWrapper">
        {workingCart.length === 0 ? (
          <p>cart is empty</p>
        ) : (
          <form>
            <ul className="cartList">
              {workingCart.map((item) => {
                return (
                  <li className="cartListItem" key={item.id}>
                    <img src={placeholder} alt="" />
                    <h2>{item.baseName}</h2>
                    {item.variantName !== 'Default' ? (
                      <p>{item.variantName}</p>
                    ) : null}
                    <div className="cartListItemSubtotal">
                      <label>
                        Count:
                        <input
                          type="number"
                          value={item.itemCount}
                          onChange={(event) =>
                            handleUpdateField({ event, id: item.id })
                          }
                        />
                      </label>
                      <p>
                        Subtotal: $
                        {(item.price * item.itemCount).toFixed(2) || 0}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
            {isFormDirty && (
              <div>
                <button onClick={handleConfirm}>Confirm Update</button>
                <button onClick={handleCancel}>Cancel Update</button>
              </div>
            )}
          </form>
        )}
        <h2>Cart Total: ${getWorkingCartPrice() || 0}</h2>
        <button onClick={handleCloseCart}>CloseCart</button>
      </div>
    </>
  );
}

export default Cart;
