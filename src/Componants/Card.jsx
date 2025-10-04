import React from 'react';
import { useNavigate } from 'react-router';

const Card = ({recipe}) => {
    const {title, image, id}=recipe
    const navigate=useNavigate()
    return (
        <div className='p-5 shadow-xl text-center space-y-3 rounded-xl'>
            <img className='w-100 h-70' src={image} alt="" />
            <h3 className='font-semibold text-2xl'>{title}</h3>
            <button onClick={()=>navigate(`/details/${id}`, {state:recipe})} className='btn btn-primary' >View details</button>
            
        </div>
    );
};

export default Card;