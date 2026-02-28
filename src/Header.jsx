import { useEffect } from 'react';
import ctdLogo from './assets/icons/mono-blue-logo.svg';
import shoppingCart from './assets/icons/shoppingCart.svg';

function Header({ cart }) {
  useEffect(() => {
    cart.forEach((item) => {
      console.log(item.baseName, item.cartItemId);
    });
    if (cart.length > 0) {
      console.log('--end of cart--');
    }
  });

  return (
    <header>
      <div>
        <a className="siteBranding" href="/">
          <img src={ctdLogo} alt="Code The Dream Logo" />
          <h1>CTD Swag</h1>
        </a>
      </div>
      <div className="userActions">
        <span>Welcome, Guest!</span>
      </div>
      <div className="shoppingCart">
        <button type="button">
          <img src={shoppingCart} alt="" />
          <p className="cartCount">{cart.length}</p>
        </button>
      </div>
    </header>
  );
}

export default Header;
