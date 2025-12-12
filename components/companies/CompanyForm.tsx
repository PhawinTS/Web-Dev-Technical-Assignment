"use client";

import { useState, useTransition } from "react";
import { Company } from "@/types";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Switch } from "@/components/ui/Switch";
import { Save, ArrowLeft, Building2, MapPin, Phone, ShieldCheck, ChevronRight, Sparkles, Loader2 } from "lucide-react";
import Link from "next/link";
import { createCompany, updateCompany } from "@/app/actions";

interface CompanyFormProps {
    initialData?: Company;
    mode: "create" | "edit";
}

export function CompanyForm({ initialData, mode }: CompanyFormProps) {
    const [isPending, startTransition] = useTransition();
    const [isAILoading, setIsAILoading] = useState(false);
    const [formData, setFormData] = useState<Company>(
        initialData || {
            id: Math.random().toString(36).substr(2, 9),
            taxId: "",
            branchCode: "0000",
            customerCode: "",
            nameTh: "",
            nameEn: "",
            address: {
                addressNo: "",
                subDistrict: "",
                district: "",
                province: "",
                zipcode: "",
            },
            contact: {
                phone: "",
                fax: "",
                email: "",
            },
            business: {},
            taxIncentives: {},
            otherInfo: {},
            officialEmails: {},
            reportHeaders: {},
            options: {
                signInvoice: false,
                signExportDecl: false,
                signImportDecl: false,
                signControl: false,
                signShortShip: false,
                noSignExport: false,
                noSignImport: false,
                noSignControl: false,
                noSignShortShip: false,
                rightsType: "general",
            },
        }
    );

    const handleChange = (field: string, value: any) => {
        if (field.includes(".")) {
            const [parent, child] = field.split(".");
            setFormData((prev) => ({
                ...prev,
                // @ts-ignore
                [parent]: { ...prev[parent as keyof Company], [child]: value },
            }));
        } else {
            setFormData((prev) => ({ ...prev, [field]: value }));
        }
    };

    // AI Auto-Fill Address Logic
    const handleAIAutoFill = async () => {
        setIsAILoading(true);

        // Simulate AI processing time
        await new Promise(resolve => setTimeout(resolve, 2000));

        // Mock AI-generated address
        const mockAddress = {
            addressNo: "999/99 อาคารอี-คัสตอม ชั้น 25",
            subDistrict: "คลองเตย",
            district: "คลองเตย",
            province: "กรุงเทพมหานคร",
            zipcode: "10110"
        };

        setFormData(prev => ({
            ...prev,
            address: { ...prev.address, ...mockAddress }
        }));

        setIsAILoading(false);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        startTransition(async () => {
            if (mode === "create") {
                await createCompany(formData);
            } else {
                await updateCompany(formData);
            }
        });
    };

    return (
        <div className="min-h-screen bg-slate-50/50 pb-20">
            <form onSubmit={handleSubmit} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fadeIn space-y-8">

                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-200/60 transition-all">
                    <div className="space-y-1">
                        <div className="flex items-center gap-3 text-sm font-medium text-slate-500 mb-2">
                            <Link href="/" className="hover:text-blue-600 transition-colors flex items-center gap-1 group">
                                <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                                Back to Directory
                            </Link>
                            <ChevronRight className="h-4 w-4 text-slate-300" />
                            <span className="text-slate-800">{mode === "create" ? "New Company" : "Edit Company"}</span>
                        </div>
                        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                            {mode === "create" ? "Add New Company" : "Edit Company Details"}
                        </h1>
                        <p className="text-slate-500 text-lg max-w-2xl">
                            {mode === "create"
                                ? "Complete the form below to register a new company profile."
                                : "Update company information and permissions settings."}
                        </p>
                    </div>

                    <div className="flex items-center gap-3">
                        <Link href="/">
                            <Button variant="ghost" type="button" className="text-slate-600 hover:text-slate-900 hover:bg-slate-100 h-12 px-6 rounded-xl font-medium">
                                Cancel
                            </Button>
                        </Link>
                        <Button
                            type="submit"
                            isLoading={isPending}
                            className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 transition-all h-12 px-8 rounded-xl font-bold text-base hover:-translate-y-0.5"
                        >
                            <Save className="h-5 w-5 mr-2" />
                            Save Changes
                        </Button>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Main Content Column */}
                    <div className="lg:col-span-8 space-y-8">

                        {/* 1. General Info Card */}
                        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/40 border border-slate-100 overflow-hidden hover:shadow-2xl hover:shadow-blue-100/50 transition-all duration-300 group">
                            <div className="px-8 py-6 border-b border-slate-100 bg-gradient-to-r from-slate-50/50 to-white flex items-center gap-4">
                                <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/30 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                                    <Building2 className="h-6 w-6" />
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold text-slate-800">General Information</h2>
                                    <p className="text-sm text-slate-500">Basic company identification details</p>
                                </div>
                            </div>

                            <div className="p-8 space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <Input
                                        label="Customer Code"
                                        value={formData.customerCode}
                                        onChange={(e) => handleChange("customerCode", e.target.value)}
                                        placeholder="e.g. C001"
                                        required
                                        className="font-bold text-lg"
                                    />
                                    <Input
                                        label="Tax ID"
                                        value={formData.taxId}
                                        onChange={(e) => handleChange("taxId", e.target.value)}
                                        placeholder="13-digit Tax ID"
                                        required
                                        className="font-mono text-lg tracking-wide"
                                    />
                                </div>
                                <div className="space-y-6">
                                    <Input
                                        label="Company Name (Thai)"
                                        value={formData.nameTh}
                                        onChange={(e) => handleChange("nameTh", e.target.value)}
                                        placeholder="ชื่อบริษัทภาษาไทย"
                                        required
                                        className="text-lg"
                                    />
                                    <Input
                                        label="Company Name (English)"
                                        value={formData.nameEn}
                                        onChange={(e) => handleChange("nameEn", e.target.value.toUpperCase())}
                                        placeholder="COMPANY NAME IN ENGLISH"
                                        required
                                        className="uppercase text-lg"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* 2. Address Card */}
                        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/40 border border-slate-100 overflow-hidden hover:shadow-2xl hover:shadow-emerald-100/50 transition-all duration-300 group">
                            <div className="px-8 py-6 border-b border-slate-100 bg-gradient-to-r from-slate-50/50 to-white flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-600 text-white flex items-center justify-center shadow-lg shadow-emerald-500/30 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                                        <MapPin className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h2 className="text-xl font-bold text-slate-800">Address Details</h2>
                                        <p className="text-sm text-slate-500">Official registered address</p>
                                    </div>
                                </div>
                                {/* AI Auto-Fill Button */}
                                <Button
                                    type="button"
                                    onClick={handleAIAutoFill}
                                    disabled={isAILoading}
                                    className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 border-0 rounded-xl h-10 px-4 font-semibold text-sm transition-all hover:-translate-y-0.5"
                                    size="sm"
                                >
                                    {isAILoading ? (
                                        <>
                                            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                            AI Processing...
                                        </>
                                    ) : (
                                        <>
                                            <Sparkles className="h-4 w-4 mr-2" />
                                            AI Auto-Fill
                                        </>
                                    )}
                                </Button>
                            </div>

                            <div className="p-8 space-y-6">
                                <Input
                                    label="Address No."
                                    value={formData.address.addressNo}
                                    onChange={(e) => handleChange("address.addressNo", e.target.value)}
                                    placeholder="House No., Building, Floor, Street"
                                />
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <Input
                                        label="Sub-district / Tambon"
                                        value={formData.address.subDistrict}
                                        onChange={(e) => handleChange("address.subDistrict", e.target.value)}
                                        placeholder="Sub-district"
                                    />
                                    <Input
                                        label="District / Amphoe"
                                        value={formData.address.district}
                                        onChange={(e) => handleChange("address.district", e.target.value)}
                                        placeholder="District"
                                    />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <Input
                                        label="Province"
                                        value={formData.address.province}
                                        onChange={(e) => handleChange("address.province", e.target.value)}
                                        placeholder="Province"
                                    />
                                    <Input
                                        label="Zipcode"
                                        value={formData.address.zipcode}
                                        onChange={(e) => handleChange("address.zipcode", e.target.value)}
                                        placeholder="Enter ZIP code"
                                        className="font-mono tracking-widest"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* 3. Contact Card */}
                        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/40 border border-slate-100 overflow-hidden hover:shadow-2xl hover:shadow-violet-100/50 transition-all duration-300 group">
                            <div className="px-8 py-6 border-b border-slate-100 bg-gradient-to-r from-slate-50/50 to-white flex items-center gap-4">
                                <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-violet-500 to-violet-600 text-white flex items-center justify-center shadow-lg shadow-violet-500/30 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                                    <Phone className="h-6 w-6" />
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold text-slate-800">Contact Information</h2>
                                    <p className="text-sm text-slate-500">Phone numbers and email addresses</p>
                                </div>
                            </div>

                            <div className="p-8 space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <Input
                                        label="Phone Number"
                                        value={formData.contact.phone}
                                        onChange={(e) => handleChange("contact.phone", e.target.value)}
                                        placeholder="02-xxx-xxxx"
                                        className="font-mono"
                                    />
                                    <Input
                                        label="Fax"
                                        value={formData.contact.fax}
                                        onChange={(e) => handleChange("contact.fax", e.target.value)}
                                        placeholder="02-xxx-xxxx"
                                        className="font-mono"
                                    />
                                </div>
                                <Input
                                    label="Email Address"
                                    type="email"
                                    value={formData.contact.email}
                                    onChange={(e) => handleChange("contact.email", e.target.value)}
                                    placeholder="contact@company.com"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Side Column - Permissions */}
                    <div className="lg:col-span-4 space-y-8">
                        <div className="sticky top-8">
                            <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/40 border border-slate-100 overflow-hidden hover:shadow-2xl hover:shadow-amber-100/50 transition-all duration-300 group">
                                <div className="px-6 py-6 border-b border-slate-100 bg-gradient-to-r from-slate-50/50 to-white flex items-center gap-4">
                                    <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-600 text-white flex items-center justify-center shadow-lg shadow-amber-500/30 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                                        <ShieldCheck className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h2 className="text-lg font-bold text-slate-800">Sign Permissions</h2>
                                        <p className="text-xs text-slate-500">Digital signature rights</p>
                                    </div>
                                </div>

                                <div className="p-6 space-y-5 bg-slate-50/30">
                                    <Switch
                                        label="Sign Invoice"
                                        description="Authorize Invoice Signing"
                                        checked={formData.options.signInvoice}
                                        onCheckedChange={(checked) => handleChange("options.signInvoice", checked)}
                                    />
                                    <div className="h-px bg-slate-100"></div>
                                    <Switch
                                        label="Sign Export Declaration"
                                        description="Export Customs Form"
                                        checked={formData.options.signExportDecl}
                                        onCheckedChange={(checked) => handleChange("options.signExportDecl", checked)}
                                    />
                                    <div className="h-px bg-slate-100"></div>
                                    <Switch
                                        label="Sign Import Declaration"
                                        description="Import Customs Form"
                                        checked={formData.options.signImportDecl}
                                        onCheckedChange={(checked) => handleChange("options.signImportDecl", checked)}
                                    />
                                    <div className="h-px bg-slate-100"></div>
                                    <Switch
                                        label="Sign Control List"
                                        description="Control Documents"
                                        checked={formData.options.signControl}
                                        onCheckedChange={(checked) => handleChange("options.signControl", checked)}
                                    />
                                    <div className="h-px bg-slate-100"></div>
                                    <Switch
                                        label="Sign ShortShip"
                                        description="ShortShip Documents"
                                        checked={formData.options.signShortShip}
                                        onCheckedChange={(checked) => handleChange("options.signShortShip", checked)}
                                    />
                                </div>
                            </div>

                            {/* Info Box */}
                            <div className="mt-6 p-4 rounded-2xl bg-blue-50/50 border border-blue-100 text-sm text-blue-700">
                                <p className="font-semibold mb-1">💡 Note</p>
                                <p className="opacity-80">Permissions changes take effect immediately after saving.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );
}
