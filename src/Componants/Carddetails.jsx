import React from 'react';
import { useLocation, useNavigate } from 'react-router';

const Carddetails = () => {
    const location=useLocation();
    const navigate=useNavigate()
    const{ingredients, title ,image,id}=location.state || {}
    return (
        <div className='md:flex justify-center flex-col items-center'>
            <h3 className='font-semibold text-3xl mb-5'>The ingredients are needed:</h3>
          <div className=' bg-no-repeat h-full p-8 md:w-300 w-100 bg-[position:center] ' style={{backgroundImage: `url(${image})`}}>
             <div className=' bg-yellow-500  p-4 w-80'>
             <h3 className='font-bold text-4xl text-yellow-950 mb-4'>{title}</h3>
            {
                ingredients.map(ing=> <li className='list-inside text-black '>
                    {ing}
                </li>)
            }
                     
          <button onClick={()=>navigate(`/instruction/${id}`, {state:location.state})} className='btn btn-neutral mt-3'>Instruction</button>
           </div>
            
     
          </div>
        </div>
    );
};

export default Carddetails;