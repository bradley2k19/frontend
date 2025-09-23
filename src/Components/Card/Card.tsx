import React from 'react'
import "./Card.css";

interface Props {
    companyName : string;
    ticker : string;
    price : number;

}

const Card = ({companyName,ticker,price}: Props) => {
  return <div className='card'>
    <img src="https://cdn.pixabay.com/photo/2016/11/23/14/37/blur-1853262_1280.jpg" alt='Stock' />
    <div className='Details'>
        <h2>{companyName} ({ticker})</h2>
        <p>${price}</p>
    </div>
    <p className='info'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero, officiis?</p>
  </div>
}

export default Card