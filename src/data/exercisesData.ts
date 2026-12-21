export type Difficulty = 'co-ban' | 'kha' | 'nang-cao';

export interface ExerciseItem {
  id: string;
  topicId: string;
  topicLabel: string;
  difficulty: Difficulty;
  title: string;
  prompt: string;
  answerMode: 'choice' | 'input';
  options?: string[];
  correctOptionIndex?: number;
  acceptedInputs?: string[];
  inputPlaceholder?: string;
  inputUnit?: string;
  hint: string;
  solutionSteps: string[];
  finalAnswer: string;
}

export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  'co-ban': 'Cơ bản',
  kha: 'Khá',
  'nang-cao': 'Nâng cao',
};

export const EXERCISES: ExerciseItem[] = [
  // CHỦ ĐỀ 1: NGUYÊN TỬ & NGUYÊN TỐ
  {
    id: 'ex-1',
    topicId: 'topic-1',
    topicLabel: 'Chủ đề 1 · Nguyên tử & Nguyên tố',
    difficulty: 'co-ban',
    title: 'Xác định số hạt trong nguyên tử Sodium',
    prompt:
      'Nguyên tử Sodium (Na) có số hiệu nguyên tử là 11 và có 12 neutron trong hạt nhân. Hỏi nguyên tử Sodium có bao nhiêu electron ở lớp vỏ và khối lượng nguyên tử xấp xỉ bằng bao nhiêu amu?',
    answerMode: 'choice',
    options: [
      '11 electron và 23 amu',
      '12 electron và 23 amu',
      '11 electron và 22 amu',
      '23 electron và 11 amu',
    ],
    correctOptionIndex: 0,
    hint: 'Trong nguyên tử trung hòa điện, số e = số p. Khối lượng nguyên tử xấp xỉ bằng tổng số proton và neutron.',
    solutionSteps: [
      'Số hiệu nguyên tử Z = 11 ⇒ số proton trong hạt nhân là p = 11.',
      'Vì nguyên tử trung hòa về điện nên số electron ở lớp vỏ bằng số proton: e = p = 11.',
      'Khối lượng nguyên tử tập trung chủ yếu ở hạt nhân: KLNT ≈ p + n = 11 + 12 = 23 amu.',
    ],
    finalAnswer: '11 electron và khối lượng nguyên tử xấp xỉ 23 amu.',
  },
  {
    id: 'ex-2',
    topicId: 'topic-1',
    topicLabel: 'Chủ đề 1 · Nguyên tử & Nguyên tố',
    difficulty: 'kha',
    title: 'Nhận diện nguyên tử cùng nguyên tố hóa học',
    prompt:
      'Cho 4 nguyên tử sau: X (6p, 6n), Y (7p, 7n), Z (6p, 8n), T (8p, 8n). Cặp nguyên tử nào thuộc cùng một nguyên tố hóa học?',
    answerMode: 'choice',
    options: ['X và Y', 'X và Z', 'Y và T', 'Z và T'],
    correctOptionIndex: 1,
    hint: 'Các nguyên tử thuộc cùng một nguyên tố hóa học khi chúng có cùng số proton trong hạt nhân (không phụ thuộc số neutron).',
    solutionSteps: [
      'Theo định nghĩa, nguyên tố hóa học là tập hợp những nguyên tử có cùng số proton trong hạt nhân.',
      'So sánh số proton của 4 nguyên tử: X có 6p, Y có 7p, Z có 6p, T có 8p.',
      'Hai nguyên tử X và Z đều có 6 proton nên thuộc cùng một nguyên tố hóa học (Carbon).',
    ],
    finalAnswer: 'Cặp nguyên tử X và Z (cùng thuộc nguyên tố Carbon, có 6 proton).',
  },
  {
    id: 'ex-3',
    topicId: 'topic-1',
    topicLabel: 'Chủ đề 1 · Nguyên tử & Nguyên tố',
    difficulty: 'nang-cao',
    title: 'Tìm số proton từ tổng số hạt cơ bản',
    prompt:
      'Tổng số hạt cơ bản (proton, neutron, electron) trong một nguyên tử nguyên tố R là 34. Biết số hạt không mang điện (neutron) nhiều hơn số hạt mang điện dương (proton) là 1 hạt. Hãy nhập số proton của nguyên tử R.',
    answerMode: 'input',
    acceptedInputs: ['11'],
    inputPlaceholder: 'Nhập số nguyên, ví dụ: 11',
    inputUnit: 'proton',
    hint: 'Đặt số proton = p. Khi đó số electron = p và số neutron n = p + 1. Lập phương trình tổng 3 loại hạt bằng 34.',
    solutionSteps: [
      'Gọi số proton là p. Vì nguyên tử trung hòa điện nên số electron cũng bằng p.',
      'Theo đề bài, số neutron nhiều hơn số proton là 1 hạt ⇒ n = p + 1.',
      'Tổng số hạt cơ bản là 34: p + e + n = 34 ⇔ p + p + (p + 1) = 34.',
      'Giải phương trình: 3p + 1 = 34 ⇔ 3p = 33 ⇔ p = 11 (Nguyên tố Sodium, kí hiệu Na).',
    ],
    finalAnswer: 'Số proton p = 11 (Nguyên tố Sodium - Na).',
  },

  // CHỦ ĐỀ 2: BẢNG TUẦN HOÀN
  {
    id: 'ex-4',
    topicId: 'topic-2',
    topicLabel: 'Chủ đề 2 · Bảng tuần hoàn',
    difficulty: 'co-ban',
    title: 'Xác định vị trí nguyên tố Magnesium (Z = 12)',
    prompt:
      'Nguyên tử Magnesium (Mg) có 12 electron, xếp vào 3 lớp lần lượt là 2, 8, 2. Hãy cho biết vị trí của Magnesium trong bảng tuần hoàn.',
    answerMode: 'choice',
    options: [
      'Ô số 12, Chu kì 2, Nhóm IIIA',
      'Ô số 12, Chu kì 3, Nhóm IIA',
      'Ô số 24, Chu kì 3, Nhóm IIA',
      'Ô số 12, Chu kì 3, Nhóm IA',
    ],
    correctOptionIndex: 1,
    hint: 'Số thứ tự ô = số e; số thứ tự chu kì = số lớp e; số thứ tự nhóm A = số e lớp ngoài cùng.',
    solutionSteps: [
      'Số hiệu nguyên tử Z = 12 ⇒ Magnesium nằm ở ô số 12.',
      'Cấu hình các lớp electron là (2, 8, 2) gồm 3 lớp electron ⇒ thuộc Chu kì 3.',
      'Số electron ở lớp ngoài cùng là 2 ⇒ thuộc Nhóm IIA (nhóm kim loại kiềm thổ).',
    ],
    finalAnswer: 'Ô số 12, Chu kì 3, Nhóm IIA.',
  },
  {
    id: 'ex-5',
    topicId: 'topic-2',
    topicLabel: 'Chủ đề 2 · Bảng tuần hoàn',
    difficulty: 'kha',
    title: 'Tìm số hiệu nguyên tử từ Chu kì và Nhóm',
    prompt:
      'Nguyên tố phi kim X nằm ở Chu kì 3, Nhóm VIIA trong bảng tuần hoàn. Hãy tính số hiệu nguyên tử (Z) của nguyên tố X.',
    answerMode: 'input',
    acceptedInputs: ['17'],
    inputPlaceholder: 'Nhập số hiệu nguyên tử Z',
    inputUnit: '',
    hint: 'Chu kì 3 nghĩa là có 3 lớp electron (lớp 1 tối đa 2e, lớp 2 tối đa 8e). Nhóm VIIA nghĩa là lớp ngoài cùng có 7e.',
    solutionSteps: [
      'Nguyên tố X thuộc Chu kì 3 ⇒ có 3 lớp electron (K, L, M).',
      'Hai lớp bên trong đã bão hòa: lớp K có 2 electron, lớp L có 8 electron.',
      'Nguyên tố X thuộc Nhóm VIIA ⇒ lớp ngoài cùng (lớp M) có 7 electron.',
      'Tổng số electron = 2 + 8 + 7 = 17 ⇒ Số hiệu nguyên tử Z = 17 (Nguyên tố Chlorine - Cl).',
    ],
    finalAnswer: 'Z = 17 (Nguyên tố Chlorine, kí hiệu Cl).',
  },
  {
    id: 'ex-6',
    topicId: 'topic-2',
    topicLabel: 'Chủ đề 2 · Bảng tuần hoàn',
    difficulty: 'co-ban',
    title: 'Phân loại nguyên tố theo nhóm trong bảng tuần hoàn',
    prompt:
      'Dãy nguyên tố nào sau đây chỉ gồm các nguyên tố KHÍ HIẾM (Nhóm VIIIA)?',
    answerMode: 'choice',
    options: [
      'H, He, Ne',
      'He, Ne, Ar',
      'O, N, Cl',
      'Li, Na, K',
    ],
    correctOptionIndex: 1,
    hint: 'Khí hiếm nằm ở cột cuối cùng (Nhóm VIIIA) trong bảng tuần hoàn.',
    solutionSteps: [
      'Xét từng dãy: H là phi kim (Nhóm IA), O/N/Cl là phi kim, Li/Na/K là kim loại kiềm (Nhóm IA).',
      'He (Helium, Z=2), Ne (Neon, Z=10) và Ar (Argon, Z=18) đều nằm ở cột cuối Nhóm VIIIA.',
    ],
    finalAnswer: 'He, Ne, Ar đều là các khí hiếm.',
  },

  // CHỦ ĐỀ 3: PHÂN TỬ – ĐƠN CHẤT – HỢP CHẤT
  {
    id: 'ex-7',
    topicId: 'topic-3',
    topicLabel: 'Chủ đề 3 · Phân tử & Đơn chất',
    difficulty: 'co-ban',
    title: 'Phân biệt đơn chất và hợp chất',
    prompt:
      'Trong các chất sau: khí ozone (O₃), nước cất (H₂O), sắt (Fe), muối ăn (NaCl), khí nitrogen (N₂). Có bao nhiêu ĐƠN CHẤT?',
    answerMode: 'choice',
    options: ['1 đơn chất', '2 đơn chất', '3 đơn chất', '4 đơn chất'],
    correctOptionIndex: 2,
    hint: 'Đơn chất chỉ được tạo nên từ 1 nguyên tố hóa học duy nhất (dù có 1, 2 hay 3 nguyên tử giống nhau).',
    solutionSteps: [
      'O₃ chỉ tạo từ nguyên tố Oxygen (O) → Đơn chất.',
      'H₂O tạo từ 2 nguyên tố H và O → Hợp chất.',
      'Fe chỉ tạo từ nguyên tố Iron (Fe) → Đơn chất.',
      'NaCl tạo từ 2 nguyên tố Na và Cl → Hợp chất.',
      'N₂ chỉ tạo từ nguyên tố Nitrogen (N) → Đơn chất.',
      'Vậy có tất cả 3 đơn chất: O₃, Fe và N₂.',
    ],
    finalAnswer: '3 đơn chất (O₃, Fe, N₂).',
  },
  {
    id: 'ex-8',
    topicId: 'topic-3',
    topicLabel: 'Chủ đề 3 · Phân tử & Đơn chất',
    difficulty: 'co-ban',
    title: 'Tính khối lượng phân tử Calcium carbonate (CaCO₃)',
    prompt:
      'Đá vôi có thành phần chính là Calcium carbonate (CaCO₃). Biết KLNT của Ca = 40, C = 12, O = 16 (amu). Hãy tính khối lượng phân tử của CaCO₃.',
    answerMode: 'input',
    acceptedInputs: ['100'],
    inputPlaceholder: 'Nhập kết quả (vd: 100)',
    inputUnit: 'amu',
    hint: 'Phân tử CaCO₃ gồm 1 nguyên tử Ca, 1 nguyên tử C và 3 nguyên tử O.',
    solutionSteps: [
      'Xác định số nguyên tử mỗi nguyên tố trong 1 phân tử CaCO₃: 1 nguyên tử Ca, 1 nguyên tử C và 3 nguyên tử O.',
      'Áp dụng công thức tính khối lượng phân tử: KLPT(CaCO₃) = 1 × 40 + 1 × 12 + 3 × 16.',
      'Tính toán: 40 + 12 + 48 = 100 amu.',
    ],
    finalAnswer: 'Khối lượng phân tử CaCO₃ = 100 amu.',
  },
  {
    id: 'ex-9',
    topicId: 'topic-3',
    topicLabel: 'Chủ đề 3 · Phân tử & Đơn chất',
    difficulty: 'kha',
    title: 'Tính khối lượng phân tử Aluminum sulfate Al₂(SO₄)₃',
    prompt:
      'Hãy tính khối lượng phân tử của hợp chất Al₂(SO₄)₃ (phèn nhôm), biết KLNT của Al = 27, S = 32, O = 16 (amu).',
    answerMode: 'input',
    acceptedInputs: ['342'],
    inputPlaceholder: 'Nhập kết quả (vd: 342)',
    inputUnit: 'amu',
    hint: 'Trong 3 nhóm (SO₄), có 3 nguyên tử S và 4 × 3 = 12 nguyên tử O (hoặc tính 1 nhóm SO₄ = 32 + 4×16 = 96 rồi nhân 3).',
    solutionSteps: [
      'Tính khối lượng của 1 nhóm (SO₄): 32 + 4 × 16 = 32 + 64 = 96 amu.',
      'Trong phân tử Al₂(SO₄)₃ có 2 nguyên tử Al và 3 nhóm (SO₄).',
      'KLPT = 2 × 27 + 3 × 96 = 54 + 288 = 342 amu.',
    ],
    finalAnswer: 'Khối lượng phân tử Al₂(SO₄)₃ = 342 amu.',
  },
  {
    id: 'ex-10',
    topicId: 'topic-3',
    topicLabel: 'Chủ đề 3 · Phân tử & Đơn chất',
    difficulty: 'nang-cao',
    title: 'Xác định tên nguyên tố X từ khối lượng phân tử',
    prompt:
      'Phân tử hợp chất X₂O có khối lượng phân tử bằng 62 amu. Biết KLNT của Oxygen (O) = 16 amu. Hãy xác định kí hiệu hóa học của nguyên tố X.',
    answerMode: 'input',
    acceptedInputs: ['Na'],
    inputPlaceholder: 'Nhập kí hiệu hóa học (vd: Na)',
    inputUnit: '',
    hint: 'Từ công thức X₂O ta có: 2 × KLNT(X) + 16 = 62. Giải phương trình tìm KLNT(X) rồi tra bảng nguyên tố.',
    solutionSteps: [
      'Trong phân tử X₂O có 2 nguyên tử X và 1 nguyên tử O.',
      'Ta có phương trình khối lượng phân tử: 2 × KLNT(X) + 1 × 16 = 62.',
      'Giải phương trình: 2 × KLNT(X) = 62 − 16 = 46 ⇒ KLNT(X) = 23 amu.',
      'Tra bảng khối lượng nguyên tử: nguyên tố có KLNT = 23 amu là Sodium (kí hiệu Na).',
    ],
    finalAnswer: 'Nguyên tố X là Sodium, kí hiệu hóa học là Na (hợp chất là Na₂O).',
  },

  // CHỦ ĐỀ 4: LIÊN KẾT HÓA HỌC
  {
    id: 'ex-11',
    topicId: 'topic-4',
    topicLabel: 'Chủ đề 4 · Liên kết hóa học',
    difficulty: 'co-ban',
    title: 'Nhận diện chất có liên kết ion',
    prompt:
      'Hợp chất nào sau đây được tạo thành nhờ LIÊN KẾT ION (giữa kim loại và phi kim)?',
    answerMode: 'choice',
    options: ['Nước (H₂O)', 'Khí Carbon dioxide (CO₂)', 'Magnesium oxide (MgO)', 'Khí Ammonia (NH₃)'],
    correctOptionIndex: 2,
    hint: 'Liên kết ion thường hình thành giữa nguyên tử kim loại (nhường e) và nguyên tử phi kim (nhận e).',
    solutionSteps: [
      'H₂O, CO₂ và NH₃ đều chỉ gồm các nguyên tố phi kim (H, O, C, N) liên kết bằng cách dùng chung cặp electron → Liên kết cộng hóa trị.',
      'MgO tạo nên từ kim loại Magnesium (Mg nhường 2e tạo Mg²⁺) và phi kim Oxygen (O nhận 2e tạo O²⁻) → Liên kết ion.',
    ],
    finalAnswer: 'Magnesium oxide (MgO) có liên kết ion.',
  },
  {
    id: 'ex-12',
    topicId: 'topic-4',
    topicLabel: 'Chủ đề 4 · Liên kết hóa học',
    difficulty: 'kha',
    title: 'Số cặp electron dùng chung trong phân tử nước',
    prompt:
      'Trong phân tử nước (H₂O), nguyên tử Oxygen (có 6e lớp ngoài cùng) liên kết với 2 nguyên tử Hydrogen (mỗi nguyên tử có 1e). Tổng cộng có bao nhiêu cặp electron dùng chung trong phân tử H₂O?',
    answerMode: 'choice',
    options: ['1 cặp electron', '2 cặp electron', '3 cặp electron', '4 cặp electron'],
    correctOptionIndex: 1,
    hint: 'Mỗi nguyên tử H cần thêm 1e để đạt 2e giống khí hiếm He; nguyên tử O cần thêm 2e để đạt 8e giống Ne.',
    solutionSteps: [
      'Mỗi nguyên tử H góp 1e dùng chung với 1e của nguyên tử O để tạo 1 cặp electron dùng chung (đạt lớp vỏ bền 2e giống He).',
      'Có 2 nguyên tử H liên kết với 1 nguyên tử O (H – O – H), nên nguyên tử O góp 2e để tạo 2 cặp electron dùng chung (đạt 6 + 2 = 8e giống Ne).',
      'Vậy trong phân tử H₂O có tổng cộng 2 cặp electron dùng chung.',
    ],
    finalAnswer: '2 cặp electron dùng chung.',
  },
  {
    id: 'ex-13',
    topicId: 'topic-4',
    topicLabel: 'Chủ đề 4 · Liên kết hóa học',
    difficulty: 'kha',
    title: 'So sánh tính chất chất ion và chất cộng hóa trị',
    prompt:
      'Hai chất rắn màu trắng là muối ăn (NaCl) và đường kính (C₁₂H₂₂O₁₁) đều tan tốt trong nước. Khi thử tính dẫn điện của hai dung dịch này, hiện tượng nào xảy ra?',
    answerMode: 'choice',
    options: [
      'Cả hai dung dịch đều dẫn điện tốt',
      'Dung dịch muối ăn dẫn điện, dung dịch đường không dẫn điện',
      'Dung dịch đường dẫn điện, dung dịch muối ăn không dẫn điện',
      'Cả hai dung dịch đều không dẫn điện',
    ],
    correctOptionIndex: 1,
    hint: 'Muối ăn là hợp chất ion (tách thành ion tự do khi tan), còn đường là hợp chất cộng hóa trị.',
    solutionSteps: [
      'Muối ăn (NaCl) là hợp chất ion: khi hòa tan vào nước, các ion Na⁺ và Cl⁻ tách ra chuyển động tự do nên dung dịch dẫn điện.',
      'Đường kính (C₁₂H₂₂O₁₁) là hợp chất cộng hóa trị: khi tan vào nước vẫn tồn tại dưới dạng phân tử trung hòa điện nên không dẫn điện.',
    ],
    finalAnswer: 'Dung dịch muối ăn dẫn điện, dung dịch đường không dẫn điện.',
  },

  // CHỦ ĐỀ 5: HÓA TRỊ & CÔNG THỨC HÓA HỌC
  {
    id: 'ex-14',
    topicId: 'topic-5',
    topicLabel: 'Chủ đề 5 · Hóa trị & Công thức',
    difficulty: 'co-ban',
    title: 'Lập công thức hóa học giữa Aluminium (III) và Oxygen (II)',
    prompt:
      'Aluminium (Al) có hóa trị III, Oxygen (O) có hóa trị II. Hãy lập công thức hóa học đúng của hợp chất tạo bởi Aluminium và Oxygen.',
    answerMode: 'input',
    acceptedInputs: ['Al2O3'],
    inputPlaceholder: 'Nhập công thức (vd: Al2O3)',
    inputUnit: '',
    hint: 'Đặt công thức dạng AlₓOᵧ. Áp dụng quy tắc hóa trị: III × x = II × y ⇒ x / y = 2 / 3.',
    solutionSteps: [
      'Đặt công thức hóa học chung của hợp chất là AlₓOᵧ.',
      'Áp dụng quy tắc hóa trị: a × x = b × y ⇔ 3 × x = 2 × y.',
      'Chuyển thành tỉ lệ tối giản: x / y = 2 / 3 ⇒ chọn x = 2, y = 3.',
      'Vậy công thức hóa học của hợp chất là Al₂O₃ (Aluminium oxide).',
    ],
    finalAnswer: 'Công thức hóa học là Al₂O₃.',
  },
  {
    id: 'ex-15',
    topicId: 'topic-5',
    topicLabel: 'Chủ đề 5 · Hóa trị & Công thức',
    difficulty: 'co-ban',
    title: 'Xác định hóa trị của Sulfur trong SO₃',
    prompt:
      'Biết Oxygen (O) luôn có hóa trị II. Dựa vào quy tắc hóa trị, hãy xác định hóa trị của Sulfur (S) trong hợp chất SO₃.',
    answerMode: 'choice',
    options: ['Hóa trị II', 'Hóa trị III', 'Hóa trị IV', 'Hóa trị VI'],
    correctOptionIndex: 3,
    hint: 'Gọi hóa trị của S là a. Trong SO₃ có 1 nguyên tử S và 3 nguyên tử O ⇒ a × 1 = II × 3.',
    solutionSteps: [
      'Gọi hóa trị của Sulfur (S) trong hợp chất SO₃ là a.',
      'Áp dụng quy tắc hóa trị: a × 1 = II × 3 = 6.',
      'Suy ra a = 6 (viết theo số La Mã là VI).',
    ],
    finalAnswer: 'Sulfur (S) có hóa trị VI trong hợp chất SO₃.',
  },
  {
    id: 'ex-16',
    topicId: 'topic-5',
    topicLabel: 'Chủ đề 5 · Hóa trị & Công thức',
    difficulty: 'kha',
    title: 'Lập công thức hợp chất có nhóm nguyên tử',
    prompt:
      'Lập công thức hóa học của hợp chất tạo bởi Iron (Fe) hóa trị III và nhóm Sulfate (SO₄) hóa trị II.',
    answerMode: 'input',
    acceptedInputs: ['Fe2(SO4)3'],
    inputPlaceholder: 'Nhập công thức (vd: Fe2(SO4)3)',
    inputUnit: '',
    hint: 'Coi cả nhóm (SO₄) như một nguyên tố có hóa trị II. Nhớ đóng ngoặc đơn khi chỉ số của nhóm lớn hơn 1.',
    solutionSteps: [
      'Đặt công thức hóa học dạng chung: Feₓ(SO₄)ᵧ.',
      'Áp dụng quy tắc hóa trị: III × x = II × y ⇒ x / y = 2 / 3.',
      'Chọn x = 2 và y = 3. Vì nhóm (SO₄) lấy 3 lần nên phải viết trong ngoặc đơn.',
      'Công thức hóa học đúng là Fe₂(SO₄)₃ (Iron(III) sulfate).',
    ],
    finalAnswer: 'Công thức hóa học là Fe₂(SO₄)₃.',
  },
  {
    id: 'ex-17',
    topicId: 'topic-5',
    topicLabel: 'Chủ đề 5 · Hóa trị & Công thức',
    difficulty: 'kha',
    title: 'Tính phần trăm khối lượng của Nitrogen trong phân đạm NH₄NO₃',
    prompt:
      'Ammonium nitrate (NH₄NO₃) là một loại phân đạm phổ biến. Biết KLNT của N = 14, H = 1, O = 16 (amu). Hãy tính phần trăm khối lượng của nguyên tố Nitrogen (N) trong hợp chất này.',
    answerMode: 'input',
    acceptedInputs: ['35'],
    inputPlaceholder: 'Nhập số phần trăm (vd: 35)',
    inputUnit: '%',
    hint: 'Trong công thức NH₄NO₃ có tổng cộng 2 nguyên tử N, 4 nguyên tử H và 3 nguyên tử O.',
    solutionSteps: [
      'Đếm số nguyên tử từng nguyên tố trong NH₄NO₃: có 2 nguyên tử N, 4 nguyên tử H và 3 nguyên tử O.',
      'Tính khối lượng phân tử: KLPT(NH₄NO₃) = 2 × 14 + 4 × 1 + 3 × 16 = 28 + 4 + 48 = 80 amu.',
      'Khối lượng của Nitrogen trong 1 phân tử là: 2 × 14 = 28 amu.',
      'Phần trăm khối lượng của N: %N = (28 / 80) × 100% = 35%.',
    ],
    finalAnswer: 'Phần trăm khối lượng của Nitrogen là 35%.',
  },
  {
    id: 'ex-18',
    topicId: 'topic-5',
    topicLabel: 'Chủ đề 5 · Hóa trị & Công thức',
    difficulty: 'nang-cao',
    title: 'Lập công thức hóa học từ phần trăm khối lượng và KLPT',
    prompt:
      'Hợp chất khí X tạo bởi Carbon (C = 12) và Oxygen (O = 16) có khối lượng phân tử bằng 44 amu. Biết phần trăm khối lượng của Carbon là 27,27% và của Oxygen là 72,73%. Hãy lập công thức hóa học của khí X.',
    answerMode: 'input',
    acceptedInputs: ['CO2'],
    inputPlaceholder: 'Nhập công thức (vd: CO2)',
    inputUnit: '',
    hint: 'Tính khối lượng C và O trong 1 phân tử: m(C) = 44 × 27,27% ≈ 12 amu; m(O) = 44 × 72,73% ≈ 32 amu, rồi chia cho KLNT mỗi nguyên tố.',
    solutionSteps: [
      'Đặt công thức hóa học của khí X là CₓOᵧ.',
      'Khối lượng của Carbon trong 1 phân tử X: m(C) = (44 × 27,27) / 100 ≈ 12 amu ⇒ x = 12 / 12 = 1.',
      'Khối lượng của Oxygen trong 1 phân tử X: m(O) = (44 × 72,73) / 100 ≈ 32 amu ⇒ y = 32 / 16 = 2.',
      'Vậy công thức hóa học của khí X là CO₂ (Carbon dioxide).',
    ],
    finalAnswer: 'Công thức hóa học của khí X là CO₂.',
  },
];
