export type FullElementCategory = 'kim-loai' | 'a-kim' | 'phi-kim' | 'khi-hiem';

export type ElementSubcategory =
  | 'kim-loai-kiem'
  | 'kim-loai-kiem-tho'
  | 'kim-loai-chuyen-tiep'
  | 'kim-loai-sau-chuyen-tiep'
  | 'ho-lantan'
  | 'ho-actini'
  | 'a-kim'
  | 'phi-kim'
  | 'halogen'
  | 'khi-hiem';

export type MatterState = 'Rắn' | 'Lỏng' | 'Khí';

export interface FullChemicalElement {
  z: number;
  symbol: string;
  name: string;
  vietnameseNote?: string;
  atomicMass: number;
  massDisplay: string;
  period: number;
  groupNumber: number; // 1..18 (Lanthanides & Actinides belong to Group 3 / IIIB)
  groupLabel: string;
  gridRow: number; // 1..7 main grid, 8 Lanthanides (57..71), 9 Actinides (89..103)
  gridCol: number; // 1..18
  category: FullElementCategory;
  subcategory: ElementSubcategory;
  shells: number[];
  state: MatterState;
  valences: string;
  summary: string;
}

export const FULL_CATEGORY_LABELS: Record<FullElementCategory, string> = {
  'kim-loai': 'Kim loại',
  'a-kim': 'Á kim',
  'phi-kim': 'Phi kim',
  'khi-hiem': 'Khí hiếm',
};

export const SUBCATEGORY_LABELS: Record<ElementSubcategory, string> = {
  'kim-loai-kiem': 'Kim loại kiềm',
  'kim-loai-kiem-tho': 'Kim loại kiềm thổ',
  'kim-loai-chuyen-tiep': 'Kim loại chuyển tiếp',
  'kim-loai-sau-chuyen-tiep': 'Kim loại sau chuyển tiếp',
  'ho-lantan': 'Họ Lantan (Đất hiếm)',
  'ho-actini': 'Họ Actini (Phóng xạ)',
  'a-kim': 'Á kim (Bán kim)',
  'phi-kim': 'Phi kim',
  halogen: 'Phi kim nhóm Halogen',
  'khi-hiem': 'Khí hiếm',
};

export const IUPAC_GROUPS: Array<{ num: number; roman: string }> = [
  { num: 1, roman: 'IA' },
  { num: 2, roman: 'IIA' },
  { num: 3, roman: 'IIIB' },
  { num: 4, roman: 'IVB' },
  { num: 5, roman: 'VB' },
  { num: 6, roman: 'VIB' },
  { num: 7, roman: 'VIIB' },
  { num: 8, roman: 'VIIIB' },
  { num: 9, roman: 'VIIIB' },
  { num: 10, roman: 'VIIIB' },
  { num: 11, roman: 'IB' },
  { num: 12, roman: 'IIB' },
  { num: 13, roman: 'IIIA' },
  { num: 14, roman: 'IVA' },
  { num: 15, roman: 'VA' },
  { num: 16, roman: 'VIA' },
  { num: 17, roman: 'VIIA' },
  { num: 18, roman: 'VIIIA' },
];

type CompactElementTuple = [
  z: number,
  symbol: string,
  name: string,
  vietnameseNote: string | undefined,
  atomicMass: number,
  massDisplay: string,
  period: number,
  groupNumber: number,
  gridRow: number,
  gridCol: number,
  category: FullElementCategory,
  subcategory: ElementSubcategory,
  shells: number[],
  state: MatterState,
  valences: string,
  summary: string,
];

const RAW_118_ELEMENTS: CompactElementTuple[] = [
  // Period 1
  [1, 'H', 'Hydrogen', 'Hiđrô', 1.008, '1', 1, 1, 1, 1, 'phi-kim', 'phi-kim', [1], 'Khí', 'I', 'Nguyên tố nhẹ nhất vũ trụ, có 1 proton và 1 electron, tạo nên khí H₂ và nước H₂O.'],
  [2, 'He', 'Helium', 'Heli', 4.003, '4', 1, 18, 1, 18, 'khi-hiem', 'khi-hiem', [2], 'Khí', '0', 'Khí hiếm nhẹ, bền vững với lớp vỏ ngoài cùng có đủ 2 electron, dùng bơm khinh khí cầu.'],

  // Period 2
  [3, 'Li', 'Lithium', 'Liti', 6.94, '7', 2, 1, 2, 1, 'kim-loai', 'kim-loai-kiem', [2, 1], 'Rắn', 'I', 'Kim loại kiềm nhẹ nhất, mềm, ứng dụng rộng rãi trong pin sạc điện thoại và xe điện.'],
  [4, 'Be', 'Beryllium', 'Beri', 9.012, '9', 2, 2, 2, 2, 'kim-loai', 'kim-loai-kiem-tho', [2, 2], 'Rắn', 'II', 'Kim loại nhẹ, bền chắc, dùng chế tạo hợp kim hàng không vũ trụ và cửa sổ tia X.'],
  [5, 'B', 'Boron', 'Bo', 10.81, '11', 2, 13, 2, 13, 'a-kim', 'a-kim', [2, 3], 'Rắn', 'III', 'Á kim dùng sản xuất thủy tinh chịu nhiệt borosilicate trong ống nghiệm phòng thí nghiệm.'],
  [6, 'C', 'Carbon', 'Cacbon', 12.01, '12', 2, 14, 2, 14, 'phi-kim', 'phi-kim', [2, 4], 'Rắn', 'II, IV', 'Nền tảng của mọi hợp chất hữu cơ; tồn tại ở dạng than chì, kim cương và khí CO₂.'],
  [7, 'N', 'Nitrogen', 'Nitơ', 14.01, '14', 2, 15, 2, 15, 'phi-kim', 'phi-kim', [2, 5], 'Khí', 'III, V', 'Chiếm khoảng 78% thể tích không khí dưới dạng khí N₂, thành phần chính của phân đạm.'],
  [8, 'O', 'Oxygen', 'Oxi', 16.0, '16', 2, 16, 2, 16, 'phi-kim', 'phi-kim', [2, 6], 'Khí', 'II', 'Chiếm khoảng 21% thể tích không khí, duy trì sự hô hấp và sự cháy; hóa trị II.'],
  [9, 'F', 'Fluorine', 'Flo', 19.0, '19', 2, 17, 2, 17, 'phi-kim', 'halogen', [2, 7], 'Khí', 'I', 'Phi kim hoạt động mạnh nhất, hợp chất của fluorine có trong kem đánh răng ngừa sâu răng.'],
  [10, 'Ne', 'Neon', 'Neon', 20.18, '20', 2, 18, 2, 18, 'khi-hiem', 'khi-hiem', [2, 8], 'Khí', '0', 'Khí hiếm có vỏ ngoài cùng đạt 8 electron bền vững, phát sáng đỏ cam trong đèn quảng cáo.'],

  // Period 3
  [11, 'Na', 'Sodium', 'Natri', 22.99, '23', 3, 1, 3, 1, 'kim-loai', 'kim-loai-kiem', [2, 8, 1], 'Rắn', 'I', 'Kim loại kiềm mềm, dễ nhường 1e lớp ngoài cùng; kết hợp với chlorine tạo muối ăn NaCl.'],
  [12, 'Mg', 'Magnesium', 'Magie', 24.31, '24', 3, 2, 3, 2, 'kim-loai', 'kim-loai-kiem-tho', [2, 8, 2], 'Rắn', 'II', 'Kim loại nhẹ màu trắng bạc, cháy sáng chói, là nguyên tử trung tâm của chất diệp lục.'],
  [13, 'Al', 'Aluminium', 'Nhôm', 26.98, '27', 3, 13, 3, 13, 'kim-loai', 'kim-loai-sau-chuyen-tiep', [2, 8, 3], 'Rắn', 'III', 'Kim loại phổ biến nhất trong vỏ Trái Đất, nhẹ, chống ăn mòn tốt, luôn có hóa trị III.'],
  [14, 'Si', 'Silicon', 'Silic', 28.09, '28', 3, 14, 3, 14, 'a-kim', 'a-kim', [2, 8, 4], 'Rắn', 'IV', 'Á kim tạo nên cát thạch anh (SiO₂) và là vật liệu bán dẫn cốt lõi của chip máy tính.'],
  [15, 'P', 'Phosphorus', 'Photpho', 30.97, '31', 3, 15, 3, 15, 'phi-kim', 'phi-kim', [2, 8, 5], 'Rắn', 'III, V', 'Cần thiết cho xương, DNA và phân lân; phosphorus đỏ dùng trên dải đánh lửa bao diêm.'],
  [16, 'S', 'Sulfur', 'Lưu huỳnh', 32.06, '32', 3, 16, 3, 16, 'phi-kim', 'phi-kim', [2, 8, 6], 'Rắn', 'II, IV, VI', 'Chất rắn tinh thể màu vàng, dùng sản xuất sulfuric acid (H₂SO₄) và lưu hóa cao su.'],
  [17, 'Cl', 'Chlorine', 'Clo', 35.45, '35,5', 3, 17, 3, 17, 'phi-kim', 'halogen', [2, 8, 7], 'Khí', 'I', 'Khí màu vàng lục, dễ nhận 1 electron để đạt lớp vỏ 8e bền vững; dùng khử trùng nước sạch.'],
  [18, 'Ar', 'Argon', 'Agon', 39.95, '40', 3, 18, 3, 18, 'khi-hiem', 'khi-hiem', [2, 8, 8], 'Khí', '0', 'Khí hiếm phổ biến nhất khí quyển (~0,9%), dùng bơm vào bóng đèn và môi trường hàn kim loại.'],

  // Period 4
  [19, 'K', 'Potassium', 'Kali', 39.1, '39', 4, 1, 4, 1, 'kim-loai', 'kim-loai-kiem', [2, 8, 8, 1], 'Rắn', 'I', 'Kim loại kiềm hoạt động mạnh, có 4 lớp electron và 1e lớp ngoài cùng; quan trọng trong phân kali.'],
  [20, 'Ca', 'Calcium', 'Canxi', 40.08, '40', 4, 2, 4, 2, 'kim-loai', 'kim-loai-kiem-tho', [2, 8, 8, 2], 'Rắn', 'II', 'Kim loại thiết yếu cho xương và răng; có nhiều trong đá vôi (CaCO₃), vỏ sò và sữa.'],
  [21, 'Sc', 'Scandium', 'Scandi', 44.96, '45', 4, 3, 4, 3, 'kim-loai', 'kim-loai-chuyen-tiep', [2, 8, 9, 2], 'Rắn', 'III', 'Kim loại chuyển tiếp nhẹ màu trắng bạc, dùng pha hợp kim nhôm siêu bền cho khung xe đạp và máy bay.'],
  [22, 'Ti', 'Titanium', 'Titan', 47.87, '48', 4, 4, 4, 4, 'kim-loai', 'kim-loai-chuyen-tiep', [2, 8, 10, 2], 'Rắn', 'IV', 'Kim loại siêu bền, nhẹ và chống ăn mòn vượt trội, ứng dụng trong hàng không vũ trụ và y tế.'],
  [23, 'V', 'Vanadium', 'Vanadi', 50.94, '51', 4, 5, 4, 5, 'kim-loai', 'kim-loai-chuyen-tiep', [2, 8, 11, 2], 'Rắn', 'III, V', 'Kim loại cứng màu xám bạc, được thêm vào thép để chế tạo dụng cụ cơ khí chịu lực cao.'],
  [24, 'Cr', 'Chromium', 'Crom', 52.0, '52', 4, 6, 4, 6, 'kim-loai', 'kim-loai-chuyen-tiep', [2, 8, 13, 1], 'Rắn', 'II, III, VI', 'Kim loại rất cứng, sáng bóng, dùng mạ chống gỉ và tạo nên thép không gỉ (inox).'],
  [25, 'Mn', 'Manganese', 'Mangan', 54.94, '55', 4, 7, 4, 7, 'kim-loai', 'kim-loai-chuyen-tiep', [2, 8, 13, 2], 'Rắn', 'II, IV, VII', 'Kim loại cần thiết trong luyện thép và pin kiềm; hợp chất KMnO₄ gọi là thuốc tím.'],
  [26, 'Fe', 'Iron', 'Sắt', 55.85, '56', 4, 8, 4, 8, 'kim-loai', 'kim-loai-chuyen-tiep', [2, 8, 14, 2], 'Rắn', 'II, III', 'Kim loại quan trọng nhất trong xây dựng (gang, thép) và có trong hồng cầu giúp vận chuyển oxygen.'],
  [27, 'Co', 'Cobalt', 'Coban', 58.93, '59', 4, 9, 4, 9, 'kim-loai', 'kim-loai-chuyen-tiep', [2, 8, 15, 2], 'Rắn', 'II, III', 'Kim loại có từ tính mạnh, dùng sản xuất nam châm, pin lithium-ion và tạo màu xanh lam cho gốm sứ.'],
  [28, 'Ni', 'Nickel', 'Niken', 58.69, '59', 4, 10, 4, 10, 'kim-loai', 'kim-loai-chuyen-tiep', [2, 8, 16, 2], 'Rắn', 'II', 'Kim loại trắng bạc bền với ăn mòn, dùng trong thép không gỉ, tiền xu và pin sạc.'],
  [29, 'Cu', 'Copper', 'Đồng', 63.55, '64', 4, 11, 4, 11, 'kim-loai', 'kim-loai-chuyen-tiep', [2, 8, 18, 1], 'Rắn', 'I, II', 'Kim loại màu đỏ cam, dẫn điện và dẫn nhiệt rất tốt, dùng làm lõi dây điện và hợp kim đồng thau.'],
  [30, 'Zn', 'Zinc', 'Kẽm', 65.38, '65', 4, 12, 4, 12, 'kim-loai', 'kim-loai-chuyen-tiep', [2, 8, 18, 2], 'Rắn', 'II', 'Kim loại màu lam nhạt dùng mạ tôn chống gỉ, làm vỏ pin khô và vi chất cần thiết cho cơ thể.'],
  [31, 'Ga', 'Gallium', 'Gali', 69.72, '70', 4, 13, 4, 13, 'kim-loai', 'kim-loai-sau-chuyen-tiep', [2, 8, 18, 3], 'Rắn', 'III', 'Kim loại có nhiệt độ nóng chảy rất thấp (~30°C, tan chảy trên lòng bàn tay), dùng chế tạo đèn LED.'],
  [32, 'Ge', 'Germanium', 'Gecmani', 72.63, '73', 4, 14, 4, 14, 'a-kim', 'a-kim', [2, 8, 18, 4], 'Rắn', 'II, IV', 'Á kim bán dẫn quan trọng trong cáp quang, thấu kính hồng ngoại và linh kiện điện tử.'],
  [33, 'As', 'Arsenic', 'Asen', 74.92, '75', 4, 15, 4, 15, 'a-kim', 'a-kim', [2, 8, 18, 5], 'Rắn', 'III, V', 'Á kim màu xám thép dùng trong bán dẫn GaAs; các hợp chất của arsenic có độc tính cao.'],
  [34, 'Se', 'Selenium', 'Selen', 78.97, '79', 4, 16, 4, 16, 'phi-kim', 'phi-kim', [2, 8, 18, 6], 'Rắn', 'II, IV, VI', 'Phi kim có tính quang dẫn (dẫn điện tốt hơn khi có ánh sáng), dùng trong máy photocopy và pin mặt trời.'],
  [35, 'Br', 'Bromine', 'Brom', 79.9, '80', 4, 17, 4, 17, 'phi-kim', 'halogen', [2, 8, 18, 7], 'Lỏng', 'I', 'Phi kim duy nhất tồn tại ở thể lỏng ở nhiệt độ thường, màu đỏ nâu và dễ bay hơi.'],
  [36, 'Kr', 'Krypton', 'Kripton', 83.8, '84', 4, 18, 4, 18, 'khi-hiem', 'khi-hiem', [2, 8, 18, 8], 'Khí', '0', 'Khí hiếm không màu, dùng trong đèn flash nhiếp ảnh tốc độ cao và đèn chiếu sáng sân bay.'],

  // Period 5
  [37, 'Rb', 'Rubidium', 'Rubidi', 85.47, '85,5', 5, 1, 5, 1, 'kim-loai', 'kim-loai-kiem', [2, 8, 18, 8, 1], 'Rắn', 'I', 'Kim loại kiềm rất mềm và phản ứng mãnh liệt với nước, dùng trong đồng hồ nguyên tử và tế bào quang điện.'],
  [38, 'Sr', 'Strontium', 'Stronti', 87.62, '88', 5, 2, 5, 2, 'kim-loai', 'kim-loai-kiem-tho', [2, 8, 18, 8, 2], 'Rắn', 'II', 'Kim loại kiềm thổ tạo ngọn lửa màu đỏ rực, thường dùng làm chất tạo màu đỏ trong pháo hoa.'],
  [39, 'Y', 'Yttrium', 'Ytri', 88.91, '89', 5, 3, 5, 3, 'kim-loai', 'kim-loai-chuyen-tiep', [2, 8, 18, 9, 2], 'Rắn', 'III', 'Kim loại đất hiếm màu trắng bạc, dùng trong tinh thể laser YAG và vật liệu siêu dẫn.'],
  [40, 'Zr', 'Zirconium', 'Zirconi', 91.22, '91', 5, 4, 5, 4, 'kim-loai', 'kim-loai-chuyen-tiep', [2, 8, 18, 10, 2], 'Rắn', 'IV', 'Kim loại chịu nhiệt và chống ăn mòn hóa học cao, ứng dụng trong gốm sứ nha khoa và lò phản ứng.'],
  [41, 'Nb', 'Niobium', 'Niobi', 92.91, '93', 5, 5, 5, 5, 'kim-loai', 'kim-loai-chuyen-tiep', [2, 8, 18, 12, 1], 'Rắn', 'V', 'Kim loại chuyển tiếp dùng chế tạo nam châm siêu dẫn trong máy chụp cộng hưởng từ (MRI).'],
  [42, 'Mo', 'Molybdenum', 'Molipđen', 95.95, '96', 5, 6, 5, 6, 'kim-loai', 'kim-loai-chuyen-tiep', [2, 8, 18, 13, 1], 'Rắn', 'IV, VI', 'Kim loại có nhiệt độ nóng chảy rất cao (~2623°C), dùng tăng độ cứng cho hợp kim thép.'],
  [43, 'Tc', 'Technetium', 'Tecneti', 98, '[98]', 5, 7, 5, 7, 'kim-loai', 'kim-loai-chuyen-tiep', [2, 8, 18, 13, 2], 'Rắn', 'IV, VII', 'Nguyên tố phóng xạ nhân tạo nhẹ nhất, đồng vị Tc-99m ứng dụng rộng rãi trong chẩn đoán hình ảnh y học.'],
  [44, 'Ru', 'Ruthenium', 'Ruteni', 101.1, '101', 5, 8, 5, 8, 'kim-loai', 'kim-loai-chuyen-tiep', [2, 8, 18, 15, 1], 'Rắn', 'III, IV', 'Kim loại quý thuộc nhóm bạch kim, dùng làm chất xúc tác hóa học và tiếp điểm điện siêu bền.'],
  [45, 'Rh', 'Rhodium', 'Rođi', 102.9, '103', 5, 9, 5, 9, 'kim-loai', 'kim-loai-chuyen-tiep', [2, 8, 18, 16, 1], 'Rắn', 'III', 'Kim loại quý hiếm có độ phản xạ cao, dùng trong bộ chuyển đổi xúc tác khí thải ô tô và mạ trang sức.'],
  [46, 'Pd', 'Palladium', 'Palađi', 106.4, '106', 5, 10, 5, 10, 'kim-loai', 'kim-loai-chuyen-tiep', [2, 8, 18, 18], 'Rắn', 'II, IV', 'Kim loại quý có khả năng hấp thụ lượng lớn khí hydrogen, dùng trong xúc tác và nha khoa.'],
  [47, 'Ag', 'Silver', 'Bạc', 107.9, '108', 5, 11, 5, 11, 'kim-loai', 'kim-loai-chuyen-tiep', [2, 8, 18, 18, 1], 'Rắn', 'I', 'Kim loại dẫn điện và dẫn nhiệt tốt nhất trong tất cả các kim loại, dùng làm trang sức và mạch điện tử.'],
  [48, 'Cd', 'Cadmium', 'Cađimi', 112.4, '112', 5, 12, 5, 12, 'kim-loai', 'kim-loai-chuyen-tiep', [2, 8, 18, 18, 2], 'Rắn', 'II', 'Kim loại mềm màu trắng xanh, trước đây dùng trong pin Ni-Cd và chất tạo màu, cần quản lý chặt vì độc tính.'],
  [49, 'In', 'Indium', 'Inđi', 114.8, '115', 5, 13, 5, 13, 'kim-loai', 'kim-loai-sau-chuyen-tiep', [2, 8, 18, 18, 3], 'Rắn', 'III', 'Kim loại rất mềm, hợp chất ITO (Indium Tin Oxide) tạo nên lớp dẫn điện trong suốt trên màn hình cảm ứng.'],
  [50, 'Sn', 'Tin', 'Thiếc', 118.7, '119', 5, 14, 5, 14, 'kim-loai', 'kim-loai-sau-chuyen-tiep', [2, 8, 18, 18, 4], 'Rắn', 'II, IV', 'Kim loại dễ nóng chảy, không độc, dùng làm thiếc hàn mạch điện tử và tráng bên trong hộp thực phẩm.'],
  [51, 'Sb', 'Antimony', 'Antimon', 121.8, '122', 5, 15, 5, 15, 'a-kim', 'a-kim', [2, 8, 18, 18, 5], 'Rắn', 'III, V', 'Á kim ánh bạc, hợp chất của antimony dùng làm chất chống cháy trong vật liệu dệt và nhựa.'],
  [52, 'Te', 'Tellurium', 'Telu', 127.6, '128', 5, 16, 5, 16, 'a-kim', 'a-kim', [2, 8, 18, 18, 6], 'Rắn', 'II, IV, VI', 'Á kim hiếm, dùng chế tạo tấm pin năng lượng mặt trời CdTe và thiết bị làm lạnh nhiệt điện.'],
  [53, 'I', 'Iodine', 'Iốt', 126.9, '127', 5, 17, 5, 17, 'phi-kim', 'halogen', [2, 8, 18, 18, 7], 'Rắn', 'I', 'Tinh thể rắn màu tím đen dễ thăng hoa; vi chất thiết yếu trong muối iốt giúp phòng bệnh bướu cổ.'],
  [54, 'Xe', 'Xenon', 'Xenon', 131.3, '131', 5, 18, 5, 18, 'khi-hiem', 'khi-hiem', [2, 8, 18, 18, 8], 'Khí', '0', 'Khí hiếm nặng dùng trong đèn pha ô tô cường độ cao, máy chiếu rạp phim và động cơ ion tàu vũ trụ.'],

  // Period 6 (Main table + Lanthanides 57..71 on row 8)
  [55, 'Cs', 'Cesium', 'Xesi', 132.9, '133', 6, 1, 6, 1, 'kim-loai', 'kim-loai-kiem', [2, 8, 18, 18, 8, 1], 'Rắn', 'I', 'Kim loại kiềm có màu vàng nhạt, cực kì hoạt động, là chuẩn xác định đơn vị giây trong đồng hồ nguyên tử.'],
  [56, 'Ba', 'Barium', 'Bari', 137.3, '137', 6, 2, 6, 2, 'kim-loai', 'kim-loai-kiem-tho', [2, 8, 18, 18, 8, 2], 'Rắn', 'II', 'Kim loại kiềm thổ hóa trị II; hợp chất BaSO₄ không tan dùng làm chất cản quang khi chụp X-quang.'],

  // Lanthanides (Row 8, Cols 4..18 -> Z = 57..71)
  [57, 'La', 'Lanthanum', 'Lantan', 138.9, '139', 6, 3, 8, 4, 'kim-loai', 'ho-lantan', [2, 8, 18, 18, 9, 2], 'Rắn', 'III', 'Nguyên tố mở đầu họ Lantan, dùng sản xuất thấu kính máy ảnh chiết suất cao và pin xe hybrid.'],
  [58, 'Ce', 'Cerium', 'Xeri', 140.1, '140', 6, 3, 8, 5, 'kim-loai', 'ho-lantan', [2, 8, 18, 19, 9, 2], 'Rắn', 'III, IV', 'Nguyên tố phổ biến nhất trong nhóm đất hiếm, dùng làm đá lửa bật lửa và bột đánh bóng thủy tinh.'],
  [59, 'Pr', 'Praseodymium', 'Prazeođim', 140.9, '141', 6, 3, 8, 6, 'kim-loai', 'ho-lantan', [2, 8, 18, 21, 8, 2], 'Rắn', 'III', 'Kim loại đất hiếm dùng chế tạo nam châm cường độ cao và kính bảo hộ thợ hàn lọc ánh sáng vàng.'],
  [60, 'Nd', 'Neodymium', 'Neođim', 144.2, '144', 6, 3, 8, 7, 'kim-loai', 'ho-lantan', [2, 8, 18, 22, 8, 2], 'Rắn', 'III', 'Thành phần tạo ra loại nam châm vĩnh cửu mạnh nhất (NdFeB), dùng trong tai nghe, loa và tua-bin gió.'],
  [61, 'Pm', 'Promethium', 'Prometi', 145, '[145]', 6, 3, 8, 8, 'kim-loai', 'ho-lantan', [2, 8, 18, 23, 8, 2], 'Rắn', 'III', 'Nguyên tố phóng xạ duy nhất trong họ Lantan, dùng làm nguồn năng lượng cho pin hạt nhân siêu nhỏ.'],
  [62, 'Sm', 'Samarium', 'Samari', 150.4, '150', 6, 3, 8, 9, 'kim-loai', 'ho-lantan', [2, 8, 18, 24, 8, 2], 'Rắn', 'III', 'Kim loại đất hiếm dùng làm nam châm chịu nhiệt độ cao và thanh hấp thụ neutron trong lò phản ứng.'],
  [63, 'Eu', 'Europium', 'Europi', 152.0, '152', 6, 3, 8, 10, 'kim-loai', 'ho-lantan', [2, 8, 18, 25, 8, 2], 'Rắn', 'II, III', 'Kim loại đất hiếm phát quang đỏ và xanh lam rực rỡ, dùng trong màn hình và mực chống làm giả tiền giấy.'],
  [64, 'Gd', 'Gadolinium', 'Gađolini', 157.3, '157', 6, 3, 8, 11, 'kim-loai', 'ho-lantan', [2, 8, 18, 25, 9, 2], 'Rắn', 'III', 'Kim loại có tính thuận từ đặc biệt, hợp chất dùng làm chất tương phản trong chụp MRI y tế.'],
  [65, 'Tb', 'Terbium', 'Tebi', 158.9, '159', 6, 3, 8, 12, 'kim-loai', 'ho-lantan', [2, 8, 18, 27, 8, 2], 'Rắn', 'III', 'Kim loại họ Lantan phát quang màu xanh lục sáng, dùng trong đèn huỳnh quang và thiết bị quang học.'],
  [66, 'Dy', 'Dysprosium', 'Điprozi', 162.5, '162,5', 6, 3, 8, 13, 'kim-loai', 'ho-lantan', [2, 8, 18, 28, 8, 2], 'Rắn', 'III', 'Kim loại đất hiếm giúp nam châm xe điện duy trì lực từ mạnh ở nhiệt độ hoạt động cao.'],
  [67, 'Ho', 'Holmium', 'Honmi', 164.9, '165', 6, 3, 8, 14, 'kim-loai', 'ho-lantan', [2, 8, 18, 29, 8, 2], 'Rắn', 'III', 'Nguyên tố có mô-men từ lớn nhất trong tất cả các nguyên tố tự nhiên, ứng dụng trong laser phẫu thuật.'],
  [68, 'Er', 'Erbium', 'Ebi', 167.3, '167', 6, 3, 8, 15, 'kim-loai', 'ho-lantan', [2, 8, 18, 30, 8, 2], 'Rắn', 'III', 'Kim loại đất hiếm dùng làm bộ khuếch đại tín hiệu ánh sáng trong hệ thống cáp quang internet toàn cầu.'],
  [69, 'Tm', 'Thulium', 'Tuli', 168.9, '169', 6, 3, 8, 16, 'kim-loai', 'ho-lantan', [2, 8, 18, 31, 8, 2], 'Rắn', 'III', 'Nguyên tố hiếm nhất trong nhóm đất hiếm không phóng xạ, dùng trong máy chụp X-quang di động.'],
  [70, 'Yb', 'Ytterbium', 'Ytecbi', 173.0, '173', 6, 3, 8, 17, 'kim-loai', 'ho-lantan', [2, 8, 18, 32, 8, 2], 'Rắn', 'II, III', 'Kim loại đất hiếm dùng trong đồng hồ quang học siêu chính xác và laser sợi quang công nghiệp.'],
  [71, 'Lu', 'Lutetium', 'Lutexi', 175.0, '175', 6, 3, 8, 18, 'kim-loai', 'ho-lantan', [2, 8, 18, 32, 9, 2], 'Rắn', 'III', 'Nguyên tố cuối cùng và nặng nhất trong họ Lantan, dùng làm chất xúc tác lọc dầu và máy chụp PET.'],

  // Period 6 continued (Cols 4..18 -> Z = 72..86)
  [72, 'Hf', 'Hafnium', 'Hafini', 178.5, '178,5', 6, 4, 6, 4, 'kim-loai', 'kim-loai-chuyen-tiep', [2, 8, 18, 32, 10, 2], 'Rắn', 'IV', 'Kim loại chịu nhiệt tốt, dùng trong thanh điều khiển lò phản ứng và lớp cách điện bộ vi xử lý hiện đại.'],
  [73, 'Ta', 'Tantalum', 'Tantan', 180.9, '181', 6, 5, 6, 5, 'kim-loai', 'kim-loai-chuyen-tiep', [2, 8, 18, 32, 11, 2], 'Rắn', 'V', 'Kim loại gần như miễn nhiễm với ăn mòn acid, dùng làm tụ điện nhỏ gọn trong điện thoại và dụng cụ phẫu thuật.'],
  [74, 'W', 'Tungsten', 'Vonfram', 183.8, '184', 6, 6, 6, 6, 'kim-loai', 'kim-loai-chuyen-tiep', [2, 8, 18, 32, 12, 2], 'Rắn', 'VI', 'Kim loại có nhiệt độ nóng chảy cao nhất (3422°C), dùng làm dây tóc bóng đèn sợi đốt và mũi khoan siêu cứng.'],
  [75, 'Re', 'Rhenium', 'Reni', 186.2, '186', 6, 7, 6, 7, 'kim-loai', 'kim-loai-chuyen-tiep', [2, 8, 18, 32, 13, 2], 'Rắn', 'IV, VII', 'Một trong những kim loại hiếm nhất vỏ Trái Đất, dùng làm cánh tua-bin động cơ phản lực chịu nhiệt cực cao.'],
  [76, 'Os', 'Osmium', 'Osimi', 190.2, '190', 6, 8, 6, 8, 'kim-loai', 'kim-loai-chuyen-tiep', [2, 8, 18, 32, 14, 2], 'Rắn', 'IV, VIII', 'Kim loại có khối lượng riêng lớn nhất trong tự nhiên (~22,59 g/cm³), cực cứng, dùng làm đầu ngòi bút máy cao cấp.'],
  [77, 'Ir', 'Iridium', 'Iriđi', 192.2, '192', 6, 9, 6, 9, 'kim-loai', 'kim-loai-chuyen-tiep', [2, 8, 18, 32, 15, 2], 'Rắn', 'III, IV', 'Kim loại chống ăn mòn tốt nhất, rất giàu trong lớp đất thiên thạch kỷ Phấn trắng; dùng làm điện cực bugi.'],
  [78, 'Pt', 'Platinum', 'Bạch kim', 195.1, '195', 6, 10, 6, 10, 'kim-loai', 'kim-loai-chuyen-tiep', [2, 8, 18, 32, 17, 1], 'Rắn', 'II, IV', 'Kim loại quý màu trắng xám rất bền hóa học, ứng dụng làm trang sức cao cấp, chất xúc tác và thiết bị thí nghiệm.'],
  [79, 'Au', 'Gold', 'Vàng', 197.0, '197', 6, 11, 6, 11, 'kim-loai', 'kim-loai-chuyen-tiep', [2, 8, 18, 32, 18, 1], 'Rắn', 'I, III', 'Kim loại quý màu vàng rực, dễ dát mỏng nhất, không bị oxi hóa trong không khí; dùng làm trang sức và mạch điện tử.'],
  [80, 'Hg', 'Mercury', 'Thủy ngân', 200.6, '201', 6, 12, 6, 12, 'kim-loai', 'kim-loai-chuyen-tiep', [2, 8, 18, 32, 18, 2], 'Lỏng', 'I, II', 'Kim loại duy nhất tồn tại ở thể lỏng ở nhiệt độ thường, trước đây dùng trong nhiệt kế y tế; hơi thủy ngân rất độc.'],
  [81, 'Tl', 'Thallium', 'Tali', 204.4, '204', 6, 13, 6, 13, 'kim-loai', 'kim-loai-sau-chuyen-tiep', [2, 8, 18, 32, 18, 3], 'Rắn', 'I, III', 'Kim loại mềm màu xám, dùng trong cảm biến hồng ngoại chuyên dụng và kính quang học đặc biệt.'],
  [82, 'Pb', 'Lead', 'Chì', 207.2, '207', 6, 14, 6, 14, 'kim-loai', 'kim-loai-sau-chuyen-tiep', [2, 8, 18, 32, 18, 4], 'Rắn', 'II, IV', 'Kim loại nặng, mềm, ngăn tia X và bức xạ rất tốt; dùng làm bản cực ắc quy chì và tấm chắn phóng xạ.'],
  [83, 'Bi', 'Bismuth', 'Bitmut', 209.0, '209', 6, 15, 6, 15, 'kim-loai', 'kim-loai-sau-chuyen-tiep', [2, 8, 18, 32, 18, 5], 'Rắn', 'III, V', 'Kim loại tạo tinh thể bậc thang óng ánh cầu vồng tuyệt đẹp, ít độc nên dùng thay chì và trong thuốc dạ dày.'],
  [84, 'Po', 'Polonium', 'Poloni', 209, '[209]', 6, 16, 6, 16, 'kim-loai', 'kim-loai-sau-chuyen-tiep', [2, 8, 18, 32, 18, 6], 'Rắn', 'II, IV', 'Nguyên tố phóng xạ mạnh do Marie và Pierre Curie phát hiện năm 1898, đặt tên theo quê hương Ba Lan.'],
  [85, 'At', 'Astatine', 'Atatin', 210, '[210]', 6, 17, 6, 17, 'phi-kim', 'halogen', [2, 8, 18, 32, 18, 7], 'Rắn', 'I', 'Halogen phóng xạ cực hiếm trong tự nhiên, có chu kì bán rã ngắn, đang được nghiên cứu trong xạ trị đích.'],
  [86, 'Rn', 'Radon', 'Rađon', 222, '[222]', 6, 18, 6, 18, 'khi-hiem', 'khi-hiem', [2, 8, 18, 32, 18, 8], 'Khí', '0', 'Khí hiếm phóng xạ không màu, không mùi, sinh ra từ sự phân rã tự nhiên của uranium trong đất đá.'],

  // Period 7 (Main table + Actinides 89..103 on row 9)
  [87, 'Fr', 'Francium', 'Franxi', 223, '[223]', 7, 1, 7, 1, 'kim-loai', 'kim-loai-kiem', [2, 8, 18, 32, 18, 8, 1], 'Rắn', 'I', 'Kim loại kiềm phóng xạ cực hiếm và kém bền, có bán kính nguyên tử thuộc hàng lớn nhất bảng tuần hoàn.'],
  [88, 'Ra', 'Radium', 'Rađi', 226, '[226]', 7, 2, 7, 2, 'kim-loai', 'kim-loai-kiem-tho', [2, 8, 18, 32, 18, 8, 2], 'Rắn', 'II', 'Kim loại kiềm thổ phóng xạ do vợ chồng Marie Curie phát hiện, phát ánh sáng huỳnh quang xanh lục trong tối.'],

  // Actinides (Row 9, Cols 4..18 -> Z = 89..103)
  [89, 'Ac', 'Actinium', 'Actini', 227, '[227]', 7, 3, 9, 4, 'kim-loai', 'ho-actini', [2, 8, 18, 32, 18, 9, 2], 'Rắn', 'III', 'Nguyên tố phóng xạ mở đầu họ Actini, phát ánh sáng xanh lam nhạt trong bóng tối do bức xạ mạnh.'],
  [90, 'Th', 'Thorium', 'Thori', 232.0, '232', 7, 3, 9, 5, 'kim-loai', 'ho-actini', [2, 8, 18, 32, 18, 10, 2], 'Rắn', 'IV', 'Kim loại phóng xạ nhẹ có trữ lượng khá lớn trong tự nhiên, tiềm năng làm nhiên liệu hạt nhân thế hệ mới.'],
  [91, 'Pa', 'Protactinium', 'Protactini', 231.0, '231', 7, 3, 9, 6, 'kim-loai', 'ho-actini', [2, 8, 18, 32, 20, 9, 2], 'Rắn', 'V', 'Kim loại phóng xạ hiếm thuộc họ Actini, chủ yếu phục vụ nghiên cứu khoa học hạt nhân và địa chất.'],
  [92, 'U', 'Uranium', 'Urani', 238.0, '238', 7, 3, 9, 7, 'kim-loai', 'ho-actini', [2, 8, 18, 32, 21, 9, 2], 'Rắn', 'IV, VI', 'Nguyên tố nặng tự nhiên phổ biến nhất dùng làm nhiên liệu cho các nhà máy điện hạt nhân (đồng vị U-235).'],
  [93, 'Np', 'Neptunium', 'Neptuni', 237, '[237]', 7, 3, 9, 8, 'kim-loai', 'ho-actini', [2, 8, 18, 32, 22, 9, 2], 'Rắn', 'V', 'Nguyên tố siêu urani đầu tiên được tổng hợp nhân tạo, đặt tên theo Sao Hải Vương (Neptune).'],
  [94, 'Pu', 'Plutonium', 'Plutoni', 244, '[244]', 7, 3, 9, 9, 'kim-loai', 'ho-actini', [2, 8, 18, 32, 24, 8, 2], 'Rắn', 'IV', 'Kim loại phóng xạ nặng dùng trong nguồn điện đồng vị phóng xạ (RTG) cho tàu thám hiểm sao Hỏa và Voyager.'],
  [95, 'Am', 'Americium', 'Amerixi', 243, '[243]', 7, 3, 9, 10, 'kim-loai', 'ho-actini', [2, 8, 18, 32, 25, 8, 2], 'Rắn', 'III', 'Nguyên tố phóng xạ nhân tạo, lượng cực nhỏ Am-241 được dùng trong cảm biến báo khói gia đình.'],
  [96, 'Cm', 'Curium', 'Curi', 247, '[247]', 7, 3, 9, 11, 'kim-loai', 'ho-actini', [2, 8, 18, 32, 25, 9, 2], 'Rắn', 'III', 'Đặt tên tôn vinh Marie và Pierre Curie, dùng trong quang phổ kế tia X phân tích đá trên sao Hỏa.'],
  [97, 'Bk', 'Berkelium', 'Beckeli', 247, '[247]', 7, 3, 9, 12, 'kim-loai', 'ho-actini', [2, 8, 18, 32, 27, 8, 2], 'Rắn', 'III, IV', 'Nguyên tố siêu urani tổng hợp tại Đại học Berkeley, được dùng làm bia để tạo ra các nguyên tố nặng hơn.'],
  [98, 'Cf', 'Californium', 'Califoni', 251, '[251]', 7, 3, 9, 13, 'kim-loai', 'ho-actini', [2, 8, 18, 32, 28, 8, 2], 'Rắn', 'III', 'Nguồn phát neutron rất mạnh, dùng để khởi động lò phản ứng hạt nhân và dò tìm khoáng sản trong lòng đất.'],
  [99, 'Es', 'Einsteinium', 'Ensteni', 252, '[252]', 7, 3, 9, 14, 'kim-loai', 'ho-actini', [2, 8, 18, 32, 29, 8, 2], 'Rắn', 'III', 'Nguyên tố phóng xạ nhân tạo mang tên nhà vật lí Albert Einstein, chỉ sản xuất lượng rất nhỏ cho nghiên cứu.'],
  [100, 'Fm', 'Fermium', 'Fecmi', 257, '[257]', 7, 3, 9, 15, 'kim-loai', 'ho-actini', [2, 8, 18, 32, 30, 8, 2], 'Rắn', 'III', 'Đặt tên theo nhà vật lí Enrico Fermi, là nguyên tố nặng nhất có thể tạo ra bằng cách bắn phá neutron.'],
  [101, 'Md', 'Mendelevium', 'Menđelevi', 258, '[258]', 7, 3, 9, 16, 'kim-loai', 'ho-actini', [2, 8, 18, 32, 31, 8, 2], 'Rắn', 'III', 'Đặt tên vinh danh Dmitri Mendeleev — nhà hóa học Nga đã đặt nền móng xây dựng Bảng tuần hoàn.'],
  [102, 'No', 'Nobelium', 'Nobeli', 259, '[259]', 7, 3, 9, 17, 'kim-loai', 'ho-actini', [2, 8, 18, 32, 32, 8, 2], 'Rắn', 'II, III', 'Nguyên tố phóng xạ tổng hợp đặt tên theo Alfred Nobel — người sáng lập Giải thưởng Nobel.'],
  [103, 'Lr', 'Lawrencium', 'Lorenxi', 266, '[266]', 7, 3, 9, 18, 'kim-loai', 'ho-actini', [2, 8, 18, 32, 32, 8, 3], 'Rắn', 'III', 'Nguyên tố cuối cùng của họ Actini, đặt tên theo Ernest Lawrence — người phát minh máy gia tốc cyclotron.'],

  // Period 7 continued (Cols 4..18 -> Z = 104..118)
  [104, 'Rf', 'Rutherfordium', 'Rơdơfođi', 267, '[267]', 7, 4, 7, 4, 'kim-loai', 'kim-loai-chuyen-tiep', [2, 8, 18, 32, 32, 10, 2], 'Rắn', 'IV', 'Nguyên tố siêu nặng tổng hợp mang tên Ernest Rutherford — người khám phá ra hạt nhân nguyên tử.'],
  [105, 'Db', 'Dubnium', 'Đubni', 268, '[268]', 7, 5, 7, 5, 'kim-loai', 'kim-loai-chuyen-tiep', [2, 8, 18, 32, 32, 11, 2], 'Rắn', 'V', 'Nguyên tố phóng xạ nhân tạo đặt tên theo trung tâm nghiên cứu hạt nhân Dubna (Nga).'],
  [106, 'Sg', 'Seaborgium', 'Siboogi', 269, '[269]', 7, 6, 7, 6, 'kim-loai', 'kim-loai-chuyen-tiep', [2, 8, 18, 32, 32, 12, 2], 'Rắn', 'VI', 'Nguyên tố siêu nặng đặt tên theo Glenn T. Seaborg, chỉ tồn tại trong thời gian rất ngắn ở phòng thí nghiệm.'],
  [107, 'Bh', 'Bohrium', 'Bori', 270, '[270]', 7, 7, 7, 7, 'kim-loai', 'kim-loai-chuyen-tiep', [2, 8, 18, 32, 32, 13, 2], 'Rắn', 'VII', 'Nguyên tố tổng hợp đặt tên vinh danh Niels Bohr — tác giả mô hình lớp vỏ electron nguyên tử Bohr.'],
  [108, 'Hs', 'Hassium', 'Hasi', 277, '[277]', 7, 8, 7, 8, 'kim-loai', 'kim-loai-chuyen-tiep', [2, 8, 18, 32, 32, 14, 2], 'Rắn', 'VIII', 'Nguyên tố siêu nặng nhân tạo được tổng hợp tại bang Hesse (Đức), có tính chất tương đồng với Osmium.'],
  [109, 'Mt', 'Meitnerium', 'Meitneri', 278, '[278]', 7, 9, 7, 9, 'kim-loai', 'kim-loai-chuyen-tiep', [2, 8, 18, 32, 32, 15, 2], 'Rắn', 'III', 'Nguyên tố siêu nặng phóng xạ mang tên nữ nhà vật lí hạt nhân tiên phong Lise Meitner.'],
  [110, 'Ds', 'Darmstadtium', 'Đamstati', 281, '[281]', 7, 10, 7, 10, 'kim-loai', 'kim-loai-chuyen-tiep', [2, 8, 18, 32, 32, 17, 1], 'Rắn', 'II, IV', 'Nguyên tố phóng xạ nhân tạo tổng hợp tại thành phố Darmstadt (Đức), chỉ tạo được vài nguyên tử mỗi thí nghiệm.'],
  [111, 'Rg', 'Roentgenium', 'Rơngheni', 282, '[282]', 7, 11, 7, 11, 'kim-loai', 'kim-loai-chuyen-tiep', [2, 8, 18, 32, 32, 17, 2], 'Rắn', 'III', 'Nguyên tố nhóm IB mang tên Wilhelm Röntgen — nhà khoa học phát hiện ra tia X.'],
  [112, 'Cn', 'Copernicium', 'Copecni', 285, '[285]', 7, 12, 7, 12, 'kim-loai', 'kim-loai-chuyen-tiep', [2, 8, 18, 32, 32, 18, 2], 'Lỏng', 'II', 'Nguyên tố siêu nặng đặt tên theo nhà thiên văn Nicolaus Copernicus, rất dễ bay hơi tương tự thủy ngân.'],
  [113, 'Nh', 'Nihonium', 'Nihoni', 286, '[286]', 7, 13, 7, 13, 'kim-loai', 'kim-loai-sau-chuyen-tiep', [2, 8, 18, 32, 32, 18, 3], 'Rắn', 'I, III', 'Nguyên tố siêu nặng đầu tiên được khám phá tại châu Á (Nhật Bản — Nihon), thuộc nhóm IIIA.'],
  [114, 'Fl', 'Flerovium', 'Flerovi', 289, '[289]', 7, 14, 7, 14, 'kim-loai', 'kim-loai-sau-chuyen-tiep', [2, 8, 18, 32, 32, 18, 4], 'Rắn', 'II', 'Nguyên tố phóng xạ nhân tạo thuộc nhóm IVA, đặt tên theo Phòng thí nghiệm Flerov về phản ứng hạt nhân.'],
  [115, 'Mc', 'Moscovium', 'Moscovi', 290, '[290]', 7, 15, 7, 15, 'kim-loai', 'kim-loai-sau-chuyen-tiep', [2, 8, 18, 32, 32, 18, 5], 'Rắn', 'I, III', 'Nguyên tố siêu nặng tổng hợp tại vùng Moskva (Nga), có chu kì bán rã tính bằng phần nhỏ của giây.'],
  [116, 'Lv', 'Livermorium', 'Livemori', 293, '[293]', 7, 16, 7, 16, 'kim-loai', 'kim-loai-sau-chuyen-tiep', [2, 8, 18, 32, 32, 18, 6], 'Rắn', 'II', 'Nguyên tố phóng xạ tổng hợp thuộc nhóm VIA, mang tên Phòng thí nghiệm Quốc gia Lawrence Livermore.'],
  [117, 'Ts', 'Tennessine', 'Tenesin', 294, '[294]', 7, 17, 7, 17, 'phi-kim', 'halogen', [2, 8, 18, 32, 32, 18, 7], 'Rắn', 'I', 'Nguyên tố nặng thứ hai từng được tổng hợp, nằm ở cuối nhóm VIIA (nhóm Halogen).'],
  [118, 'Og', 'Oganesson', 'Oganeson', 294, '[294]', 7, 18, 7, 18, 'khi-hiem', 'khi-hiem', [2, 8, 18, 32, 32, 18, 8], 'Rắn', '0', 'Nguyên tố nặng nhất trong bảng tuần hoàn hiện đại (Z = 118), nằm ở cuối nhóm VIIIA (khí hiếm).'],
];

const GROUP_ROMAN_BY_NUM: Record<number, string> = Object.fromEntries(
  IUPAC_GROUPS.map((g) => [g.num, g.roman])
);

export const ALL_118_ELEMENTS: FullChemicalElement[] = RAW_118_ELEMENTS.map(
  ([
    z,
    symbol,
    name,
    vietnameseNote,
    atomicMass,
    massDisplay,
    period,
    groupNumber,
    gridRow,
    gridCol,
    category,
    subcategory,
    shells,
    state,
    valences,
    summary,
  ]) => ({
    z,
    symbol,
    name,
    vietnameseNote,
    atomicMass,
    massDisplay,
    period,
    groupNumber,
    groupLabel:
      gridRow === 8
        ? 'IIIB (Họ Lantan)'
        : gridRow === 9
        ? 'IIIB (Họ Actini)'
        : `${groupNumber} (${GROUP_ROMAN_BY_NUM[groupNumber] ?? ''})`,
    gridRow,
    gridCol,
    category,
    subcategory,
    shells,
    state,
    valences,
    summary,
  })
);
