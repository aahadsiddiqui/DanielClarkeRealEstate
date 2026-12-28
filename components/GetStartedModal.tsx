"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Send } from "lucide-react";

interface GetStartedModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function GetStartedModal({ isOpen, onClose }: GetStartedModalProps) {
    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={onClose}
                            className="absolute inset-0 bg-black/80 backdrop-blur-md"
                        />

                        {/* Modal */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="relative w-full max-w-lg z-10"
                        >
                            <div className="relative overflow-hidden rounded-[2rem] border border-gold/20 bg-ink p-6 shadow-2xl md:p-10">
                                {/* Close Button */}
                                <button
                                    onClick={onClose}
                                    className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
                                >
                                    <X className="w-6 h-6" />
                                </button>

                                <div className="text-center mb-8">
                                    <h3 className="mb-2 font-display text-4xl text-bone">Let&apos;s Get Started</h3>
                                    <p className="text-gray-400 text-sm">
                                        Fill out the form below and I&apos;ll help you navigate your real estate journey.
                                    </p>
                                </div>

                                <form
                                    action="https://formspree.io/f/mzzovlop"
                                    method="POST"
                                    className="space-y-4"
                                >
                                    <div>
                                        <label htmlFor="modal-name" className="block text-sm font-medium text-gray-300 mb-1">
                                            Full Name
                                        </label>
                                        <input
                                            type="text"
                                            name="name"
                                            id="modal-name"
                                            required
                                            className="field"
                                            placeholder="John Doe"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="modal-email" className="block text-sm font-medium text-gray-300 mb-1">
                                            Email Address
                                        </label>
                                        <input
                                            type="email"
                                            name="email"
                                            id="modal-email"
                                            required
                                            className="field"
                                            placeholder="john@example.com"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="modal-phone" className="block text-sm font-medium text-gray-300 mb-1">
                                            Phone Number
                                        </label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            id="modal-phone"
                                            className="field"
                                            placeholder="(555) 123-4567"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="modal-goal" className="block text-sm font-medium text-gray-300 mb-1">
                                            I&apos;m looking to...
                                        </label>
                                        <select
                                            name="goal"
                                            id="modal-goal"
                                            className="field appearance-none cursor-pointer"
                                        >
                                            <option value="Buy" className="bg-midnight">Buy a property</option>
                                            <option value="Sell" className="bg-midnight">Sell a property</option>
                                            <option value="Invest" className="bg-midnight">Invest in real estate</option>
                                            <option value="Other" className="bg-midnight">Other</option>
                                        </select>
                                    </div>

                                    <button type="submit" className="btn-gold mt-6 w-full !py-4">
                                        Get Started
                                        <Send className="w-4 h-4" />
                                    </button>
                                </form>
                            </div>
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );
}
