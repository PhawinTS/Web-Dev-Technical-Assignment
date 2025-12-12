import { Company } from "../types";

// Using let instead of const to allow mutations
let companiesData: Company[] = [
    {
        id: "1",
        branchCode: "0000",
        customerCode: "C001",
        groupCode: "CUSTOMER",
        prefix: "บริษัท",
        taxId: "0105550001234",
        nameTh: "บริษัท อี-คัสตอม เซอร์วิส จำกัด",
        nameEn: "E-CUSTOMS SERVICE CO., LTD.",
        address: {
            addressNo: "99/1",
            moo: "",
            soi: "",
            road: "รัชดาภิเษก",
            subDistrict: "ดินแดง",
            district: "ดินแดง",
            province: "กรุงเทพมหานคร",
            zipcode: "10400",
            provinceCode: "10",
        },
        contact: {
            phone: "02-111-2222",
            fax: "02-111-2223",
            email: "info@ecustoms.com",
        },
        business: {
            buyerStatus: "OT",
            sellerLevel: "WO",
        },
        taxIncentives: {},
        otherInfo: {},
        officialEmails: {},
        reportHeaders: {},
        options: {
            signInvoice: true,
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
    },
    {
        id: "2",
        branchCode: "0000",
        customerCode: "C002",
        groupCode: "CUSTOMER",
        prefix: "บริษัท",
        taxId: "0105550005678",
        nameTh: "บริษัท โลจิสติกส์ ไทย จำกัด",
        nameEn: "LOGISTICS THAI CO., LTD.",
        address: {
            addressNo: "555",
            moo: "1",
            soi: "",
            road: "",
            subDistrict: "หนองปรือ",
            district: "บางละมุง",
            province: "ชลบุรี",
            zipcode: "20150",
            provinceCode: "20",
        },
        contact: {
            phone: "038-123-456",
            fax: "",
            email: "contact@logisticsthai.com",
        },
        business: {
            buyerStatus: "OT",
            sellerLevel: "WO",
        },
        taxIncentives: {},
        otherInfo: {},
        officialEmails: {},
        reportHeaders: {},
        options: {
            signInvoice: true,
            signExportDecl: true,
            signImportDecl: true,
            signControl: true,
            signShortShip: true,
            noSignExport: false,
            noSignImport: false,
            noSignControl: false,
            noSignShortShip: false,
            rightsType: "general",
        },
    },
    {
        id: "3",
        branchCode: "0001",
        customerCode: "C003",
        groupCode: "PARTNER",
        prefix: "หจก.",
        taxId: "0105550009999",
        nameTh: "ห้างหุ้นส่วนจำกัด สยาม เทรดดิ้ง",
        nameEn: "SIAM TRADING LTD., PART.",
        address: {
            addressNo: "123",
            moo: "",
            soi: "",
            road: "สุขุมวิท",
            subDistrict: "คลองเตยเหนือ",
            district: "วัฒนา",
            province: "กรุงเทพมหานคร",
            zipcode: "10110",
            provinceCode: "10",
        },
        contact: {
            phone: "02-333-4444",
            fax: "02-333-4445",
            email: "sales@siamtrading.com",
        },
        business: {},
        taxIncentives: {},
        otherInfo: {},
        officialEmails: {},
        reportHeaders: {},
        options: {
            signInvoice: true,
            signExportDecl: false,
            signImportDecl: false,
            signControl: false,
            signShortShip: false,
            noSignExport: false,
            noSignImport: false,
            noSignControl: false,
            noSignShortShip: false,
            rightsType: "gold_card",
            goldCardNo: "GC-999",
        },
    },
    {
        id: "4",
        branchCode: "0000",
        customerCode: "C004",
        groupCode: "CUSTOMER",
        prefix: "บริษัท",
        taxId: "0125550004321",
        nameTh: "บริษัท นอร์ทเทิร์น ส่งออก จำกัด",
        nameEn: "NORTHERN EXPORT CO., LTD.",
        address: {
            addressNo: "88",
            moo: "",
            soi: "",
            road: "ห้วยแก้ว",
            subDistrict: "สุเทพ",
            district: "เมืองเชียงใหม่",
            province: "เชียงใหม่",
            zipcode: "50200",
            provinceCode: "50",
        },
        contact: {
            phone: "053-222-333",
            fax: "",
            email: "export@northern.com",
        },
        business: {},
        taxIncentives: {},
        otherInfo: {},
        officialEmails: {},
        reportHeaders: {},
        options: {
            signInvoice: true,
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
    },
    {
        id: "5",
        branchCode: "0002",
        customerCode: "C005",
        groupCode: "CUSTOMER",
        prefix: "บริษัท",
        taxId: "0105550008888",
        nameTh: "บริษัท ภูเก็ต ชิปปิ้ง จำกัด",
        nameEn: "PHUKET SHIPPING CO., LTD.",
        address: {
            addressNo: "45",
            moo: "",
            soi: "",
            road: "เทพกระษัตรี",
            subDistrict: "ตลาดใหญ่",
            district: "เมืองภูเก็ต",
            province: "ภูเก็ต",
            zipcode: "83000",
            provinceCode: "83",
        },
        contact: {
            phone: "076-555-666",
            fax: "076-555-667",
            email: "shipping@phuket.com",
        },
        business: {},
        taxIncentives: {},
        otherInfo: {},
        officialEmails: {},
        reportHeaders: {},
        options: {
            signInvoice: true,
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
    },
];

// Export functions to manipulate the data
export function getAllCompanies(): Company[] {
    return companiesData;
}

export function getCompanyById(id: string): Company | undefined {
    return companiesData.find((c) => c.id === id);
}

export function addCompany(company: Company): void {
    companiesData.push(company);
}

export function updateCompanyById(id: string, updatedCompany: Company): boolean {
    const index = companiesData.findIndex((c) => c.id === id);
    if (index !== -1) {
        companiesData[index] = updatedCompany;
        return true;
    }
    return false;
}

export function deleteCompanyById(id: string): boolean {
    const index = companiesData.findIndex((c) => c.id === id);
    if (index !== -1) {
        companiesData.splice(index, 1);
        return true;
    }
    return false;
}
