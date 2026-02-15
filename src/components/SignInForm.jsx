import React from 'react';
import SocialLinks from './SocialLinks';

const SignInForm = ({ onToggle }) => {
    return (
        <form action="#" onSubmit={(e) => e.preventDefault()} className="bg-white flex flex-col items-center justify-center px-[50px] h-full text-center">
            <h1 className="font-bold text-3xl m-0">Sign in</h1>
            <SocialLinks />
            <span className="text-sm text-gray-500 my-4">or use your account</span>
            <input type="email" placeholder="Email" className="input-field my-2" />
            <input type="password" placeholder="Password" className="input-field my-2" />
            <a href="#" className="text-sm text-[#333] my-4 hover:underline">Forgot your password?</a>
            <button className="btn-grad shadow-lg">Sign In</button>

            {/* Mobile Toggle */}
            <div className="mt-5 md:hidden">
                <p className="mb-2 text-sm">Don't have an account?</p>
                <button onClick={onToggle} className="text-primary-start bg-transparent border border-primary-start py-2 px-6 rounded-full text-xs uppercase font-bold hover:bg-primary-start hover:text-white transition-colors">Sign Up</button>
            </div>
        </form>
    );
};

export default SignInForm;
