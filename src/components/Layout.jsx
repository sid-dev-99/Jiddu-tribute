import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import DevotionCard from './DevotionCard';


const Layout = ({ children }) => {
    return (
        <div className="layout">
            <Navbar />
            <main className="main-content">
                {children}
            </main>
            <DevotionCard />
            <Footer />
        </div>
    );
};

export default Layout;
