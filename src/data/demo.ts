export interface DemoProduct {
  id: string;
  sku: string;
  name: string;
  category: string;
  stock: number;
  unit: string;
  price: number;
  minimumStock: number;
}

export interface DemoTransaction {
  id: string;
  time: string;
  items: number;
  total: number;
  method: "Tunai" | "QRIS" | "Transfer";
}

export interface DemoTopProduct {
  name: string;
  sold: number;
  revenue: number;
}

export const demoProducts: DemoProduct[] = [
  {
    id: "1",
    sku: "MGR-2L",
    name: "Minyak Goreng 2L",
    category: "Sembako",
    stock: 45,
    unit: "pcs",
    price: 38000,
    minimumStock: 12,
  },
  {
    id: "2",
    sku: "BRS-5KG",
    name: "Beras Premium 5kg",
    category: "Sembako",
    stock: 18,
    unit: "karung",
    price: 72500,
    minimumStock: 8,
  },
  {
    id: "3",
    sku: "GLA-1KG",
    name: "Gula Pasir 1kg",
    category: "Sembako",
    stock: 7,
    unit: "pcs",
    price: 17500,
    minimumStock: 10,
  },
  {
    id: "4",
    sku: "TLR-800",
    name: "Telur Ayam 1kg",
    category: "Segar",
    stock: 24,
    unit: "kg",
    price: 29000,
    minimumStock: 10,
  },
  {
    id: "5",
    sku: "KPI-200",
    name: "Kopi Bubuk 200g",
    category: "Minuman",
    stock: 31,
    unit: "pcs",
    price: 21500,
    minimumStock: 12,
  },
];

export const demoTransactions: DemoTransaction[] = [
  {
    id: "TRX-024",
    time: "14:32",
    items: 3,
    total: 128000,
    method: "QRIS",
  },
  {
    id: "TRX-023",
    time: "14:05",
    items: 5,
    total: 214500,
    method: "Tunai",
  },
  {
    id: "TRX-022",
    time: "13:41",
    items: 2,
    total: 67000,
    method: "QRIS",
  },
  {
    id: "TRX-021",
    time: "12:58",
    items: 8,
    total: 356000,
    method: "Transfer",
  },
];

export const demoReport = {
  revenue: 1850000,
  transactionCount: 24,
  averageTicket: 77083,
  grossProfit: 462500,
  margin: 25,
  weekly: [
    { day: "Sen", value: 52 },
    { day: "Sel", value: 68 },
    { day: "Rab", value: 44 },
    { day: "Kam", value: 76 },
    { day: "Jum", value: 91 },
    { day: "Sab", value: 84 },
    { day: "Min", value: 62 },
  ],
  topProducts: [
    { name: "Minyak Goreng 2L", sold: 18, revenue: 684000 },
    { name: "Beras Premium 5kg", sold: 11, revenue: 797500 },
    { name: "Telur Ayam 1kg", sold: 9, revenue: 261000 },
  ] satisfies DemoTopProduct[],
};

export function formatRupiah(value: number): string {
  return `Rp ${value.toLocaleString("id-ID")}`;
}

export function formatCompactRupiah(value: number): string {
  if (value >= 1_000_000) {
    return `Rp ${(value / 1_000_000).toLocaleString("id-ID", {
      maximumFractionDigits: 1,
    })} jt`;
  }

  if (value >= 1_000) {
    return `Rp ${(value / 1_000).toLocaleString("id-ID", {
      maximumFractionDigits: 0,
    })} rb`;
  }

  return formatRupiah(value);
}
