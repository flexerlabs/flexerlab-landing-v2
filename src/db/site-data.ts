import type { Metadata } from "next";


export const siteMetaData: Metadata = {
    title: {
        default: "Flexer Labs ",
        template: "%s | Flexer Labs",
    },
    description:
        "Flexer Labs: Elevate your online presence with Flexer's Web Development . Specializing in E-commerce Solutions, Responsive Design, SEO, and more for impactful, custom web solutions. Learn more....",
    metadataBase: new URL("https://www.flexerlabs.com"),
    alternates: {
        canonical: "/",
        languages: {
            "en-US": "/en-US",
            "de-DE": "/de-DE",
        },
    },
    verification: {
        google: process.env.GOOGLE_CONSOLE_VID,
    },
    referrer: "origin-when-cross-origin",
    keywords: [
        "Flexer Labs Web Development",
        "Flexer Labs",
        "Flexer Labs SEO Solutions",
        "E-commerce Solutions by Flexer Labs",
        "Flexer Labs SEO Experts",
        "Responsive Flexer Labs Design",
        "Web Development",
        "SAAS Development",
        "Website Design",
        "AI Services",
        "Online Presence",
        "E-commerce Solutions",
        "Responsive Design",
        "Branding Services",
        "Mobile App Development",
        "Search Engine Optimization",
        "Web Analytics",
        "User Experience (UX) Design",
        "Conversion Optimization",
        "Custom Web Solutions",
    ],
    authors: { name: "Flexer Labs" },
    creator: "Tech Team of Flexer Labs",
    publisher: "Flexer Labs",
    openGraph: {
        title: "Flexer Labs",
        description:
            "Flexer Labs Services | Empowering Your Online Presence with Expert Web Development and Strategic Digital Marketing Solutions",
        url: "https://www.flexerlabs.com",
        siteName: "Flexer Labs",
        images: [
            {
                url: "/logos/logo2.png",
                width: 1200,
                height: 630,
                alt: "Flexer Labs",
            },
        ],
        type: "website",
    },
}