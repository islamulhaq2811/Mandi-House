import React from 'react';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <ul className="mandi-links">
        <li><a href="#Populer-item">Populer Item</a></li>
        <li><a href="#Hot-Appetizers">Hot Appetizers</a></li>
        <li><a href="#Salad-and-Cold-Appetizers">Salad and Cold Appetizers</a></li>
        <li><a href="#Chicken">Chicken</a></li>
        <li><a href="#Mutton">Mutton</a></li>
        <li><a href="#Grill">Grill</a></li>
        <li><a href="#Mix-Platter">Mix Platter</a></li>
        <li><a href="#Sea-Food">Sea Food</a></li>
        <li><a href="#Desserts">Desserts</a></li>
        <li><a href="#Breads">Breads</a></li>
        <li><a href="#Mocktails">Mocktails</a></li>
        <li><a href="#Add-ons">Add-ons</a></li>
      </ul>

    </nav>
  );
};

export default Navbar;
