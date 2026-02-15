import React from "react";
import AuthWrapper from "./components/AuthWrapper";

function App() {
    return (
        <div
            className="
        min-h-screen 
        flex flex-col 
        items-center justify-center 
        bg-gradient-to-r from-gray-600 to-gray-900
        font-poppins 
        p-5 sm:p-6 md:p-8
      "
        >
            <AuthWrapper />
        </div>
    );
}

export default App;
