import React from 'react';
import logo from '../../images/more/logo1.png'
import { FaFacebook, FaInstagramSquare, FaLinkedin, FaTwitter } from 'react-icons/fa';
import { IoCall } from 'react-icons/io5';
import { IoIosMail } from 'react-icons/io';
import { FaLocationDot } from 'react-icons/fa6';
import footerBg from '../../images/more/13.jpg'


const Footer = () => {
    return (
       <section style={{backgroundImage : `url(${footerBg})`}} className='bg-cover bg-no-repeat py-20 '>
        <div className='my-container grid md:grid-cols-2  items-center gap-20'>
{/* Social link */}
            <div className='space-y-6'>
                <img src={logo} alt=""  className='w-20'/>
                <h1 className='text-[#271612] font-semibold text-3xl title-shadow '>Espresso Emporium</h1>
                <p>Always ready to be your friend. Come & Contact with us to share your memorable moments, to share with your best companion.</p>
                <div className='links flex text-2xl gap-3.5'>
                    <FaFacebook  className='cursor-pointer'/>
                    <FaTwitter className='cursor-pointer'/>
                    <FaInstagramSquare className='cursor-pointer'/>
                    <FaLinkedin className='cursor-pointer'/>
                </div>
                <h2 className='text-[#271612] font-semibold text-3xl title-shadow cursor-pointer'>Get in Touch</h2>
                <ul className='space-y-2.5'>
                <li className='flex items-center gap-2.5'><IoCall /> +88 01533 333 333</li>
                <li className='flex items-center gap-2.5'><IoIosMail />info@gmail.com</li>
                <li className='flex items-center gap-2.5'><FaLocationDot />72, Wall street, King Road, Dhaka</li>
                </ul>

            </div>
            {/* Email Form */}
            <div className=''>
                <h1 className='text-[#271612] font-semibold text-3xl title-shadow mb-9'>Contact with US</h1>
                <form action="message" className='space-y-6'>
                    <input type="text"  placeholder='Name' className='p-3.5 w-full outline-0 bg-white rounded-lg'/>
                    <input type="email" required  placeholder='Email' className='p-3.5 w-full outline-0 bg-white rounded-lg'/>
                    <textarea name="Message" id="" rows={4} className='p-3.5 w-full outline-0 bg-white rounded-lg' placeholder='Message'></textarea>
                    <input type="submit" value="Send Message" for="email" className='px-5 py-2.5 border-2 border-[#271612] text-[#271612] rounded-3xl cursor-pointer hover:bg-[#271612] hover:text-white duration-300' />
                </form>


            </div>
        </div>
       </section>
    );
};

export default Footer;