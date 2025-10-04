
import { useLocation, useNavigate } from 'react-router';


const Instruction = () => {
    const location=useLocation()
    const inst=location.state.instructions
    
   const navigate=useNavigate()

    const handleBtn=()=>{
    navigate(".",{state:{inst:""}})

    }
    
    return (
        <div className='bg-green-50 shadow-xl rounded-xl p-5'>
            {
                inst && <div className='flex justify-center items-center flex-col gap-5'><h3 className='text-lg text-green-900'>{inst}</h3>
            <button onClick={()=>handleBtn(location.state.id)} className='btn bg-yellow-600 text-white'>Ok</button></div>
            }
        </div>
    );
};

export default Instruction;