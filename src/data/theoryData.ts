import type { SectionIllustration } from '../components/ConceptVisuals';

export type SandboxType =
  | 'bohr-atom'
  | 'periodic-table'
  | 'molecule-mass'
  | 'bond-simulator'
  | 'valence-builder';

export interface TheorySection {
  heading: string;
  points: string[];
  formula?: string;
  example?: string;
  illustration?: SectionIllustration;
  extraPanel?: 'electron-shells-examples';
}

export interface TheoryTopic {
  id: string;
  number: string;
  shortTitle: string;
  title: string;
  durationMinutes: number;
  summary: string;
  theoryFirst?: boolean;
  sandboxType: SandboxType;
  sandboxTitle: string;
  sandboxSubtitle: string;
  sections: TheorySection[];
  memoryTips: string[];
}

export const THEORY_TOPICS: TheoryTopic[] = [
  {
    id: 'topic-1',
    number: '01',
    shortTitle: 'Nguyên tử & Nguyên tố',
    title: 'Nguyên tử và Nguyên tố hóa học',
    durationMinutes: 15,
    summary:
      'Tìm hiểu chi tiết lý thuyết cấu tạo hạt nhân – vỏ nguyên tử, thứ tự các lớp electron (K, L, M, N) kèm ví dụ biểu diễn cụ thể, sau đó thực hành trực tiếp trên mô hình nguyên tử Rutherford – Bohr.',
    theoryFirst: true,
    sandboxType: 'bohr-atom',
    sandboxTitle: 'Mô hình ví dụ tương tác: Nguyên tử Rutherford – Bohr',
    sandboxSubtitle:
      'Sau khi nắm lý thuyết cấu tạo nguyên tử và quy tắc xếp các lớp electron ở trên, kéo thanh trượt số proton (Z) từ 1 đến 20 để quan sát mô hình ví dụ trực quan của từng nguyên tố.',
    sections: [
      {
        heading: '1. Cấu tạo nguyên tử (Mô hình Rutherford – Bohr)',
        points: [
          'Nguyên tử là hạt vô cùng nhỏ, trung hòa về điện, gồm hai phần rõ rệt: hạt nhân nằm ở tâm (mang điện tích dương) và vỏ nguyên tử bao quanh (mang điện tích âm).',
          'Hạt nhân được tạo nên từ hạt proton (kí hiệu p, mang điện tích +1) và hạt neutron (kí hiệu n, không mang điện; riêng đồng vị phổ biến của Hydrogen không có neutron).',
          'Vỏ nguyên tử gồm các hạt electron (kí hiệu e, mang điện tích -1) chuyển động rất nhanh xung quanh hạt nhân và sắp xếp thành từng lớp có mức năng lượng xác định.',
          'Vì nguyên tử trung hòa về điện nên tổng số proton trong hạt nhân luôn bằng tổng số electron ở lớp vỏ.',
        ],
        formula: 'Nguyên tử trung hòa điện: Số p = Số e   |   Điện tích hạt nhân = +Z',
        example:
          'Nguyên tử Carbon (Z = 6) có hạt nhân mang điện tích +6 (gồm 6 proton, 6 neutron) và vỏ gồm 6 electron chuyển động xung quanh.',
        illustration: {
          imageUrl: '/src/assets/images/theory_atom_model_1797213236161.jpg',
          imageAlt: 'Mô hình minh họa cấu tạo nguyên tử gồm hạt nhân ở tâm và các lớp vỏ electron xung quanh',
          caption:
            'Hình 1.1: Hạt nhân mang điện dương ở tâm và các electron chuyển động trên những lớp vỏ xác định xung quanh.',
          diagramId: 'atom-anatomy',
        },
      },
      {
        heading: '2. Cách biểu diễn nguyên tử theo các lớp electron',
        points: [
          'Quy tắc xếp electron từ trong ra ngoài: Các electron được điền lần lượt từ lớp trong cùng (gần hạt nhân nhất) ra ngoài theo thứ tự Lớp 1 (K) → Lớp 2 (L) → Lớp 3 (M) → Lớp 4 (N). Khi lớp bên trong đã đủ số electron tối đa thì mới xếp tiếp sang lớp ngoài kế tiếp.',
          'Số electron tối đa trên từng lớp (với 20 nguyên tố đầu chương trình KHTN 7): Lớp 1 (K) chứa tối đa 2 electron; Lớp 2 (L) chứa tối đa 8 electron; Lớp 3 (M) chứa tối đa 8 electron trước khi điền tiếp vào Lớp 4 (N) ở K và Ca.',
          'Cách vẽ sơ đồ cấu tạo nguyên tử gồm 3 bước: (Bước 1) Vẽ vòng tròn hạt nhân ở tâm và ghi điện tích hạt nhân (+Z); (Bước 2) Vẽ các vòng tròn đồng tâm quanh hạt nhân biểu diễn từng lớp electron; (Bước 3) Chấm các hạt electron (• hoặc ×) lên từng vòng tròn từ trong ra ngoài và viết gọn phân bố electron dạng (lớp 1, lớp 2, lớp 3...).',
          'Số electron lớp ngoài cùng quyết định tính chất hóa học cơ bản của nguyên tử đó (ví dụ: 8e — riêng He 2e — là lớp vỏ bền vững của khí hiếm).',
        ],
        formula:
          'Thứ tự điền e (Z = 1..20): Lớp 1 (K): tối đa 2e  →  Lớp 2 (L): tối đa 8e  →  Lớp 3 (M): tối đa 8e  →  Lớp 4 (N): 1–2e',
        extraPanel: 'electron-shells-examples',
      },
      {
        heading: '3. Khối lượng nguyên tử',
        points: [
          'Khối lượng của electron rất nhỏ so với proton và neutron (nhỏ hơn khoảng 1840 lần), nên khối lượng nguyên tử tập trung hầu hết ở hạt nhân.',
          'Đơn vị đo khối lượng nguyên tử là amu (atomic mass unit), với 1 proton ≈ 1 amu và 1 neutron ≈ 1 amu.',
        ],
        formula: 'Khối lượng nguyên tử (amu) ≈ Số p + Số n',
        example: 'Nguyên tử Carbon có 6 proton và 6 neutron nên có khối lượng nguyên tử xấp xỉ 6 + 6 = 12 amu.',
      },
      {
        heading: '4. Nguyên tố hóa học và Kí hiệu hóa học',
        points: [
          'Nguyên tố hóa học là tập hợp những nguyên tử cùng loại, có cùng số proton trong hạt nhân.',
          'Kí hiệu hóa học gồm 1 hoặc 2 chữ cái Latin: chữ cái đầu viết IN HOA, chữ cái thứ hai (nếu có) viết thường.',
        ],
        example: 'H (Hydrogen), O (Oxygen), Na (Sodium), Fe (Iron), Ca (Calcium), Cl (Chlorine).',
      },
    ],
    memoryTips: [
      'Luôn điền electron từ lớp trong cùng ra ngoài: Lớp 1 (K) tối đa 2e → Lớp 2 (L) tối đa 8e → Lớp 3 (M) tối đa 8e (với 20 nguyên tố đầu).',
      'Khi vẽ sơ đồ nguyên tử đừng quên ghi dấu cộng điện tích hạt nhân (+Z) ở tâm và kiểm tra tổng số chấm electron đúng bằng Z.',
      'Số proton quyết định bản chất nguyên tố hóa học; viết đúng quy tắc kí hiệu: Co là nguyên tố Cobalt, còn CO là hợp chất khí Carbon monoxide!',
    ],
  },
  {
    id: 'topic-2',
    number: '02',
    shortTitle: 'Bảng tuần hoàn',
    title: 'Sơ lược về Bảng tuần hoàn các nguyên tố hóa học',
    durationMinutes: 12,
    summary:
      'Nắm vững nguyên tắc sắp xếp bảng tuần hoàn, cách đọc ô nguyên tố, xác định chu kì, nhóm và phân biệt kim loại, phi kim, khí hiếm.',
    sandboxType: 'periodic-table',
    sandboxTitle: 'Bảng tuần hoàn đầy đủ 118 nguyên tố hóa học (chuẩn IUPAC)',
    sandboxSubtitle:
      'Tra cứu đầy đủ 7 chu kì, 18 nhóm cùng họ Lantan và họ Actini; nhấn vào bất kỳ nguyên tố nào hoặc lọc theo nhóm chất để xem lớp vỏ electron và thông tin chi tiết.',
    sections: [
      {
        heading: '1. Nguyên tắc sắp xếp Bảng tuần hoàn (3 nguyên tắc cốt lõi)',
        points: [
          'Nguyên tắc 1 — Sắp xếp theo chiều tăng dần điện tích hạt nhân: Các nguyên tố hóa học được sắp xếp theo chiều tăng dần của điện tích hạt nhân nguyên tử (tức tăng dần số proton Z từ 1 đến 118, đi từ trái sang phải trong mỗi hàng và từ trên xuống dưới).',
          'Nguyên tắc 2 — Xếp thành hàng ngang (Chu kì): Các nguyên tố mà nguyên tử có cùng số lớp electron được xếp vào cùng một hàng ngang gọi là chu kì.',
          'Nguyên tắc 3 — Xếp thành cột dọc (Nhóm): Các nguyên tố có tính chất hóa học tương tự nhau (với các nguyên tố nhóm A là có cùng số electron ở lớp ngoài cùng) được xếp vào cùng một cột dọc gọi là nhóm.',
        ],
        formula:
          'Chiều tăng Z (1 → 118)  |  Cùng số lớp e → Hàng ngang (Chu kì)  |  Tính chất tương tự / cùng e ngoài cùng → Cột dọc (Nhóm)',
        example:
          'Sodium (Na, Z = 11: 2, 8, 1) đứng ngay sau Neon (Ne, Z = 10: 2, 8) để mở đầu Chu kì 3 (3 lớp e), đồng thời nằm thẳng cột với Li (2, 1) và K (2, 8, 8, 1) ở Nhóm IA vì cùng có 1 electron lớp ngoài cùng và tính kim loại kiềm tương tự nhau.',
        illustration: {
          caption:
            'Hình 2.1: Sơ đồ trực quan 3 nguyên tắc cốt lõi để sắp xếp đầy đủ 118 nguyên tố trong Bảng tuần hoàn.',
          diagramId: 'periodic-principles',
        },
      },
      {
        heading: '2. Cấu tạo Ô nguyên tố',
        points: [
          'Mỗi nguyên tố hóa học được xếp vào một ô riêng gọi là ô nguyên tố, với số thứ tự ô đúng bằng số hiệu nguyên tử Z.',
          'Mỗi ô nguyên tố cho biết 4 thông tin cơ bản: Số hiệu nguyên tử (Z), Kí hiệu hóa học, Tên nguyên tố theo chuẩn IUPAC và Khối lượng nguyên tử (amu).',
          'Từ số hiệu nguyên tử Z, ta xác định ngay số proton trong hạt nhân và số electron ở vỏ nguyên tử trung hòa điện.',
        ],
        formula: 'Số hiệu nguyên tử (Z) = Số thứ tự ô = Số proton = Số electron',
        example:
          'Ô số 11 là Sodium (Na): có 11 proton trong hạt nhân, 11 electron ở vỏ nguyên tử và khối lượng nguyên tử xấp xỉ 23 amu.',
        illustration: {
          imageUrl: '/src/assets/images/concept_periodic_cell_1797236880528.jpg',
          imageAlt: 'Mẫu vật thực tế các nguyên tố hóa học tinh khiết gồm Sodium, Carbon, Copper và Sulfur',
          caption:
            'Hình 2.2: Các đơn chất thực tế (Na, C, Cu, S) và sơ đồ đọc đủ 4 thông tin quan trọng trên một ô nguyên tố.',
          diagramId: 'periodic-cell-anatomy',
        },
      },
      {
        heading: '3. Chu kì và Nhóm trong Bảng tuần hoàn',
        points: [
          'Bảng tuần hoàn đầy đủ gồm 7 chu kì (3 chu kì nhỏ: 1, 2, 3 và 4 chu kì lớn: 4, 5, 6, 7). Số thứ tự chu kì bằng số lớp electron trong nguyên tử.',
          'Bảng tuần hoàn có 18 cột dọc chia thành 8 nhóm A (IA–VIIIA) và 8 nhóm B (IIIB–IIB). Các nguyên tố trong cùng một nhóm có tính chất hóa học tương tự nhau.',
          'Với các nguyên tố nhóm A, số thứ tự nhóm bằng số electron ở lớp ngoài cùng (trừ khí hiếm He có 2e nhưng xếp ở nhóm VIIIA).',
        ],
        formula: 'Số thứ tự Chu kì = Số lớp electron   |   Số thứ tự Nhóm A = Số e lớp ngoài cùng',
        example:
          'Lithium (2, 1) ở Chu kì 2 và Sodium (2, 8, 1) ở Chu kì 3 đều có 1 electron lớp ngoài cùng nên cùng thuộc Nhóm IA.',
        illustration: {
          imageUrl: '/src/assets/images/concept_period_shells_1797236813229.jpg',
          imageAlt: 'Minh họa 3 nguyên tử có số lớp vỏ electron tăng dần từ 1 lớp, 2 lớp đến 3 lớp',
          caption:
            'Hình 2.3: Số lớp vỏ electron tăng dần theo Chu kì (hàng ngang) và số electron ngoài cùng lặp lại theo Nhóm (cột dọc).',
          diagramId: 'period-group-grid',
        },
      },
      {
        heading: '4. Vị trí Kim loại, Á kim, Phi kim và Khí hiếm',
        points: [
          'Kim loại chiếm hơn 80% tổng số 118 nguyên tố, phân bố ở phía trái, giữa bảng tuần hoàn (nhóm IA trừ H, IIA, IIIA trừ B, toàn bộ nhóm B, họ Lantan và họ Actini).',
          'Á kim (B, Si, Ge, As, Sb, Te) nằm dọc theo đường bậc thang ranh giới giữa vùng kim loại và vùng phi kim.',
          'Phi kim tập trung ở góc trên bên phải (nhóm VA, VIA, VIIA, một phần nhóm IVA và nguyên tố Hydrogen ở ô số 1).',
          'Khí hiếm nằm ở cột cuối cùng bên phải (Nhóm VIIIA: He, Ne, Ar, Kr, Xe, Rn, Og), có lớp vỏ electron ngoài cùng bão hòa rất bền vững.',
        ],
        illustration: {
          imageUrl: '/src/assets/images/concept_element_groups_1797236814616.jpg',
          imageAlt: 'Minh họa ba nhóm nguyên tố chính: thỏi kim loại Au Al Fe, tinh thể phi kim C S và ống phát sáng khí hiếm',
          caption:
            'Hình 2.4: So sánh trực quan Kim loại (trái), Phi kim (giữa), Khí hiếm (phải) và bản đồ phân vùng trên bảng tuần hoàn.',
          diagramId: 'element-zones-map',
        },
      },
    ],
    memoryTips: [
      'Nhớ nhanh 3 nguyên tắc sắp xếp: (1) Tăng dần số proton Z → (2) Cùng số lớp e xếp cùng hàng ngang (Chu kì) → (3) Tính chất tương tự / cùng số e ngoài cùng xếp cùng cột dọc (Nhóm).',
      'Chu kì = Hàng ngang = Số lớp electron; Nhóm A = Cột dọc = Số electron lớp ngoài cùng (trừ He có 2e ở nhóm VIIIA).',
      'Mẹo nhớ 20 nguyên tố đầu: H, He, Li, Be, B, C, N, O, F, Ne, Na, Mg, Al, Si, P, S, Cl, Ar, K, Ca.',
    ],
  },
  {
    id: 'topic-3',
    number: '03',
    shortTitle: 'Phân tử – Đơn chất – Hợp chất',
    title: 'Phân tử, Đơn chất và Hợp chất',
    durationMinutes: 15,
    summary:
      'Phân biệt chính xác đơn chất và hợp chất từ công thức hóa học, hiểu khái niệm phân tử và thành thạo cách tính khối lượng phân tử.',
    sandboxType: 'molecule-mass',
    sandboxTitle: 'Trạm phân tích Phân tử & Tính khối lượng phân tử',
    sandboxSubtitle:
      'Chọn một chất quen thuộc để xem mô hình cấu tạo, phân loại đơn chất/hợp chất và từng bước cộng khối lượng phân tử.',
    sections: [
      {
        heading: '1. Đơn chất và Hợp chất',
        points: [
          'Đơn chất là chất được tạo nên từ MỘT nguyên tố hóa học duy nhất (ví dụ: khí oxygen O₂, sắt Fe, đồng Cu, khí nitrogen N₂).',
          'Hợp chất là chất được tạo nên từ HAI nguyên tố hóa học trở lên (ví dụ: nước H₂O, muối ăn NaCl, đá vôi CaCO₃).',
        ],
        example: 'O₃ (khí ozone) có 3 nguyên tử nhưng chỉ gồm 1 nguyên tố O nên vẫn là ĐƠN CHẤT.',
        illustration: {
          imageUrl: '/src/assets/images/concept_molecules_models_1797236827964.jpg',
          imageAlt: 'Mô hình phân tử 3D của nước H2O, khí oxygen O2 và carbon dioxide CO2',
          caption: 'Hình 3.1: Mô hình phân tử H₂O, O₂, CO₂ và cách phân biệt nhanh Đơn chất với Hợp chất.',
          diagramId: 'molecule-types',
        },
      },
      {
        heading: '2. Phân tử và Khối lượng phân tử',
        points: [
          'Phân tử là hạt đại diện cho chất, gồm một số nguyên tử kết hợp với nhau và thể hiện đầy đủ tính chất hóa học của chất.',
          'Khối lượng phân tử (KLPT) bằng tổng khối lượng nguyên tử của tất cả các nguyên tử có trong phân tử đó, tính theo đơn vị amu.',
        ],
        formula: 'KLPT(AₓBᵧ) = x × KLNT(A) + y × KLNT(B)',
        example: 'KLPT của CO₂ = 1 × 12 + 2 × 16 = 44 amu. KLPT của H₂SO₄ = 2 × 1 + 1 × 32 + 4 × 16 = 98 amu.',
      },
    ],
    memoryTips: [
      'Đếm số chữ cái IN HOA khác nhau trong công thức để phân biệt nhanh: 1 loại nguyên tố → Đơn chất; từ 2 loại trở lên → Hợp chất.',
      'Đừng quên nhân hệ số chỉ số nguyên tử đứng ngay phía dưới bên phải kí hiệu khi tính KLPT.',
    ],
  },
  {
    id: 'topic-4',
    number: '04',
    shortTitle: 'Liên kết hóa học',
    title: 'Liên kết Ion và Liên kết Cộng hóa trị',
    durationMinutes: 15,
    summary:
      'Khám phá xu hướng đạt vỏ electron bền vững giống khí hiếm, cơ chế cho – nhận electron (liên kết ion) và dùng chung electron (liên kết cộng hóa trị).',
    sandboxType: 'bond-simulator',
    sandboxTitle: 'Mô phỏng hình thành Liên kết Ion & Cộng hóa trị',
    sandboxSubtitle:
      'Chuyển đổi giữa các phân tử NaCl, MgO (liên kết ion) và H₂O, CO₂ (liên kết cộng hóa trị) để xem sự chuyển dịch và dùng chung electron.',
    sections: [
      {
        heading: '1. Vỏ electron bền vững của khí hiếm',
        points: [
          'Nguyên tử các khí hiếm (He, Ne, Ar...) có lớp electron ngoài cùng bão hòa (8e, riêng He là 2e) nên rất bền vững và khó tham gia phản ứng.',
          'Khi tạo liên kết hóa học, nguyên tử các nguyên tố khác có xu hướng nhường, nhận hoặc dùng chung electron để đạt lớp vỏ bền vững giống khí hiếm gần nhất.',
        ],
      },
      {
        heading: '2. Liên kết Ion (Cho – Nhận electron)',
        points: [
          'Hình thành giữa kim loại điển hình và phi kim điển hình.',
          'Nguyên tử kim loại nhường electron trở thành ion dương (+); nguyên tử phi kim nhận electron trở thành ion âm (-).',
          'Lực hút tĩnh điện giữa ion dương và ion âm trái dấu tạo nên liên kết ion (ví dụ: NaCl, MgO, KCl, CaCl₂).',
        ],
        example: 'Na (2,8,1) nhường 1e → Na⁺ (2,8); Cl (2,8,7) nhận 1e → Cl⁻ (2,8,8). Ion Na⁺ hút Cl⁻ tạo muối ăn NaCl.',
        illustration: {
          imageUrl: '/src/assets/images/concept_chemical_bonds_1797236813913.jpg',
          imageAlt: 'Tinh thể muối ăn lập phương NaCl đại diện cho chất ion đặt cạnh giọt nước H2O đại diện cho chất cộng hóa trị',
          caption: 'Hình 4.1: Tinh thể muối ăn NaCl (chất ion rắn) đối chiếu với giọt nước H₂O (chất cộng hóa trị) và cơ chế tạo liên kết.',
          diagramId: 'bond-comparison',
        },
      },
      {
        heading: '3. Liên kết Cộng hóa trị (Dùng chung electron)',
        points: [
          'Hình thành giữa các nguyên tử phi kim bằng một hoặc nhiều cặp electron dùng chung (ví dụ: H₂, O₂, H₂O, CO₂, NH₃).',
          'So sánh tính chất: Chất ion thường ở thể rắn, nhiệt độ nóng chảy cao, tan trong nước tạo dung dịch dẫn điện. Chất cộng hóa trị tồn tại ở cả 3 thể rắn/lỏng/khí, nhiệt độ nóng chảy thấp hơn và đa số không dẫn điện.',
        ],
      },
    ],
    memoryTips: [
      'Kim loại + Phi kim → thường là Liên kết ION (cho – nhận e).',
      'Phi kim + Phi kim → thường là Liên kết CỘNG HÓA TRỊ (dùng chung e).',
      'Muối ăn (NaCl) tan trong nước dẫn điện, còn đường ăn (chất cộng hóa trị) tan trong nước không dẫn điện.',
    ],
  },
  {
    id: 'topic-5',
    number: '05',
    shortTitle: 'Hóa trị & Công thức hóa học',
    title: 'Hóa trị, Quy tắc hóa trị và Công thức hóa học',
    durationMinutes: 18,
    summary:
      'Vận dụng thành thạo quy tắc hóa trị a × x = b × y để lập công thức hóa học, tìm hóa trị chưa biết và tính phần trăm khối lượng các nguyên tố.',
    sandboxType: 'valence-builder',
    sandboxTitle: 'Bộ lập Công thức hóa học theo Quy tắc hóa trị',
    sandboxSubtitle:
      'Chọn nguyên tố A và nguyên tố/nhóm nguyên tử B để tự động rút gọn tỉ lệ chỉ số x : y, tính KLPT và phần trăm khối lượng.',
    sections: [
      {
        heading: '1. Hóa trị và Quy tắc hóa trị',
        points: [
          'Hóa trị là con số biểu thị khả năng liên kết của nguyên tử nguyên tố này với nguyên tử nguyên tố khác (quy ước H có hóa trị I, O có hóa trị II).',
          'Quy tắc hóa trị: Trong công thức hóa học của hợp chất hai nguyên tố AₓBᵧ (với a, b là hóa trị của A, B), tích của chỉ số và hóa trị của nguyên tố này bằng tích của chỉ số và hóa trị của nguyên tố kia.',
        ],
        formula: 'a × x = b × y   ⇒   x / y = b / a (tỉ lệ tối giản)',
        example: 'Lập CTHH giữa Al (hóa trị III) và O (hóa trị II): x/y = 2/3 ⇒ chọn x = 2, y = 3 ⇒ công thức là Al₂O₃.',
        illustration: {
          imageUrl: '/src/assets/images/concept_valence_formulas_1797236816898.jpg',
          imageAlt: 'Dụng cụ thí nghiệm và mô hình lắp ghép liên kết hóa trị các phân tử hợp chất',
          caption: 'Hình 5.1: Mô hình liên kết nguyên tử và sơ đồ quy tắc chéo lập nhanh công thức hóa học Al₂O₃.',
          diagramId: 'valence-cross',
        },
      },
      {
        heading: '2. Tính phần trăm khối lượng nguyên tố trong hợp chất',
        points: [
          'Bước 1: Tính khối lượng phân tử của hợp chất.',
          'Bước 2: Tính khối lượng của mỗi nguyên tố có trong 1 phân tử hợp chất.',
          'Bước 3: Chia khối lượng từng nguyên tố cho khối lượng phân tử rồi nhân 100%.',
        ],
        formula: '%A = (x × KLNT(A) / KLPT hợp chất) × 100%',
        example: 'Trong nước H₂O (KLPT = 18 amu): %H = (2×1 / 18) × 100% ≈ 11,11%; %O = 100% - 11,11% = 88,89%.',
      },
      {
        heading: '3. Hóa trị một số nhóm nguyên tử thường gặp',
        points: [
          'Hóa trị I: –OH (Hydroxide), –NO₃ (Nitrate).',
          'Hóa trị II: =SO₄ (Sulfate), =CO₃ (Carbonate).',
          'Hóa trị III: ≡PO₄ (Phosphate).',
        ],
      },
    ],
    memoryTips: [
      'Luôn rút gọn phân số b/a về phân số tối giản trước khi viết chỉ số x, y (ví dụ C(IV) và O(II) có 2/4 = 1/2 → CO₂, không viết C₂O₄).',
      'Khi chỉ số của nhóm nguyên tử lớn hơn 1, bắt buộc phải đóng ngoặc đơn nhóm đó, ví dụ Al₂(SO₄)₃, Ca(OH)₂.',
      'Tổng phần trăm khối lượng tất cả các nguyên tố trong một hợp chất luôn bằng 100%.',
    ],
  },
];
