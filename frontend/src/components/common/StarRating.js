import React from 'react';
import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';

const StarRating = ({ rating, onRate, size = 'text-xl', interactive = false }) => {
  const stars = [];
  
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) {
      stars.push(
        <FaStar 
          key={i} 
          className={`${size} text-yellow-500 ${interactive ? 'cursor-pointer star' : ''}`}
          onClick={() => interactive && onRate && onRate(i)}
        />
      );
    } else if (rating >= i - 0.5) {
      stars.push(
        <FaStarHalfAlt 
          key={i} 
          className={`${size} text-yellow-500 ${interactive ? 'cursor-pointer star' : ''}`}
          onClick={() => interactive && onRate && onRate(i)}
        />
      );
    } else {
      stars.push(
        <FaRegStar 
          key={i} 
          className={`${size} ${interactive ? 'text-gray-600 cursor-pointer star hover:text-yellow-500' : 'text-gray-700'}`}
          onClick={() => interactive && onRate && onRate(i)}
        />
      );
    }
  }

  return <div className="star-rating">{stars}</div>;
};

export default StarRating;