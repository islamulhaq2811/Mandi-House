import React from 'react';
import './Desserts.css';
import { Desertsimg } from '../../Data';
import {DesertsData } from '../../Data';

const Platter = () => {
  return (
    <div id='Desserts' className="menu-container">
      <img src={Desertsimg.img} alt="" />
      <div className="card-grid">
        {DesertsData.map((item) => (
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
