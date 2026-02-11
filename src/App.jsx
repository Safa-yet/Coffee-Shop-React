import React from 'react';
import Header from './Component/Shared/Header';
import Home from './Page/Home/Home';
import Footer from './Component/Shared/Footer';
import InnerFooter from './Component/Shared/InnerFooter';

const App = () => {
    return (
        <div>
            <Header></Header>
          <Home></Home>
          <Footer></Footer>
          <InnerFooter></InnerFooter>

        </div>
    );
};

export default App;