export type ElementCategory = 'kim-loai' | 'phi-kim' | 'khi-hiem';

export interface ChemicalElement {
  z: number;
  symbol: string;
  name: string;
  vietnameseNote: string;
  atomicMass: number;
  neutrons: number;
  period: number;
  group: string;
  col: number; // 1..8 compact 8-column Grade 7 layout for first 20 elements
  category: ElementCategory;
  valences: number[];
  summary: string;
}

export interface SampleMolecule {
  id: string;
  formula: string;
  name: string;
  type: 'don-chat' | 'hop-chat';
  bondType: 'cong-hoa-tri' | 'ion' | 'kim-loai';
  description: string;
  components: Array<{
    symbol: string;
    name: string;
    atomicMass: number;
    count: number;
    color: string;
  }>;
}

export interface ValencePartner {
  symbol: string;
  name: string;
  valence: number;
  atomicMass: number;
  isGroup?: boolean;
}

export const CATEGORY_LABELS: Record<ElementCategory, string> = {
  'kim-loai': 'Kim loại',
  'phi-kim': 'Phi kim',
  'khi-hiem': 'Khí hiếm',
};

export const FIRST_20_ELEMENTS: ChemicalElement[] = [
  {
    z: 1,
    symbol: 'H',
    name: 'Hydrogen',
    vietnameseNote: 'Hiđrô',
    atomicMass: 1,
    neutrons: 0,
    period: 1,
    group: 'IA',
    col: 1,
    category: 'phi-kim',
    valences: [1],
    summary: 'Nguyên tố nhẹ nhất trong vũ trụ, không có neutron ở đồng vị phổ biến nhất, tạo thành khí H₂ rất nhẹ.',
  },
  {
    z: 2,
    symbol: 'He',
    name: 'Helium',
    vietnameseNote: 'Heli',
    atomicMass: 4,
    neutrons: 2,
    period: 1,
    group: 'VIIIA',
    col: 8,
    category: 'khi-hiem',
    valences: [0],
    summary: 'Khí hiếm nhẹ, bền vững với lớp vỏ ngoài cùng có đủ 2 electron, dùng để bơm khinh khí cầu.',
  },
  {
    z: 3,
    symbol: 'Li',
    name: 'Lithium',
    vietnameseNote: 'Liti',
    atomicMass: 7,
    neutrons: 4,
    period: 2,
    group: 'IA',
    col: 1,
    category: 'kim-loai',
    valences: [1],
    summary: 'Kim loại kiềm nhẹ nhất, mềm, ứng dụng rộng rãi trong sản xuất pin sạc điện thoại và xe điện.',
  },
  {
    z: 4,
    symbol: 'Be',
    name: 'Beryllium',
    vietnameseNote: 'Beri',
    atomicMass: 9,
    neutrons: 5,
    period: 2,
    group: 'IIA',
    col: 2,
    category: 'kim-loai',
    valences: [2],
    summary: 'Kim loại nhẹ, bền chắc, dùng trong hợp kim hàng không vũ trụ và ống tia X.',
  },
  {
    z: 5,
    symbol: 'B',
    name: 'Boron',
    vietnameseNote: 'Bo',
    atomicMass: 11,
    neutrons: 6,
    period: 2,
    group: 'IIIA',
    col: 3,
    category: 'phi-kim',
    valences: [3],
    summary: 'Nguyên tố có mặt trong thủy tinh chịu nhiệt borosilicate dùng làm ống nghiệm phòng thí nghiệm.',
  },
  {
    z: 6,
    symbol: 'C',
    name: 'Carbon',
    vietnameseNote: 'Cacbon',
    atomicMass: 12,
    neutrons: 6,
    period: 2,
    group: 'IVA',
    col: 4,
    category: 'phi-kim',
    valences: [2, 4],
    summary: 'Nền tảng của mọi hợp chất hữu cơ; tồn tại dưới dạng than chì, kim cương và có trong khí CO₂.',
  },
  {
    z: 7,
    symbol: 'N',
    name: 'Nitrogen',
    vietnameseNote: 'Nitơ',
    atomicMass: 14,
    neutrons: 7,
    period: 2,
    group: 'VA',
    col: 5,
    category: 'phi-kim',
    valences: [3, 5],
    summary: 'Chiếm khoảng 78% thể tích không khí dưới dạng khí N₂, thành phần quan trọng của phân đạm và protein.',
  },
  {
    z: 8,
    symbol: 'O',
    name: 'Oxygen',
    vietnameseNote: 'Oxi',
    atomicMass: 16,
    neutrons: 8,
    period: 2,
    group: 'VIA',
    col: 6,
    category: 'phi-kim',
    valences: [2],
    summary: 'Chiếm khoảng 21% thể tích không khí, duy trì sự hô hấp và sự cháy; luôn có hóa trị II trong hầu hết hợp chất.',
  },
  {
    z: 9,
    symbol: 'F',
    name: 'Fluorine',
    vietnameseNote: 'Flo',
    atomicMass: 19,
    neutrons: 10,
    period: 2,
    group: 'VIIA',
    col: 7,
    category: 'phi-kim',
    valences: [1],
    summary: 'Phi kim hoạt động mạnh nhất, hợp chất của fluorine có trong kem đánh răng giúp bảo vệ men răng.',
  },
  {
    z: 10,
    symbol: 'Ne',
    name: 'Neon',
    vietnameseNote: 'Neon',
    atomicMass: 20,
    neutrons: 10,
    period: 2,
    group: 'VIIIA',
    col: 8,
    category: 'khi-hiem',
    valences: [0],
    summary: 'Khí hiếm có vỏ ngoài cùng đạt 8 electron bền vững, phát sáng đỏ cam rực rỡ trong đèn quảng cáo.',
  },
  {
    z: 11,
    symbol: 'Na',
    name: 'Sodium',
    vietnameseNote: 'Natri',
    atomicMass: 23,
    neutrons: 12,
    period: 3,
    group: 'IA',
    col: 1,
    category: 'kim-loai',
    valences: [1],
    summary: 'Kim loại kiềm mềm, dễ nhường 1 electron lớp ngoài cùng; kết hợp với chlorine tạo muối ăn NaCl.',
  },
  {
    z: 12,
    symbol: 'Mg',
    name: 'Magnesium',
    vietnameseNote: 'Magie',
    atomicMass: 24,
    neutrons: 12,
    period: 3,
    group: 'IIA',
    col: 2,
    category: 'kim-loai',
    valences: [2],
    summary: 'Kim loại nhẹ màu trắng bạc, cháy với ánh sáng chói lòa, là thành phần trung tâm của chất diệp lục.',
  },
  {
    z: 13,
    symbol: 'Al',
    name: 'Aluminium',
    vietnameseNote: 'Nhôm',
    atomicMass: 27,
    neutrons: 14,
    period: 3,
    group: 'IIIA',
    col: 3,
    category: 'kim-loai',
    valences: [3],
    summary: 'Kim loại phổ biến nhất trong vỏ Trái Đất, nhẹ và chống ăn mòn tốt, luôn có hóa trị III.',
  },
  {
    z: 14,
    symbol: 'Si',
    name: 'Silicon',
    vietnameseNote: 'Silic',
    atomicMass: 28,
    neutrons: 14,
    period: 3,
    group: 'IVA',
    col: 4,
    category: 'phi-kim',
    valences: [4],
    summary: 'Nguyên tố chính trong cát thạch anh (SiO₂) và là vật liệu bán dẫn cốt lõi của vi mạch điện tử.',
  },
  {
    z: 15,
    symbol: 'P',
    name: 'Phosphorus',
    vietnameseNote: 'Photpho',
    atomicMass: 31,
    neutrons: 16,
    period: 3,
    group: 'VA',
    col: 5,
    category: 'phi-kim',
    valences: [3, 5],
    summary: 'Cần thiết cho sự phát triển xương và cây trồng (phân lân); phosphorus đỏ dùng trên vỏ bao diêm.',
  },
  {
    z: 16,
    symbol: 'S',
    name: 'Sulfur',
    vietnameseNote: 'Lưu huỳnh',
    atomicMass: 32,
    neutrons: 16,
    period: 3,
    group: 'VIA',
    col: 6,
    category: 'phi-kim',
    valences: [2, 4, 6],
    summary: 'Chất rắn màu vàng, dùng để sản xuất sulfuric acid (H₂SO₄) và lưu hóa cao su.',
  },
  {
    z: 17,
    symbol: 'Cl',
    name: 'Chlorine',
    vietnameseNote: 'Clo',
    atomicMass: 35.5,
    neutrons: 18,
    period: 3,
    group: 'VIIA',
    col: 7,
    category: 'phi-kim',
    valences: [1],
    summary: 'Khí màu vàng lục, dễ nhận thêm 1 electron để đạt lớp vỏ bền vững 8e; dùng khử trùng nước sạch.',
  },
  {
    z: 18,
    symbol: 'Ar',
    name: 'Argon',
    vietnameseNote: 'Agon',
    atomicMass: 40,
    neutrons: 22,
    period: 3,
    group: 'VIIIA',
    col: 8,
    category: 'khi-hiem',
    valences: [0],
    summary: 'Khí hiếm phổ biến nhất trong khí quyển (khoảng 0,9%), dùng bơm vào bóng đèn sợi đốt.',
  },
  {
    z: 19,
    symbol: 'K',
    name: 'Potassium',
    vietnameseNote: 'Kali',
    atomicMass: 39,
    neutrons: 20,
    period: 4,
    group: 'IA',
    col: 1,
    category: 'kim-loai',
    valences: [1],
    summary: 'Kim loại kiềm hoạt động mạnh, có 4 lớp electron và 1e lớp ngoài cùng; quan trọng trong phân bón kali.',
  },
  {
    z: 20,
    symbol: 'Ca',
    name: 'Calcium',
    vietnameseNote: 'Canxi',
    atomicMass: 40,
    neutrons: 20,
    period: 4,
    group: 'IIA',
    col: 2,
    category: 'kim-loai',
    valences: [2],
    summary: 'Kim loại thiết yếu giúp hình thành xương và răng; có nhiều trong đá vôi (CaCO₃) và sữa.',
  },
];

export const EXTRA_COMMON_ELEMENTS = [
  { symbol: 'Fe', name: 'Iron (Sắt)', atomicMass: 56 },
  { symbol: 'Cu', name: 'Copper (Đồng)', atomicMass: 64 },
  { symbol: 'Zn', name: 'Zinc (Kẽm)', atomicMass: 65 },
  { symbol: 'Ag', name: 'Silver (Bạc)', atomicMass: 108 },
  { symbol: 'Ba', name: 'Barium (Bari)', atomicMass: 137 },
];

export const MATCHING_POOL = [
  ...FIRST_20_ELEMENTS.filter((e) =>
    ['H', 'C', 'N', 'O', 'Na', 'Mg', 'Al', 'P', 'S', 'Cl', 'K', 'Ca'].includes(e.symbol)
  ).map((e) => ({
    symbol: e.symbol,
    name: `${e.name} (${e.vietnameseNote})`,
    atomicMass: e.atomicMass,
  })),
  ...EXTRA_COMMON_ELEMENTS,
];

export const SAMPLE_MOLECULES: SampleMolecule[] = [
  {
    id: 'h2o',
    formula: 'H₂O',
    name: 'Nước',
    type: 'hop-chat',
    bondType: 'cong-hoa-tri',
    description: 'Tạo nên từ 2 nguyên tố H và O (2 nguyên tử H liên kết với 1 nguyên tử O bằng liên kết cộng hóa trị).',
    components: [
      { symbol: 'H', name: 'Hydrogen', atomicMass: 1, count: 2, color: '#0284c7' },
      { symbol: 'O', name: 'Oxygen', atomicMass: 16, count: 1, color: '#e11d48' },
    ],
  },
  {
    id: 'co2',
    formula: 'CO₂',
    name: 'Carbon dioxide',
    type: 'hop-chat',
    bondType: 'cong-hoa-tri',
    description: 'Khí gây hiệu ứng nhà kính và cần cho quang hợp ở cây xanh, gồm 1 nguyên tử C và 2 nguyên tử O.',
    components: [
      { symbol: 'C', name: 'Carbon', atomicMass: 12, count: 1, color: '#334155' },
      { symbol: 'O', name: 'Oxygen', atomicMass: 16, count: 2, color: '#e11d48' },
    ],
  },
  {
    id: 'o2',
    formula: 'O₂',
    name: 'Khí Oxygen',
    type: 'don-chat',
    bondType: 'cong-hoa-tri',
    description: 'Đơn chất phi kim tạo nên từ duy nhất 1 nguyên tố là Oxygen (gồm 2 nguyên tử O liên kết với nhau).',
    components: [
      { symbol: 'O', name: 'Oxygen', atomicMass: 16, count: 2, color: '#e11d48' },
    ],
  },
  {
    id: 'nacl',
    formula: 'NaCl',
    name: 'Sodium chloride (Muối ăn)',
    type: 'hop-chat',
    bondType: 'ion',
    description: 'Hợp chất ion quen thuộc trong bữa ăn hằng ngày, gồm ion dương Na⁺ và ion âm Cl⁻ hút nhau bền chặt.',
    components: [
      { symbol: 'Na', name: 'Sodium', atomicMass: 23, count: 1, color: '#d97706' },
      { symbol: 'Cl', name: 'Chlorine', atomicMass: 35.5, count: 1, color: '#059669' },
    ],
  },
  {
    id: 'caco3',
    formula: 'CaCO₃',
    name: 'Calcium carbonate (Đá vôi)',
    type: 'hop-chat',
    bondType: 'ion',
    description: 'Thành phần chính của đá vôi, phấn viết bảng và vỏ sò; tạo nên từ 3 nguyên tố Ca, C và O.',
    components: [
      { symbol: 'Ca', name: 'Calcium', atomicMass: 40, count: 1, color: '#d97706' },
      { symbol: 'C', name: 'Carbon', atomicMass: 12, count: 1, color: '#334155' },
      { symbol: 'O', name: 'Oxygen', atomicMass: 16, count: 3, color: '#e11d48' },
    ],
  },
  {
    id: 'nh3',
    formula: 'NH₃',
    name: 'Ammonia',
    type: 'hop-chat',
    bondType: 'cong-hoa-tri',
    description: 'Khí không màu có mùi khai đặc trưng, tạo từ 1 nguyên tử N dùng chung 3 cặp electron với 3 nguyên tử H.',
    components: [
      { symbol: 'N', name: 'Nitrogen', atomicMass: 14, count: 1, color: '#7c3aed' },
      { symbol: 'H', name: 'Hydrogen', atomicMass: 1, count: 3, color: '#0284c7' },
    ],
  },
  {
    id: 'h2so4',
    formula: 'H₂SO₄',
    name: 'Sulfuric acid',
    type: 'hop-chat',
    bondType: 'cong-hoa-tri',
    description: 'Hóa chất công nghiệp quan trọng, phân tử gồm 2 nguyên tử H, 1 nguyên tử S và 4 nguyên tử O.',
    components: [
      { symbol: 'H', name: 'Hydrogen', atomicMass: 1, count: 2, color: '#0284c7' },
      { symbol: 'S', name: 'Sulfur', atomicMass: 32, count: 1, color: '#ca8a04' },
      { symbol: 'O', name: 'Oxygen', atomicMass: 16, count: 4, color: '#e11d48' },
    ],
  },
  {
    id: 'h2',
    formula: 'H₂',
    name: 'Khí Hydrogen',
    type: 'don-chat',
    bondType: 'cong-hoa-tri',
    description: 'Đơn chất phi kim nhẹ nhất, gồm 2 nguyên tử H dùng chung 1 cặp electron.',
    components: [
      { symbol: 'H', name: 'Hydrogen', atomicMass: 1, count: 2, color: '#0284c7' },
    ],
  },
];

export const VALENCE_PARTNERS_A: ValencePartner[] = [
  { symbol: 'H', name: 'Hydrogen (I)', valence: 1, atomicMass: 1 },
  { symbol: 'Na', name: 'Sodium (I)', valence: 1, atomicMass: 23 },
  { symbol: 'K', name: 'Potassium (I)', valence: 1, atomicMass: 39 },
  { symbol: 'Mg', name: 'Magnesium (II)', valence: 2, atomicMass: 24 },
  { symbol: 'Ca', name: 'Calcium (II)', valence: 2, atomicMass: 40 },
  { symbol: 'Zn', name: 'Zinc (II)', valence: 2, atomicMass: 65 },
  { symbol: 'Cu', name: 'Copper (II)', valence: 2, atomicMass: 64 },
  { symbol: 'Fe', name: 'Iron (III)', valence: 3, atomicMass: 56 },
  { symbol: 'Al', name: 'Aluminium (III)', valence: 3, atomicMass: 27 },
  { symbol: 'C', name: 'Carbon (IV)', valence: 4, atomicMass: 12 },
  { symbol: 'S', name: 'Sulfur (VI)', valence: 6, atomicMass: 32 },
  { symbol: 'P', name: 'Phosphorus (V)', valence: 5, atomicMass: 31 },
];

export const VALENCE_PARTNERS_B: ValencePartner[] = [
  { symbol: 'O', name: 'Oxygen (II)', valence: 2, atomicMass: 16, isGroup: false },
  { symbol: 'Cl', name: 'Chlorine (I)', valence: 1, atomicMass: 35.5, isGroup: false },
  { symbol: 'S', name: 'Sulfur (II)', valence: 2, atomicMass: 32, isGroup: false },
  { symbol: 'OH', name: 'Nhóm Hydroxide (I)', valence: 1, atomicMass: 17, isGroup: true },
  { symbol: 'NO3', name: 'Nhóm Nitrate (I)', valence: 1, atomicMass: 62, isGroup: true },
  { symbol: 'SO4', name: 'Nhóm Sulfate (II)', valence: 2, atomicMass: 96, isGroup: true },
  { symbol: 'CO3', name: 'Nhóm Carbonate (II)', valence: 2, atomicMass: 60, isGroup: true },
  { symbol: 'PO4', name: 'Nhóm Phosphate (III)', valence: 3, atomicMass: 95, isGroup: true },
];
