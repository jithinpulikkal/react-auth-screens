import React from "react";
import AuthWrapper from "./components/AuthWrapper";

function App() {
    return (
        <div
            className="
        min-h-screen 
        flex flex-col 
        items-center justify-center 
        bg-gradient-to-br from-gray-50 to-gray-100 
        font-poppins 
        p-5 sm:p-6 md:p-8
      "
        >
            <AuthWrapper />
        </div>
    );
}

export default App;
