import React from 'react'
import { Link } from 'react-router-dom'
import gitHub from '../../assets/github logo.webp'

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-4 bg-gray-900 text-white ">
      
    <h1 className='text-xl font-bold'>
      <img 
     src="https://cdn.logojoy.com/wp-content/uploads/2018/07/30103412/personal15.png" 
     alt="logo not found" width={80}
     className="w-16 h-16 rounded-full object-cover " 
      />
     
      </h1>

     <div className='space-x-6 flex '>
     <Link to='/'>Home</Link>
     <Link to='/Project'>Project</Link>
     <Link to='/Skill'>Skill</Link>
     <Link to='/Education'>Education</Link>

     <Link to='/linkedln'>
     <img src="https://img.freepik.com/premium-vector/linkedin-logo-icon_1273375-1174.jpg?semt=ais_hybrid&w=740&q=80" alt="iamge not found" width={20}/>
     
     </Link>
     <Link to='/github'>
     <img src={gitHub} alt="" width={30}/>
     </Link>
     

     </div>

    </nav>
  )
}
