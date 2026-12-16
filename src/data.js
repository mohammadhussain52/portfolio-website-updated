// All site content lives here so it is easy to edit in one place.
import EG from "./assets/EG.png";
import BF from "./assets/BF.png";
import SB from "./assets/SB.png";
import SM from "./assets/SM.png";
import RJ from "./assets/RJ.png";
import K9 from "./assets/K9.png";
import DD from "./assets/DD.png";
import QM from "./assets/QM.png";
import FV from "./assets/FV.png";
import ABZ from "./assets/ABZ.png";
import WOOD from "./assets/wood-pp.png";
import ARF from "./assets/ARF.png";
import FOUND from "./assets/foundation.png";
import DEV from "./assets/devdesign.png";
import STRUCT from "./assets/structura-bio.png";
import EDN from "./assets/edn.png";
import WED from "./assets/wedrive.png";
import SF from "./assets/SF.png";
import CN from "./assets/CN.png";
import GCE from "./assets/gce.png";
import IK from "./assets/ikleenforu.png";
import SS from "./assets/SS.png";

import wordpress from "./assets/wordpress.webp";
import shopify from "./assets/shopify.png";
import react from "./assets/react.png";
import html from "./assets/html.png";
import css from "./assets/css.png";
import js from "./assets/java.png";
import bootstrap from "./assets/Bootstrap.webp";
import php from "./assets/php.png";

export const profile = {
  name: "Mohammad",
  fullName: "Mohammad Hussain",
  roles: ["WordPress Developer", "Shopify Developer", "Front-end Developer"],
  tagline: "Building fast, clean websites that people",
  taglineBold: "enjoy using",
  email: "mh575390@gmail.com",
  whatsapp: "https://wa.me/923322467774",
  // Put your CV at public/resume.pdf — the Resume button shows and downloads it.
  resumeUrl: `${process.env.PUBLIC_URL}/resume.pdf`,
  resumeFileName: "Mohammad-Hussain-CV.pdf",
};

export const socials = [
  { name: "LinkedIn", url: "https://www.linkedin.com/in/mohammad-hussain-769610281/", icon: "linkedin" },
  { name: "GitHub", url: "https://github.com/mohammadhussain52", icon: "github" },
  { name: "WhatsApp", url: "https://wa.me/923322467774", icon: "whatsapp" },
  { name: "Email", url: "mailto:mh575390@gmail.com", icon: "email" },
];

export const stats = [
  { end: 18, suffix: "", label: "Projects Delivered" },
  { end: 12, suffix: "", label: "WordPress Sites" },
  { end: 6, suffix: "", label: "Shopify Stores" },
  { end: 3, suffix: "+", label: "Years of Experience" },
];

export const experience = [
  {
    company: "Resource Pad",
    role: "Custom WordPress Developer",
    period: "May 2025 – Present",
    location: "Karachi",
    tag: "WordPress",
    description:
      "Crafting custom WordPress websites with ACF fields and custom post types, converting Figma prototypes into fully dynamic sites, and building custom sites from scratch in HTML, CSS, JavaScript and PHP.",
  },
  {
    company: "Marten Digitals",
    role: "WordPress & Shopify Developer",
    period: "Oct 2024 – Apr 2025",
    location: "Karachi",
    tag: "Shopify",
    description:
      "Developed and customised WordPress and Shopify websites on live projects, built dynamic Shopify sections in Liquid, and created landing pages with ACF and Elementor.",
  },
  {
    company: "TAG Group",
    role: "WordPress Developer",
    period: "Oct 2023 – Feb 2024",
    location: "Karachi",
    tag: "WordPress",
    description:
      "Built multiple WordPress websites, converting UI/UX and PSD designs to HTML/CSS/WordPress using WPBakery and Elementor.",
  },
  {
    company: "IDA Solutions",
    role: "WordPress Developer",
    period: "Jun 2023 – Sep 2023",
    location: "Karachi",
    tag: "WordPress",
    description: "Designed modern websites to client requirements using Elementor and custom themes.",
  },
];

export const education = [
  { degree: "BS Digital Systems & Web Technology", school: "Hamdard University, N.N Campus", note: "Currently pursuing" },
  { degree: "Software Engineering Diploma (2 Years)", school: "Aptech Learning Centre, North Nazimabad", note: "Completed" },
  { degree: "Intermediate (Commerce)", school: "Govt. Premier Boys College", note: "Grade A" },
];

export const projects = [
  { img: EG, name: "Evaluation Grid", link: "https://evaluationgrid.co", key: "wordpress" },
  { img: BF, name: "Burhani Frozen & Nimco", link: "https://burhanifrozen.pk/", key: "wordpress" },
  { img: SB, name: "Social Boost", link: "https://socialboost.no/", key: "wordpress" },
  { img: QM, name: "Q Marble & Granite", link: "https://qmarble-granite.co.uk/", key: "wordpress" },
  { img: ABZ, name: "ABZ Appliances Repair", link: "https://abzappliancerepair.com/", key: "wordpress" },
  { img: SM, name: "The Simple Man", link: "https://www.thesimplemanstore.com/", key: "shopify" },
  { img: RJ, name: "Rover Jackets", link: "https://roverjackets.com/", key: "shopify" },
  { img: K9, name: "k9ite", link: "https://k9ite.com/", key: "shopify" },
  { img: FV, name: "Fully Vital", link: "https://fullyvital.com/", key: "shopify" },
  { img: DD, name: "Denture Dubai", link: "https://www.denturedubai.com/", key: "wordpress" },
  { img: WOOD, name: "Woodcastle Homes", link: "https://woodcastlehomes.ca/", key: "wordpress" },
  { img: ARF, name: "African Relief Fund", link: "https://arf.org.uk", key: "wordpress" },
  { img: FOUND, name: "Fondation LMH", link: "https://fondationlmh.org", key: "wordpress" },
  { img: DEV, name: "Dev Designs", link: "https://devdesigns.co", key: "wordpress" },
  { img: STRUCT, name: "Structura Bio", link: "https://structurabio.com", key: "wordpress" },
  { img: EDN, name: "Ednhanced", link: "https://www.ednhanced.com/", key: "custom" },
  { img: WED, name: "WeDrive Tech", link: "https://wedrivetech.co", key: "custom" },
  { img: SF, name: "South Florida Auto Tag", link: "https://southfloridaautotagsagency.com", key: "wordpress" },
  { img: CN, name: "Coders Nest", link: "https://codersnest.co", key: "wordpress" },
  { img: GCE, name: "GCEL Group", link: "https://gcelgroup.com/", key: "wordpress" },
  { img: IK, name: "iKleen4U", link: "https://ikleen4u.com/", key: "wordpress" },
  { img: SS, name: "Full Time Security Service", link: "https://fulltimesecurityofficerservices.com/", key: "wordpress" },

];

export const tools = [
  { name: "WordPress", img: wordpress },
  { name: "Shopify", img: shopify },
  { name: "React", img: react },
  { name: "HTML", img: html },
  { name: "CSS", img: css },
  { name: "JavaScript", img: js },
  { name: "Bootstrap", img: bootstrap },
  { name: "PHP", img: php },
];

export const services = [
  {
    title: "WordPress Development",
    text: "Custom themes, Elementor, Divi and WPBakery builds that are fast and easy for you to manage.",
    price: "Custom quote",
    icon: "wordpress",
  },
  {
    title: "Shopify Stores",
    text: "Liquid theme work, app setup and storefronts tuned to turn visitors into customers.",
    price: "Custom quote",
    icon: "shopify",
  },
  {
    title: "Front-end Development",
    text: "Responsive, interactive interfaces in React, HTML, CSS, JavaScript and Tailwind.",
    price: "Custom quote",
    icon: "code",
  },
];

export const workSteps = [
  { title: "Understand the Goal", text: "I start with your business, audience and what the site needs to achieve.", icon: "bulb" },
  { title: "Design & Build", text: "Clean layouts and solid code, shared early so you can steer as we go.", icon: "code" },
  { title: "Launch & Support", text: "Testing, speed tuning and a smooth handover — then I stay around to help.", icon: "rocket" },
];

export const keywords = ["Clean Code", "Responsive Design", "Fast Websites", "WordPress", "Shopify", "React", "On-time Delivery"];
