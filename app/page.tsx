import { CompanyTable } from "@/components/companies/CompanyTable";
import { getCompanies } from "./actions";

export default async function Home() {
  const companies = await getCompanies();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 max-w-7xl">
        <CompanyTable initialData={companies} />
      </div>
    </div>
  );
}
