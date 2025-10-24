import React from 'react';
import './Mixplatter.css';
import { Platterimg } from '../../Data';
import { PlatterData } from '../../Data';

const Platter = () => {
  return (
    <div id='Mix-Platter' className="menu-container">
      <img src={Platterimg.img} alt="" />
      <div className="card-grid">
        {PlatterData.map((item) => (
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
