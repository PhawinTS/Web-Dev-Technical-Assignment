export interface Company {
    id: string; // UUID or similar
    taxId: string;
    branchCode: string;
    customerCode: string;
    groupCode?: string; // รหัสกลุ่มบริษัท
    prefix?: string; // คำนำหน้าชื่อบริษัท
    nameTh: string;
    nameEn: string;
    address: {
        addressNo: string;
        moo?: string;
        soi?: string;
        road?: string;
        subDistrict: string;
        district: string;
        province: string;
        provinceCode?: string; // รหัสจังหวัด
        zipcode: string;
        addressEn?: string; // Address (EN) line
    };
    contact: {
        phone: string;
        fax: string;
        email: string; // Using as D-Mail/Email
        dmailId?: string;
    };
    business: {
        buyerStatus?: string; // ฐานะของผู้ซื้อ/ผู้ขาย
        sellerLevel?: string; // ระดับการค้าของผู้ขาย
        exporterCode19Bis?: string; // รหัสผู้ส่งออก 19 ทวิ
        warehouseCode?: string; // รหัสคลังสินค้า
        nswId?: string;
    };
    taxIncentives: {
        taxIncentivesId1?: string; // รหัสส่งเสริมการลงทุนและประกอบกิจการในเขต
        taxIncentivesId2?: string; // ผู้ประกอบกิจการในเขตนอนประกอบกิจการ
        taxIncentivesId3?: string; // ผู้ประกอบกิจการในเขตประกอบสินค้าแนบเขตใต้
        taxIncentivesId4?: string; // 19 ทวิ
    };
    otherInfo: {
        licenseNumber?: string; // หมายเลขใบอนุญาต
        paymentLocation?: string; // ที่อ.รับเงิน
        year?: string; // ปีถ.ช
        stamp200Baht?: boolean; // อากรแสตมป์เกิน 200 บาท
    };
    officialEmails: {
        exportEmail?: string; // เอกสารเบิกส่งผู้ส่งออก
        importEmail?: string; // เอกสารเบิกส่งผู้นำเข้าทางเรือ
        importRoundTripEmail?: string; // เอกสารเบิกส่งผู้นำเข้าทางเรือขาไปมา
        rbsMail?: string; // RBS Mail
    };
    reportHeaders: {
        annualReport?: string; // หัวจริงรายงาน รายปี
        standardReport?: string; // หัวจริงรายงาน รายงาน
        roundTripReport?: string; // หัวจริงรายงาน รายงาน ขาไปมา
    };
    loginCredentials?: {
        loginName?: string;
        password?: string; // In production, this should be hashed
    };
    options: {
        // Permission to sign
        signInvoice: boolean;
        signExportDecl: boolean;
        signImportDecl: boolean;
        signControl: boolean; // ใบกำกับ
        signShortShip: boolean;
        // Not allow to sign on behalf
        noSignExport: boolean;
        noSignImport: boolean;
        noSignControl: boolean;
        noSignShortShip: boolean;
        // Rights
        rightsType: "general" | "gold_card" | "customs_broker";
        goldCardNo?: string;
        brokerNo?: string;

        // Compensation
        boiNo?: string;
        compensationNo?: string; // รหัสผู้ขอชดเชยภาษี
        compensationRegNo?: string; // เลขทะเบียนผู้รับเงินชดเชย
        aeoRefNo?: string;
    };
}
