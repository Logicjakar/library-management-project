import React from 'react';
import Hero from '../Home/HomeComponents/Hero.jsx';
import HomeCategory from '../Home/HomeComponents/HomeCategory.jsx';
import PopularProducts from '../Home/HomeComponents/PopularProducts/PopularProducts.jsx';
import LatestExclusive from '../Home/HomeComponents/LatestExclusive.jsx';
import NewProducts from '../Home/HomeComponents/NewProducts.jsx';
import Collection from '../Home/HomeComponents/Collection.jsx';
import Support from '../Home/HomeComponents/Support.jsx';
const Home = () => {
    return (
        <div>
            <Hero></Hero>
            <HomeCategory></HomeCategory>
            <PopularProducts></PopularProducts>
            <LatestExclusive></LatestExclusive>
            <NewProducts></NewProducts>
            <Collection></Collection>
            <Support></Support>
           
        
           
                
        </div>
    );
};

export default Home;