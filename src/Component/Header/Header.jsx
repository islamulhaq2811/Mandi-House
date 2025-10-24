import React from 'react';
import './Header.css';
import logo from '/Mandi-house-logo.PNG';
import { HeaderData } from '../../Data';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShoppingCart, faPhone, faLocationDot } from '@fortawesome/free-solid-svg-icons';

const Header = () => {
  const { img } = HeaderData;

  return (
    <div className="header">
      <div className="header-top">
        {/* Left side buttons */}
        <div className="button-group">
          <button className="location-btn">
            <FontAwesomeIcon icon={faLocationDot} /> Change Location
          
          </button>

          <button className="phone-btn">
            <FontAwesomeIcon icon={faPhone} /> 0331 0222233
          </button>
        </div>

        {/* Right side cart icon */}
        <div className="cart-icon">
          <FontAwesomeIcon icon={faShoppingCart} />
          <span className="cart-count">0</span>
        </div>
      </div>

      <div
        className="header-img"
        style={{ backgroundImage: `url(${img})` }}
      ></div>
    </div>
  );
};

export default Header;
