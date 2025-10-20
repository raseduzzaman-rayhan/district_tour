import React from 'react';
import bgImg from '../assets/sreemangal.jpg'
import Navbar from '../components/Navbar';
import Logo from '../components/Logo';
import SearchBar from '../components/SearchBar';

const Home = () => {
    return (
        <div className="relative min-h-screen bg-gray-100 text-white overflow-hidden">
            <div
                className="absolute inset-0 bg-cover bg-center opacity-60 transition-all duration-700"
            // style={{ backgroundImage: `url(${destinations[activeIndex].image})` }}
            style={{ backgroundImage: `url(${bgImg})` }}
            >
            </div>
            {/* Header */}
            <header className="relative flex justify-between items-center px-12 py-3 z-10">
                <div>
                    <Logo></Logo>
                </div>
                <div>
                    <SearchBar></SearchBar>
                </div>
                <div className='text-white'>
                    <Navbar></Navbar>
                </div>
            </header>
        </div>
    );
};

export default Home;