import React from "react";
import Image from "next/image";

interface ExperienceItemProps {
    logo?: string;
    title: string;
    company: string;
    date: string;
    description?: string;
}

export const ExperienceItem = ({
    logo,
    title,
    company,
    date,
    description,
}: ExperienceItemProps) => {
    return (
        <div className="flex gap-4 items-start py-2">
            {logo && (
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gray-100 overflow-hidden flex items-center justify-center border border-gray-200">
                    {/* Placeholder for logo if string is empty or just show initials */}
                    {logo.startsWith("/") || logo.startsWith("http") ? (
                        <Image src={logo} alt={company} width={48} height={48} className="object-cover" />
                    ) : (
                        <span className="text-xs font-bold text-gray-500">{logo}</span>
                    )}
                </div>
            )}
            <div className="flex-grow">
                <div className="flex justify-between items-baseline">
                    <h3 className="font-semibold text-base text-black">
                        {company}
                    </h3>
                    <span className="text-sm text-gray-500 tabular-nums">
                        {date}
                    </span>
                </div>
                <p className="text-sm text-gray-600 font-medium">{title}</p>
                {description && (
                    <p className="text-sm text-gray-500 mt-1 leading-relaxed">
                        {description}
                    </p>
                )}
            </div>
        </div>
    );
};
