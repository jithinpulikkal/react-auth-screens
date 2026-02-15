import React, { useState } from 'react';
import SignInForm from './SignInForm';
import SignUpForm from './SignUpForm';
import SlidingPanel from './SlidingPanel';

const AuthWrapper = () => {
    const [isPanelActive, setIsPanelActive] = useState(false);
    const [isSwapped, setIsSwapped] = useState(false);

    const handleToggle = (active) => {
        setIsPanelActive(active);
        setTimeout(() => {
            setIsSwapped(active);
        }, 20);
    };

    return (
        <div className={`
            relative overflow-hidden w-[850px] max-w-full min-h-[600px] 
            bg-white rounded-[20px] shadow-2xl 
            transition-all duration-1000 ease-in-out
            ${isPanelActive ? 'active' : ''}
        `}>

            {/* Sign Up Form Container */}
            <div className={`
                form-container sign-up-container 
                absolute top-0 left-0 h-full w-full md:w-1/2 
                transition-all duration-1000 ease-in-out
                ${isPanelActive ? 'translate-x-full' : ''}
                ${isSwapped
                    ? 'opacity-100 z-[5] block pointer-events-auto'
                    : 'opacity-0 z-[1] hidden md:block pointer-events-none'}
            `}>
                <SignUpForm onToggle={() => handleToggle(false)} />
            </div>

            {/* Sign In Form Container */}
            <div className={`
                form-container sign-in-container 
                absolute top-0 left-0 h-full w-full md:w-1/2 z-[2] 
                transition-all duration-1000 ease-in-out
                ${isPanelActive ? 'translate-x-full' : ''}
                ${isSwapped ? 'pointer-events-none' : 'pointer-events-auto'}
            `}>
                <SignInForm onToggle={() => handleToggle(true)} />
            </div>

            {/* Sliding Panel */}
            <SlidingPanel isPanelActive={isPanelActive} onToggle={handleToggle} />
        </div>
    );
};

export default AuthWrapper;
