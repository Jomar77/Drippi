import React from "react";

function Header() {
    return (
        <>
            <header className="bg-gray-800 p-4 flex justify-between items-center">
                <h1 className="text-white text-2xl">Drippi</h1>
                <input type="checkbox" value="light" class="toggle theme-controller" />
            </header>
        </>
    );
}

export default Header;