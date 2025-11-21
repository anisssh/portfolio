"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Github, ExternalLink, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface ProjectItemProps {
  title: string;
  description: string | string[];
  techStack: string[];
  githubLink?: string;
  liveLink?: string;
}

export const ProjectItem = ({
  title,
  description,
  techStack,
  githubLink,
  liveLink,
}: ProjectItemProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="flex flex-col gap-2 py-2 border-l-2 border-gray-200 pl-4 hover:border-black transition-colors duration-300">
      <div className="flex justify-between items-baseline">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="group flex items-center gap-2 font-semibold text-base text-black hover:text-gray-700 text-left"
        >
          <ChevronRight
            className={cn(
              "w-4 h-4 transition-transform duration-200",
              isExpanded && "rotate-90"
            )}
          />
          {title}
        </button>
        <div className="flex gap-3">
          {githubLink && (
            <Link
              href={githubLink}
              target="_blank"
              className="text-gray-500 hover:text-black transition-colors"
            >
              <Github className="w-4 h-4" />
            </Link>
          )}
          {liveLink && (
            <Link
              href={liveLink}
              target="_blank"
              className="text-gray-500 hover:text-black transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
            </Link>
          )}
        </div>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="mt-2 text-sm text-gray-600 leading-relaxed">
              {Array.isArray(description) ? (
                <ul className="list-disc pl-5 space-y-1">
                  {description.map((point, index) => (
                    <li key={index}>{point}</li>
                  ))}
                </ul>
              ) : (
                <p>{description}</p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-wrap gap-2 mt-1">
        {techStack.map((tech) => (
          <span
            key={tech}
            className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-0.5 rounded"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
};
