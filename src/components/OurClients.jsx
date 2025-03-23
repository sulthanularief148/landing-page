import React from "react";
import { clientsContent } from "../constants";

const OurClients = () => {
    return (
        <section className="bg-[var(--background-color)] container mx-auto text-center py-16">
            <div className="flex flex-wrap justify-center gap-12">
                {clientsContent.logos.map((logo, index) => (
                    <img key={index} src={logo} alt={`Client ${index + 1}`} className="h-12" />
                ))}
            </div>
        </section>
    );
};

export default OurClients;
