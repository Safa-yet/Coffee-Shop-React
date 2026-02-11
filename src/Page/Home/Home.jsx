import React from 'react';
import Header from '../../Component/Shared/Header';
import Hero from './Hero';
import Quality from './Quality';
import Menu from './Menu';
import Gallary from './Gallary';

const Home = () => {
    return (
        <div>
            <Header></Header>
            <Hero></Hero>
            <Quality></Quality>
            <Menu></Menu>
           <Gallary></Gallary>
        </div>
    );
};

export default Home;