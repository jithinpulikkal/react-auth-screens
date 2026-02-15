import React from 'react';

const SlidingPanel = ({ isPanelActive, onToggle }) => {
    return (
        <div className={`
            absolute top-0 left-1/2 w-[calc(50%+1px)] h-full overflow-hidden 
            transition-transform duration-1000 ease-in-out z-[100] 
            hidden md:block 
            ${isPanelActive ? '-translate-x-full' : ''}
        `}>
            <div className={`
                bg-gradient-to-br from-primary-start to-primary-end text-white 
                relative -left-full h-full w-[200%] 
                transition-transform duration-1000 ease-in-out 
                ${isPanelActive ? 'translate-x-1/2' : 'translate-x-0'}
            `}>

                {/* Left Panel (Shown when active - for Sign In) */}
                <div className={`
                    absolute top-0 flex flex-col items-center justify-center h-full w-1/2 
                    px-[50px] text-center 
                    transition-transform duration-1000 ease-in-out 
                    ${isPanelActive ? 'translate-x-0' : '-translate-x-[20%]'}
                `}>
                    <h1 className="font-bold text-3xl m-0">Welcome Back!</h1>
                    <p className="text-sm font-light leading-6 tracking-wide my-5 text-white">
                        Stay connected by logging in with your credentials and continue your experience
                    </p>
                    <button
                        className="btn-transparent"
                        onClick={() => onToggle(false)}
                    >
                        Sign In
                    </button>
                </div>

                {/* Right Panel (Shown when inactive - for Sign Up) */}
                <div className={`
                    absolute right-0 top-0 flex flex-col items-center justify-center h-full w-1/2 
                    px-[50px] text-center 
                    transition-transform duration-1000 ease-in-out 
                    ${isPanelActive ? 'translate-x-[20%]' : 'translate-x-0'}
                `}>
                    <h1 className="font-bold text-3xl m-0">Hey There!</h1>
                    <p className="text-sm font-light leading-6 tracking-wide my-5 text-white">
                        Begin your amazing journey by creating an account with us today
                    </p>
                    <button
                        className="btn-transparent"
                        onClick={() => onToggle(true)}
                    >
                        Sign Up
                    </button>
                </div>

            </div>
        </div>
    );
};

export default SlidingPanel;
