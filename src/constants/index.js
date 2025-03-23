import { heroImage, carvana, intuit, kiva, pinterest, lonely, fox, aboutImage } from "../assets";
export const navbarLinks = [
    { name: "Product", href: "#" },
    { name: "Enterprise", href: "#" },
    { name: "Resources", href: "#" },
    { name: "Pricing", href: "#" },
];

export const navbarButtons = [
    { name: "TRY FOR FREE", href: "#", type: "solid" },
];

export const heroContent = {
    title: "Slack is where the future works",
    description: "Transform the way you work with one place for everyone and everything you need to get stuff done",
    buttons: [
        { name: "Try for Free", variant: "solid" },
    ],
    image: heroImage
};

export const clientsContent = {
    logos: [
        carvana, intuit, kiva, pinterest, lonely, fox
    ]
};

export const aboutContent = {
    title: "Now is your moment to build a better tomorrow ",
    description: "We've seen what the future can be. Now it's time to decide what it will be",
    button: { name: "Watch Video", variant: "solid" },
    image: aboutImage
};
