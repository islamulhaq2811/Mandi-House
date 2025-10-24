import React from 'react';
import './Seafood.css';
import { Seafoodimg } from '../../Data';
import { SeafoodData } from '../../Data';

const Platter = () => {
  return (
    <div id='Sea-Food' className="menu-container">
      <img src={Seafoodimg.img} alt="" />
      <div className="card-grid">
        {SeafoodData.map((item) => (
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
