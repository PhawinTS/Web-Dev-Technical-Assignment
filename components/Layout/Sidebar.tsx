"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Users, FileText, Settings, LogOut, Menu, X, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const menuItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/" },
    { icon: Users, label: "Company Info", href: "/" },
    { icon: FileText, label: "Documents", href: "#" },
    { icon: Settings, label: "Settings", href: "#" },
];

export function Sidebar() {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            {/* Mobile Menu Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed top-4 left-4 z-50 lg:hidden bg-white p-2.5 rounded-xl shadow-lg border border-slate-200 hover:border-blue-300 hover:shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 group"
            >
                {isOpen ? (
                    <X className="h-6 w-6 text-slate-700 group-hover:text-blue-600 transition-colors" />
                ) : (
                    <Menu className="h-6 w-6 text-slate-700 group-hover:text-blue-600 transition-colors" />
                )}
            </button>

            {/* Overlay for mobile */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden animate-fadeIn"
                    onClick={() => setIsOpen(false)}
                />
            )}

            {/* Sidebar */}
            <div
                className={cn(
                    "fixed lg:sticky top-0 h-screen w-64 flex flex-col border-r border-slate-200 bg-white shadow-2xl z-40 transition-transform duration-500 ease-out",
                    isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
                )}
            >
                {/* Header with Premium Gradient */}
                <div className="relative flex h-20 items-center px-6 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 overflow-hidden">
                    {/* Abstract Shapes/Glow */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl transform translate-x-10 -translate-y-10"></div>

                    <div className="relative z-10 flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-lg">
                            <span className="text-white font-bold text-xl">E</span>
                        </div>
                        <div>
                            <span className="text-lg font-bold text-white block tracking-wide">e-Customs</span>
                            <span className="text-[11px] text-blue-200 uppercase tracking-widest bg-blue-900/30 px-1.5 py-0.5 rounded">Management</span>
                        </div>
                    </div>
                </div>

                {/* Navigation */}
                <div className="flex-1 overflow-y-auto py-6 px-3 bg-gradient-to-b from-slate-50/50 to-white">
                    <nav className="space-y-1.5">
                        {menuItems.map((item, index) => {
                            const isActive = pathname === item.href;
                            return (
                                <Link
                                    key={item.label}
                                    href={item.href}
                                    onClick={() => setIsOpen(false)}
                                    className={cn(
                                        "group relative flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-semibold transition-all duration-300 overflow-hidden",
                                        isActive
                                            ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/30 translate-x-1"
                                            : "text-slate-600 hover:bg-white hover:text-blue-700 hover:shadow-md hover:translate-x-1"
                                    )}
                                >
                                    <item.icon
                                        className={cn(
                                            "h-5 w-5 transition-transform duration-300",
                                            isActive ? "text-white" : "text-slate-400 group-hover:text-blue-600 group-hover:scale-110"
                                        )}
                                    />
                                    <span className="flex-1">{item.label}</span>
                                    {isActive && (
                                        <ChevronRight className="h-4 w-4 text-white/50 animate-pulse" />
                                    )}
                                </Link>
                            );
                        })}
                    </nav>

                    {/* User Info Card */}
                    <div className="mx-2 mt-auto pt-8 pb-4">
                        <div className="relative rounded-2xl bg-white p-4 border border-slate-100 shadow-xl shadow-slate-200/50 group overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-blue-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                            <div className="relative flex items-center gap-3">
                                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 p-0.5 shadow-md">
                                    <div className="h-full w-full rounded-full bg-white flex items-center justify-center">
                                        <span className="font-bold text-transparent bg-clip-text bg-gradient-to-br from-blue-600 to-indigo-600 text-sm">AD</span>
                                    </div>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-bold text-slate-800 truncate group-hover:text-blue-700 transition-colors">Admin User</p>
                                    <p className="text-xs text-slate-500 truncate">admin@ecustoms.com</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="p-4 border-t border-slate-100 bg-white">
                    <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-500 hover:bg-red-50 hover:text-red-600 transition-all duration-300 hover:shadow-sm group">
                        <LogOut className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
                        <span>Sign Out</span>
                    </button>
                </div>
            </div>
        </>
    );
}
