import React from 'react';
import Cup1 from '../../images/cups/Rectangle 9.png'
import Cup2 from '../../images/cups/Rectangle 10.png'
import Cup3 from '../../images/cups/Rectangle 11.png'
import Cup4 from '../../images/cups/Rectangle 12.png'
import Cup5 from '../../images/cups/Rectangle 13.png'
import Cup6 from '../../images/cups/Rectangle 14.png'
import Cup7 from '../../images/cups/Rectangle 15.png'
import Cup8 from '../../images/cups/Rectangle 16.png'

const Gallary = () => {
    return (
        <div className='my-container my-12'>
          <div className='text-center my-6'>
            <h1 >Follow Us Now</h1>
            <p className='text-[#331A15] font-semibold text-[55px] title-shadow'>Follow on Instagram</p>


          </div>
          <div className="gallary mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-4 justify-items-center">
            <div>

            <img src={Cup1} alt="" />
            </div>
            <div>

            <img src={Cup2} alt="" />
            </div>
            <div>

            <img src={Cup3} alt="" />
            </div>
            <div>

            <img src={Cup4} alt="" />
            </div>
            <div>

            <img src={Cup5} alt="" /> 
            </div>
            <div>

            <img src={Cup6} alt="" />
            </div>
            <div>

            <img src={Cup7} alt="" />
            </div>
            <div>
                
            <img src={Cup8} alt="" />
            </div>
          </div>
        </div>
    );
};

export default Gallary;