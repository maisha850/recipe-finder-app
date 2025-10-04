
import Navbar from './Componants/Navbar';
import { Outlet } from 'react-router';


const Root = () => {
    
    return (
       <div>
           <Navbar></Navbar>
          <main className='w-10/12 mx-auto py-15'>
              <Outlet></Outlet>
          </main>
       </div>
    );
};

export default Root;