import React from 'react';
import Navbar from './Navbar';
import MidHeader from './MidHeader';
import TopHeader from './TopHeader';




const Header = () => {
    return (
        <div>
            <TopHeader></TopHeader>
            <MidHeader></MidHeader>
            <Navbar></Navbar>
        </div>
    );
};

export default Header;