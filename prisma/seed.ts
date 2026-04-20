import "dotenv/config";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../src/generated/prisma/client";

const adapter = new PrismaBetterSqlite3({ url: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter, log: ["error"] });

const companies = [
  {
    slug: "inbox",
    name: "Inbox",
    group: "system",
    stage: "live",
    status: "green",
    kpi: null,
    snapshot: null,
    links: [],
  },
  {
    slug: "thunder-solution",
    name: "Thunder Solution",
    group: "thunder",
    stage: "live",
    kpi: "3,000 → ? ลูกค้า",
    snapshot:
      "Software house ขอนแก่น แกนหลักของเครือ — บริการหลัก slip verification API + LINE chatbot. ลูกค้า 3,000+ ธุรกิจ.",
    website: "https://thunder.in.th",
    links: [
      { label: "Website", url: "https://thunder.in.th" },
      { label: "Facebook", url: "https://www.facebook.com/thunderslip/" },
      { label: "Docs", url: "https://help.thunder.in.th/easyslip-webs-docs/" },
    ],
  },
  {
    slug: "easyslip",
    name: "EasySlip",
    group: "thunder",
    stage: "live",
    kpi: "4.2M slips → _ /ปี",
    snapshot:
      "API ตรวจสลิปโอนเงินไทย/PromptPay — 10 tiers (99–40,000 ฿/เดือน). 60+ businesses, 4.2M สลิปตรวจแล้ว. คู่แข่ง: SlipOK, Slip2Go.",
    website: "https://easyslip.com",
    links: [
      { label: "Website", url: "https://easyslip.com" },
      { label: "API Docs", url: "https://document.easyslip.com" },
      { label: "Developer", url: "https://developer.easyslip.com" },
      { label: "Facebook", url: "https://www.facebook.com/Easyslip.tech/" },
    ],
  },
  {
    slug: "easy-space",
    name: "Easy Space",
    group: "thunder",
    stage: "live",
    status: "yellow",
    kpi: "Occupancy %",
    snapshot:
      "Coworking + private office ขอนแก่น ใกล้ ม.ขอนแก่น. Private office เริ่ม 17,900 ฿/เดือน (ฟรี meeting 10 ชม.). WiFi 1Gbps, ส่วนลดคาเฟ่ 20%.",
    links: [
      {
        label: "Facebook",
        url: "https://www.facebook.com/p/Easy-Space-KhonKaen-61568799874155/",
      },
      { label: "Instagram", url: "https://www.instagram.com/easyspacekhonkaen/" },
      { label: "TikTok", url: "https://www.tiktok.com/@easy.space4" },
    ],
    initialTasks: [
      { content: "Confirm launch date", column: "backlog" },
      { content: "Early-bird booking promo", column: "backlog" },
      { content: "เปิด domain + website เอง", column: "backlog" },
    ],
    initialDecisions: [{ content: "โมเดลราคา + เงื่อนไข membership" }],
  },
  {
    slug: "shift-cafe",
    name: "Shift Cafe",
    group: "thunder",
    stage: "live",
    kpi: "รายได้/เดือน",
    snapshot:
      "Café + bar + cowork ขอนแก่น — เปิดใหม่. ที่จอดรถกว้าง, WiFi แรง, ปลั๊กเยอะ. Target: freelancer, นักศึกษา ม.ขอนแก่น.",
    links: [
      { label: "Instagram", url: "https://www.instagram.com/shift_kkc/" },
      {
        label: "Facebook",
        url: "https://www.facebook.com/people/SHIFT-Cafe-Bar/61588245971777/",
      },
    ],
  },
  {
    slug: "happy-house",
    name: "Happy House",
    group: "thunder",
    stage: "live",
    kpi: "ยอดขาย/เดือน",
    snapshot:
      "อุปกรณ์ปาร์ตี้ — แก้วแดง American style + beer pong, ลูกโป่ง. Multi-channel: Shopee + Lazada + FB. คู่แข่ง: Red Cup Gang, globalparty.",
    links: [
      { label: "Shopee", url: "https://shopee.co.th/happyhouseparty" },
      { label: "Facebook", url: "https://www.facebook.com/HappyHouseParty.store/" },
      { label: "Lazada", url: "https://www.lazada.co.th/tag/happy-house-party/" },
    ],
  },
  {
    slug: "keenix",
    name: "Keenix",
    group: "thunder",
    stage: "live",
    kpi: "# คลินิก paying",
    snapshot:
      "Clinical ERP — Dashboard, EMR, Appointment, Queue, Stock, HR. Target: คลินิกความงาม/ทันตกรรม/ทั่วไป. Pricing 9,720–28,704 ฿/ปี. คู่แข่ง: APSX, HealthTAG.",
    website: "https://keenix.app",
    links: [{ label: "Website", url: "https://keenix.app" }],
  },
  {
    slug: "thunder-car-wash",
    name: "Thunder Car Wash",
    group: "thunder",
    stage: "dev",
    status: "yellow",
    kpi: "เปิดสาขาแรก",
    snapshot:
      "ร้านล้างรถ กำลังสร้าง. (หมายเหตุ: มี 'Thunder Car Wash บางแสน' บน FB อยู่แล้ว ต้อง confirm ว่าใช่ของเราไหม)",
    links: [],
    initialTasks: [
      { content: "ตัดสินใจ location", column: "focus" },
      { content: "แบบพื้นที่ + ลงทุน CAPEX", column: "backlog" },
      { content: "ขอใบอนุญาต/จดทะเบียน", column: "backlog" },
      { content: "บริการ + ราคา + package", column: "backlog" },
      { content: "Hiring: พนักงาน + manager", column: "backlog" },
      { content: "POS + ระบบสะสมแต้ม", column: "backlog" },
      { content: "Brand + signage", column: "backlog" },
    ],
    initialDecisions: [
      { content: "Location สุดท้าย" },
      { content: "Positioning: neighborhood vs premium detailing" },
    ],
  },
  {
    slug: "jetder",
    name: "JETDER",
    group: "thunder",
    stage: "dev",
    status: "yellow",
    kpi: "launch MVP",
    snapshot:
      "Cloud service กำลังสร้าง. (หมายเหตุ: jetder.com ที่เจอ public เป็น global PaaS — ต้อง confirm domain และ product type)",
    links: [],
    initialTasks: [
      { content: "Define product scope", column: "focus" },
      { content: "Target customer", column: "backlog" },
      { content: "Pricing model", column: "backlog" },
      { content: "Tech stack + infra partner", column: "backlog" },
      { content: "MVP features", column: "backlog" },
      { content: "Go-to-market plan", column: "backlog" },
    ],
    initialDecisions: [
      { content: "Product positioning" },
      {
        content: "Build vs partner (ทำเองจากศูนย์ / reseller cloud provider)",
      },
    ],
  },
  {
    slug: "line-bot",
    name: "LINE bot ป้องกันกลุ่ม",
    group: "personal",
    stage: "idea",
    status: "yellow",
    kpi: "_",
    snapshot:
      "บอทป้องกัน LINE group (anti-spam/anti-scam/kick ลิงก์ผิด). ไม่อยู่เครือ Thunder — โปรเจกต์ส่วนตัว.",
    links: [],
    initialTasks: [
      { content: "Feature list ที่ bot ทำได้", column: "backlog" },
      { content: "Target user + distribution", column: "backlog" },
      { content: "Brand + LINE OA name", column: "backlog" },
    ],
    initialDecisions: [
      { content: "Commercial vs hobby — อยาก monetize ไหม" },
    ],
  },
];

async function main() {
  console.log("🌱 Seeding...");

  for (let i = 0; i < companies.length; i++) {
    const c = companies[i];
    const {
      links = [],
      initialTasks = [],
      initialDecisions = [],
      status,
      ...rest
    } = c as typeof c & {
      links?: { label: string; url: string }[];
      initialTasks?: { content: string; column: string }[];
      initialDecisions?: { content: string }[];
      status?: string;
    };

    const company = await prisma.company.upsert({
      where: { slug: c.slug },
      update: {
        name: rest.name,
        group: rest.group,
        stage: rest.stage,
        kpi: (rest as { kpi?: string | null }).kpi ?? null,
        snapshot: (rest as { snapshot?: string | null }).snapshot ?? null,
        website: (rest as { website?: string | null }).website ?? null,
      },
      create: {
        ...rest,
        status: status ?? "green",
        position: i,
        links: {
          create: links.map((l, idx) => ({ ...l, position: idx })),
        },
        tasks: {
          create: initialTasks.map((t, idx) => ({
            content: t.content,
            column: t.column,
            position: idx,
          })),
        },
        decisions: {
          create: initialDecisions.map((d) => ({ content: d.content })),
        },
      },
    });
    console.log(`  ✓ ${company.name}`);
  }

  console.log("✅ Done.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
