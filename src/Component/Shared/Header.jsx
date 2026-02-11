
import logo from '../../images/more/logo1.png'
import headerBg from '../../images/more/15.jpg'

const Header = () => {
    return (<>
    
        <div className='text-center flex items-center justify-center py-2 lg:gap-4 ' style={{ backgroundImage: `url(${headerBg})` }}>
            <img src={logo} alt="logo"  className='w-20'/>
            <h1 className='font-rancho lg:text-5xl text-2xl text-white'>Espresso Emporium</h1>
           
        </div>
    
    </>
    );
};

export default Header;