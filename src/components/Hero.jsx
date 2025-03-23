import React from "react";
import Button from "./Button";
import { heroContent } from "../constants";
import { GoogleOAuthProvider, GoogleLogin } from "@react-oauth/google";

const Hero = () => {
    return (
        <section className="bg-[var(--background-color)] container mx-auto flex flex-col-reverse lg:flex-row items-center justify-between px-6 py-12 lg:py-16 space-y-8 lg:space-y-0">

            {/* Left Side - Content */}
            <div className="lg:w-1/2 w-full text-center lg:text-left space-y-6">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--primary-color)] leading-tight">
                    {heroContent.title}
                </h1>
                <p className="text-base sm:text-lg text-gray-700">{heroContent.description}</p>

                {/* Buttons & Google Auth */}
                <div className="flex flex-col sm:flex-row sm:justify-center lg:justify-start gap-3">
                    {heroContent.buttons.map((btn, index) => (
                        <Button key={index} text={btn.name} variant={btn.variant} />
                    ))}
                    <GoogleOAuthProvider clientId="<your_client_id>">
                        <GoogleLogin
                            text="signup_with"
                            onSuccess={(response) => console.log("Google Login Success:", response)}
                        />
                    </GoogleOAuthProvider>
                </div>
            </div>

            {/* Right Side - Image */}
            <div className="lg:w-1/2 w-full flex justify-center">
                <img src={heroContent.image} alt="Hero" className="w-full max-w-xs sm:max-w-sm lg:max-w-md" />
            </div>

        </section>
    );
};

export default Hero;
