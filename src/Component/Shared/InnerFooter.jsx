import React from 'react';
import InnerBg from '../../images/more/24.jpg'

const InnerFooter = () => {
    return (
        <div className='text-center py-4 bg-cover text-white' style={{backgroundImage : `url(${InnerBg})`}}>
            <p>&copy; Copyright Espresso Emporium ! All Rights Reserved</p>
        </div>
    );
};

export default InnerFooter;