"use client";

import React from "react";
import { motion } from "framer-motion";
import { Home, Github, Linkedin, Mail, Twitter } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export const FloatingDock = () => {
  const links = [
    {
      title: "Home",
      icon: <Home className="h-5 w-5" />,
      href: "#",
    },
    {
      title: "GitHub",
      icon: <Github className="h-5 w-5" />,
      href: "https://github.com/anisssh", // Placeholder
    },
    {
      title: "LinkedIn",
      icon: <Linkedin className="h-5 w-5" />,
      href: "https://linkedin.com/in/anishwadkar", // Placeholder
    },
    {
      title: "Email",
      icon: <Mail className="h-5 w-5" />,
      href: "mailto:wadkaranish44@gmail.com", // Placeholder
    },
  ];

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-4 p-3 rounded-full bg-white/80 backdrop-blur-md border border-gray-200 shadow-lg">
        {links.map((link) => (
          <DockItem key={link.title} link={link} />
        ))}
      </div>
    </div>
  );
};

const DockItem = ({ link }: { link: any }) => {
  return (
    <Link
      href={link.href}
      title={link.title}
    >
      <motion.div
        whileHover={{
          scale: 1.5,
          rotate: [0, -10, 10, -5, 5, 0],
        }}
        transition={{
          scale: { type: "spring", stiffness: 300, damping: 15 },
          rotate: { duration: 0.5, ease: "easeInOut" }
        }}
        className={cn(
          "p-2 rounded-full transition-colors duration-200 ease-in-out",
          "hover:bg-gray-100",
          "text-gray-600 hover:text-black"
        )}
      >
        {link.icon}
      </motion.div>
    </Link>
  );
};
