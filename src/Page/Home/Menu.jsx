import React from 'react';
import { BsCupFill } from "react-icons/bs";
import cup1 from '../../images/1.png'
import cup2 from '../../images/2.png'
import cup3 from '../../images/3.png'
import cup4 from '../../images/4.png'
import cup5 from '../../images/5.png'
import cup6 from '../../images/6.png'
import { FaEye, FaPencilAlt } from 'react-icons/fa';
import { GrTrash } from 'react-icons/gr';
import bgImg from '../../images/more/1.png'



const Menu = () => {
    return (
       <>
       <section style={{backgroundImage : `url(${bgImg})`}} className='bg-contain bg-no-repeat '>
<div className='my-container mt-30'>
        <div className='text-center space-y-2'>
            <p>--- Sip & Savor ---</p>
            <h1 className='text-[#331A15] font-semibold text-[55px] title-shadow'>Our Popular Products</h1>
            <button type="submit" className='py-2.5 px-6 bg-[#E3B577] border-2 border-[#331A15] rounded-md flex gap-2 items-center mx-auto cursor-pointer hover:bg-[#331A15] group duration-300'><p className='title-shadow text-white text-2xl'>Add Coffee </p><span className='text-2xl group-hover:text-white'><BsCupFill /></span></button>
        </div>

        <div className='grid lg:grid-cols-2 gap-6 mt-12'>
            {/* Card 1 */}
            <div className="card px-12 py-8 rounded-xl bg-[#F5F4F1] md:flex items-center justify-between">
                <img src={cup1} alt="cup1"  className='mx-auto'/>
                <div className="card-bio list-none space-y-1.5">
                    <li><b>Name :</b> Americano</li>
                    <li><b>Chef :</b> Mr mar</li>
                    <li><b>Price :</b>  890 Taka</li>
                </div>
                <ul  className='space-y-2'>
                    <li className='p-2.5 bg-slate-800 text-white rounded-lg text-lg flex place-content-center-safe'><FaEye/></li>
                    <li className='p-2.5 bg-[#D2B48C] text-white rounded-lg text-lg flex place-content-center-safe'><FaPencilAlt /></li>
                    <li className='p-2.5 bg-[#EA4744] text-white rounded-lg text-lg flex place-content-center-safe'><GrTrash /></li>
                </ul>
            </div>
            {/* Card 2 */}
            <div className="card px-12 py-8 rounded-xl bg-[#F5F4F1] md:flex items-center justify-between">
                <img src={cup2} alt="cup1"  className='mx-auto'/>
                <div className="card-bio list-none space-y-1.5">
                    <li><b>Name :</b> Americano</li>
                    <li><b>Chef :</b> Mr mar</li>
                    <li><b>Price :</b>  890 Taka</li>
                </div>
                <ul  className='space-y-2 '>
                    <li className='p-2.5 bg-slate-800 text-white rounded-lg text-lg flex place-content-center-safe'><FaEye/></li>
                    <li className='p-2.5 bg-[#D2B48C] text-white rounded-lg text-lg flex place-content-center-safe'><FaPencilAlt /></li>
                    <li className='p-2.5 bg-[#EA4744] text-white rounded-lg text-lg flex place-content-center-safe'><GrTrash /></li>
                </ul>
            </div>
             {/* Card 3 */}
            <div className="card px-12 py-8 rounded-xl bg-[#F5F4F1] md:flex  items-center justify-between">
                <img src={cup3} alt="cup1"  className='mx-auto'/>
                <div className="card-bio list-none space-y-1.5">
                    <li><b>Name :</b> Americano</li>
                    <li><b>Chef :</b> Mr mar</li>
                    <li><b>Price :</b>  890 Taka</li>
                </div>
                <ul  className='space-y-2'>
                    <li className='p-2.5 bg-slate-800 text-white rounded-lg text-lg flex place-content-center-safe'><FaEye/></li>
                    <li className='p-2.5 bg-[#D2B48C] text-white rounded-lg text-lg flex place-content-center-safe'><FaPencilAlt /></li>
                    <li className='p-2.5 bg-[#EA4744] text-white rounded-lg text-lg flex place-content-center-safe'><GrTrash /></li>
                </ul>
            </div>
             {/* Card 4 */}
            <div className="card px-12 py-8 rounded-xl bg-[#F5F4F1] md:flex items-center justify-between">
                <img src={cup4} alt="cup1"  className='mx-auto'/>
                <div className="card-bio list-none space-y-1.5">
                    <li><b>Name :</b> Americano</li>
                    <li><b>Chef :</b> Mr mar</li>
                    <li><b>Price :</b>  890 Taka</li>
                </div>
                <ul  className='space-y-2'>
                    <li className='p-2.5 bg-slate-800 text-white rounded-lg text-lg flex place-content-center-safe'><FaEye/></li>
                    <li className='p-2.5 bg-[#D2B48C] text-white rounded-lg text-lg flex place-content-center-safe'><FaPencilAlt /></li>
                    <li className='p-2.5 bg-[#EA4744] text-white rounded-lg text-lg flex place-content-center-safe'><GrTrash /></li>
                </ul>
            </div>
             {/* Card 5 */}
            <div className="card px-12 py-8 rounded-xl bg-[#F5F4F1] md:flex items-center justify-between">
                <img src={cup5} alt="cup1"  className='mx-auto'/>
                <div className="card-bio list-none space-y-1.5">
                    <li><b>Name :</b> Americano</li>
                    <li><b>Chef :</b> Mr mar</li>
                    <li><b>Price :</b>  890 Taka</li>
                </div>
                <ul  className='space-y-2'>
                    <li className='p-2.5 bg-slate-800 text-white rounded-lg text-lg flex place-content-center-safe'><FaEye/></li>
                    <li className='p-2.5 bg-[#D2B48C] text-white rounded-lg text-lg flex place-content-center-safe'><FaPencilAlt /></li>
                    <li className='p-2.5 bg-[#EA4744] text-white rounded-lg text-lg flex place-content-center-safe'><GrTrash /></li>
                </ul>
            </div>
             {/* Card 6 */}
            <div className="card px-12 py-8 rounded-xl bg-[#F5F4F1] md:flex items-center justify-between">
                <img src={cup6} alt="cup1"  className='mx-auto'/>
                <div className="card-bio list-none space-y-1.5">
                    <li><b>Name :</b> Americano</li>
                    <li><b>Chef :</b> Mr mar</li>
                    <li><b>Price :</b>  890 Taka</li>
                </div>
                <ul  className='space-y-2'>
                    <li className='p-2.5 bg-slate-800 text-white rounded-lg text-lg flex place-content-center-safe'><FaEye/></li>
                    <li className='p-2.5 bg-[#D2B48C] text-white rounded-lg text-lg flex place-content-center-safe'><FaPencilAlt /></li>
                    <li className='p-2.5 bg-[#EA4744] text-white rounded-lg text-lg flex place-content-center-safe'><GrTrash /></li>
                </ul>
            </div>
        </div>



</div>
       </section>
       </>
    );
};

export default Menu;