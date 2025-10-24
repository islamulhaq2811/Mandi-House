import React from 'react';
import './popular.css';
import { items } from '../../Data';
import { popular } from '../../Data';

const Popular = () => {
  return (
    <div id='Populer-item' className="menu-container">
      <img src={popular.img} alt="" />
      <div className="card-grid">
        {items.map(item => (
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

export default Popular;
