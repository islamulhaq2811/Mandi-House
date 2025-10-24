import React from 'react';
import './Mutton.css';
import { Muttonimg } from '../../Data';
import { MuttonData } from '../../Data';

const Mutton = () => {
  return (
    <div id='Mutton' className="menu-container">
      <img src={Muttonimg.img} alt="" />
      <div className="card-grid">
        {MuttonData.map((item) => (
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

export default Mutton;
