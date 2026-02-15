import React from "react";

const SocialLinks = () => {
    const socials = [
        { name: "Facebook", icon: "fab fa-facebook-f", color: "text-blue-600" },
        { name: "Google", icon: "fab fa-google", color: "text-red-500" },
        { name: "LinkedIn", icon: "fab fa-linkedin-in", color: "text-blue-700" },
    ];

    return (
        <div className="my-5 flex items-center justify-center gap-4">
            {socials.map((social) => (
                <a
                    key={social.name}
                    href="#"
                    aria-label={`Sign in with ${social.name}`}
                    className={`
                        group flex h-11 w-11 items-center justify-center rounded-full 
                        border border-gray-300 text-xl transition-all duration-300
                        hover:-translate-y-1 hover:border-transparent hover:shadow-lg
                        ${social.color}
                        hover:bg-gradient-to-br hover:from-primary-start hover:to-primary-end hover:text-white
                    `}
                >
                    <i className={social.icon}></i>
                </a>
            ))}
        </div>
    );
};

export default SocialLinks;
