import React from 'react';
import './Salad.css';
import { SaladData } from '../../Data';
import { Saladapppetizer } from '../../Data';

const Salad = () => {
  return (
    <div id='Salad-and-Cold-Appetizers' className="menu-container">
      <img src={Saladapppetizer.img} alt="" />
      <div className="card-grid">
        {SaladData.map((item) => (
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

export default Salad;
