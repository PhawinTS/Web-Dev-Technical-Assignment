"use server";

import {
    getAllCompanies,
    addCompany,
    updateCompanyById,
    deleteCompanyById,
    getCompanyById
} from "@/data/companies";
import { Company } from "@/types";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function getCompanies() {
    return getAllCompanies();
}

export async function getCompany(id: string) {
    return getCompanyById(id);
}

export async function createCompany(data: Company) {
    // Validate required fields
    if (!data.customerCode || !data.taxId || !data.nameTh || !data.nameEn) {
        throw new Error("Missing required fields");
    }

    // Generate new ID if not provided
    if (!data.id) {
        data.id = `C${Date.now()}${Math.random().toString(36).substr(2, 5)}`;
    }

    // Simulate delay
    await new Promise((resolve) => setTimeout(resolve, 300));

    addCompany(data);
    revalidatePath("/");
    redirect("/");
}

export async function updateCompany(data: Company) {
    // Validate
    if (!data.id) {
        throw new Error("Company ID is required for update");
    }

    if (!data.customerCode || !data.taxId || !data.nameTh || !data.nameEn) {
        throw new Error("Missing required fields");
    }

    await new Promise((resolve) => setTimeout(resolve, 300));

    const success = updateCompanyById(data.id, data);

    if (!success) {
        throw new Error("Company not found");
    }

    revalidatePath("/");
    revalidatePath(`/edit/${data.id}`);
    redirect("/");
}

export async function deleteCompany(id: string) {
    await new Promise((resolve) => setTimeout(resolve, 300));

    const success = deleteCompanyById(id);

    if (!success) {
        throw new Error("Company not found");
    }

    revalidatePath("/");
}
