import React from 'react';
import './Breads.css';
import { Breadsimg } from '../../Data';
import {BreadsData } from '../../Data';

const Platter = () => {
  return (
    <div id='Breads' className="menu-container">
      <img src={Breadsimg.img} alt="" />
      <div className="card-grid">
        {BreadsData.map((item) => (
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
