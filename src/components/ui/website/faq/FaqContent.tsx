"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, ChevronLeft, ChevronRight } from "lucide-react";
import Typography from "@/components/ui/Typography";
import { cn } from "@/lib/utils";
import { FAQ } from "@/types";

interface FaqContentProps {
  faqs: FAQ[];
}

const FaqItem = ({ 
    item, 
    index, 
    isOpen, 
    toggle 
}: { 
    item: FAQ; 
    index: number; 
    isOpen: boolean; 
    toggle: () => void; 
}) => {
    return (
        <div className="border-b border-gray-200 py-6 last:border-0">
            <button
                onClick={toggle}
                className="w-full flex items-start justify-between text-left group transition-all duration-300"
            >
                <div className="flex items-start gap-6 md:gap-12">
                    <span className="text-lg md:text-xl font-medium text-gray-900 italic opacity-80 pt-1">
                        {(index + 1).toString().padStart(2, '0')}
                    </span>
                    <Typography 
                        variant="h4" 
                        className={cn(
                            "text-lg md:text-xl font-semibold transition-colors duration-300",
                            isOpen ? "text-primary" : "text-gray-900"
                        )}
                    >
                        {item.question}
                    </Typography>
                </div>
                <div className={cn(
                    "shrink-0 ml-4 mt-1 w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center transition-all duration-300",
                    isOpen ? "bg-black border-black text-white" : "group-hover:border-gray-900"
                )}>
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </div>
            </button>
            
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                    >
                        <div className="pl-18 md:pl-26 pr-12 pt-4">
                            <Typography variant="p" className="text-gray-600 leading-relaxed text-base md:text-lg">
                                {item.answer}
                            </Typography>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const ITEMS_PER_PAGE = 10;

const FaqContent = ({ faqs }: FaqContentProps) => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);
    const [currentPage, setCurrentPage] = useState(1);

    if (!faqs.length) return null;

    const totalPages = Math.ceil(faqs.length / ITEMS_PER_PAGE);

    const currentFaqs = useMemo(() => {
        const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
        return faqs.slice(startIndex, startIndex + ITEMS_PER_PAGE);
    }, [faqs, currentPage]);

    const handlePageChange = (newPage: number) => {
        if (newPage >= 1 && newPage <= totalPages) {
            setCurrentPage(newPage);
            setOpenIndex(null);
        }
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
            {/* Left side: Title */}
            <div className="lg:col-span-4">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="sticky top-32"
                >
                    <Typography 
                        variant="h2" 
                        className="text-5xl md:text-6xl font-light text-gray-500 leading-tight"
                    >
                        Frequently Asked
                    </Typography>
                    <Typography 
                        variant="h1" 
                        className="text-6xl md:text-7xl font-bold text-black mt-2"
                    >
                        Question
                    </Typography>
                </motion.div>
            </div>

            {/* Right side: Accordion */}
            <div className="lg:col-span-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="border-t border-gray-200"
                >
                    {currentFaqs.map((item, index) => (
                        <FaqItem
                            key={item._id}
                            item={item}
                            index={index}
                            isOpen={openIndex === index}
                            toggle={() => setOpenIndex(openIndex === index ? null : index)}
                        />
                    ))}
                </motion.div>

                {/* Pagination Controls */}
                {totalPages > 1 && (
                    <div className="mt-12 flex justify-center items-center gap-4">
                        <button
                            onClick={() => handlePageChange(currentPage - 1)}
                            disabled={currentPage === 1}
                            className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                        >
                            <ChevronLeft className="w-5 h-5" />
                        </button>
                        
                        <div className="flex items-center gap-2 flex-wrap justify-center">
                            {Array.from({ length: totalPages }).map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => handlePageChange(i + 1)}
                                    className={`w-10 h-10 rounded-full text-sm font-medium transition-all ${
                                        currentPage === i + 1
                                            ? "bg-[#111827] text-white shadow-md"
                                            : "text-gray-500 hover:bg-gray-100 hover:text-gray-900"
                                    }`}
                                >
                                    {i + 1}
                                </button>
                            ))}
                        </div>

                        <button
                            onClick={() => handlePageChange(currentPage + 1)}
                            disabled={currentPage === totalPages}
                            className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                        >
                            <ChevronRight className="w-5 h-5" />
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default FaqContent;
