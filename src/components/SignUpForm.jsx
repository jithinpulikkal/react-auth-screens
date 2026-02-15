import React from 'react';
import SocialLinks from './SocialLinks';

const SignUpForm = ({ onToggle }) => {
    return (
        <form action="#" onSubmit={(e) => e.preventDefault()} className="bg-white flex flex-col items-center justify-center px-[50px] h-full text-center">
            <h1 className="font-bold text-3xl m-0">Create Account</h1>
            <SocialLinks />
            <span className="text-sm text-gray-500 my-4">or use your email for registration</span>
            <input type="text" placeholder="Name" className="input-field my-2" />
            <input type="email" placeholder="Email" className="input-field my-2" />
            <input type="password" placeholder="Password" className="input-field my-2" />
            <button className="btn-grad mt-4 shadow-lg">Sign Up</button>

            {/* Mobile Toggle */}
            <div className="mt-5 md:hidden">
                <p className="mb-2 text-sm">Already have an account?</p>
                <button onClick={onToggle} className="text-primary-start bg-transparent border border-primary-start py-2 px-6 rounded-full text-xs uppercase font-bold hover:bg-primary-start hover:text-white transition-colors">Sign In</button>
            </div>
        </form>
    );
};

export default SignUpForm;
