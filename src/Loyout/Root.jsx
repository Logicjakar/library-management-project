import React from 'react';
import { Outlet } from 'react-router';
import Header from '../Components/SharedComponents/Header/Header';

const Root = () => {
    return (
        <div>
            <Header></Header>
            <Outlet ></Outlet>
            <footer>footer</footer>

        </div>
    );
};

export default Root;