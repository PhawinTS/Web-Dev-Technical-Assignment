"use client";

import { useState, useTransition } from "react";
import { Company } from "@/types";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Edit2, Trash2, Plus, Search, Building2, ChevronRight, Filter, Download } from "lucide-react";
import Link from "next/link";
import { deleteCompany } from "@/app/actions";

interface CompanyTableProps {
    initialData: Company[];
}

export function CompanyTable({ initialData }: CompanyTableProps) {
    const [search, setSearch] = useState("");
    const [isPending, startTransition] = useTransition();

    const filteredData = initialData ? initialData.filter((company) =>
        company.nameTh.toLowerCase().includes(search.toLowerCase()) ||
        company.customerCode.toLowerCase().includes(search.toLowerCase()) ||
        company.taxId.includes(search)
    ) : [];

    const handleDelete = (id: string, name: string) => {
        if (confirm(`คุณต้องการลบบริษัท "${name}" ใช่หรือไม่?`)) {
            startTransition(async () => {
                try {
                    await deleteCompany(id);
                } catch (error) {
                    alert("เกิดข้อผิดพลาดในการลบข้อมูล");
                }
            });
        }
    };

    return (
        <div className="space-y-8 animate-fadeIn pb-12">
            {/* Header Section */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 p-8 shadow-2xl shadow-blue-900/20 text-white">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl transform translate-x-20 -translate-y-20"></div>
                <div className="absolute bottom-0 left-0 w-40 h-40 bg-indigo-500/20 rounded-full blur-2xl transform -translate-x-10 translate-y-10"></div>

                <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                    <div>
                        <div className="flex items-center gap-2 text-blue-100 mb-2 font-medium">
                            <Building2 className="h-5 w-5" />
                            <span>Company Directory</span>
                        </div>
                        <h1 className="text-4xl font-extrabold tracking-tight mb-2">รายชื่อบริษัท</h1>
                        <p className="text-blue-100/90 max-w-lg text-lg">จัดการข้อมูลผู้ส่งออก/ผู้นำเข้า และรายชื่อลูกค้าทั้งหมดในระบบ</p>
                    </div>
                </div>
            </div>

            {/* Action Bar */}
            <div className="bg-white p-5 rounded-2xl shadow-lg shadow-slate-200/50 border border-slate-100 flex flex-col lg:flex-row gap-4 justify-between items-center sticky top-4 z-30 backdrop-blur-xl bg-white/90">
                <div className="relative w-full lg:max-w-xl group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Search className="h-5 w-5 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                    </div>
                    <input
                        type="text"
                        placeholder="Search by ID, Tax ID or Company Name..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="block w-full pl-11 pr-4 py-3 bg-slate-50 border-transparent text-slate-900 placeholder-slate-400 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 rounded-xl transition-all font-medium hover:bg-slate-100/50"
                    />
                </div>

                <div className="flex w-full lg:w-auto gap-3">
                    <Button variant="outline" className="h-12 border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900 hidden sm:flex">
                        <Filter className="h-4 w-4 mr-2" />
                        Filter
                    </Button>
                    <Link href="/create" className="flex-1 lg:flex-none">
                        <Button className="w-full lg:w-auto h-12 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg shadow-blue-600/30 hover:shadow-blue-600/40 hover:-translate-y-0.5 transition-all rounded-xl font-bold">
                            <Plus className="mr-2 h-5 w-5 stroke-[3]" />
                            Add New Company
                        </Button>
                    </Link>
                </div>
            </div>

            {/* Loading Overlay */}
            {isPending && (
                <div className="fixed inset-0 bg-white/60 backdrop-blur-sm z-50 flex items-center justify-center animate-fadeIn">
                    <div className="bg-white p-6 rounded-2xl shadow-2xl flex flex-col items-center gap-4 border border-slate-100">
                        <div className="animate-spin rounded-full h-10 w-10 border-4 border-blue-600 border-t-transparent"></div>
                        <p className="text-slate-600 font-bold">Updating Data...</p>
                    </div>
                </div>
            )}

            {/* Table Content */}
            <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-slate-50/80 border-b border-slate-200">
                                <th className="px-8 py-5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Company Name</th>
                                <th className="px-6 py-5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider hidden md:table-cell">Tax ID & Code</th>
                                <th className="px-6 py-5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider hidden lg:table-cell">Branch</th>
                                <th className="px-8 py-5 text-right text-xs font-bold text-slate-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {filteredData.length === 0 ? (
                                <tr>
                                    <td colSpan={4} className="px-6 py-24 text-center">
                                        <div className="flex flex-col items-center justify-center max-w-sm mx-auto">
                                            <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mb-6 animate-pulse">
                                                <Search className="h-10 w-10 text-blue-400" />
                                            </div>
                                            <h3 className="text-xl font-bold text-slate-900 mb-2">No companies found</h3>
                                            <p className="text-slate-500 mb-6">
                                                We couldn't find any companies matching your search. Try adjusting your filters.
                                            </p>
                                            <Button onClick={() => setSearch("")} variant="outline" className="border-slate-200">
                                                Clear Search
                                            </Button>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                filteredData.map((company, index) => (
                                    <tr
                                        key={company.id}
                                        className="group hover:bg-blue-50/30 transition-colors duration-200"
                                        style={{ animationDelay: `${index * 50}ms` }}
                                    >
                                        <td className="px-8 py-5">
                                            <div className="flex items-center gap-4">
                                                <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-blue-100 to-indigo-100 text-blue-700 font-bold flex items-center justify-center text-lg shadow-sm group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                                                    {company.nameEn.charAt(0).toUpperCase()}
                                                </div>
                                                <div>
                                                    <div className="font-bold text-slate-800 text-base group-hover:text-blue-700 transition-colors">
                                                        {company.nameTh}
                                                    </div>
                                                    <div className="text-slate-500 text-sm font-medium">{company.nameEn}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-5 hidden md:table-cell">
                                            <div className="flex flex-col gap-1.5">
                                                <div className="flex items-center gap-2">
                                                    <span className="px-2 py-0.5 rounded-md bg-slate-100 border border-slate-200 text-xs font-bold text-slate-600">TAX</span>
                                                    <span className="font-mono text-slate-700 text-sm">{company.taxId}</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <span className="px-2 py-0.5 rounded-md bg-blue-50 border border-blue-100 text-xs font-bold text-blue-600">CODE</span>
                                                    <span className="font-mono text-blue-700 text-sm font-semibold">{company.customerCode}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-5 hidden lg:table-cell">
                                            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-100">
                                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-2 animate-pulse"></span>
                                                Branch {company.branchCode}
                                            </span>
                                        </td>
                                        <td className="px-8 py-5 text-right">
                                            <div className="flex justify-end gap-2 opacity-80 group-hover:opacity-100 transition-opacity">
                                                <Link href={`/edit/${company.id}`}>
                                                    <Button
                                                        variant="ghost"
                                                        className="h-9 w-9 p-0 rounded-full hover:bg-blue-100 hover:text-blue-600 transition-transform group-hover:scale-110"
                                                    >
                                                        <Edit2 className="h-4 w-4" />
                                                    </Button>
                                                </Link>
                                                <Button
                                                    variant="ghost"
                                                    className="h-9 w-9 p-0 rounded-full hover:bg-red-50 hover:text-red-500 transition-transform group-hover:scale-110"
                                                    onClick={() => handleDelete(company.id, company.nameTh)}
                                                    disabled={isPending}
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Footer / Pagination */}
                <div className="border-t border-slate-100 px-8 py-4 bg-slate-50/50 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-sm text-slate-500 font-medium">
                        Showing <span className="text-slate-900 font-bold">{filteredData.length}</span> companies
                    </p>
                    <div className="flex gap-2">
                        <Button variant="outline" size="sm" disabled className="text-slate-400 border-slate-200">Previous</Button>
                        <Button variant="outline" size="sm" disabled className="text-slate-400 border-slate-200">Next</Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
