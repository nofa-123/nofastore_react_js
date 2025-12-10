import React, { useEffect, useState } from 'react'
import { BiCategory } from 'react-icons/bi';
import { IoMdMenu } from "react-icons/io";
import { MdArrowDropDown } from "react-icons/md";
import { Link, useLocation } from 'react-router-dom';
import { PiSignInBold } from "react-icons/pi";
import { FaUserPlus } from "react-icons/fa6";


  
const Nav_link =[
    {title:"Home",link:"/"},
    {title:"About",link:"/about"},
    {title:"Accessories",link:"/accessories"},
    {title:"Blog",link:"/blog"},
    {title:"Contact",link:"/contact"},

    
]

function BtmHeader() {
    const location = useLocation()
    const [categories, setCategories] = useState([]);
    const [lisCatogryopen, setLisCatogryopen] = useState(false)
    
    useEffect(()=> {
        setLisCatogryopen(false)

    },[location])

    useEffect(() => {
        fetch('https://dummyjson.com/products/categories')
        .then((res) => res.json())
        .then ((data) => setCategories(data))

    },[]
    )
    console.log(categories);
    
  return (
    <div className='btm_header'>
        <div className="container">
            <nav className='nav'>
              <div className="category_nav">
               
                <div className="category_btn" onClick={() => setLisCatogryopen(!lisCatogryopen)}>
              <IoMdMenu />  
              <p>Browese Category</p>
              <MdArrowDropDown />
              </div>
              
                    <div className={`category_nav_list ${lisCatogryopen ? "active" : ""}`} >
                           {categories.map((category)=> (
                              <Link key={category.slug} to={`category/${category.slug}`}>{category.name}</Link>
                         ))} 
                 </div>
                 </div>
                 <div className="nav_link">
                    {Nav_link.map((item)=>(
                        <li  key={item.link}  className={location.pathname === item.link ? "active" : ""}>
                         <Link to={item.link}>{item.title}</Link>

                        </li>


                    ))}
                 </div>
                 
                 </nav>
                 <div className="sgin_regs_icon">
                    <Link to='/'><PiSignInBold /></Link>
                    <Link to='/'><FaUserPlus /></Link>
                 
                 </div>
         </div>
      
        </div>
      
    )
}

export default BtmHeader
