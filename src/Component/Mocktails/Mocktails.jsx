import React from 'react';
import './Mocktails.css';
import { Mocktailsimg } from '../../Data';
import {MocktailsData } from '../../Data';

const Platter = () => {
  return (
    <div id='Mocktails' className="menu-container">
      <img src={Mocktailsimg.img} alt="" />
      <div className="card-grid">
        {MocktailsData.map((item) => (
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
