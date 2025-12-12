import { CompanyForm } from "@/components/companies/CompanyForm";
import { getCompany } from "@/app/actions";
import { notFound } from "next/navigation";

// Define PageProps explicitly to match Next.js types
interface PageProps {
    params: Promise<{
        id: string;
    }>;
}

export default async function EditCompanyPage({ params }: PageProps) {
    const { id } = await params;
    const company = await getCompany(id);

    if (!company) {
        notFound();
    }

    return (
        <div>
            <CompanyForm mode="edit" initialData={company} />
        </div>
    );
}
