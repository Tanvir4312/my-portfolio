"use client"
import React, { useState } from "react";
import { MdEmail, MdCall, MdLocationOn } from "react-icons/md";
import { contactSchema } from "@/schema/contact.schema";
import { toast } from "sonner";
import { sendEmail } from "@/components/utils/email";
import SendEmailServer from "@/components/sendEmailServer/SendEmailServer";

const Contact = () => {
    const [errors, setErrors] = useState<any>({});

    const handleSubmit = (e: any) => {
        e.preventDefault();
        const form = e.target;
        const formData = {
            name: form.name?.value,
            email: form.email?.value,
            phone: form.phone?.value,
            company: form.company?.value,
            message: form.message?.value,
        };

        const validation = contactSchema.safeParse(formData);

        if (!validation.success) {
            const fieldErrors = validation.error.flatten().fieldErrors;
            setErrors(fieldErrors);
            return;
        }

        SendEmailServer({ formData })
        setErrors({});

        toast.success("Message sent successfully!");
        form.reset();
    }
    return (
        <section className="bg-slate-950 text-white py-16 md:py-24 px-6">
            <div className="max-w-7xl mx-auto">

                {/* Section Header */}
                <div className="text-center mb-16 space-y-4">
                    <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
                        Contact Me
                    </h2>
                    <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
                        Have a project in mind? Let's connect and discuss how I can help bring your ideas to life.
                    </p>
                </div>

                {/* Main Content Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Left Side: Contact Info */}
                    <div className="flex flex-col space-y-10">
                        <div className="space-y-6">
                            <h3 className="text-3xl md:text-5xl font-bold leading-tight">
                                Get in touch today
                            </h3>
                            <p className="text-slate-400 text-lg md:text-xl leading-relaxed">
                                I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
                            </p>
                        </div>

                        {/* Info Items */}
                        <div className="space-y-8">
                            <div className="flex items-center gap-6 group">
                                <div className="flex-shrink-0 w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center border border-blue-500/20 group-hover:bg-blue-500/20 transition-all">
                                    <MdEmail className="text-3xl text-blue-400" />
                                </div>
                                <div>
                                    <p className="text-sm text-slate-500 uppercase tracking-widest font-semibold">Email Me</p>
                                    <p className="text-sm md:text-xl font-medium text-slate-200">tanvirulislam8877@gmail.com</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-6 group">
                                <div className="flex-shrink-0 w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center border border-blue-500/20 group-hover:bg-blue-500/20 transition-all">
                                    <MdCall className="text-3xl text-blue-400" />
                                </div>
                                <div>
                                    <p className="text-sm text-slate-500 uppercase tracking-widest font-semibold">Call Me</p>
                                    <p className="text-sm md:text-xl font-medium text-slate-200">01832408877</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-6 group">
                                <div className="flex-shrink-0 w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center border border-blue-500/20 group-hover:bg-blue-500/20 transition-all">
                                    <MdLocationOn className="text-3xl text-blue-400" />
                                </div>
                                <div>
                                    <p className="text-sm text-slate-500 uppercase tracking-widest font-semibold">Location</p>
                                    <p className="text-sm md:text-xl font-medium text-slate-200">Basabo, Sabujbagh, Dhaka, Bangladesh</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Contact Form */}
                    <div className="relative group">
                        {/* Glow Effect behind the card */}
                        <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-pink-600 rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>

                        <div className="relative bg-[#0d121f] border border-white/10 p-8 md:p-12 rounded-3xl shadow-2xl">
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-400 ml-1">Name</label>
                                        <input
                                            name="name"
                                            type="text"
                                            placeholder="John Carter"
                                            className={`w-full bg-slate-900/50 border ${errors.name ? 'border-red-500' : 'border-slate-800'} focus:border-blue-500 rounded-xl px-5 py-4 outline-none transition-all placeholder:text-slate-600`}
                                        />
                                        {errors.name && <p className="text-red-500 text-xs mt-1 ml-1">{errors.name[0]}</p>}
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-400 ml-1">Email</label>
                                        <input
                                            name="email"
                                            type="email"
                                            placeholder="example@email.com"
                                            className={`w-full bg-slate-900/50 border ${errors.email ? 'border-red-500' : 'border-slate-800'} focus:border-blue-500 rounded-xl px-5 py-4 outline-none transition-all placeholder:text-slate-600`}
                                        />
                                        {errors.email && <p className="text-red-500 text-xs mt-1 ml-1">{errors.email[0]}</p>}
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-400 ml-1">Phone</label>
                                        <input
                                            name="phone"
                                            type="text"
                                            placeholder="0183........"
                                            className={`w-full bg-slate-900/50 border ${errors.phone ? 'border-red-500' : 'border-slate-800'} focus:border-blue-500 rounded-xl px-5 py-4 outline-none transition-all placeholder:text-slate-600`}
                                        />
                                        {errors.phone && <p className="text-red-500 text-xs mt-1 ml-1">{errors.phone[0]}</p>}
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-400 ml-1">Company</label>
                                        <input
                                            name="company"
                                            type="text"
                                            placeholder="Facebook"
                                            className={`w-full bg-slate-900/50 border ${errors.company ? 'border-red-500' : 'border-slate-800'} focus:border-blue-500 rounded-xl px-5 py-4 outline-none transition-all placeholder:text-slate-600`}
                                        />
                                        {errors.company && <p className="text-red-500 text-xs mt-1 ml-1">{errors.company[0]}</p>}
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-400 ml-1">Message</label>
                                    <textarea
                                        name="message"
                                        rows={4}
                                        placeholder="Please type your message here..."
                                        className={`w-full bg-slate-900/50 border ${errors.message ? 'border-red-500' : 'border-slate-800'} focus:border-blue-500 rounded-xl px-5 py-4 outline-none transition-all placeholder:text-slate-600 resize-none`}
                                    ></textarea>
                                    {errors.message && <p className="text-red-500 text-xs mt-1 ml-1">{errors.message[0]}</p>}
                                </div>

                                <button className="w-full bg-gradient-to-r from-blue-600 to-pink-600 hover:from-blue-500 hover:to-pink-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-500/25 transition-all active:scale-[0.98]">
                                    Send Message
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
