import React from 'react';
import { useLoaderData } from 'react-router';
import Card from './Card';

const Home = () => {
    const recipes=useLoaderData()
    console.log(recipes)
    return (
        <div>
            <h3 className='font-semibold text-3xl'>All Recepies</h3>
           <div className='grid md:grid-cols-3 gap-6'>
             {
recipes.map(recipe=><Card key={recipe.id} recipe={recipe}></Card>)
            }
           </div>
            
        </div>
    );
};

export default Home;