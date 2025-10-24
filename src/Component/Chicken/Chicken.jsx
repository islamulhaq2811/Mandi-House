import React from 'react';
import './Chicken.css';
import { Chickenimg } from '../../Data';
import { ChickenData } from '../../Data';

const Chicken = () => {
  return (
    <div id='Chicken' className="menu-container">
      <img src={Chickenimg.img} alt="" />
      <div className="card-grid">
        {ChickenData.map((item) => (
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

export default Chicken;
