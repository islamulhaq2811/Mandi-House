import React from 'react';
import './Grill.css';
import { Grillimg } from '../../Data';
import { GrillData } from '../../Data';

const Grill = () => {
  return (
    <div id='Grill' className="menu-container">
      <img src={Grillimg.img} alt="" />
      <div className="card-grid">
        {GrillData.map((item) => (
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

export default Grill;
