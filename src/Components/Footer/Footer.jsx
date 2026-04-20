import React from 'react';
import { Mail, Phone, Globe, MapPin } from 'lucide-react';
import logo from '../../assets/genesisLogo.png';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-[#0a0f16] pt-16 pb-8 px-6 font-sans border-t border-slate-900">
            <div className="max-w-7xl mx-auto">

                {/* Simple Information Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    {/* 1. Branding & Mission */}
                    <div className="col-span-1 lg:col-span-1">
                        <img src={logo} alt="Genesis" className="h-8 w-auto mb-6 opacity-90" />
                        <ul>
                            <li className="text-slate-500 text-xl leading-relaxed font-medium">About us</li>
                            <li className="text-slate-500 text-xl leading-relaxed font-medium">Contrat us</li>
                        </ul>
                    </div>

                    {/* 2. Core Expertise */}
                    <div>
                        <h4 className="text-slate-200 text-xs font-bold uppercase tracking-widest mb-6">Services</h4>
                        <ul className="text-slate-500 text-xl space-y-3 font-medium">
                            <li>Hydrogen Division</li>
                            <li>CNG & LNG Systems</li>
                            <li>EV Charging Solutions</li>
                            <li>Civil & Concrete</li>
                            <li>Electrical</li>
                        </ul>
                    </div>

                    {/* 3. Contact Details */}
                    <div>
                        <h4 className="text-slate-200 text-xs font-bold uppercase tracking-widest mb-6">Contact</h4>
                        <div className="text-slate-500 text-xl space-y-4 font-medium">
                            <div className="flex items-center gap-3">
                                <Phone size={20} className="text-slate-700" />
                                <span>(419) 466-3262</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <Mail size={20} className="text-slate-700" />
                                <span className='text-[15px]'>MRoller@genesis-contracting.com</span>
                            </div>
                        </div>
                    </div>

                    {/* 4. Headquarters */}
                    <div>
                        <h4 className="text-slate-200 text-xs font-bold uppercase tracking-widest mb-6">Location</h4>
                        <div className="flex items-start gap-3 text-slate-500 text-xl font-medium">
                            <MapPin size={20} className="text-slate-700 mt-1" />
                            <p>Based in Ohio,<br />Serving the Continental USA</p>
                        </div>
                    </div>

                </div>

                {/* Bottom Bar - Static & Clean */}
                <div className="border-t border-slate-900/50 pt- flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-slate-600 text-[15px] font-bold uppercase tracking-widest">
                        <span className='text-[20px]'>©</span>  {currentYear} Genesis Contracting Inc.
                    </p>

                    {/* <div className="flex items-center gap-6">
            <span className="text-slate-600 text-[10px] font-bold uppercase tracking-widest">Privacy Policy</span>
            <span className="text-slate-600 text-[10px] font-bold uppercase tracking-widest">Terms of Service</span>
          </div> */}

                    <div className="mt-4 px-4 py-2  backdrop-blur-sm rounded-full shadow text-xl text-gray-700">
                        Powered by
                        <a
                            href="https://premiumbusinesswebsites.com/"
                            target="_blank"
                            className="ml-1 font-semibold text-blue-600 hover:underline"
                        >
                            premiumbusinesswebsites
                        </a>
                    </div>

                </div>

            </div>
        </footer>
    );
};

export default Footer;