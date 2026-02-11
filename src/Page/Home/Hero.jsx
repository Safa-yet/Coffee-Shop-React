import React from "react";
import heroBg from "../../images/more/3.png";

const Hero = () => {
  return (
    <>
      {/* style={{ backgroundImage: `url(${headerBg})` }} */}

      <section
        style={{ backgroundImage: `url(${heroBg})` }}
        className="lg:h-screen bg-cover bg-center bg-no-repeat flex items-center  justify-center py-11"
      >
      
          <div className="max-w-165 text-white ml-28 space-y-6">
            <h1 className="md:text-5xl  lg:text-6xl">
              Would you like a Cup of Delicious Coffee?
            </h1>
            <p>
              It's coffee time - Sip & Savor - Relaxation in every sip! Get the
              nostalgia back!! Your companion of every moment!!! Enjoy the
              beautiful moments and make them memorable.
            </p>
            <button type="submit" className="py-2.5 px-6 bg-[#E3B577] text-black rounded-md text-xl cursor-pointer ">learn More</button>
          </div>
        {/* </div> */}
      </section>
    </>
  );
};

export default Hero;
