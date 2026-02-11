import logo from "../../images/more/logo1.png";
import headerBg from "../../images/more/15.jpg";
import { GiHamburgerMenu } from "react-icons/gi";

const Header = () => {
  return (
    <>
      <section
        className="bg-cover"
        style={{ backgroundImage: `url(${headerBg})` }}
      >
        <div className="my-container text-center flex items-center justify-between py-2 lg:gap-4 text-white">
          <div className="flex items-center justify-center">
            <img src={logo} alt="logo" className="w-20" />
            <h1 className="font-rancho lg:text-3xl text-2xl">
              Espresso Emporium
            </h1>
          </div>
          <ul className="hidden lg:flex items-center gap-8 text-lg">
            <li>Home</li>
            <li>Menu</li>
            <li>Catagory</li>
            <li>Contact</li>
            <button>Order Now</button>
          </ul>
          <div className="lg:hidden">
            <GiHamburgerMenu />
          </div>
        </div>
      </section>
    </>
  );
};

export default Header;
