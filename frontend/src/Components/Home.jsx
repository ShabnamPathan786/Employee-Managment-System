import React from "react";

const Home = ({ openLoginModal, openSignUpModal }) => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-[rgb(193,233,233)] via-white to-[rgb(248,211,211)] flex flex-col items-center justify-center px-4 text-center">

            {/* Heading */}
            <h1 className="text-4xl md:text-6xl font-extrabold text-gray-800 mb-4">
                Welcome to <span className="text-[#027074]">Employee Manager</span>
            </h1>

            {/* Subheading */}
            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl">
                Manage your workforce efficiently and effectively
            </p>

         </div>
    );
};

export default Home;
