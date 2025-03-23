import React from "react";
import Button from "./Button";
import { aboutContent } from "../constants";

const About = () => {
  return (
    <section className="bg-[var(--background-color)] container mx-auto flex flex-col md:flex-row items-center justify-between px-6 py-16">
      {/* Left Side - Image */}
      <div className="md:w-1/2 flex justify-center">
        <img src={aboutContent.image} alt="About" className="w-full max-w-md" />
      </div>

      {/* Right Side - Content */}
      <div className="md:w-1/2 space-y-6">
        <h2 className="text-3xl font-bold text-[var(--primary-color)]">{aboutContent.title}</h2>
        <p className="text-lg text-gray-700">{aboutContent.description}</p>
        <Button text={aboutContent.button.name} variant={aboutContent.button.variant} />
      </div>
    </section>
  );
};

export default About;
