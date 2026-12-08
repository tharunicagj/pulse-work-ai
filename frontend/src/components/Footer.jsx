import React from "react";

const Footer = () => {
    return (

        <footer className="bg-slate-900 text-white px-6 py-5">

            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-3">

                {/* PROJECT NAME */}

                <div>
                    <h2 className="text-lg font-bold">
                        RentEasy<span className="text-sky-400">.</span>
                    </h2>

                    <p className="text-xs text-slate-400 mt-1">
                        Property Rental Management Platform
                    </p>
                </div>


                {/* COPYRIGHT */}

                <p className="text-sm text-slate-400 text-center">
                    © 2026 RentEasy. All rights reserved.
                </p>


                {/* TAGLINE */}

                <p className="text-sm text-sky-400 font-medium">
                    Your Space. Your Comfort.
                </p>

            </div>

        </footer>

    );
};

export default Footer;