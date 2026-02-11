import React from 'react';
import CupImg from '../../images/icons/1.png'
import CentifaicateImg from '../../images/icons/2.png'
import FoodImg from '../../images/icons/3.png'
import DrinksImg from '../../images/icons/4.png'

const Quality = () => {
    return (
        <>
        <section className='bg-[#ECEAE3]'>
            <div className="my-container mx-auto grid lg:grid-cols-4 py-12 gap-10">
                <div className='space-y-2'>
                    <img src={CupImg} alt="" />
                    <h1 className='text-xl'>Awesome Aroma</h1>
                    <p className='text-sm'>You will definitely be a fan of the design & aroma of your coffee</p>
                </div>
                <div className='space-y-2'>
                    <img src={CentifaicateImg} alt="" />
                    <h1 className='text-xl'>High Quality</h1>
                    <p className='text-sm'>We served the coffee to you maintaining the best quality</p>
                </div>
                <div className='space-y-2'>
                    <img src={FoodImg} alt="" />
                    <h1 className='text-xl'>Pure Grades</h1>
                    <p className='text-sm'>The coffee is made of the green coffee beans which you will love</p>
                </div>
                <div className='space-y-2'>
                    <img src={DrinksImg} alt="" />
                    <h1 className='text-xl'>Proper Roasting</h1>
                    <p className='text-sm'>Your coffee is brewed by first roasting the green coffee beans</p>
                </div>

            </div>
        </section>
        
        
        </>
            
    );
};

export default Quality;