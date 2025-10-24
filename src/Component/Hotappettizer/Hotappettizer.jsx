import React from 'react';
import './Hotappettizer.css';
import { appetizerData } from '../../Data';
import { hot } from '../../Data';

const HotAppetizer = () => {
  return (
    <div id='Hot-Appetizers' className="menu-container">
      <img src={hot.img} alt="" />
      <div className="card-grid">
        {appetizerData.map((item) => (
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

export default HotAppetizer;
