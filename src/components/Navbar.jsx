import { useState } from "react";
import { Menu, X, Search } from "lucide-react";
import { navbarLinks, navbarButtons } from "../constants";
import { logo } from "../assets";
import Button from "./Button";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className=" text-[var(--header-text)] ">
            <div className="container mx-auto flex items-center justify-between px-4 py-3">

                {/* Left - Logo */}
                <div className="flex items-center">
                    <img src={logo} alt="Slack" className="h-8 w-auto" />
                    <span>Slack</span>
                </div>

                {/* Center - Menu (Desktop) */}
                <ul className="hidden md:flex space-x-6 text-[var(--primary-color)] font-medium">
                    {navbarLinks.map((link, index) => (
                        <li key={index} className="hover:text-[var(--popup-text)] cursor-pointer">
                            <a href={link.href}>{link.name}</a>
                        </li>
                    ))}
                </ul>

                {/* Right - Search, Sign in, Buttons */}
                <div className="hidden md:flex items-center space-x-4">
                    <Search className="w-5 h-5 text-[var(--primary-color)] cursor-pointer" />
                    <span className="text-[var(--primary-color)] cursor-pointer hover:text-[var(--popup-text)]">
                        Sign in
                    </span>
                    <button className="px-4 py-2 rounded-lg transition-all duration-200 border border-[var(--primary-color)]">TALK TO SALES</button>
                    {navbarButtons.map((button, index) => (
                        <Button key={index} text={button.name} variant={button.variant} />
                    ))}

                </div>

                {/* Mobile Menu Button */}
                <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X className="w-6 h-6 text-[var(--primary-color)]" /> : <Menu className="w-6 h-6 text-[var(--primary-color)]" />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-white border-t">
                    <ul className="flex flex-col space-y-4 p-4 text-[var(--primary-color)]">
                        {navbarLinks.map((link, index) => (
                            <li key={index} className="hover:text-[var(--popup-text)] cursor-pointer">
                                <a href={link.href}>{link.name}</a>
                            </li>
                        ))}
                    </ul>
                    <div className="flex flex-col items-center space-y-3 p-4">
                        <span className="text-[var(--primary-color)] cursor-pointer hover:text-[var(--popup-text)]">
                            Sign in
                        </span>

                        <button className="px-4 py-2 rounded-lg transition-all duration-200 border border-[var(--primary-color)]">TRY FOR SALE</button>
                        <Button text={"TALK TO SALES"} variant="solid" />
                    </div>
                </div>
            )}
        </nav>
    );
}
