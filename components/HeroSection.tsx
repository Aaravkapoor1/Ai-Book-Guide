import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

const HeroSection = () => {
    return (
        <section className="wrapper pt-24 mb-10 md:mb-16">
            {/* 👆 pt-24 pushes it below fixed navbar */}
            
            <div className="library-hero-card">
                <div className="library-hero-content">

                    {/* Left Part */}
                    <div className="library-hero-text">
                        <h1 className="library-hero-title text-4xl font-serif font-bold">
                            Your Library
                        </h1>

                        <p className="library-hero-description">
                            Convert your books into interactive AI conversations.
                            <br className="hidden md:block" />
                            Listen, learn, and discuss your favorite reads.
                        </p>

                        <Link
                            href="/books/new"
                            className="library-cta-primary mt-6 flex items-center justify-center"
                        >
                            <span className="text-3xl font-light mb-1 mr-2">+</span>
                            <span className="text-[#212a3b]">Add new book</span>
                        </Link>
                    </div>

                    {/* Center Part - Desktop */}
                    <div className="library-hero-illustration-desktop">
                        <Image
                            src="/assets/hero-illustration.png"
                            alt="Vintage books and a globe"
                            width={400}
                            height={400}
                            className="object-contain"
                        />
                    </div>

                    {/* Center Part - Mobile */}
                    <div className="library-hero-illustration">
                        <Image
                            src="/assets/hero-illustration.png"
                            alt="Vintage books and a globe"
                            width={300}
                            height={300}
                            className="object-contain"
                        />
                    </div>

                    {/* Right Part */}
                    <div className="library-steps-card min-w-[260px] max-w-[280px] z-10 shadow-soft-md">
                        <ul className="space-y-6">
                            {[ 
                                {
                                    title: "Upload PDF",
                                    desc: "Add your book file"
                                },
                                {
                                    title: "AI Processing",
                                    desc: "We analyze the content"
                                },
                                {
                                    title: "Voice Chat",
                                    desc: "Discuss with AI"
                                }
                            ].map((step, index) => (
                                <li key={index} className="library-step-item">
                                    <div className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center font-medium text-lg">
                                        {index + 1}
                                    </div>
                                    <div className="flex flex-col">
                                        <h3 className="library-step-title text-lg font-bold">
                                            {step.title}
                                        </h3>
                                        <p className="library-step-description text-gray-500">
                                            {step.desc}
                                        </p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default HeroSection