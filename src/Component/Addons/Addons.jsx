import React from 'react';
import './Addons.css';
import { Addonsimg } from '../../Data';
import {AddonsData } from '../../Data';

const Platter = () => {
  return (
    <div id='Add-ons' className="menu-container">
      <img src={Addonsimg.img} alt="" />
      <div className="card-grid">
        {AddonsData.map((item) => (
          <div className="card" key={item.id}>
            <img src={item.img} alt={item.name} />
            <div className="card-content">
              <h3>{item.name}</h3>
              <p className="price">{item.price}</p>
              <p className="location">Mandi House</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Platter;
