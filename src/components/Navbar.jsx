import { NavLink } from 'react-router-dom'
import Logout from './Logout'

const Navbar = () => {
  return (
    <>
      <div className='wrapper bg-amber-100'>
        <div className='flex justify-between items-center'>
       <div >
         <ul className=' flex justify-between space-x-10 font-bold text-2xl5'>
            <li><NavLink  to="/signin">Signin</NavLink></li>
            <li><NavLink  to="/user">User</NavLink></li>
            <li><NavLink  to="/signup">Signup</NavLink></li>           
        </ul>
       </div>
        <div>
            <Logout/>
        </div>
      </div>
      </div>
    </>
  )
}

export default Navbar
