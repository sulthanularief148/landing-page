import React from "react";
import { Navbar, About, Hero, OurClients } from "../components";

const Home = () => {
    return (
        <div className="md:px-[200px] bg-[var(--background-color)] text-[var(--header-text)]">
            <Navbar />
            <Hero />
            <OurClients />
            <About />
        </div>
    );
};

export default Home;
