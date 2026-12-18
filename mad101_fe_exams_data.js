/**
 * KHO DỮ LIỆU 8 ĐỀ THI MAD101 (ĐỀ 03 - ĐỀ 10 • 400 CÂU HỎI CHUẨN HÓA)
 * Chuyển thể từ ảnh đề gốc De_03..De_10 kèm song ngữ Anh-Việt, KaTeX, lời giải chi tiết & hình cắt sạch
 */

var MAD101_FE_QUESTIONS = [
  {
    "id": "MAD101_DE03_001",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 3,
    "chapter_name": "Đề 03: MAD101_FA26_FE_521063 (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Find a proposition with the given truth table:\n\n| $p$ | $q$ | $?$ |\n|---|---|---|\n| T | T | F |\n| T | F | F |\n| F | T | T |\n| F | F | T |\n\n(i) $(\\neg p \\land q) \\lor (\\neg p \\land \\neg q)$\n(ii) $\\neg p \\land q$\n(iii) $q \\lor (\\neg p \\land \\neg q)$",
    "question_vn": "Tìm mệnh đề (proposition) tương ứng với bảng chân trị (truth table) đã cho:\n\n| $p$ | $q$ | $?$ |\n|---|---|---|\n| T | T | F |\n| T | F | F |\n| F | T | T |\n| F | F | T |\n\n(i) $(\\neg p \\land q) \\lor (\\neg p \\land \\neg q)$\n(ii) $\\neg p \\land q$\n(iii) $q \\lor (\\neg p \\land \\neg q)$",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)"
    },
    "correct": "A",
    "note": "Từ bảng chân trị, cột kết quả nhận giá trị Đúng ($T$) tại hai dòng: $(p = F, q = T)$ ứng với $\\neg p \\land q$, và $(p = F, q = F)$ ứng với $\\neg p \\land \\neg q$. Dùng dạng chuẩn tuyển (disjunctive normal form), ta ghép hai hội sơ cấp này bằng phép tuyển: $(\\neg p \\land q) \\lor (\\neg p \\land \\neg q) \\equiv \\neg p$. Kiểm tra lại: khi $p = T$, mệnh đề cho $F$; khi $p = F$, mệnh đề cho $T$. Đáp án đúng là A.",
    "source_image": "assets/exam_gallery/highres/De_03/Cau_001.webp"
  },
  {
    "id": "MAD101_DE03_002",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 3,
    "chapter_name": "Đề 03: MAD101_FA26_FE_521063 (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Given the proposition\n$$(p \\to q) \\land (r \\to s) \\land (p \\to r) \\land (q \\to s)$$\nWhich of the following tuples makes this proposition True?",
    "question_vn": "Cho mệnh đề (proposition)\n$$(p \\to q) \\land (r \\to s) \\land (p \\to r) \\land (q \\to s)$$\nBộ giá trị (tuple) nào sau đây làm cho mệnh đề này Đúng (True)?",
    "options": {
      "A": "None of the other choices is correct",
      "B": "p = True, q = False, s = True, r = False",
      "C": "p = False, q = False, s = False, r = True",
      "D": "p = False, q = False, s = True, r = False"
    },
    "options_vn": {
      "A": "Không có lựa chọn nào khác đúng",
      "B": "p = True, q = False, s = True, r = False",
      "C": "p = False, q = False, s = False, r = True",
      "D": "p = False, q = False, s = True, r = False"
    },
    "correct": "D",
    "note": "Để phép hội 4 phép kéo theo Đúng, cả 4 mệnh đề thành phần đều phải Đúng:\n- Xét B: $p = T, q = F \\Rightarrow (p \\to q) = (T \\to F) = F$ (loại).\n- Xét C: $r = T, s = F \\Rightarrow (r \\to s) = (T \\to F) = F$ (loại).\n- Xét D: $p = F, q = F, r = F, s = T \\Rightarrow (F \\to F) \\land (F \\to T) \\land (F \\to F) \\land (F \\to T) = T \\land T \\land T \\land T = T$ (đúng).\nVậy đáp án là D.",
    "source_image": "assets/exam_gallery/highres/De_03/Cau_002.webp"
  },
  {
    "id": "MAD101_DE03_003",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 3,
    "chapter_name": "Đề 03: MAD101_FA26_FE_521063 (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Which proposition is equivalent to\n$$p \\to \\neg q$$?\n\n(i) $\\neg(p \\land q)$\n(ii) $(\\neg p \\land \\neg q)$\n(iii) $\\neg(\\neg p \\land q)$",
    "question_vn": "Mệnh đề nào sau đây tương đương logic (logically equivalent) với $p \\to \\neg q$?\n\n(i) $\\neg(p \\land q)$\n(ii) $(\\neg p \\land \\neg q)$\n(iii) $\\neg(\\neg p \\land q)$",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "Không có lựa chọn nào khác đúng"
    },
    "correct": "A",
    "note": "Áp dụng luật kéo theo và luật De Morgan:\n$$p \\to \\neg q \\equiv \\neg p \\lor \\neg q \\equiv \\neg(p \\land q)$$\nBiểu thức này chính là (i). Đáp án đúng là A.",
    "source_image": "assets/exam_gallery/highres/De_03/Cau_003.webp"
  },
  {
    "id": "MAD101_DE03_004",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 3,
    "chapter_name": "Đề 03: MAD101_FA26_FE_521063 (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Let $C(x) = \\text{\"x has a cat,\"}$\n$D(x) = \\text{\"x has a dog,\"}$\n$F(x) = \\text{\"x has a ferret.\"}$\nLet the domain consist of all students in your class.\n\nExpress the sentence\n\"For each of the three animals, cats, dogs, and ferrets, there is a student in your class who has this animal as a pet.\"\nin terms of $C(x)$, $D(x)$, $F(x)$, quantifiers, and logical connectives.\n\n(i) $\\exists x C(x) \\lor \\exists x D(x) \\lor \\exists x F(x)$\n(ii) $\\exists x C(x) \\land \\exists x D(x) \\land \\exists x F(x)$\n(iii) $\\forall x(C(x) \\land D(x) \\land F(x))$\n(iv) $\\forall x(\\neg C(x) \\land \\neg D(x) \\land \\neg F(x))$",
    "question_vn": "Cho $C(x) = \\text{\"x nuôi mèo\"}$, $D(x) = \\text{\"x nuôi chó\"}$, $F(x) = \\text{\"x nuôi chồn (ferret)\"}$. Miền xác định (domain) gồm tất cả sinh viên trong lớp của bạn.\n\nHãy biểu diễn câu:\n\"Với mỗi loài trong ba loài vật: mèo, chó và chồn, đều có một sinh viên trong lớp bạn nuôi loài vật đó làm thú cưng.\"\ntheo $C(x)$, $D(x)$, $F(x)$, các lượng từ (quantifiers) và phép nối logic (logical connectives).\n\n(i) $\\exists x C(x) \\lor \\exists x D(x) \\lor \\exists x F(x)$\n(ii) $\\exists x C(x) \\land \\exists x D(x) \\land \\exists x F(x)$\n(iii) $\\forall x(C(x) \\land D(x) \\land F(x))$\n(iv) $\\forall x(\\neg C(x) \\land \\neg D(x) \\land \\neg F(x))$",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "correct": "B",
    "note": "Câu phát biểu yêu cầu cả 3 điều kiện đều đồng thời xảy ra: có ít nhất một sinh viên nuôi mèo ($\\exists x C(x)$), VÀ có ít nhất một sinh viên nuôi chó ($\\exists x D(x)$), VÀ có ít nhất một sinh viên nuôi chồn ($\\exists x F(x)$). Lưu ý không nhất thiết phải là cùng một sinh viên nuôi cả 3 loài, nên biểu thức đúng là $\\exists x C(x) \\land \\exists x D(x) \\land \\exists x F(x)$, tương ứng với (ii). Đáp án đúng là B.",
    "source_image": "assets/exam_gallery/highres/De_03/Cau_004.webp"
  },
  {
    "id": "MAD101_DE03_005",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 3,
    "chapter_name": "Đề 03: MAD101_FA26_FE_521063 (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Let $P(x)$ be a propositional function on $\\{-2, -1, 0, 1, 2, 3\\}$.\nFind a proposition that is logically equivalent to\n$$\\forall x [(x \\ge 1) \\to P(x)]$$\n\n(i) $P(1) \\to (P(2) \\land P(3))$\n(ii) $P(1) \\lor P(2) \\lor P(3)$\n(iii) $P(1) \\land P(2) \\land P(3)$\n(iv) $P(1) \\to (P(2) \\lor P(3))$",
    "question_vn": "Cho $P(x)$ là một hàm mệnh đề (propositional function) xác định trên tập $\\{-2, -1, 0, 1, 2, 3\\}$.\nTìm mệnh đề tương đương logic với:\n$$\\forall x [(x \\ge 1) \\to P(x)]$$\n\n(i) $P(1) \\to (P(2) \\land P(3))$\n(ii) $P(1) \\lor P(2) \\lor P(3)$\n(iii) $P(1) \\land P(2) \\land P(3)$\n(iv) $P(1) \\to (P(2) \\lor P(3))$",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "C",
    "note": "Với lượng từ phổ dụng $\\forall x$ trên miền $\\{-2, -1, 0, 1, 2, 3\\}$:\n- Khi $x \\in \\{-2, -1, 0\\}$, điều kiện $x \\ge 1$ là Sai ($F$), nên phép kéo theo $(x \\ge 1) \\to P(x)$ luôn Đúng ($T$).\n- Khi $x \\in \\{1, 2, 3\\}$, điều kiện $x \\ge 1$ là Đúng ($T$), nên phép kéo theo Đúng khi và chỉ khi $P(x)$ Đúng.\nDo đó biểu thức tương đương với $P(1) \\land P(2) \\land P(3)$, tức là (iii). Đáp án đúng là C.",
    "source_image": "assets/exam_gallery/highres/De_03/Cau_005.webp"
  },
  {
    "id": "MAD101_DE03_006",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 3,
    "chapter_name": "Đề 03: MAD101_FA26_FE_521063 (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Which statement is the negation of\n$$\\exists x \\forall y ((x \\le y) \\to (x^2 = y))$$ ?\n\n(i) $\\forall x \\exists y ((x \\le y) \\land (x^2 \\ne y))$\n(ii) $\\forall x \\exists y ((x \\le y) \\to (x^2 \\ne y))$\n(iii) $\\forall x \\exists y ((x > y) \\lor (x^2 = y))$",
    "question_vn": "Phát biểu nào là phủ định (negation) của mệnh đề\n$$\\exists x \\forall y ((x \\le y) \\to (x^2 = y))$$ ?\n\n(i) $\\forall x \\exists y ((x \\le y) \\land (x^2 \\ne y))$\n(ii) $\\forall x \\exists y ((x \\le y) \\to (x^2 \\ne y))$\n(iii) $\\forall x \\exists y ((x > y) \\lor (x^2 = y))$",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "Không có lựa chọn nào khác đúng"
    },
    "correct": "A",
    "note": "Áp dụng quy tắc phủ định lượng từ và phủ định phép kéo theo $\\neg(p \\to q) \\equiv p \\land \\neg q$:\n$$\\neg \\exists x \\forall y ((x \\le y) \\to (x^2 = y)) \\equiv \\forall x \\exists y \\neg((x \\le y) \\to (x^2 = y)) \\equiv \\forall x \\exists y ((x \\le y) \\land (x^2 \\ne y))$$\nĐây chính là phát biểu (i). Đáp án đúng là A.",
    "source_image": "assets/exam_gallery/highres/De_03/Cau_006.webp"
  },
  {
    "id": "MAD101_DE03_007",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 3,
    "chapter_name": "Đề 03: MAD101_FA26_FE_521063 (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Let $L(x, y) = \\text{\"x loves y\"}$.\nWhich of the following statement expresses\n\"Everyone loves someone\"?\n\n(i) $\\forall x \\exists y L(x, y)$\n(ii) $\\exists x \\forall y L(x, y)$\n(iii) $\\forall x \\forall y L(x, y)$\n(iv) $\\exists x \\exists y L(x, y)$",
    "question_vn": "Cho $L(x, y) = \\text{\"x yêu y\"}$.\nPhát biểu nào sau đây diễn đạt câu \"Mọi người đều yêu một ai đó\" (Everyone loves someone)?\n\n(i) $\\forall x \\exists y L(x, y)$\n(ii) $\\exists x \\forall y L(x, y)$\n(iii) $\\forall x \\forall y L(x, y)$\n(iv) $\\exists x \\exists y L(x, y)$",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "correct": "A",
    "note": "\"Everyone loves someone\" nghĩa là: với mọi người $x$ ($\\forall x$), tồn tại ít nhất một người $y$ ($\\exists y$) sao cho $x$ yêu $y$ ($L(x, y)$), tức là $\\forall x \\exists y L(x, y)$ — biểu thức (i). (Lưu ý trong ảnh đề gốc dòng thứ 3 bị đánh nhầm số hiệu là `(ii)` nhưng ứng với lựa chọn C `(iii)`). Đáp án đúng là A.",
    "source_image": "assets/exam_gallery/highres/De_03/Cau_007.webp"
  },
  {
    "id": "MAD101_DE03_008",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 3,
    "chapter_name": "Đề 03: MAD101_FA26_FE_521063 (50 câu)",
    "topic": "Proofs & Rules of Inference",
    "question": "Given the premises:\n\"Every student in this class is either a Computer Science major or a Math major\",\n\"Every Computer Science major studies Discrete Mathematics\",\n\"Every Math major studies Calculus\",\n\"An, a student in this class, does not study Discrete Mathematics\",\n\"Binh, a student in this class, studies Calculus\".\nWhich conclusion can be drawn?",
    "question_vn": "Cho các tiền đề (premises):\n\"Mọi sinh viên trong lớp này đều là sinh viên ngành Khoa học Máy tính hoặc ngành Toán\",\n\"Mọi sinh viên ngành Khoa học Máy tính đều học môn Toán Rời Rạc\",\n\"Mọi sinh viên ngành Toán đều học môn Giải tích (Calculus)\",\n\"An, một sinh viên trong lớp này, không học môn Toán Rời Rạc\",\n\"Bình, một sinh viên trong lớp này, học môn Giải tích\".\nKết luận (conclusion) nào có thể được rút ra?",
    "options": {
      "A": "An is a Computer Science major",
      "B": "An is a Math major",
      "C": "Binh is a Computer Science major",
      "D": "Binh is a Math major"
    },
    "options_vn": {
      "A": "An là sinh viên ngành Khoa học Máy tính",
      "B": "An là sinh viên ngành Toán",
      "C": "Bình là sinh viên ngành Khoa học Máy tính",
      "D": "Bình là sinh viên ngành Toán"
    },
    "correct": "B",
    "note": "- Từ \"Mọi sinh viên ngành Khoa học Máy tính đều học Toán Rời Rạc\" ($CS(x) \\to DM(x)$) và \"An không học Toán Rời Rạc\" ($\\neg DM(\\text{An})$), theo quy tắc Modus Tollens suy ra $\\neg CS(\\text{An})$ (An không phải sinh viên Khoa học Máy tính).\n- Kết hợp với \"Mọi sinh viên trong lớp thuộc ngành Khoa học Máy tính hoặc ngành Toán\" ($CS(\\text{An}) \\lor M(\\text{An})$), theo quy tắc tam đoạn luận rời (Disjunctive Syllogism) suy ra $M(\\text{An})$, tức An là sinh viên ngành Toán.\n- Đối với Bình, việc Bình học Giải tích không cho phép kết luận Bình học ngành Toán (đây là ngụy biện khẳng định hậu quả, vì sinh viên Khoa học Máy tính cũng có thể học Giải tích).\nĐáp án đúng là B.",
    "source_image": "assets/exam_gallery/highres/De_03/Cau_008.webp"
  },
  {
    "id": "MAD101_DE03_009",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 3,
    "chapter_name": "Đề 03: MAD101_FA26_FE_521063 (50 câu)",
    "topic": "Sets, Functions & Sequences / Matrices",
    "question": "Let $U=\\{0, 1, 2, 3, 4, 5, 6, 7, 8, 9\\}$. Let $A, B$ be subsets of $U$. The bit string representation of $A$ is $1010101010$, and the bit string representation of $B$ is $0101010101$. Find the intersection of $A$ and $B$.",
    "question_vn": "Cho tập vũ trụ $U=\\{0, 1, 2, 3, 4, 5, 6, 7, 8, 9\\}$. Cho $A, B$ là các tập con của $U$. Biểu diễn chuỗi bit (bit string representation) của $A$ là $1010101010$, và của $B$ là $0101010101$. Tìm giao (intersection) của $A$ và $B$.",
    "options": {
      "A": "The empty set",
      "B": "{0, 3}",
      "C": "{2, 4, 7}",
      "D": "U",
      "E": "{0, 1, 4, 6, 9}"
    },
    "options_vn": {
      "A": "Tập rỗng",
      "B": "{0, 3}",
      "C": "{2, 4, 7}",
      "D": "U",
      "E": "{0, 1, 4, 6, 9}"
    },
    "correct": "A",
    "note": "Chuỗi bit biểu diễn giao $A \\cap B$ thu được bằng phép AND từng bit giữa chuỗi bit của $A$ và $B$:\n$$1010101010 \\land 0101010101 = 0000000000$$\nChuỗi toàn bit $0$ biểu diễn tập rỗng $\\emptyset$ (cụ thể $A = \\{0, 2, 4, 6, 8\\}$ và $B = \\{1, 3, 5, 7, 9\\}$ rời nhau). Đáp án đúng là A.",
    "source_image": "assets/exam_gallery/highres/De_03/Cau_009.webp"
  },
  {
    "id": "MAD101_DE03_010",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 3,
    "chapter_name": "Đề 03: MAD101_FA26_FE_521063 (50 câu)",
    "topic": "Sets, Functions & Sequences / Matrices",
    "question": "Find the cardinality of the set\n$$P = \\{x \\mid x \\in \\mathbb{Z}, x^2 < 25\\}$$",
    "question_vn": "Tìm lực lượng (cardinality — số phần tử) của tập hợp\n$$P = \\{x \\mid x \\in \\mathbb{Z}, x^2 < 25\\}$$",
    "options": {
      "A": "11",
      "B": "5",
      "C": "9",
      "D": "10",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "11",
      "B": "5",
      "C": "9",
      "D": "10",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "C",
    "note": "Ta có $x^2 < 25 \\iff -5 < x < 5$. Vì $x \\in \\mathbb{Z}$, các phần tử của $P$ là $\\{-4, -3, -2, -1, 0, 1, 2, 3, 4\\}$. Tổng số phần tử là $|P| = 9$. Đáp án đúng là C.",
    "source_image": "assets/exam_gallery/highres/De_03/Cau_010.webp"
  },
  {
    "id": "MAD101_DE03_011",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 3,
    "chapter_name": "Đề 03: MAD101_FA26_FE_521063 (50 câu)",
    "topic": "Sets, Functions & Sequences / Matrices",
    "question": "What is the bit string representation for the complement of the set $\\{1, 2, 4, 5, 7\\}$ in the universal set $\\{1, 2, 3, 4, 5, 6, 7, 8, 9, 10\\}$?",
    "question_vn": "Biểu diễn chuỗi bit (bit string representation) cho phần bù (complement) của tập hợp $\\{1, 2, 4, 5, 7\\}$ trong tập vũ trụ $\\{1, 2, 3, 4, 5, 6, 7, 8, 9, 10\\}$ là gì?",
    "options": {
      "A": "1101101000",
      "B": "0010010111",
      "C": "1010101011",
      "D": "0110001010"
    },
    "options_vn": {
      "A": "1101101000",
      "B": "0010010111",
      "C": "1010101011",
      "D": "0110001010"
    },
    "correct": "B",
    "note": "Với tập vũ trụ sắp thứ tự từ $1$ đến $10$:\n- Tập $A = \\{1, 2, 4, 5, 7\\}$ có chuỗi bit là $1101101000$.\n- Phần bù $\\overline{A} = \\{3, 6, 8, 9, 10\\}$ thu được bằng cách đảo từng bit ($0 \\leftrightarrow 1$), cho ra $0010010111$.\nĐáp án đúng là B.",
    "source_image": "assets/exam_gallery/highres/De_03/Cau_011.webp"
  },
  {
    "id": "MAD101_DE03_012",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 3,
    "chapter_name": "Đề 03: MAD101_FA26_FE_521063 (50 câu)",
    "topic": "Sets, Functions & Sequences / Matrices",
    "question": "Let $f(x) = \\lfloor x/2 \\rfloor$, $g(x) = 2\\lceil x \\rceil$.\nFind $g \\circ f(1.75)$.",
    "question_vn": "Cho $f(x) = \\lfloor x/2 \\rfloor$ (hàm sàn) và $g(x) = 2\\lceil x \\rceil$ (hàm trần).\nTìm $g \\circ f(1.75)$.",
    "options": {
      "A": "2",
      "B": "1",
      "C": "0",
      "D": "3",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "2",
      "B": "1",
      "C": "0",
      "D": "3",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "C",
    "note": "Tính theo thứ tự hàm hợp $g \\circ f(1.75) = g(f(1.75))$:\n- $f(1.75) = \\lfloor 1.75 / 2 \\rfloor = \\lfloor 0.875 \\rfloor = 0$.\n- $g(0) = 2 \\lceil 0 \\rceil = 2 \\cdot 0 = 0$.\nVậy $g \\circ f(1.75) = 0$. Đáp án đúng là C.",
    "source_image": "assets/exam_gallery/highres/De_03/Cau_012.webp"
  },
  {
    "id": "MAD101_DE03_013",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 3,
    "chapter_name": "Đề 03: MAD101_FA26_FE_521063 (50 câu)",
    "topic": "Sets, Functions & Sequences / Matrices",
    "question": "Let $Z$ be the set of all integers. Let $f$ and $g$ be two functions such that $f(x) = x^3$ and $g(x) = x^2$. Find $f \\circ g(x)$.\n\n(i) $x^2$\n(ii) $x^3$\n(iii) $x^5$\n(iv) $x^6$",
    "question_vn": "Cho $Z$ là tập hợp tất cả các số nguyên. Cho $f$ và $g$ là hai hàm số sao cho $f(x) = x^3$ và $g(x) = x^2$. Tìm hàm hợp (composition) $f \\circ g(x)$.\n\n(i) $x^2$\n(ii) $x^3$\n(iii) $x^5$\n(iv) $x^6$",
    "options": {
      "A": "(iv)",
      "B": "(i)",
      "C": "(iii)",
      "D": "(ii)"
    },
    "options_vn": {
      "A": "(iv)",
      "B": "(i)",
      "C": "(iii)",
      "D": "(ii)"
    },
    "correct": "A",
    "note": "Theo định nghĩa hàm hợp:\n$$(f \\circ g)(x) = f(g(x)) = f(x^2) = (x^2)^3 = x^6$$\nBiểu thức $x^6$ tương ứng với (iv). Đáp án đúng là A.",
    "source_image": "assets/exam_gallery/highres/De_03/Cau_013.webp"
  },
  {
    "id": "MAD101_DE03_014",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 3,
    "chapter_name": "Đề 03: MAD101_FA26_FE_521063 (50 câu)",
    "topic": "Sets, Functions & Sequences / Matrices",
    "question": "Find $2 + 2^2 + 2^3 + \\dots + 2^9$.",
    "question_vn": "Tính tổng $2 + 2^2 + 2^3 + \\dots + 2^9$.",
    "options": {
      "A": "1021",
      "B": "1022",
      "C": "1023",
      "D": "1024"
    },
    "options_vn": {
      "A": "1021",
      "B": "1022",
      "C": "1023",
      "D": "1024"
    },
    "correct": "B",
    "note": "Đây là tổng cấp số nhân với số hạng đầu $a = 2$, công bội $r = 2$ và $9$ số hạng:\n$$S = \\sum_{k=1}^{9} 2^k = \\frac{2(2^9 - 1)}{2 - 1} = 2^{10} - 2 = 1024 - 2 = 1022$$\nĐáp án đúng là B.",
    "source_image": "assets/exam_gallery/highres/De_03/Cau_014.webp"
  },
  {
    "id": "MAD101_DE03_015",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 3,
    "chapter_name": "Đề 03: MAD101_FA26_FE_521063 (50 câu)",
    "topic": "Algorithms & Complexity",
    "question": "Given the Insertion sort algorithm:\n\n```text\nProcedure Insertionsort(a_1, a_2, ..., a_n: integer)\nfor i = 2 to n do\n    j := 1\n    while a_j < a_i\n        j := j + 1\n    temp := a_i\n    for k := i down to j + 1\n        a_k := a_{k-1}\n    a_j := temp\n```\n\nIf $\\text{input} = 3, 2, 4, 7, 1, 6, 5$, after running the outer loop with $i = 3$, the order of the elements in the list is \\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_.",
    "question_vn": "Cho thuật toán sắp xếp chèn (Insertion sort):\n\n```text\nProcedure Insertionsort(a_1, a_2, ..., a_n: integer)\nfor i = 2 to n do\n    j := 1\n    while a_j < a_i\n        j := j + 1\n    temp := a_i\n    for k := i down to j + 1\n        a_k := a_{k-1}\n    a_j := temp\n```\n\nNếu đầu vào là $3, 2, 4, 7, 1, 6, 5$, sau khi chạy vòng lặp ngoài với $i = 3$, thứ tự các phần tử trong danh sách là \\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_.",
    "options": {
      "A": "2, 3, 4, 7, 1, 6, 5",
      "B": "2, 3, 4, 7, 1, 5, 6",
      "C": "2, 3, 4, 1, 7, 5, 6",
      "D": "2, 3, 7, 4, 1, 5, 6"
    },
    "options_vn": {
      "A": "2, 3, 4, 7, 1, 6, 5",
      "B": "2, 3, 4, 7, 1, 5, 6",
      "C": "2, 3, 4, 1, 7, 5, 6",
      "D": "2, 3, 7, 4, 1, 5, 6"
    },
    "correct": "A",
    "note": "Theo từng bước của vòng lặp ngoài:\n- Ban đầu: $[3, 2, 4, 7, 1, 6, 5]$.\n- Với $i = 2$: $a_2 = 2 < a_1 = 3$, chèn $2$ vào vị trí $j = 1$, danh sách thành $[2, 3, 4, 7, 1, 6, 5]$.\n- Với $i = 3$: $a_3 = 4 > a_1 = 2$ và $4 > a_2 = 3$, nên $j$ tăng tới $3$. Chèn $4$ vào vị trí $3$, danh sách giữ nguyên là $[2, 3, 4, 7, 1, 6, 5]$.\nĐáp án đúng là A.",
    "source_image": "assets/exam_gallery/highres/De_03/Cau_015.webp"
  },
  {
    "id": "MAD101_DE03_016",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 3,
    "chapter_name": "Đề 03: MAD101_FA26_FE_521063 (50 câu)",
    "topic": "Algorithms & Complexity",
    "question": "Use the Greedy Change-Making algorithm to make a change for 63 cents using quarters, dimes, nickels and pennies ($1\\text{ quarter} = 25\\text{ cents}$, $1\\text{ dime} = 10\\text{ cents}$, $1\\text{ nickel} = 5\\text{ cents}$, $1\\text{ penny} = 1\\text{ cent}$). What is the total number of coins used?",
    "question_vn": "Sử dụng thuật toán tham lam đổi tiền (Greedy Change-Making algorithm) để đổi 63 xu bằng các đồng quarter (25 xu), dime (10 xu), nickel (5 xu) và penny (1 xu). Tổng số đồng xu được sử dụng là bao nhiêu?",
    "options": {
      "A": "6",
      "B": "8",
      "C": "2",
      "D": "4",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "6",
      "B": "8",
      "C": "2",
      "D": "4",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "A",
    "note": "Thuật toán tham lam luôn chọn mệnh giá lớn nhất không vượt quá số tiền còn lại:\n- Số đồng quarter ($25$ xu): $\\lfloor 63 / 25 \\rfloor = 2$ đồng ($2 \\times 25 = 50$ xu), còn lại $13$ xu.\n- Số đồng dime ($10$ xu): $\\lfloor 13 / 10 \\rfloor = 1$ đồng ($10$ xu), còn lại $3$ xu.\n- Số đồng nickel ($5$ xu): $\\lfloor 3 / 5 \\rfloor = 0$ đồng, còn lại $3$ xu.\n- Số đồng penny ($1$ xu): $3$ đồng ($3$ xu).\nTổng số đồng xu là $2 + 1 + 0 + 3 = 6$ đồng. Đáp án đúng là A.",
    "source_image": "assets/exam_gallery/highres/De_03/Cau_016.webp"
  },
  {
    "id": "MAD101_DE03_017",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 3,
    "chapter_name": "Đề 03: MAD101_FA26_FE_521063 (50 câu)",
    "topic": "Algorithms & Complexity",
    "question": "Let $f(x) = x^2\\log(x^3) + x^2\\log(x) + (x\\log(x))^2$.\nFind a function $g(x)$ such that $f(x)$ is $O(g(x))$.\n\n(i) $x^2\\log(x^3)$\n(ii) $x^2\\log(x)$\n(iii) $x^2$\n(iv) $x^2(\\log(x))^2$",
    "question_vn": "Cho $f(x) = x^2\\log(x^3) + x^2\\log(x) + (x\\log(x))^2$.\nTìm hàm $g(x)$ sao cho $f(x)$ là $O(g(x))$.\n\n(i) $x^2\\log(x^3)$\n(ii) $x^2\\log(x)$\n(iii) $x^2$\n(iv) $x^2(\\log(x))^2$",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "correct": "D",
    "note": "Rút gọn biểu thức $f(x)$:\n$$f(x) = 3x^2\\log(x) + x^2\\log(x) + x^2(\\log(x))^2 = 4x^2\\log(x) + x^2(\\log(x))^2$$\nKhi $x \\to \\infty$, hạng tử tăng nhanh nhất là $x^2(\\log(x))^2$ (vì $\\log(x) = O((\\log x)^2)$ nên $x^2\\log(x) \\le x^2(\\log(x))^2$ với $x$ đủ lớn). Do đó $f(x)$ là $O(x^2(\\log(x))^2)$, tương ứng với (iv). (Lưu ý: ảnh đề gốc bị cắt mất các lựa chọn B–D ở phía dưới nhưng $A. (i)$ không được in đậm và sai về mặt toán học vì $x^2(\\log x)^2$ trội hơn $x^2\\log(x^3) = 3x^2\\log x$). Đáp án đúng là D.",
    "source_image": "assets/exam_gallery/highres/De_03/Cau_017.webp"
  },
  {
    "id": "MAD101_DE03_018",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 3,
    "chapter_name": "Đề 03: MAD101_FA26_FE_521063 (50 câu)",
    "topic": "Algorithms & Complexity",
    "question": "What is the largest $n$ for which one can solve within one second using an algorithm that requires $f(n) = 2^{n^2}$ bit operations, where each bit operation is carried out in $10^{-12}$ seconds?",
    "question_vn": "Giá trị $n$ lớn nhất có thể giải được trong vòng một giây bằng một thuật toán cần $f(n) = 2^{n^2}$ phép toán bit (bit operations), biết mỗi phép toán bit mất $10^{-12}$ giây, là bao nhiêu?",
    "options": {
      "A": "6",
      "B": "7",
      "C": "39",
      "D": "40",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "6",
      "B": "7",
      "C": "39",
      "D": "40",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "A",
    "note": "Trong $1$ giây, máy thực hiện được tối đa $\\frac{1}{10^{-12}} = 10^{12}$ phép toán bit. Ta cần:\n$$2^{n^2} \\le 10^{12} \\iff n^2 \\le \\log_2(10^{12}) = 12 \\log_2(10) \\approx 39.86$$\nDo $n$ là số nguyên dương và $n^2 \\le 39$: với $n = 6$, $2^{36} \\approx 6.87 \\times 10^{10} \\le 10^{12}$; còn với $n = 7$, $2^{49} \\approx 5.63 \\times 10^{14} > 10^{12}$. Vậy giá trị lớn nhất là $n = 6$. Đáp án đúng là A.",
    "source_image": "assets/exam_gallery/highres/De_03/Cau_018.webp"
  },
  {
    "id": "MAD101_DE03_019",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 3,
    "chapter_name": "Đề 03: MAD101_FA26_FE_521063 (50 câu)",
    "topic": "Number Theory / Modular Arithmetic",
    "question": "Which of the following integers is congruent to $-17$ modulo $22$ ?",
    "question_vn": "Số nguyên nào sau đây đồng dư (congruent) với $-17$ theo modulo $22$?",
    "options": {
      "A": "-12",
      "B": "-22",
      "C": "-39",
      "D": "-35"
    },
    "options_vn": {
      "A": "-12",
      "B": "-22",
      "C": "-39",
      "D": "-35"
    },
    "correct": "C",
    "note": "Hai số $a$ và $b$ đồng dư modulo $22$ khi và chỉ khi $22 \\mid (a - b)$.\nKiểm tra $-39 - (-17) = -22$, chia hết cho $22$ (ngoài ra $-17 = -1 \\cdot 22 + 5$ và $-39 = -2 \\cdot 22 + 5$). Các số còn lại không thỏa mãn. Đáp án đúng là C.",
    "source_image": "assets/exam_gallery/highres/De_03/Cau_019.webp"
  },
  {
    "id": "MAD101_DE03_020",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 3,
    "chapter_name": "Đề 03: MAD101_FA26_FE_521063 (50 câu)",
    "topic": "Number Theory / Modular Arithmetic",
    "question": "A sequence of pseudorandom numbers is generated as follows:\n$$x_0 = 3$$\n$$x_n = (5x_{n-1} + 4) \\bmod 7 \\quad \\text{for } n > 0$$\nFind the minimum positive value of $k$ such that $x_k = x_0$.",
    "question_vn": "Một dãy số giả ngẫu nhiên (pseudorandom numbers) được sinh theo công thức:\n$$x_0 = 3$$\n$$x_n = (5x_{n-1} + 4) \\bmod 7 \\quad \\text{với } n > 0$$\nTìm giá trị nguyên dương $k$ nhỏ nhất sao cho $x_k = x_0$.",
    "options": {
      "A": "2",
      "B": "3",
      "C": "4",
      "D": "5",
      "E": "6"
    },
    "options_vn": {
      "A": "2",
      "B": "3",
      "C": "4",
      "D": "5",
      "E": "6"
    },
    "correct": "E",
    "note": "Tính lần lượt từng phần tử của dãy:\n- $x_0 = 3$\n- $x_1 = (5 \\cdot 3 + 4) \\bmod 7 = 19 \\bmod 7 = 5$\n- $x_2 = (5 \\cdot 5 + 4) \\bmod 7 = 29 \\bmod 7 = 1$\n- $x_3 = (5 \\cdot 1 + 4) \\bmod 7 = 9 \\bmod 7 = 2$\n- $x_4 = (5 \\cdot 2 + 4) \\bmod 7 = 14 \\bmod 7 = 0$\n- $x_5 = (5 \\cdot 0 + 4) \\bmod 7 = 4 \\bmod 7 = 4$\n- $x_6 = (5 \\cdot 4 + 4) \\bmod 7 = 24 \\bmod 7 = 3 = x_0$\nVậy giá trị nguyên dương nhỏ nhất là $k = 6$. Đáp án đúng là E.",
    "source_image": "assets/exam_gallery/highres/De_03/Cau_020.webp"
  },
  {
    "id": "MAD101_DE03_021",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 3,
    "chapter_name": "Đề 03: MAD101_FA26_FE_521063 (50 câu)",
    "topic": "Number Theory / Modular Arithmetic",
    "question": "Which fact justifies trial division when testing whether an integer $n$ is prime?",
    "question_vn": "Mệnh đề nào sau đây là cơ sở cho phương pháp chia thử (trial division) khi kiểm tra một số nguyên $n$ có phải là số nguyên tố hay không?",
    "options": {
      "A": "If n is composite, then n has a prime divisor not exceeding the square root of n.",
      "B": "If n is prime, then every smaller prime divides n.",
      "C": "Every composite n greater than 1 is divisible by 2 or 3.",
      "D": "A number is prime exactly when it is odd."
    },
    "options_vn": {
      "A": "Nếu n là hợp số, thì n có ít nhất một ước nguyên tố không vượt quá căn bậc hai của n.",
      "B": "Nếu n là số nguyên tố, thì mọi số nguyên tố nhỏ hơn đều chia hết n.",
      "C": "Mọi hợp số n lớn hơn 1 đều chia hết cho 2 hoặc 3.",
      "D": "Một số là số nguyên tố khi và chỉ khi nó là số lẻ."
    },
    "correct": "A",
    "note": "Định lý cơ bản về chia thử: nếu $n$ là hợp số ($n = a \\cdot b$ với $1 < a \\le b < n$), thì $a \\le \\sqrt{n}$, do đó $n$ chắc chắn có một ước nguyên tố $p \\le \\sqrt{n}$. Vì vậy chỉ cần thử chia $n$ cho các số nguyên tố không vượt quá $\\sqrt{n}$. Đáp án đúng là A.",
    "source_image": "assets/exam_gallery/highres/De_03/Cau_021.webp"
  },
  {
    "id": "MAD101_DE03_022",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 3,
    "chapter_name": "Đề 03: MAD101_FA26_FE_521063 (50 câu)",
    "topic": "Number Theory / Modular Arithmetic",
    "question": "Select a value of $p$ so that the three numbers $36$, $35$, and $p$ are pairwise relatively prime.",
    "question_vn": "Chọn một giá trị của $p$ sao cho ba số $36$, $35$ và $p$ nguyên tố cùng nhau từng đôi một (pairwise relatively prime).",
    "options": {
      "A": "13",
      "B": "4",
      "C": "9",
      "D": "5",
      "E": "7",
      "F": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "13",
      "B": "4",
      "C": "9",
      "D": "5",
      "E": "7",
      "F": "Không có lựa chọn nào khác đúng"
    },
    "correct": "A",
    "note": "Phân tích thừa số nguyên tố: $36 = 2^2 \\cdot 3^2$, $35 = 5 \\cdot 7$. Hai số này đã có $\\gcd(36, 35) = 1$. Để ba số nguyên tố cùng nhau từng đôi một, $p$ không được chia hết cho $2, 3, 5, 7$.\n- Loại B ($4 = 2^2$), C ($9 = 3^2$), D ($5$), E ($7$).\n- Với $p = 13$: $\\gcd(36, 13) = 1$ và $\\gcd(35, 13) = 1$.\nĐáp án đúng là A.",
    "source_image": "assets/exam_gallery/highres/De_03/Cau_022.webp"
  },
  {
    "id": "MAD101_DE03_023",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 3,
    "chapter_name": "Đề 03: MAD101_FA26_FE_521063 (50 câu)",
    "topic": "Number Theory / Modular Arithmetic",
    "question": "Find the octal expansion of $(1101111011)_2$.\n\n(i) $(6751)_8$\n(ii) $(6733)_8$\n(iii) $(3363)_8$\n(iv) $(3373)_8$",
    "question_vn": "Tìm biểu diễn hệ bát phân (octal expansion) của số nhị phân $(1101111011)_2$.\n\n(i) $(6751)_8$\n(ii) $(6733)_8$\n(iii) $(3363)_8$\n(iv) $(3373)_8$",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "E",
    "note": "Nhóm các bit từ phải sang trái thành từng cụm 3 bit (thêm các số $0$ ở đầu nếu thiếu):\n$$(1101111011)_2 = (001\\ 101\\ 111\\ 011)_2$$\nĐổi từng cụm 3 bit sang cơ số 8:\n- $001_2 = 1$\n- $101_2 = 5$\n- $111_2 = 7$\n- $011_2 = 3$\nVậy $(1101111011)_2 = (1573)_8$. Không có đáp án nào trong (i)–(iv) khớp với $(1573)_8$, nên đáp án đúng là E.",
    "source_image": "assets/exam_gallery/highres/De_03/Cau_023.webp"
  },
  {
    "id": "MAD101_DE03_024",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 3,
    "chapter_name": "Đề 03: MAD101_FA26_FE_521063 (50 câu)",
    "topic": "Number Theory / Modular Arithmetic",
    "question": "How many divisions are used to find the greatest common divisor of $287$ and $91$ using Euclidean algorithm?",
    "question_vn": "Cần sử dụng bao nhiêu phép chia để tìm ước chung lớn nhất (greatest common divisor) của $287$ và $91$ bằng thuật toán Euclid?",
    "options": {
      "A": "4",
      "B": "5",
      "C": "3",
      "D": "None of the other choices is correct",
      "E": "6"
    },
    "options_vn": {
      "A": "4",
      "B": "5",
      "C": "3",
      "D": "Không có lựa chọn nào khác đúng",
      "E": "6"
    },
    "correct": "C",
    "note": "Thực hiện thuật toán Euclid cho $\\gcd(287, 91)$:\n1. $287 = 91 \\times 3 + 14$ (phép chia 1)\n2. $91 = 14 \\times 6 + 7$ (phép chia 2)\n3. $14 = 7 \\times 2 + 0$ (phép chia 3)\nSố dư bằng $0$, thuật toán dừng và trả về $\\gcd(287, 91) = 7$. Tổng cộng đã thực hiện $3$ phép chia. Đáp án đúng là C.",
    "source_image": "assets/exam_gallery/highres/De_03/Cau_024.webp"
  },
  {
    "id": "MAD101_DE03_025",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 3,
    "chapter_name": "Đề 03: MAD101_FA26_FE_521063 (50 câu)",
    "topic": "Induction & Recursion",
    "question": "Find the correct order of a proof by induction of the problem\n\"Prove that for all positive integers $n > 2$ we have $2^n > n+3$\".\n\n1. Therefore, for all positive integers $n > 2$ we have $2^n > n+3$.\n2. For $n = 3$ we have $2^3 = 8 > 3 + 3 = 6$.\n3. Indeed, we have $2^{k+1} = 2 \\cdot 2^k > 2(k+3)$ by the induction hypothesis. For $k > 2$ then $2(k+3) > k+4$. Then $2^{k+1} > k+4$.\n4. Assume the inequality is true for some $k > 2$. We will show that $2^{k+1} > k+4$.",
    "question_vn": "Tìm thứ tự đúng của bài chứng minh quy nạp (proof by induction) cho bài toán:\n\"Chứng minh rằng với mọi số nguyên dương $n > 2$ ta có $2^n > n+3$\".\n\n1. Do đó, với mọi số nguyên dương $n > 2$ ta có $2^n > n+3$.\n2. Với $n = 3$ ta có $2^3 = 8 > 3 + 3 = 6$.\n3. Thật vậy, ta có $2^{k+1} = 2 \\cdot 2^k > 2(k+3)$ theo giả thiết quy nạp. Vì $k > 2$ nên $2(k+3) > k+4$. Suy ra $2^{k+1} > k+4$.\n4. Giả sử bất đẳng thức đúng với một số $k > 2$ nào đó. Ta sẽ chứng minh $2^{k+1} > k+4$.",
    "options": {
      "A": "None of the other choices is correct",
      "B": "1, 3, 2, 4",
      "C": "4, 3, 2, 1",
      "D": "1, 2, 3, 4",
      "E": "2, 4, 3, 1"
    },
    "options_vn": {
      "A": "Không có lựa chọn nào khác đúng",
      "B": "1, 3, 2, 4",
      "C": "4, 3, 2, 1",
      "D": "1, 2, 3, 4",
      "E": "2, 4, 3, 1"
    },
    "correct": "E",
    "note": "Trình tự chuẩn của một bài chứng minh bằng quy nạp toán học:\n- Bước cơ sở (2): Kiểm tra với $n = 3$ ($2^3 = 8 > 6$).\n- Giả thiết quy nạp & mục tiêu bước quy nạp (4): Giả sử đúng với $k > 2$, cần chứng minh cho $k + 1$.\n- Chứng minh bước quy nạp (3): Biến đổi $2^{k+1} = 2 \\cdot 2^k > 2(k+3) > k+4$.\n- Kết luận (1): Suy ra mệnh đề đúng với mọi $n > 2$.\nThứ tự đúng là `2, 4, 3, 1`. Đáp án đúng là E.",
    "source_image": "assets/exam_gallery/highres/De_03/Cau_025.webp"
  },
  {
    "id": "MAD101_DE03_026",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 3,
    "chapter_name": "Đề 03: MAD101_FA26_FE_521063 (50 câu)",
    "topic": "Recurrence Relations",
    "question": "Suppose that $f$ is defined recursively by $f(1) = 2$, $f(2) = 3$ and\n$$f(n) = 3f(n-1) + f(n-2) \\text{ for } n \\ge 3.$$\nFind $f(6)$.",
    "question_vn": "Giả sử hàm $f$ được định nghĩa đệ quy (recursively) bởi $f(1) = 2$, $f(2) = 3$ và\n$$f(n) = 3f(n-1) + f(n-2) \\text{ với } n \\ge 3.$$\nTìm $f(6)$.",
    "options": {
      "A": "119",
      "B": "327",
      "C": "99",
      "D": "393",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "119",
      "B": "327",
      "C": "99",
      "D": "393",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "D",
    "note": "Tính lần lượt từng giá trị theo công thức truy hồi $f(n) = 3f(n-1) + f(n-2)$:\n- $f(1) = 2$, $f(2) = 3$\n- $f(3) = 3f(2) + f(1) = 3(3) + 2 = 11$\n- $f(4) = 3f(3) + f(2) = 3(11) + 3 = 36$\n- $f(5) = 3f(4) + f(3) = 3(36) + 11 = 119$\n- $f(6) = 3f(5) + f(4) = 3(119) + 36 = 357 + 36 = 393$.\nVậy đáp án đúng là **D**.",
    "source_image": "assets/exam_gallery/highres/De_03/Cau_026.webp"
  },
  {
    "id": "MAD101_DE03_027",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 3,
    "chapter_name": "Đề 03: MAD101_FA26_FE_521063 (50 câu)",
    "topic": "Recurrence Relations",
    "question": "Suppose that $f(n)$ is defined recursively by:\n$$f(0) = 3,$$\n$$f(n+1) = 2f(n) + 3, \\quad n = 0, 1, 2, \\dots$$\nFind $f(1), f(2), f(3)$.",
    "question_vn": "Giả sử hàm $f(n)$ được định nghĩa đệ quy (recursively) bởi:\n$$f(0) = 3,$$\n$$f(n+1) = 2f(n) + 3, \\quad n = 0, 1, 2, \\dots$$\nTìm $f(1), f(2), f(3)$.",
    "options": {
      "A": "9, 21, 45.",
      "B": "12, 21, 45.",
      "C": "18, 21, 45.",
      "D": "24, 45, 93."
    },
    "options_vn": {
      "A": "9, 21, 45.",
      "B": "12, 21, 45.",
      "C": "18, 21, 45.",
      "D": "24, 45, 93."
    },
    "correct": "A",
    "note": "Áp dụng công thức $f(n+1) = 2f(n) + 3$ với $f(0) = 3$:\n- $f(1) = 2f(0) + 3 = 2(3) + 3 = 9$\n- $f(2) = 2f(1) + 3 = 2(9) + 3 = 21$\n- $f(3) = 2f(2) + 3 = 2(21) + 3 = 45$.\nVậy bộ giá trị cần tìm là $9, 21, 45$, chọn **A**.",
    "source_image": "assets/exam_gallery/highres/De_03/Cau_027.webp"
  },
  {
    "id": "MAD101_DE03_028",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 3,
    "chapter_name": "Đề 03: MAD101_FA26_FE_521063 (50 câu)",
    "topic": "Algorithms & Complexity",
    "question": "How many comparisons are required to merge this pair of lists $[2, 3, 5, 6, 8, 21]$ and $[1, 4, 7]$?",
    "question_vn": "Cần bao nhiêu phép so sánh (comparisons) để trộn (merge) hai danh sách đã sắp xếp $[2, 3, 5, 6, 8, 21]$ và $[1, 4, 7]$?",
    "options": {
      "A": "5",
      "B": "6",
      "C": "7",
      "D": "8",
      "E": "None of the other choices"
    },
    "options_vn": {
      "A": "5",
      "B": "6",
      "C": "7",
      "D": "8",
      "E": "Không có lựa chọn nào khác"
    },
    "correct": "C",
    "note": "Mô phỏng từng bước thuật toán trộn (merge) hai danh sách đã sắp xếp:\n1. So sánh $2$ và $1 \\rightarrow$ chọn $1$ (1 phép so sánh)\n2. So sánh $2$ và $4 \\rightarrow$ chọn $2$ (2)\n3. So sánh $3$ và $4 \\rightarrow$ chọn $3$ (3)\n4. So sánh $5$ và $4 \\rightarrow$ chọn $4$ (4)\n5. So sánh $5$ và $7 \\rightarrow$ chọn $5$ (5)\n6. So sánh $6$ và $7 \\rightarrow$ chọn $6$ (6)\n7. So sánh $8$ và $7 \\rightarrow$ chọn $7$ (7)\nKhi đó danh sách thứ hai đã hết, phần còn lại $[8, 21]$ của danh sách thứ nhất được nối thẳng vào cuối mà không cần so sánh thêm.\nTổng cộng cần **7** phép so sánh. Chọn **C**.",
    "source_image": "assets/exam_gallery/highres/De_03/Cau_028.webp"
  },
  {
    "id": "MAD101_DE03_029",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 3,
    "chapter_name": "Đề 03: MAD101_FA26_FE_521063 (50 câu)",
    "topic": "Induction & Recursion",
    "question": "Find the output of the recursive algorithm if input $x = -2$ and $n = 2023$.\n\n```text\nprocedure product(n: positive integer, x: integer)\nif n = 1 then return x\nelse return x + product(n - 1, x)\n```",
    "question_vn": "Tìm đầu ra (output) của thuật toán đệ quy (recursive algorithm) sau nếu đầu vào là $x = -2$ và $n = 2023$.\n\n```text\nprocedure product(n: positive integer, x: integer)\nif n = 1 then return x\nelse return x + product(n - 1, x)\n```",
    "options": {
      "A": "5047",
      "B": "-4046",
      "C": "-7041",
      "D": "-5056"
    },
    "options_vn": {
      "A": "5047",
      "B": "-4046",
      "C": "-7041",
      "D": "-5056"
    },
    "correct": "B",
    "note": "Hàm đệ quy `product(n, x)` cộng giá trị $x$ với chính nó $n$ lần:\n$$\\text{product}(n, x) = \\underbrace{x + x + \\dots + x}_{n \\text{ lần}} = n \\cdot x$$\nVới $x = -2$ và $n = 2023$:\n$$\\text{product}(2023, -2) = 2023 \\times (-2) = -4046.$$\nChọn **B**.",
    "source_image": "assets/exam_gallery/highres/De_03/Cau_029.webp"
  },
  {
    "id": "MAD101_DE03_030",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 3,
    "chapter_name": "Đề 03: MAD101_FA26_FE_521063 (50 câu)",
    "topic": "Counting / Combinatorics & Probability",
    "question": "How many bit strings of length 10 either begin with three 0s or end with two 0s?",
    "question_vn": "Có bao nhiêu xâu nhị phân (bit strings) độ dài 10 hoặc bắt đầu bằng ba chữ số 0 hoặc kết thúc bằng hai chữ số 0?",
    "options": {
      "A": "384",
      "B": "352",
      "C": "192",
      "D": "186"
    },
    "options_vn": {
      "A": "384",
      "B": "352",
      "C": "192",
      "D": "186"
    },
    "correct": "B",
    "note": "Áp dụng nguyên lý bù trừ (Inclusion-Exclusion Principle):\n- Số xâu độ dài 10 bắt đầu bằng `000`: cố định 3 bit đầu, còn 7 bit tự do $\\Rightarrow |A| = 2^7 = 128$.\n- Số xâu độ dài 10 kết thúc bằng `00`: cố định 2 bit cuối, còn 8 bit tự do $\\Rightarrow |B| = 2^8 = 256$.\n- Số xâu vừa bắt đầu bằng `000` vừa kết thúc bằng `00`: cố định 5 bit, còn $10 - 5 = 5$ bit tự do $\\Rightarrow |A \\cap B| = 2^5 = 32$.\nTổng số xâu thỏa mãn là:\n$$|A \\cup B| = |A| + |B| - |A \\cap B| = 128 + 256 - 32 = 352.$$\nChọn **B**.",
    "source_image": "assets/exam_gallery/highres/De_03/Cau_030.webp"
  },
  {
    "id": "MAD101_DE03_031",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 3,
    "chapter_name": "Đề 03: MAD101_FA26_FE_521063 (50 câu)",
    "topic": "Counting / Combinatorics & Probability",
    "question": "How many strings of three decimal digits do not contain the same digit three times?",
    "question_vn": "Có bao nhiêu xâu gồm ba chữ số thập phân (decimal digits) không chứa cùng một chữ số lặp lại cả ba lần?",
    "options": {
      "A": "900",
      "B": "990",
      "C": "999",
      "D": "1000"
    },
    "options_vn": {
      "A": "900",
      "B": "990",
      "C": "999",
      "D": "1000"
    },
    "correct": "B",
    "note": "- Tổng số xâu gồm 3 chữ số thập phân (từ `000` đến `999`) là $10^3 = 1000$.\n- Số xâu có cả 3 chữ số giống nhau (`000`, `111`, ..., `999`) là $10$.\nDo đó, số xâu không chứa cùng một chữ số cả 3 lần là:\n$$1000 - 10 = 990.$$\nChọn **B**.",
    "source_image": "assets/exam_gallery/highres/De_03/Cau_031.webp"
  },
  {
    "id": "MAD101_DE03_032",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 3,
    "chapter_name": "Đề 03: MAD101_FA26_FE_521063 (50 câu)",
    "topic": "Recurrence Relations",
    "question": "A food shop offers 4 food items: Banh My (1 dollar), Banh Bao (1 dollar), Pho (2 dollars) and Bun Bo (3 dollars). Denote by $f_n$ the number of ways to spend $n$ dollars on these food items. Find $f_0, f_1$ and $f_2$.\n\n(i) $f_0 = 0, f_1 = 2, f_2 = 4$\n(ii) $f_0 = 0, f_1 = 2, f_2 = 3$\n(iii) $f_0 = 0, f_1 = 1, f_2 = 2$\n(iv) $f_0 = 0, f_1 = 2, f_2 = 1$",
    "question_vn": "Một cửa hàng đồ ăn bán 4 món: Bánh Mì (1 đô la), Bánh Bao (1 đô la), Phở (2 đô la) và Bún Bò (3 đô la). Ký hiệu $f_n$ là số cách chi tiêu $n$ đô la để mua các món ăn này. Tìm $f_0, f_1$ và $f_2$.\n\n(i) $f_0 = 0, f_1 = 2, f_2 = 4$\n(ii) $f_0 = 0, f_1 = 2, f_2 = 3$\n(iii) $f_0 = 0, f_1 = 1, f_2 = 2$\n(iv) $f_0 = 0, f_1 = 2, f_2 = 1$",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "correct": "A",
    "note": "Xét số cách mua các món ăn (không tính thứ tự chọn món):\n- Với $n = 0$: không mua được món nào $\\Rightarrow f_0 = 0$.\n- Với $n = 1$: có $2$ cách (1 Bánh Mì hoặc 1 Bánh Bao) $\\Rightarrow f_1 = 2$.\n- Với $n = 2$: có $4$ cách:\n  1. 2 Bánh Mì\n  2. 1 Bánh Mì + 1 Bánh Bao\n  3. 2 Bánh Bao\n  4. 1 Phở\n  $\\Rightarrow f_2 = 4$.\nVậy đáp án đúng là **(i)**, chọn **A**.",
    "source_image": "assets/exam_gallery/highres/De_03/Cau_032.webp"
  },
  {
    "id": "MAD101_DE03_033",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 3,
    "chapter_name": "Đề 03: MAD101_FA26_FE_521063 (50 câu)",
    "topic": "Algorithms & Complexity",
    "question": "Which of the following algorithms does NOT belong to the divide-and-conquer category?",
    "question_vn": "Thuật toán nào sau đây KHÔNG thuộc nhóm chia để trị (divide-and-conquer)?",
    "options": {
      "A": "Merge sort",
      "B": "Finding the maximum and minimum of a sequence",
      "C": "Binary search",
      "D": "Bubble sort"
    },
    "options_vn": {
      "A": "Sắp xếp trộn (Merge sort)",
      "B": "Tìm giá trị lớn nhất và nhỏ nhất của một dãy (Finding the maximum and minimum of a sequence)",
      "C": "Tìm kiếm nhị phân (Binary search)",
      "D": "Sắp xếp nổi bọt (Bubble sort)"
    },
    "correct": "D",
    "note": "- Merge sort, tìm min/max bằng cách chia đôi dãy, và Binary search đều là các thuật toán kinh điển áp dụng chiến lược chia để trị (divide-and-conquer).\n- **Bubble sort** (sắp xếp nổi bọt) là thuật toán lặp đơn giản dùng hai vòng lặp lồng nhau so sánh và đổi chỗ các phần tử kề nhau, không thuộc nhóm chia để trị.\nChọn **D**.",
    "source_image": "assets/exam_gallery/highres/De_03/Cau_033.webp"
  },
  {
    "id": "MAD101_DE03_034",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 3,
    "chapter_name": "Đề 03: MAD101_FA26_FE_521063 (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "Which of the following sequences can be the degree sequence of a simple undirected graph?\n\n(i) 3, 3, 3, 3, 3, 3\n(ii) 2, 3, 3, 5, 3, 6\n(iii) 0, 1, 1, 3, 4, 5",
    "question_vn": "Dãy nào sau đây có thể là dãy bậc (degree sequence) của một đơn đồ thị vô hướng (simple undirected graph)?\n\n(i) 3, 3, 3, 3, 3, 3\n(ii) 2, 3, 3, 5, 3, 6\n(iii) 0, 1, 1, 3, 4, 5",
    "options": {
      "A": "(ii)",
      "B": "(i) and (ii)",
      "C": "(iii)",
      "D": "(i)",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "(ii)",
      "B": "(i) và (ii)",
      "C": "(iii)",
      "D": "(i)",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "D",
    "note": "Trong một đơn đồ thị vô hướng có $n = 6$ đỉnh, bậc lớn nhất có thể của mỗi đỉnh là $n - 1 = 5$:\n- **(i) `3, 3, 3, 3, 3, 3`**: tổng bậc bằng $18$ (chẵn) và hoàn toàn dựng được đơn đồ thị 3-chính quy 6 đỉnh (ví dụ đồ thị hai phía đầy đủ $K_{3,3}$) $\\Rightarrow$ **hợp lệ**.\n- **(ii) `2, 3, 3, 5, 3, 6`**: có đỉnh bậc $6 > 5$, vô lý với đơn đồ thị 6 đỉnh $\\Rightarrow$ loại.\n- **(iii) `0, 1, 1, 3, 4, 5`**: đỉnh bậc $5$ phải nối với cả $5$ đỉnh còn lại, nên không thể tồn tại đỉnh cô lập bậc $0$ $\\Rightarrow$ loại.\nVậy chỉ có **(i)** hợp lệ, chọn **D**.",
    "source_image": "assets/exam_gallery/highres/De_03/Cau_034.webp"
  },
  {
    "id": "MAD101_DE03_035",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 3,
    "chapter_name": "Đề 03: MAD101_FA26_FE_521063 (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "Let $n > 3$, $n$ is odd. Which of the following graphs is bipartite?",
    "question_vn": "Cho $n > 3$ và $n$ là số lẻ. Đồ thị nào sau đây là đồ thị hai phía (bipartite)?",
    "options": {
      "A": "$Q_n$",
      "B": "$K_n$",
      "C": "$C_n$",
      "D": "$W_n$",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "$Q_n$",
      "B": "$K_n$",
      "C": "$C_n$",
      "D": "$W_n$",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "A",
    "note": "Một đồ thị là hai phía (bipartite) khi và chỉ khi nó không chứa chu trình có độ dài lẻ:\n- **$Q_n$** (đồ thị siêu lập phương - hypercube): luôn là đồ thị hai phía với mọi $n \\ge 1$ (có thể phân hoạch các xâu nhị phân độ dài $n$ thành 2 tập: tập có số bit 1 chẵn và tập có số bit 1 lẻ).\n- **$K_n$** ($n > 3$): chứa tam giác $K_3$ (chu trình độ dài 3 lẻ) nên không hai phía.\n- **$C_n$** ($n$ lẻ): chính là chu trình độ dài lẻ nên không hai phía.\n- **$W_n$** (đồ thị bánh xe): luôn chứa các tam giác từ tâm đến vành nên không hai phía.\nChọn **A**.",
    "source_image": "assets/exam_gallery/highres/De_03/Cau_035.webp"
  },
  {
    "id": "MAD101_DE03_036",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 3,
    "chapter_name": "Đề 03: MAD101_FA26_FE_521063 (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "Let $G$ be a simple graph with $n$ vertices and $A$ be the adjacency matrix of $G$. Choose the INCORRECT statement:",
    "question_vn": "Cho $G$ là một đơn đồ thị (simple graph) có $n$ đỉnh và $A$ là ma trận kề (adjacency matrix) của $G$. Chọn phát biểu SAI:",
    "options": {
      "A": "The entries of the matrix A are all natural numbers.",
      "B": "There is at least one entry of the matrix A that is equal to 1.",
      "C": "The entries on the main diagonal of the matrix A are all equal to 0.",
      "D": "The entries of the matrix A can only take the values 0 or 1."
    },
    "options_vn": {
      "A": "Các phần tử của ma trận A đều là các số tự nhiên.",
      "B": "Có ít nhất một phần tử của ma trận A bằng 1.",
      "C": "Các phần tử trên đường chéo chính của ma trận A đều bằng 0.",
      "D": "Các phần tử của ma trận A chỉ có thể nhận giá trị 0 hoặc 1."
    },
    "correct": "B",
    "note": "Với một đơn đồ thị $G$ có $n$ đỉnh:\n- Không có khuyên (loop) nên đường chéo chính của $A$ toàn số $0$ (C đúng).\n- Không có cạnh bội nên mỗi phần tử của $A$ chỉ nhận giá trị $0$ hoặc $1$, đều là số tự nhiên (A và D đúng).\n- Tuy nhiên, nếu $G$ là đồ thị rỗng (không có cạnh nào), toàn bộ ma trận $A$ đều là $0$ và không có phần tử nào bằng $1$. Do đó phát biểu **B** sai.\nChọn **B**.",
    "source_image": "assets/exam_gallery/highres/De_03/Cau_036.webp"
  },
  {
    "id": "MAD101_DE03_037",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 3,
    "chapter_name": "Đề 03: MAD101_FA26_FE_521063 (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "Are these two graphs isomorphic? If not, what is the reason?",
    "question_vn": "Hai đồ thị sau có đẳng cấu (isomorphic) với nhau không? Nếu không, lý do là gì?",
    "options": {
      "A": "No, they are not isomorphic because the graph on the right does not have a simple circuit of length 3",
      "B": "No, they are not isomorphic because they do not have the same number of vertices",
      "C": "No, they are not isomorphic because they do not have the same number of edges",
      "D": "Yes, they are isomorphic",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "Không, chúng không đẳng cấu vì đồ thị bên phải không có chu trình đơn độ dài 3",
      "B": "Không, chúng không đẳng cấu vì không có cùng số đỉnh",
      "C": "Không, chúng không đẳng cấu vì không có cùng số cạnh",
      "D": "Có, chúng đẳng cấu",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "A",
    "note": "Kiểm tra các bất biến của hai đồ thị (đều có $6$ đỉnh, $8$ cạnh và dãy bậc $(3, 3, 3, 3, 2, 2)$):\n- **Đồ thị bên trái**: có $2$ tam giác (chu trình đơn độ dài $3$) ở hai đầu trái và phải.\n- **Đồ thị bên phải**: hai cạnh đứng ở giữa được thay bằng hai cạnh chéo, tạo thành đồ thị hai phía (bipartite) — tương đương $K_{3,3}$ bỏ đi một cạnh — với hai tập đỉnh: {đỉnh trái, 2 đỉnh phải giữa} và {đỉnh phải, 2 đỉnh trái giữa}. Mọi cạnh chỉ nối giữa hai tập này nên đồ thị bên phải **không có bất kỳ chu trình độ dài lẻ nào**, tức không có chu trình đơn độ dài $3$.\nDo đó hai đồ thị **không đẳng cấu**, đáp án chính xác về mặt toán học là **A** (lưu ý: đáp án D in trên ảnh gốc là bị nhầm).",
    "source_image": "assets/exam_gallery/highres/De_03/Cau_037.webp",
    "image": "assets/mad101_fe_diagrams/MAD101_DE03_037.webp"
  },
  {
    "id": "MAD101_DE03_038",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 3,
    "chapter_name": "Đề 03: MAD101_FA26_FE_521063 (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "Find the strongly connected components of the given graph.",
    "question_vn": "Tìm các thành phần liên thông mạnh (strongly connected components) của đồ thị có hướng đã cho.",
    "options": {
      "A": "$\\{a, b, c, d, e\\}, \\{f, h\\}, \\{g\\}$",
      "B": "$\\{a, b, c, d, e, f\\}, \\{h\\}, \\{g\\}$",
      "C": "$\\{a, b, c, d, e, f, h\\}, \\{g\\}$",
      "D": "$\\{a, b, c, d, e, f, g, h\\}$"
    },
    "options_vn": {
      "A": "$\\{a, b, c, d, e\\}, \\{f, h\\}, \\{g\\}$",
      "B": "$\\{a, b, c, d, e, f\\}, \\{h\\}, \\{g\\}$",
      "C": "$\\{a, b, c, d, e, f, h\\}, \\{g\\}$",
      "D": "$\\{a, b, c, d, e, f, g, h\\}$"
    },
    "correct": "C",
    "note": "Theo dõi các cung có hướng trong đồ thị:\n- Tồn tại chu trình đi qua các đỉnh $\\{a, b, c, d, e, f, h\\}$: $a \\to f \\to e \\to d \\to c \\to b \\to a$, và $e \\to h \\to a$. Do đó cả 7 đỉnh $\\{a, b, c, d, e, f, h\\}$ đều đi tới nhau được theo cả hai chiều, tạo thành một thành phần liên thông mạnh.\n- Đỉnh $g$ chỉ có các cung đi vào ($h \\to g$, $c \\to g$, $f \\to g$) mà không có cung đi ra nào, nên $\\{g\\}$ là một thành phần liên thông mạnh riêng biệt.\nVậy các thành phần liên thông mạnh là $\\{a, b, c, d, e, f, h\\}$ và $\\{g\\}$. Chọn **C**.",
    "source_image": "assets/exam_gallery/highres/De_03/Cau_038.webp",
    "image": "assets/mad101_fe_diagrams/MAD101_DE03_038.webp"
  },
  {
    "id": "MAD101_DE03_039",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 3,
    "chapter_name": "Đề 03: MAD101_FA26_FE_521063 (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "How many vertices in the strongly connected component of maximal number of vertices in the given graph?",
    "question_vn": "Thành phần liên thông mạnh (strongly connected component) có số đỉnh lớn nhất trong đồ thị đã cho gồm bao nhiêu đỉnh?",
    "options": {
      "A": "4",
      "B": "5",
      "C": "2",
      "D": "3",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "4",
      "B": "5",
      "C": "2",
      "D": "3",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "A",
    "note": "Phân tích đồ thị có hướng gồm 6 đỉnh:\n- Đỉnh dưới cùng bên phải chỉ có các cung đi ra (tới đỉnh trên-phải, đỉnh giữa, đỉnh dưới-trái), không có cung đi vào $\\Rightarrow$ là một thành phần liên thông mạnh gồm 1 đỉnh.\n- Đỉnh dưới cùng bên trái chỉ có các cung đi vào, không có cung đi ra $\\Rightarrow$ là một thành phần liên thông mạnh gồm 1 đỉnh.\n- 4 đỉnh còn lại (trên-trái, trên-phải, giữa, và đỉnh ngoài cùng bên phải) tạo thành các chu trình liên thông hai chiều với nhau: trên-trái $\\to$ trên-phải $\\to$ giữa $\\to$ trên-trái, và giữa $\\to$ ngoài-cùng-phải $\\to$ trên-phải.\nDo đó thành phần liên thông mạnh lớn nhất có **4** đỉnh. Chọn **A**.",
    "source_image": "assets/exam_gallery/highres/De_03/Cau_039.webp",
    "image": "assets/mad101_fe_diagrams/MAD101_DE03_039.webp"
  },
  {
    "id": "MAD101_DE03_040",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 3,
    "chapter_name": "Đề 03: MAD101_FA26_FE_521063 (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "Given a simple graph $G$ with the adjacency matrix:\n$$\\begin{bmatrix} 0 & 1 & 0 & 0 & 1 \\\\ 1 & 0 & 1 & 0 & 1 \\\\ 0 & 1 & 0 & 1 & 0 \\\\ 0 & 0 & 1 & 0 & 1 \\\\ 1 & 1 & 0 & 1 & 0 \\end{bmatrix}$$\nChoose the correct statement.",
    "question_vn": "Cho một đơn đồ thị $G$ có ma trận kề (adjacency matrix) như sau:\n$$\\begin{bmatrix} 0 & 1 & 0 & 0 & 1 \\\\ 1 & 0 & 1 & 0 & 1 \\\\ 0 & 1 & 0 & 1 & 0 \\\\ 0 & 0 & 1 & 0 & 1 \\\\ 1 & 1 & 0 & 1 & 0 \\end{bmatrix}$$\nChọn phát biểu đúng.",
    "options": {
      "A": "None of the other choices is correct",
      "B": "G does not have Euler paths",
      "C": "G has Euler paths but no Euler circuits",
      "D": "G has Euler circuits"
    },
    "options_vn": {
      "A": "Không có lựa chọn nào khác đúng",
      "B": "G không có đường đi Euler",
      "C": "G có đường đi Euler nhưng không có chu trình Euler",
      "D": "G có chu trình Euler"
    },
    "correct": "C",
    "note": "Tính bậc của từng đỉnh bằng tổng các phần tử trên mỗi hàng của ma trận kề:\n- $\\deg(v_1) = 2$\n- $\\deg(v_2) = 3$ (bậc lẻ)\n- $\\deg(v_3) = 2$\n- $\\deg(v_4) = 2$\n- $\\deg(v_5) = 3$ (bậc lẻ)\nĐồ thị $G$ liên thông (có chu trình $v_1 - v_2 - v_3 - v_4 - v_5 - v_1$) và có đúng $2$ đỉnh bậc lẻ ($v_2, v_5$). Theo định lý Euler, $G$ có **đường đi Euler** (Euler path) nhưng **không có chu trình Euler** (Euler circuit). Chọn **C**.",
    "source_image": "assets/exam_gallery/highres/De_03/Cau_040.webp"
  },
  {
    "id": "MAD101_DE03_041",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 3,
    "chapter_name": "Đề 03: MAD101_FA26_FE_521063 (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "Which graph has NO Euler circuits?\n\n(i) $W_4$   (ii) $Q_4$   (iii) $C_4$   (iv) $K_5$",
    "question_vn": "Đồ thị nào KHÔNG có chu trình Euler (Euler circuits)?\n\n(i) $W_4$   (ii) $Q_4$   (iii) $C_4$   (iv) $K_5$",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "correct": "A",
    "note": "Một đồ thị vô hướng liên thông có chu trình Euler khi và chỉ khi mọi đỉnh đều có bậc chẵn:\n- **(i) $W_4$** (đồ thị bánh xe gồm 4 đỉnh trên vành và 1 đỉnh tâm): 4 đỉnh trên vành đều có bậc $3$ (lẻ) $\\Rightarrow$ **không có chu trình Euler**.\n- **(ii) $Q_4$**: mọi đỉnh đều có bậc $4$ (chẵn) $\\Rightarrow$ có chu trình Euler.\n- **(iii) $C_4$**: mọi đỉnh đều có bậc $2$ (chẵn) $\\Rightarrow$ có chu trình Euler.\n- **(iv) $K_5$**: mọi đỉnh đều có bậc $4$ (chẵn) $\\Rightarrow$ có chu trình Euler.\nVậy chọn **A**.",
    "source_image": "assets/exam_gallery/highres/De_03/Cau_041.webp"
  },
  {
    "id": "MAD101_DE03_042",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 3,
    "chapter_name": "Đề 03: MAD101_FA26_FE_521063 (50 câu)",
    "topic": "Graphs / Shortest Path (Dijkstra)",
    "question": "Find the first 3 vertices when using Dijkstra's algorithm to find the shortest path from A to Z.",
    "question_vn": "Tìm 3 đỉnh đầu tiên được chọn khi sử dụng thuật toán Dijkstra để tìm đường đi ngắn nhất từ A đến Z.",
    "options": {
      "A": "A-B-E",
      "B": "A-B-C",
      "C": "A-B-D",
      "D": "A-B-Z",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "A-B-E",
      "B": "A-B-C",
      "C": "A-B-D",
      "D": "A-B-Z",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "A",
    "note": "Chạy từng bước thuật toán Dijkstra xuất phát từ đỉnh $A$:\n1. **Bước 1**: Chọn đỉnh **$A$** với nhãn $d(A) = 0$. Cập nhật các đỉnh kề: $d(B) = 2$, $d(C) = 9$.\n2. **Bước 2**: Trong các đỉnh chưa xét $\\{B(2), C(9)\\}$, chọn đỉnh nhỏ nhất là **$B$** với $d(B) = 2$. Cập nhật các đỉnh kề của $B$:\n   - $d(D) = 2 + 7 = 9$\n   - $d(E) = 2 + 3 = 5$\n   - $d(C) = \\min(9, 2 + 8) = 9$.\n3. **Bước 3**: Trong các đỉnh chưa xét $\\{E(5), C(9), D(9)\\}$, chọn đỉnh nhỏ nhất là **$E$** với $d(E) = 5$.\nVậy 3 đỉnh đầu tiên được chọn lần lượt là **A-B-E**. Chọn **A**.",
    "source_image": "assets/exam_gallery/highres/De_03/Cau_042.webp",
    "image": "assets/mad101_fe_diagrams/MAD101_DE03_042.webp"
  },
  {
    "id": "MAD101_DE03_043",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 3,
    "chapter_name": "Đề 03: MAD101_FA26_FE_521063 (50 câu)",
    "topic": "Trees / MST (Prim, Kruskal) & Traversals",
    "question": "How many leaves in a full $m$-ary tree with $v$ vertices?",
    "question_vn": "Một cây $m$-phân đầy đủ (full $m$-ary tree) có $v$ đỉnh thì có bao nhiêu lá (leaves)?",
    "options": {
      "A": "$(m - 1)v + 1$",
      "B": "$(m - 1)v$",
      "C": "$mv + 1$",
      "D": "None of the other choices is correct",
      "E": "$[(m - 1)v + 1]/m$"
    },
    "options_vn": {
      "A": "$(m - 1)v + 1$",
      "B": "$(m - 1)v$",
      "C": "$mv + 1$",
      "D": "Không có lựa chọn nào khác đúng",
      "E": "$[(m - 1)v + 1]/m$"
    },
    "correct": "E",
    "note": "Trong một cây $m$-phân đầy đủ có $v$ đỉnh, $i$ đỉnh trong (internal vertices) và $l$ lá, ta có công thức:\n- $v = mi + 1 \\Rightarrow i = \\dfrac{v - 1}{m}$\n- $l = v - i = v - \\dfrac{v - 1}{m} = \\dfrac{mv - v + 1}{m} = \\dfrac{(m - 1)v + 1}{m}$.\nChọn **E**.",
    "source_image": "assets/exam_gallery/highres/De_03/Cau_043.webp"
  },
  {
    "id": "MAD101_DE03_044",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 3,
    "chapter_name": "Đề 03: MAD101_FA26_FE_521063 (50 câu)",
    "topic": "Trees / MST (Prim, Kruskal) & Traversals",
    "question": "Let $T$ be a full 3-ary tree such that every leaf is at level 4. How many vertices does $T$ have?",
    "question_vn": "Cho $T$ là một cây 3-phân đầy đủ (full 3-ary tree) sao cho mọi lá đều ở mức 4 (level 4). Cây $T$ có bao nhiêu đỉnh?",
    "options": {
      "A": "None of the other choices is correct",
      "B": "81",
      "C": "82",
      "D": "121",
      "E": "40"
    },
    "options_vn": {
      "A": "Không có lựa chọn nào khác đúng",
      "B": "81",
      "C": "82",
      "D": "121",
      "E": "40"
    },
    "correct": "D",
    "note": "Vì $T$ là cây 3-phân đầy đủ và mọi lá đều ở mức $4$ (cây cân bằng hoàn toàn chiều cao $h = 4$), số đỉnh ở mức $k$ ($0 \\le k \\le 4$) là $3^k$.\nTổng số đỉnh của cây $T$ là:\n$$1 + 3 + 3^2 + 3^3 + 3^4 = 1 + 3 + 9 + 27 + 81 = 121.$$\nChọn **D**.",
    "source_image": "assets/exam_gallery/highres/De_03/Cau_044.webp"
  },
  {
    "id": "MAD101_DE03_045",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 3,
    "chapter_name": "Đề 03: MAD101_FA26_FE_521063 (50 câu)",
    "topic": "Trees / Huffman & Prefix Codes",
    "question": "Which of these codes is prefix code?",
    "question_vn": "Bộ mã nào sau đây là mã tiền tố (prefix code)?",
    "options": {
      "A": "a: 101; b: 110; c: 10; d: 11",
      "B": "a: 101; b: 100; c: 10; d: 11",
      "C": "a: 101; b: 100; c: 110; d: 11",
      "D": "a: 101; b: 100; c: 00; d: 111"
    },
    "options_vn": {
      "A": "a: 101; b: 110; c: 10; d: 11",
      "B": "a: 101; b: 100; c: 10; d: 11",
      "C": "a: 101; b: 100; c: 110; d: 11",
      "D": "a: 101; b: 100; c: 00; d: 111"
    },
    "correct": "D",
    "note": "Một bộ mã là mã tiền tố (prefix code) nếu không có từ mã nào là tiền tố của một từ mã khác:\n- A loại vì `10` là tiền tố của `101` (và `11` là tiền tố của `110`).\n- B loại vì `10` là tiền tố của `101` và `100`.\n- C loại vì `11` là tiền tố của `110`.\n- **D**: `{101, 100, 00, 111}` không có từ mã nào là tiền tố của từ mã khác $\\Rightarrow$ là mã tiền tố.\nChọn **D**.",
    "source_image": "assets/exam_gallery/highres/De_03/Cau_045.webp"
  },
  {
    "id": "MAD101_DE03_046",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 3,
    "chapter_name": "Đề 03: MAD101_FA26_FE_521063 (50 câu)",
    "topic": "Trees / Huffman & Prefix Codes",
    "question": "Give the coding scheme\n\nA: 001, B: 1011, C: 11, D: 0000, E: 0100, F: 011, G: a01b01.\n\nFind $a$ and $b$ such that we have a prefix code.",
    "question_vn": "Cho sơ đồ mã hóa:\n\nA: 001, B: 1011, C: 11, D: 0000, E: 0100, F: 011, G: a01b01.\n\nTìm $a$ và $b$ để bộ mã trên là một mã tiền tố (prefix code).",
    "options": {
      "A": "a=1, b= 1",
      "B": "a=1, b= 0",
      "C": "a=0, b= 1",
      "D": "a=0, b= 0"
    },
    "options_vn": {
      "A": "a=1, b= 1",
      "B": "a=1, b= 0",
      "C": "a=0, b= 1",
      "D": "a=0, b= 0"
    },
    "correct": "B",
    "note": "Để bộ mã là mã tiền tố, từ mã của $G$ (`a01b01`) không được chứa các từ mã khác làm tiền tố và cũng không được là tiền tố của từ mã nào:\n- Nếu $a = 0$, $G$ bắt đầu bằng `001`, trùng với mã của $A$ (`001`) $\\Rightarrow$ loại. Vậy bắt buộc $a = 1$.\n- Khi $a = 1$, $G$ có dạng `101b01`:\n  - Nếu $b = 1$, $G$ bắt đầu bằng `1011`, trùng với mã của $B$ (`1011`) $\\Rightarrow$ loại.\n  - Nếu $b = 0$, $G$ là `101001`, không trùng tiền tố với bất kỳ từ mã nào khác.\nVậy $a = 1, b = 0$. Chọn **B**.",
    "source_image": "assets/exam_gallery/highres/De_03/Cau_046.webp"
  },
  {
    "id": "MAD101_DE03_047",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 3,
    "chapter_name": "Đề 03: MAD101_FA26_FE_521063 (50 câu)",
    "topic": "Trees / MST (Prim, Kruskal) & Traversals",
    "question": "Find the value of the prefix notation\n$$+ \\uparrow - \\; 3 \\; 1 \\; 2 \\; * \\; 3 \\; + \\; 1 \\; 5$$",
    "question_vn": "Tính giá trị của biểu thức tiền tố (prefix notation):\n$$+ \\uparrow - \\; 3 \\; 1 \\; 2 \\; * \\; 3 \\; + \\; 1 \\; 5$$",
    "options": {
      "A": "35",
      "B": "None of the other choices is correct",
      "C": "-9",
      "D": "22",
      "E": "20"
    },
    "options_vn": {
      "A": "35",
      "B": "Không có lựa chọn nào khác đúng",
      "C": "-9",
      "D": "22",
      "E": "20"
    },
    "correct": "D",
    "note": "Đánh giá biểu thức tiền tố từ phải sang trái (hoặc tách thành hai toán hạng con của phép `+` ngoài cùng):\n- Cụm con phải: `* 3 (+ 1 5)` $= 3 \\times (1 + 5) = 3 \\times 6 = 18$.\n- Cụm con trái: `↑ (- 3 1) 2` $= (3 - 1)^2 = 2^2 = 4$.\n- Phép cộng ngoài cùng: $4 + 18 = 22$.\nChọn **D**.",
    "source_image": "assets/exam_gallery/highres/De_03/Cau_047.webp"
  },
  {
    "id": "MAD101_DE03_048",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 3,
    "chapter_name": "Đề 03: MAD101_FA26_FE_521063 (50 câu)",
    "topic": "Trees / MST (Prim, Kruskal) & Traversals",
    "question": "Find the value of the postfix expression\n$$2 \\; 1 \\uparrow 3 \\; + \\; 4 \\; 5 \\; - \\; - \\; 6 \\; 7 \\; 8 \\; + \\; + \\; -$$",
    "question_vn": "Tính giá trị của biểu thức hậu tố (postfix expression):\n$$2 \\; 1 \\uparrow 3 \\; + \\; 4 \\; 5 \\; - \\; - \\; 6 \\; 7 \\; 8 \\; + \\; + \\; -$$",
    "options": {
      "A": "-15",
      "B": "-16",
      "C": "4",
      "D": "7",
      "E": "8"
    },
    "options_vn": {
      "A": "-15",
      "B": "-16",
      "C": "4",
      "D": "7",
      "E": "8"
    },
    "correct": "A",
    "note": "Tính biểu thức hậu tố từ trái sang phải bằng ngăn xếp (stack):\n- `2 1 ↑` $\\rightarrow 2^1 = 2$. Stack: `[2]`\n- `3 +` $\\rightarrow 2 + 3 = 5$. Stack: `[5]`\n- `4 5 -` $\\rightarrow 4 - 5 = -1$. Stack: `[5, -1]`\n- `-` $\\rightarrow 5 - (-1) = 6$. Stack: `[6]`\n- Đọc `6 7 8` $\\rightarrow$ Stack: `[6, 6, 7, 8]`\n- `+` $\\rightarrow 7 + 8 = 15$. Stack: `[6, 6, 15]`\n- `+` $\\rightarrow 6 + 15 = 21$. Stack: `[6, 21]`\n- `-` $\\rightarrow 6 - 21 = -15$.\nVậy giá trị biểu thức là $-15$. Chọn **A**.",
    "source_image": "assets/exam_gallery/highres/De_03/Cau_048.webp"
  },
  {
    "id": "MAD101_DE03_049",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 3,
    "chapter_name": "Đề 03: MAD101_FA26_FE_521063 (50 câu)",
    "topic": "Trees / MST (Prim, Kruskal) & Traversals",
    "question": "How many spanning trees does the following graph have?",
    "question_vn": "Đồ thị sau có bao nhiêu cây khung (spanning trees)?",
    "options": {
      "A": "12",
      "B": "14",
      "C": "16",
      "D": "18",
      "E": "20"
    },
    "options_vn": {
      "A": "12",
      "B": "14",
      "C": "16",
      "D": "18",
      "E": "20"
    },
    "correct": "C",
    "note": "Đồ thị gồm hai chu trình độ dài $4$ là $(a-b-d-c-a)$ và $(f-g-h-e-f)$ nối với nhau bởi cầu $(d, e)$:\n- Cầu $(d, e)$ bắt buộc phải giữ lại để cây khung liên thông.\n- Để phá chu trình bên trái, ta bỏ đúng $1$ trong $4$ cạnh của nó ($4$ cách).\n- Để phá chu trình bên phải, ta bỏ đúng $1$ trong $4$ cạnh của nó ($4$ cách).\nTheo quy tắc nhân, tổng số cây khung là $4 \\times 4 = 16$. Chọn **C**.",
    "source_image": "assets/exam_gallery/highres/De_03/Cau_049.webp",
    "image": "assets/mad101_fe_diagrams/MAD101_DE03_049.webp"
  },
  {
    "id": "MAD101_DE03_050",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 3,
    "chapter_name": "Đề 03: MAD101_FA26_FE_521063 (50 câu)",
    "topic": "Trees / MST (Prim, Kruskal) & Traversals",
    "question": "The roads represented by this graph are all unpaved. The lengths of the roads between pairs of towns are represented by edge weights. Which roads should be paved so that there is a path of paved roads between each pair of towns so that a minimum road length is paved?",
    "question_vn": "Các con đường được biểu diễn bởi đồ thị này đều chưa được lát mặt đường. Độ dài các con đường giữa các cặp thị trấn được biểu diễn bằng trọng số cạnh. Cần lát những con đường nào để có đường đi lát mặt đường giữa mọi cặp thị trấn sao cho tổng độ dài đường cần lát là nhỏ nhất?",
    "options": {
      "A": "(Silver Pea, Goldfield), (Dyer, Silver Pea), (Manhattan, Tonopah), (Goldfield, Tonopah), (Silver Pea ,Tonopah)",
      "B": "(Silver Pea, Goldfield), (Dyer, Silver Pea), (Manhattan, Tonopah), (Goldfield, Tonopah), (Tonopah, Warm Springs)",
      "C": "(Silver Pea, Goldfield), (Silver Pea ,Tonopah), (Manhattan, Tonopah), (Goldfield, Tonopah), (Tonopah, Warm Springs)",
      "D": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "(Silver Pea, Goldfield), (Dyer, Silver Pea), (Manhattan, Tonopah), (Goldfield, Tonopah), (Silver Pea ,Tonopah)",
      "B": "(Silver Pea, Goldfield), (Dyer, Silver Pea), (Manhattan, Tonopah), (Goldfield, Tonopah), (Tonopah, Warm Springs)",
      "C": "(Silver Pea, Goldfield), (Silver Pea ,Tonopah), (Manhattan, Tonopah), (Goldfield, Tonopah), (Tonopah, Warm Springs)",
      "D": "Không có lựa chọn nào khác đúng"
    },
    "correct": "B",
    "note": "Đây là bài toán tìm cây khung nhỏ nhất (Minimum Spanning Tree) cho $6$ thị trấn. Áp dụng thuật toán Kruskal (chọn cạnh từ nhỏ đến lớn sao cho không tạo chu trình):\n1. `(Silver Pea, Goldfield)` — trọng số $20$\n2. `(Dyer, Silver Pea)` — trọng số $25$\n3. `(Manhattan, Tonopah)` — trọng số $25$\n4. `(Goldfield, Tonopah)` — trọng số $35$\n5. Bỏ `(Silver Pea, Tonopah)` ($40$) vì tạo chu trình `Silver Pea - Goldfield - Tonopah`\n6. `(Tonopah, Warm Springs)` — trọng số $55$\nĐủ $6 - 1 = 5$ cạnh với tổng độ dài nhỏ nhất $= 20 + 25 + 25 + 35 + 55 = 160$.\nChọn **B**.",
    "source_image": "assets/exam_gallery/highres/De_03/Cau_050.webp",
    "image": "assets/mad101_fe_diagrams/MAD101_DE03_050.webp"
  },
  {
    "id": "MAD101_DE04_001",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 4,
    "chapter_name": "Đề 04: MAD101_FA26_RE_864043 (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Find the value of the expression\n$$(101101 \\lor 110001) \\oplus 001101$$",
    "question_vn": "Tìm giá trị của biểu thức bit (bit string expression)\n$$(101101 \\lor 110001) \\oplus 001101$$",
    "options": {
      "A": "101100",
      "B": "110000",
      "C": "001101",
      "D": "111101",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "101100",
      "B": "110000",
      "C": "001101",
      "D": "111101",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "B",
    "note": "Ta thực hiện phép toán theo từng bit (bitwise):\n1. Phép OR ($\\lor$): $101101 \\lor 110001 = 111101$.\n2. Phép XOR ($\\oplus$): $111101 \\oplus 001101 = 110000$ (vì $1 \\oplus 0 = 1$, $1 \\oplus 1 = 0$, $0 \\oplus 0 = 0$).\nVậy đáp án đúng là **B**.",
    "source_image": "assets/exam_gallery/highres/De_04/Cau_001.webp"
  },
  {
    "id": "MAD101_DE04_002",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 4,
    "chapter_name": "Đề 04: MAD101_FA26_RE_864043 (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Which proposition is False?",
    "question_vn": "Mệnh đề (proposition) nào sau đây là Sai (False)?",
    "options": {
      "A": "$2 + 2 = 4$ if and only if $1 + 1 = 2$",
      "B": "If $1 + 1 = 3$ then space aliens exist",
      "C": "If $1 + 1 = 2$ then $2 + 2 = 3$",
      "D": "If $1 < 0$ then $3 = 4$"
    },
    "options_vn": {
      "A": "$2 + 2 = 4$ khi và chỉ khi $1 + 1 = 2$",
      "B": "Nếu $1 + 1 = 3$ thì người ngoài hành tinh tồn tại",
      "C": "Nếu $1 + 1 = 2$ thì $2 + 2 = 3$",
      "D": "Nếu $1 < 0$ thì $3 = 4$"
    },
    "correct": "C",
    "note": "Kiểm tra giá trị chân lý của từng mệnh đề:\n- **A**: $T \\leftrightarrow T$ cho kết quả Đúng ($T$).\n- **B**: Giả thiết $1+1=3$ là Sai ($F$), nên phép kéo theo $F \\to q$ luôn Đúng ($T$).\n- **C**: Giả thiết $1+1=2$ là Đúng ($T$) và kết luận $2+2=3$ là Sai ($F$), nên $T \\to F$ cho kết quả Sai ($F$).\n- **D**: Giả thiết $1<0$ là Sai ($F$), nên $F \\to F$ cho kết quả Đúng ($T$).\nVậy đáp án đúng là **C**.",
    "source_image": "assets/exam_gallery/highres/De_04/Cau_002.webp"
  },
  {
    "id": "MAD101_DE04_003",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 4,
    "chapter_name": "Đề 04: MAD101_FA26_RE_864043 (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Which propositions are tautology?\n(i) $\\neg(p \\to q) \\oplus p$\n(ii) $\\neg(p \\to q) \\to p$",
    "question_vn": "Những mệnh đề nào sau đây là hằng đúng (tautology)?\n(i) $\\neg(p \\to q) \\oplus p$\n(ii) $\\neg(p \\to q) \\to p$",
    "options": {
      "A": "(ii)",
      "B": "(i)",
      "C": "(i) and (ii)",
      "D": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "(ii)",
      "B": "(i)",
      "C": "(i) và (ii)",
      "D": "Không có lựa chọn nào khác đúng"
    },
    "correct": "A",
    "note": "Ta có tương đương logic $\\neg(p \\to q) \\equiv p \\land \\neg q$.\n- Xét **(i)**: $(p \\land \\neg q) \\oplus p$. Khi $p = T, q = F$, ta có $(T \\land T) \\oplus T = T \\oplus T = F$. Do đó (i) không phải hằng đúng.\n- Xét **(ii)**: $(p \\land \\neg q) \\to p$. Nếu $p \\land \\neg q$ đúng thì chắc chắn $p$ phải đúng, nên phép kéo theo này luôn nhận giá trị Đúng ($T$) với mọi $p, q$.\nVậy chỉ có **(ii)** là hằng đúng. Đáp án đúng là **A**.",
    "source_image": "assets/exam_gallery/highres/De_04/Cau_003.webp"
  },
  {
    "id": "MAD101_DE04_004",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 4,
    "chapter_name": "Đề 04: MAD101_FA26_RE_864043 (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Let $C(x)$ be \"$x$ is a student\", $D(x)$ be \"$x$ studies Discrete Mathematics\", where the domain of $x$ consists of all people. Translate the sentence into a logical expression:\n\n\"There is a student who studies Discrete Mathematics\"\n\n(i) $\\forall x (C(x) \\to D(x))$\n(ii) $\\forall x (C(x) \\land D(x))$\n(iii) $\\exists x (C(x) \\to D(x))$\n(iv) $\\exists x (C(x) \\land D(x))$",
    "question_vn": "Cho $C(x)$ là \"$x$ là sinh viên\", $D(x)$ là \"$x$ học môn Toán rời rạc\", với miền giá trị (domain) của $x$ là tất cả mọi người. Hãy dịch câu sau sang biểu thức logic (logical expression):\n\n\"Có một sinh viên học môn Toán rời rạc\"\n\n(i) $\\forall x (C(x) \\to D(x))$\n(ii) $\\forall x (C(x) \\land D(x))$\n(iii) $\\exists x (C(x) \\to D(x))$\n(iv) $\\exists x (C(x) \\land D(x))$",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "correct": "D",
    "note": "Câu \"Có một sinh viên học Toán rời rạc\" có nghĩa là tồn tại ít nhất một người $x$ sao cho $x$ vừa là sinh viên ($C(x)$) vừa học Toán rời rạc ($D(x)$). Với lượng từ tồn tại $\\exists x$, ta dùng phép hội ($\\land$): $\\exists x (C(x) \\land D(x))$.\n(Lưu ý: $\\exists x(C(x) \\to D(x))$ sẽ đúng cả khi chỉ cần tồn tại một người không phải sinh viên, nên không chính xác).\nVậy đáp án đúng là **D**.",
    "source_image": "assets/exam_gallery/highres/De_04/Cau_004.webp"
  },
  {
    "id": "MAD101_DE04_005",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 4,
    "chapter_name": "Đề 04: MAD101_FA26_RE_864043 (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Let $P(x)$ be a propositional function on $\\{1, 2, 3\\}$. Find a proposition that is logically equivalent to $\\forall x \\neg P(x)$.\n\n(i) $P(1) \\land P(2) \\land P(3)$\n(ii) $\\neg P(1) \\land \\neg P(2) \\land \\neg P(3)$\n(iii) $P(1) \\lor P(2) \\lor P(3)$\n(iv) $\\neg P(1) \\lor \\neg P(2) \\lor \\neg P(3)$",
    "question_vn": "Cho $P(x)$ là hàm mệnh đề (propositional function) trên tập $\\{1, 2, 3\\}$. Tìm mệnh đề tương đương logic với $\\forall x \\neg P(x)$.\n\n(i) $P(1) \\land P(2) \\land P(3)$\n(ii) $\\neg P(1) \\land \\neg P(2) \\land \\neg P(3)$\n(iii) $P(1) \\lor P(2) \\lor P(3)$\n(iv) $\\neg P(1) \\lor \\neg P(2) \\lor \\neg P(3)$",
    "options": {
      "A": "(i)",
      "B": "(iii)",
      "C": "(ii)",
      "D": "(iv)",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(iii)",
      "C": "(ii)",
      "D": "(iv)",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "C",
    "note": "Trên miền hữu hạn $D = \\{1, 2, 3\\}$, lượng từ với mọi $\\forall x Q(x)$ tương đương với phép hội của $Q(x)$ trên toàn miền: $Q(1) \\land Q(2) \\land Q(3)$.\nÁp dụng với $Q(x) = \\neg P(x)$, ta được: $\\neg P(1) \\land \\neg P(2) \\land \\neg P(3)$, tức là **(ii)**.\nVậy đáp án đúng là **C**.",
    "source_image": "assets/exam_gallery/highres/De_04/Cau_005.webp"
  },
  {
    "id": "MAD101_DE04_006",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 4,
    "chapter_name": "Đề 04: MAD101_FA26_RE_864043 (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Let $F(x, y)$ be the statement \"$x$ can fool $y$\" where the domain consists of all people in the world. Translate the sentence into a logical expression:\n\n\"There is exactly one person whom everybody can fool.\"\n\n(i) $\\exists y \\forall x F(x, y)$\n(ii) $\\forall y \\exists x F(x, y)$\n(iii) $\\exists y (\\forall x F(x, y) \\land \\forall z (\\forall x F(x, z) \\to y = z))$\n(iv) $\\exists y (\\forall x F(x, y) \\land \\exists z (\\forall x F(x, z) \\to y = z))$",
    "question_vn": "Cho $F(x, y)$ là phát biểu \"$x$ có thể đánh lừa $y$\" với miền giá trị gồm tất cả mọi người trên thế giới. Dịch câu sau sang biểu thức logic:\n\n\"Có duy nhất một người mà mọi người đều có thể đánh lừa.\"\n\n(i) $\\exists y \\forall x F(x, y)$\n(ii) $\\forall y \\exists x F(x, y)$\n(iii) $\\exists y (\\forall x F(x, y) \\land \\forall z (\\forall x F(x, z) \\to y = z))$\n(iv) $\\exists y (\\forall x F(x, y) \\land \\exists z (\\forall x F(x, z) \\to y = z))$",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "None of the other choices is correct",
      "E": "(iv)"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "Không có lựa chọn nào khác đúng",
      "E": "(iv)"
    },
    "correct": "C",
    "note": "Gọi $P(y) \\equiv \\forall x F(x, y)$ là \"mọi người đều có thể đánh lừa $y$\".\nĐể diễn đạt \"tồn tại duy nhất $y$ thỏa mãn $P(y)$\" (uniqueness quantifier $\\exists! y P(y)$), công thức chuẩn là:\n$$\\exists y (P(y) \\land \\forall z (P(z) \\to y = z))$$\nThay $P(y)$ và $P(z)$ vào, ta thu được biểu thức **(iii)**:\n$$\\exists y (\\forall x F(x, y) \\land \\forall z (\\forall x F(x, z) \\to y = z))$$\nVậy đáp án đúng là **C**.",
    "source_image": "assets/exam_gallery/highres/De_04/Cau_006.webp"
  },
  {
    "id": "MAD101_DE04_007",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 4,
    "chapter_name": "Đề 04: MAD101_FA26_RE_864043 (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Let $Q(x, y) = \\text{\"x + y = 0\"}$ on the set of integers. Which proposition is TRUE?\n\n(i) $\\exists x \\forall y Q(x, y)$\n(ii) $\\forall x \\exists y Q(x, y)$\n(iii) $\\forall x \\forall y Q(x, y)$\n(iv) $\\exists y \\forall x Q(x, y)$",
    "question_vn": "Cho $Q(x, y) = \\text{\"x + y = 0\"}$ trên tập hợp các số nguyên ($\\mathbb{Z}$). Mệnh đề nào sau đây là ĐÚNG (TRUE)?\n\n(i) $\\exists x \\forall y Q(x, y)$\n(ii) $\\forall x \\exists y Q(x, y)$\n(iii) $\\forall x \\forall y Q(x, y)$\n(iv) $\\exists y \\forall x Q(x, y)$",
    "options": {
      "A": "(iv)",
      "B": "None of the other choices is correct",
      "C": "(i)",
      "D": "(iii)",
      "E": "(ii)"
    },
    "options_vn": {
      "A": "(iv)",
      "B": "Không có lựa chọn nào khác đúng",
      "C": "(i)",
      "D": "(iii)",
      "E": "(ii)"
    },
    "correct": "E",
    "note": "Xét từng mệnh đề trên tập số nguyên $\\mathbb{Z}$:\n- **(i)** và **(iv)**: Không tồn tại một số nguyên cố định nào mà cộng với mọi số nguyên khác đều bằng $0$ $\\Rightarrow$ Sai.\n- **(ii)** $\\forall x \\exists y (x + y = 0)$: Với mọi số nguyên $x$, luôn tồn tại số đối $y = -x \\in \\mathbb{Z}$ sao cho $x + y = 0$ $\\Rightarrow$ Đúng.\n- **(iii)** $\\forall x \\forall y (x + y = 0)$: Ví dụ $1 + 1 = 2 \\neq 0$ $\\Rightarrow$ Sai.\nVậy đáp án đúng là **E**.",
    "source_image": "assets/exam_gallery/highres/De_04/Cau_007.webp"
  },
  {
    "id": "MAD101_DE04_008",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 4,
    "chapter_name": "Đề 04: MAD101_FA26_RE_864043 (50 câu)",
    "topic": "Proofs & Rules of Inference",
    "question": "Given the premises:\n\"Lisa is a mathematics and computer science major\",\n\"Every computer science major has a computer\",\n\"Some mathematics majors speak French very well\"\n\nWhich conclusion can be implied?",
    "question_vn": "Cho các tiền đề (premises):\n\"Lisa là sinh viên ngành Toán học và Khoa học máy tính\",\n\"Mọi sinh viên ngành Khoa học máy tính đều có máy tính\",\n\"Một số sinh viên ngành Toán học nói tiếng Pháp rất giỏi\"\n\nKết luận nào sau đây có thể suy ra được?",
    "options": {
      "A": "Lisa has a computer",
      "B": "Lisa has a computer and speaks French very well",
      "C": "Lisa cannot speak French",
      "D": "Lisa has not a computer but speaks French very well"
    },
    "options_vn": {
      "A": "Lisa có một chiếc máy tính",
      "B": "Lisa có máy tính và nói tiếng Pháp rất giỏi",
      "C": "Lisa không thể nói tiếng Pháp",
      "D": "Lisa không có máy tính nhưng nói tiếng Pháp rất giỏi"
    },
    "correct": "A",
    "note": "Áp dụng quy tắc suy diễn (rules of inference):\n- Từ \"Lisa là sinh viên ngành Toán và Khoa học máy tính\", theo quy tắc rút gọn (Simplification), suy ra \"Lisa là sinh viên ngành Khoa học máy tính\".\n- Kết hợp với \"Mọi sinh viên ngành Khoa học máy tính đều có máy tính\", theo quy tắc cụ thể hóa phổ dụng (Universal Instantiation) và Modus Ponens, suy ra **\"Lisa có máy tính\"**.\n- Tiền đề thứ 3 chỉ nói \"Một số sinh viên Toán nói tiếng Pháp giỏi\", không đủ cơ sở suy ra Lisa nói tiếng Pháp giỏi (hoặc không biết nói).\nVậy đáp án đúng là **A**.",
    "source_image": "assets/exam_gallery/highres/De_04/Cau_008.webp"
  },
  {
    "id": "MAD101_DE04_009",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 4,
    "chapter_name": "Đề 04: MAD101_FA26_RE_864043 (50 câu)",
    "topic": "Sets, Functions & Sequences / Matrices",
    "question": "Let $A = \\{1, 2, a\\}$. Find the power set of $A$.",
    "question_vn": "Cho tập hợp $A = \\{1, 2, a\\}$. Tìm tập lũy thừa (power set) của $A$.",
    "options": {
      "A": "$\\{\\{1\\}, \\{2\\}, \\{a\\}, \\{1, 2\\}, \\{1, a\\}, \\{2, a\\}, \\{1, 2, a\\}\\}$",
      "B": "$\\{\\{1, 2, a\\}\\}$",
      "C": "$\\{\\emptyset, \\{1\\}, \\{2\\}, \\{a\\}, \\{1, 2\\}, \\{1, a\\}, \\{2, a\\}, \\{1, 2, a\\}\\}$",
      "D": "$\\{\\emptyset, \\{1\\}, \\{2\\}, \\{a\\}\\}$"
    },
    "options_vn": {
      "A": "$\\{\\{1\\}, \\{2\\}, \\{a\\}, \\{1, 2\\}, \\{1, a\\}, \\{2, a\\}, \\{1, 2, a\\}\\}$",
      "B": "$\\{\\{1, 2, a\\}\\}$",
      "C": "$\\{\\emptyset, \\{1\\}, \\{2\\}, \\{a\\}, \\{1, 2\\}, \\{1, a\\}, \\{2, a\\}, \\{1, 2, a\\}\\}$",
      "D": "$\\{\\emptyset, \\{1\\}, \\{2\\}, \\{a\\}\\}$"
    },
    "correct": "C",
    "note": "Tập lũy thừa $\\mathcal{P}(A)$ là tập hợp tất cả các tập con của $A$ (bao gồm cả tập rỗng $\\emptyset$ và chính tập $A$).\nVì $|A| = 3$, số phần tử của $\\mathcal{P}(A)$ là $2^3 = 8$:\n$$\\mathcal{P}(A) = \\{\\emptyset, \\{1\\}, \\{2\\}, \\{a\\}, \\{1, 2\\}, \\{1, a\\}, \\{2, a\\}, \\{1, 2, a\\}\\}$$\nVậy đáp án đúng là **C**.",
    "source_image": "assets/exam_gallery/highres/De_04/Cau_009.webp"
  },
  {
    "id": "MAD101_DE04_010",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 4,
    "chapter_name": "Đề 04: MAD101_FA26_RE_864043 (50 câu)",
    "topic": "Sets, Functions & Sequences / Matrices",
    "question": "Let $U = \\{0, 1, 2, 3, 4, 5, 6, 7, 8, 9\\}$. Find the subset of $U$ whose bit string representation is `1010101010`.",
    "question_vn": "Cho tập vũ trụ $U = \\{0, 1, 2, 3, 4, 5, 6, 7, 8, 9\\}$. Tìm tập con của $U$ có biểu diễn bằng chuỗi bit (bit string representation) là `1010101010`.",
    "options": {
      "A": "$\\{1, 2, 3, 5, 7\\}$",
      "B": "$\\{0, 2, 4, 6, 8\\}$",
      "C": "$\\{0, 1, 3, 5, 7\\}$",
      "D": "$\\{0, 1, 2, 5, 9\\}$"
    },
    "options_vn": {
      "A": "$\\{1, 2, 3, 5, 7\\}$",
      "B": "$\\{0, 2, 4, 6, 8\\}$",
      "C": "$\\{0, 1, 3, 5, 7\\}$",
      "D": "$\\{0, 1, 2, 5, 9\\}$"
    },
    "correct": "B",
    "note": "Trong biểu diễn chuỗi bit của tập con của $U = \\{0, 1, 2, 3, 4, 5, 6, 7, 8, 9\\}$ (sắp theo thứ tự tăng dần), bit thứ $i$ bằng $1$ nếu phần tử ở vị trí tương ứng thuộc tập con, và bằng $0$ nếu không thuộc.\nĐối chiếu chuỗi `1 0 1 0 1 0 1 0 1 0` với các phần tử $0, 1, 2, 3, 4, 5, 6, 7, 8, 9$, các vị trí có bit $1$ là $\\{0, 2, 4, 6, 8\\}$.\nVậy đáp án đúng là **B**.",
    "source_image": "assets/exam_gallery/highres/De_04/Cau_010.webp"
  },
  {
    "id": "MAD101_DE04_011",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 4,
    "chapter_name": "Đề 04: MAD101_FA26_RE_864043 (50 câu)",
    "topic": "Counting / Combinatorics & Probability",
    "question": "In a survey of 1250 people, 650 used Spotify to listen to music and 450 used iTunes to listen to music; of these, 150 used both. How many people used either Spotify or iTunes?",
    "question_vn": "Trong một cuộc khảo sát 1250 người, có 650 người dùng Spotify để nghe nhạc và 450 người dùng iTunes để nghe nhạc; trong số đó có 150 người dùng cả hai. Có bao nhiêu người dùng Spotify hoặc iTunes?",
    "options": {
      "A": "1100",
      "B": "850",
      "C": "1200",
      "D": "950",
      "E": "1050",
      "F": "900"
    },
    "options_vn": {
      "A": "1100",
      "B": "850",
      "C": "1200",
      "D": "950",
      "E": "1050",
      "F": "900"
    },
    "correct": "D",
    "note": "Áp dụng nguyên lý bù trừ (Principle of Inclusion-Exclusion) cho 2 tập hợp $S$ (Spotify) và $I$ (iTunes):\n$$|S \\cup I| = |S| + |I| - |S \\cap I| = 650 + 450 - 150 = 950$$\nVậy đáp án đúng là **D**.",
    "source_image": "assets/exam_gallery/highres/De_04/Cau_011.webp"
  },
  {
    "id": "MAD101_DE04_012",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 4,
    "chapter_name": "Đề 04: MAD101_FA26_RE_864043 (50 câu)",
    "topic": "Sets, Functions & Sequences / Matrices",
    "question": "What is the value of $\\left\\lceil \\left\\lfloor \\frac{1}{3} \\right\\rfloor + \\left\\lceil \\frac{1}{2} \\right\\rceil + \\frac{1}{2} \\right\\rceil$?",
    "question_vn": "Giá trị của biểu thức $\\left\\lceil \\left\\lfloor \\frac{1}{3} \\right\\rfloor + \\left\\lceil \\frac{1}{2} \\right\\rceil + \\frac{1}{2} \\right\\rceil$ là bao nhiêu?",
    "options": {
      "A": "2",
      "B": "1",
      "C": "0",
      "D": "3",
      "E": "None of the above"
    },
    "options_vn": {
      "A": "2",
      "B": "1",
      "C": "0",
      "D": "3",
      "E": "Không có đáp án nào ở trên"
    },
    "correct": "A",
    "note": "Tính từng phần của hàm sàn (floor) và hàm trần (ceiling):\n- $\\left\\lfloor \\frac{1}{3} \\right\\rfloor = 0$\n- $\\left\\lceil \\frac{1}{2} \\right\\rceil = 1$\nThay vào biểu thức:\n$$\\left\\lceil 0 + 1 + \\frac{1}{2} \\right\\rceil = \\lceil 1.5 \\rceil = 2$$\nVậy đáp án đúng là **A**.",
    "source_image": "assets/exam_gallery/highres/De_04/Cau_012.webp"
  },
  {
    "id": "MAD101_DE04_013",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 4,
    "chapter_name": "Đề 04: MAD101_FA26_RE_864043 (50 câu)",
    "topic": "Sets, Functions & Sequences / Matrices",
    "question": "Let $f, g: \\mathbb{R} \\to \\mathbb{R}$ be two functions given by\n$$f(x) = x^2 + 1 \\quad \\text{and} \\quad g(x) = x + 1.$$\nWhich functions are bijection?",
    "question_vn": "Cho hai hàm số $f, g: \\mathbb{R} \\to \\mathbb{R}$ xác định bởi\n$$f(x) = x^2 + 1 \\quad \\text{và} \\quad g(x) = x + 1.$$\nHàm nào là song ánh (bijection)?",
    "options": {
      "A": "Only f",
      "B": "Only g",
      "C": "Both f and g",
      "D": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "Chỉ f",
      "B": "Chỉ g",
      "C": "Cả f và g",
      "D": "Không có lựa chọn nào khác đúng"
    },
    "correct": "B",
    "note": "- Hàm $f(x) = x^2 + 1$ không phải đơn ánh (vì $f(1) = f(-1) = 2$) và cũng không phải toàn ánh (vì $f(x) \\ge 1$, không có $x \\in \\mathbb{R}$ nào để $f(x) = 0$), nên $f$ không là song ánh.\n- Hàm $g(x) = x + 1$ là hàm bậc nhất trên $\\mathbb{R}$, vừa là đơn ánh vừa là toàn ánh (với mọi $y \\in \\mathbb{R}$ đều tồn tại duy nhất $x = y - 1$ sao cho $g(x) = y$), nên $g$ là song ánh.\nVậy đáp án đúng là **B**.",
    "source_image": "assets/exam_gallery/highres/De_04/Cau_013.webp"
  },
  {
    "id": "MAD101_DE04_014",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 4,
    "chapter_name": "Đề 04: MAD101_FA26_RE_864043 (50 câu)",
    "topic": "Sets, Functions & Sequences / Matrices",
    "question": "Compute the double sum\n$$\\sum_{i=0}^{2} \\sum_{j=1}^{3} \\left(2i + (-1)^j j\\right)$$",
    "question_vn": "Tính tổng kép (double sum)\n$$\\sum_{i=0}^{2} \\sum_{j=1}^{3} \\left(2i + (-1)^j j\\right)$$",
    "options": {
      "A": "12",
      "B": "14",
      "C": "16",
      "D": "18",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "12",
      "B": "14",
      "C": "16",
      "D": "18",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "A",
    "note": "Tính tổng bên trong theo $j$ từ $1$ đến $3$:\n$$\\sum_{j=1}^{3} (-1)^j j = (-1)^1(1) + (-1)^2(2) + (-1)^3(3) = -1 + 2 - 3 = -2$$\nDo đó tổng trong bằng $\\sum_{j=1}^{3} 2i - 2 = 6i - 2$.\nTính tổng bên ngoài theo $i$ từ $0$ đến $2$:\n$$\\sum_{i=0}^{2} (6i - 2) = (0 - 2) + (6 - 2) + (12 - 2) = -2 + 4 + 10 = 12$$\nVậy đáp án đúng là **A**.",
    "source_image": "assets/exam_gallery/highres/De_04/Cau_014.webp"
  },
  {
    "id": "MAD101_DE04_015",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 4,
    "chapter_name": "Đề 04: MAD101_FA26_RE_864043 (50 câu)",
    "topic": "Algorithms & Complexity",
    "question": "Given the Binary search algorithm:\n```text\nprocedure Binarysearch(a_1 < a_2 < ... < a_n, x: integer)\ni := 1\nj := n\nwhile (i < j)\n    m := floor((i + j) / 2)\n    if x > a_m then i := m + 1\n    else j := m\nif x = a_i then location := i\nelse location := 0\n```\nIf input = $2, 4, 5, 7, 8, 9, 10, 13$ and $x = 11$, after the third time of dividing into sublists, the sublist to be considered is _______",
    "question_vn": "Cho thuật toán tìm kiếm nhị phân (Binary search):\n```text\nprocedure Binarysearch(a_1 < a_2 < ... < a_n, x: integer)\ni := 1\nj := n\nwhile (i < j)\n    m := floor((i + j) / 2)\n    if x > a_m then i := m + 1\n    else j := m\nif x = a_i then location := i\nelse location := 0\n```\nNếu đầu vào là $2, 4, 5, 7, 8, 9, 10, 13$ và $x = 11$, sau lần chia danh sách con (sublists) thứ ba, danh sách con được xét tiếp theo là _______",
    "options": {
      "A": "13",
      "B": "10",
      "C": "10, 13",
      "D": "9, 10"
    },
    "options_vn": {
      "A": "13",
      "B": "10",
      "C": "10, 13",
      "D": "9, 10"
    },
    "correct": "A",
    "note": "Dãy $a_1..a_8 = [2, 4, 5, 7, 8, 9, 10, 13]$ ($n = 8$), $x = 11$. Ban đầu $i = 1, j = 8$:\n- **Lần chia 1**: $m = \\lfloor (1+8)/2 \\rfloor = 4$, $a_4 = 7$. Vì $11 > 7$, cập nhật $i = 5, j = 8$. Danh sách con: $[8, 9, 10, 13]$.\n- **Lần chia 2**: $m = \\lfloor (5+8)/2 \\rfloor = 6$, $a_6 = 9$. Vì $11 > 9$, cập nhật $i = 7, j = 8$. Danh sách con: $[10, 13]$.\n- **Lần chia 3**: $m = \\lfloor (7+8)/2 \\rfloor = 7$, $a_7 = 10$. Vì $11 > 10$, cập nhật $i = 8, j = 8$. Danh sách con chỉ còn phần tử $a_8 = 13$.\nVậy đáp án đúng là **A**.",
    "source_image": "assets/exam_gallery/highres/De_04/Cau_015.webp"
  },
  {
    "id": "MAD101_DE04_016",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 4,
    "chapter_name": "Đề 04: MAD101_FA26_RE_864043 (50 câu)",
    "topic": "Algorithms & Complexity",
    "question": "Given an algorithm\n```text\nProcedure tt(a_1, a_2, ..., a_n: integers)\nLocation := 0;\nFor i := 1 to n do\n    if a_i mod 2 = 0 then Location := i;\nPrint(Location);\n```\nFind output if input is the list $\\{1, 3, 2, 5, 2, 7, 6, 9\\}$.",
    "question_vn": "Cho thuật toán sau:\n```text\nProcedure tt(a_1, a_2, ..., a_n: integers)\nLocation := 0;\nFor i := 1 to n do\n    if a_i mod 2 = 0 then Location := i;\nPrint(Location);\n```\nTìm kết quả đầu ra nếu đầu vào là danh sách $\\{1, 3, 2, 5, 2, 7, 6, 9\\}$.",
    "options": {
      "A": "0",
      "B": "2",
      "C": "6",
      "D": "7",
      "E": "5",
      "F": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "0",
      "B": "2",
      "C": "6",
      "D": "7",
      "E": "5",
      "F": "Không có lựa chọn nào khác đúng"
    },
    "correct": "D",
    "note": "Thuật toán duyệt từ $i = 1$ đến $n$ và cập nhật `Location := i` mỗi khi gặp một số chẵn ($a_i \\bmod 2 = 0$). Do đó `Location` cuối cùng sẽ là chỉ số của số chẵn **cuối cùng** trong danh sách.\nTrong dãy $a_1..a_8 = [1, 3, 2, 5, 2, 7, 6, 9]$, các số chẵn nằm ở vị trí $i = 3$ ($2$), $i = 5$ ($2$), và $i = 7$ ($6$).\nVậy `Location` được in ra là $7$. Đáp án đúng là **D**.",
    "source_image": "assets/exam_gallery/highres/De_04/Cau_016.webp"
  },
  {
    "id": "MAD101_DE04_017",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 4,
    "chapter_name": "Đề 04: MAD101_FA26_RE_864043 (50 câu)",
    "topic": "Algorithms & Complexity",
    "question": "If we have $2^{\\ln(n)} = \\Theta(n^a)$ where $a$ is a constant, find the correct statement about $a$.",
    "question_vn": "Nếu ta có $2^{\\ln(n)} = \\Theta(n^a)$ với $a$ là một hằng số, hãy tìm khẳng định đúng về $a$.",
    "options": {
      "A": "$0 < a < 1$",
      "B": "$1 < a < 2$",
      "C": "$2 < a < 3$",
      "D": "$3 < a < 4$",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "$0 < a < 1$",
      "B": "$1 < a < 2$",
      "C": "$2 < a < 3$",
      "D": "$3 < a < 4$",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "A",
    "note": "Ta biến đổi:\n$$2^{\\ln(n)} = \\left(e^{\\ln 2}\\right)^{\\ln n} = \\left(e^{\\ln n}\\right)^{\\ln 2} = n^{\\ln 2}$$\nVì $2^{\\ln(n)} = \\Theta(n^a)$ nên $a = \\ln 2 \\approx 0.6931$.\nDo $1 < 2 < e$, ta có $0 < \\ln 2 < 1$, tức là $0 < a < 1$.\nVậy đáp án đúng là **A**.",
    "source_image": "assets/exam_gallery/highres/De_04/Cau_017.webp"
  },
  {
    "id": "MAD101_DE04_018",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 4,
    "chapter_name": "Đề 04: MAD101_FA26_RE_864043 (50 câu)",
    "topic": "Algorithms & Complexity",
    "question": "Given the algorithm\n```text\nprocedure MAX(m, a_0, a_1, ..., a_n: integers)\ny := m\nfor i := 1 to n\n    for j := i + 1 to n\n        if (a_i * a_j > y) then\n            y := a_i * a_j\nreturn y\n```\nWhat is the complexity of the above algorithm?",
    "question_vn": "Cho thuật toán sau:\n```text\nprocedure MAX(m, a_0, a_1, ..., a_n: integers)\ny := m\nfor i := 1 to n\n    for j := i + 1 to n\n        if (a_i * a_j > y) then\n            y := a_i * a_j\nreturn y\n```\nĐộ phức tạp (complexity) của thuật toán trên là gì?",
    "options": {
      "A": "Exponential complexity",
      "B": "Linear complexity",
      "C": "Logarithmic complexity",
      "D": "Polynomial complexity"
    },
    "options_vn": {
      "A": "Độ phức tạp hàm mũ (Exponential complexity)",
      "B": "Độ phức tạp tuyến tính (Linear complexity)",
      "C": "Độ phức tạp logarit (Logarithmic complexity)",
      "D": "Độ phức tạp đa thức (Polynomial complexity)"
    },
    "correct": "D",
    "note": "Số lần thực hiện câu lệnh bên trong hai vòng lặp lồng nhau là:\n$$\\sum_{i=1}^{n} (n - i) = (n-1) + (n-2) + \\dots + 1 + 0 = \\frac{n(n-1)}{2} = \\Theta(n^2)$$\nVì $n^2$ là đa thức bậc 2 theo $n$, thuật toán có độ phức tạp đa thức (polynomial complexity).\nVậy đáp án đúng là **D**.",
    "source_image": "assets/exam_gallery/highres/De_04/Cau_018.webp"
  },
  {
    "id": "MAD101_DE04_019",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 4,
    "chapter_name": "Đề 04: MAD101_FA26_RE_864043 (50 câu)",
    "topic": "Number Theory / Modular Arithmetic",
    "question": "A file of size $n$ KB is split into packets, each of exactly size $d$ KB ($n$ and $d$ are positive integers). What condition ensures that there is no leftover data?",
    "question_vn": "Một tệp có kích thước $n$ KB được chia thành các gói tin (packets), mỗi gói có kích thước chính xác $d$ KB ($n$ và $d$ là các số nguyên dương). Điều kiện nào đảm bảo không có dữ liệu dư thừa (leftover data)?",
    "options": {
      "A": "$d$ divides $n$.",
      "B": "$n$ divides $d$.",
      "C": "$n$ and $d$ are both prime.",
      "D": "$n$ is less than $d$."
    },
    "options_vn": {
      "A": "$d$ chia hết $n$ ($d \\mid n$).",
      "B": "$n$ chia hết $d$ ($n \\mid d$).",
      "C": "$n$ và $d$ đều là số nguyên tố.",
      "D": "$n$ nhỏ hơn $d$."
    },
    "correct": "A",
    "note": "Để chia $n$ KB thành các gói kích thước $d$ KB mà không có phần dư ($n \\bmod d = 0$), điều kiện cần và đủ là $n$ phải chia hết cho $d$, tức là $d$ là ước của $n$ ($d$ divides $n$, ký hiệu $d \\mid n$).\nVậy đáp án đúng là **A**.",
    "source_image": "assets/exam_gallery/highres/De_04/Cau_019.webp"
  },
  {
    "id": "MAD101_DE04_020",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 4,
    "chapter_name": "Đề 04: MAD101_FA26_RE_864043 (50 câu)",
    "topic": "Number Theory / Modular Arithmetic",
    "question": "Let $a = 137 \\bmod 31$ and $b = -137 \\bmod 31$. Find $b - a$.",
    "question_vn": "Cho $a = 137 \\bmod 31$ và $b = -137 \\bmod 31$. Tính $b - a$.",
    "options": {
      "A": "5",
      "B": "-7",
      "C": "23",
      "D": "-13",
      "E": "17"
    },
    "options_vn": {
      "A": "5",
      "B": "-7",
      "C": "23",
      "D": "-13",
      "E": "17"
    },
    "correct": "A",
    "note": "Theo định nghĩa phép chia có dư trong số học mô-đun ($0 \\le r < m$):\n- $137 = 4 \\times 31 + 13 \\implies a = 137 \\bmod 31 = 13$.\n- $-137 = (-5) \\times 31 + 18 \\implies b = -137 \\bmod 31 = 18$.\nDo đó $b - a = 18 - 13 = 5$.\nVậy đáp án đúng là **A**.",
    "source_image": "assets/exam_gallery/highres/De_04/Cau_020.webp"
  },
  {
    "id": "MAD101_DE04_021",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 4,
    "chapter_name": "Đề 04: MAD101_FA26_RE_864043 (50 câu)",
    "topic": "Number Theory / Modular Arithmetic",
    "question": "Which pair of integers is relatively prime?",
    "question_vn": "Cặp số nguyên nào sau đây nguyên tố cùng nhau (relatively prime)?",
    "options": {
      "A": "14 and 21.",
      "B": "15 and 25.",
      "C": "16 and 35.",
      "D": "18 and 27."
    },
    "options_vn": {
      "A": "14 và 21.",
      "B": "15 và 25.",
      "C": "16 và 35.",
      "D": "18 và 27."
    },
    "correct": "C",
    "note": "Hai số nguyên được gọi là nguyên tố cùng nhau nếu ước chung lớn nhất của chúng bằng $1$:\n- $\\gcd(14, 21) = 7 \\neq 1$\n- $\\gcd(15, 25) = 5 \\neq 1$\n- $\\gcd(16, 35) = \\gcd(2^4, 5 \\cdot 7) = 1$\n- $\\gcd(18, 27) = 9 \\neq 1$\nVậy đáp án đúng là **C**.",
    "source_image": "assets/exam_gallery/highres/De_04/Cau_021.webp"
  },
  {
    "id": "MAD101_DE04_022",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 4,
    "chapter_name": "Đề 04: MAD101_FA26_RE_864043 (50 câu)",
    "topic": "Number Theory / Modular Arithmetic",
    "question": "How many primes are there on the interval between 5 and 40, inclusive?",
    "question_vn": "Có bao nhiêu số nguyên tố (primes) trong đoạn từ 5 đến 40 (tính cả hai đầu mút)?",
    "options": {
      "A": "10",
      "B": "11",
      "C": "13",
      "D": "9",
      "E": "8"
    },
    "options_vn": {
      "A": "10",
      "B": "11",
      "C": "13",
      "D": "9",
      "E": "8"
    },
    "correct": "A",
    "note": "Liệt kê tất cả các số nguyên tố trong đoạn $[5, 40]$:\n$$5,\\; 7,\\; 11,\\; 13,\\; 17,\\; 19,\\; 23,\\; 29,\\; 31,\\; 37$$\nTổng cộng có $10$ số nguyên tố.\nVậy đáp án đúng là **A**.",
    "source_image": "assets/exam_gallery/highres/De_04/Cau_022.webp"
  },
  {
    "id": "MAD101_DE04_023",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 4,
    "chapter_name": "Đề 04: MAD101_FA26_RE_864043 (50 câu)",
    "topic": "Number Theory / Modular Arithmetic",
    "question": "Suppose $b^2 \\bmod 17 = 8$. Find $b^{28} \\bmod 17$.",
    "question_vn": "Giả sử $b^2 \\bmod 17 = 8$. Tìm $b^{28} \\bmod 17$.",
    "options": {
      "A": "4",
      "B": "8",
      "C": "13",
      "D": "16"
    },
    "options_vn": {
      "A": "4",
      "B": "8",
      "C": "13",
      "D": "16"
    },
    "correct": "A",
    "note": "Ta có $b^{28} = (b^2)^{14} \\equiv 8^{14} \\pmod{17}$.\nTính lũy thừa theo mô-đun $17$:\n- $8^2 = 64 = 3 \\times 17 + 13 \\equiv 13 \\equiv -4 \\pmod{17}$\n- $8^4 \\equiv (-4)^2 = 16 \\equiv -1 \\pmod{17}$\n- $8^{14} = (8^4)^3 \\cdot 8^2 \\equiv (-1)^3 \\cdot (-4) = 4 \\pmod{17}$\nVậy $b^{28} \\bmod 17 = 4$. Đáp án đúng là **A**.",
    "source_image": "assets/exam_gallery/highres/De_04/Cau_023.webp"
  },
  {
    "id": "MAD101_DE04_024",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 4,
    "chapter_name": "Đề 04: MAD101_FA26_RE_864043 (50 câu)",
    "topic": "Number Theory / Modular Arithmetic",
    "question": "How many divisions are needed when using Euclidean algorithm to find the greatest common divisor of 6468 and 3135?",
    "question_vn": "Cần thực hiện bao nhiêu phép chia khi sử dụng thuật toán Euclid (Euclidean algorithm) để tìm ước chung lớn nhất của 6468 và 3135?",
    "options": {
      "A": "4",
      "B": "5",
      "C": "6",
      "D": "7"
    },
    "options_vn": {
      "A": "4",
      "B": "5",
      "C": "6",
      "D": "7"
    },
    "correct": "A",
    "note": "Thực hiện thuật toán Euclid cho $(6468, 3135)$:\n1. $6468 = 2 \\times 3135 + 198$\n2. $3135 = 15 \\times 198 + 165$\n3. $198 = 1 \\times 165 + 33$\n4. $165 = 5 \\times 33 + 0$\nSố dư bằng $0$ ở bước thứ 4, nên cần **4** phép chia.\nVậy đáp án đúng là **A**.",
    "source_image": "assets/exam_gallery/highres/De_04/Cau_024.webp"
  },
  {
    "id": "MAD101_DE04_025",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 4,
    "chapter_name": "Đề 04: MAD101_FA26_RE_864043 (50 câu)",
    "topic": "Induction & Recursion",
    "question": "Let $P(n)$ be the statement \"$3n = 0$\". The domain consists of all non-negative integers.\nA proof of $\\forall n P(n)$ is as follows:\n(i) $P(0)$ is clearly true.\n(ii) Assume that $P(0), \\dots, P(k)$ are true for some non-negative integer $k$.\n(iii) Write $k + 1 = i + j$ for some integers $i, j$ with $0 \\le i, j \\le k$.\n(iv) We have: $3(k + 1) = 3i + 3j = 0 + 0 = 0$, as $P(i), P(j)$ are true. So $P(k + 1) = 0$. By strong induction, we conclude $\\forall n P(n)$.\n\nWhich step is wrong in this proof?",
    "question_vn": "Cho $P(n)$ là phát biểu \"$3n = 0$\" với miền giá trị là tất cả các số nguyên không âm.\nMột chứng minh cho $\\forall n P(n)$ như sau:\n(i) $P(0)$ hiển nhiên đúng.\n(ii) Giả sử $P(0), \\dots, P(k)$ đúng với một số nguyên không âm $k$ nào đó.\n(iii) Viết $k + 1 = i + j$ với hai số nguyên $i, j$ thỏa mãn $0 \\le i, j \\le k$.\n(iv) Ta có: $3(k + 1) = 3i + 3j = 0 + 0 = 0$, vì $P(i), P(j)$ đúng. Do đó $P(k + 1) = 0$. Theo quy nạp mạnh (strong induction), suy ra $\\forall n P(n)$.\n\nBước nào bị sai trong chứng minh này?",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)",
      "E": "None of the other choices"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)",
      "E": "Không có lựa chọn nào khác"
    },
    "correct": "C",
    "note": "Bước **(iii)** bị sai vì với bước cơ sở $k = 0$, ta cần chứng minh cho $k + 1 = 1$. Khi đó điều kiện $0 \\le i, j \\le k = 0$ ép buộc $i = 0$ và $j = 0$, nhưng $i + j = 0 + 0 = 0 \\neq 1$. Vì vậy không tồn tại $i, j$ thỏa mãn bước (iii) khi $k = 0$.\nVậy đáp án đúng là **C**.",
    "source_image": "assets/exam_gallery/highres/De_04/Cau_025.webp"
  },
  {
    "id": "MAD101_DE04_026",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 4,
    "chapter_name": "Đề 04: MAD101_FA26_RE_864043 (50 câu)",
    "topic": "Induction & Recursion",
    "question": "Find a recursive definition for the set of all positive integers NOT divisible by 4.\n\n(i) if $a \\in S$ then $a+4 \\in S$\n(ii) $1, 2, 3 \\in S$, if $a \\in S$ then $a+4 \\in S$, $a-4 \\in S$\n(iii) if $a \\in S$ then $a+4 \\in S$, $a-4 \\in S$\n(iv) $1, 2, 3 \\in S$, if $a \\in S$ then $a+4 \\in S$",
    "question_vn": "Tìm định nghĩa đệ quy (recursive definition) cho tập hợp tất cả các số nguyên dương KHÔNG chia hết cho 4.\n\n(i) nếu $a \\in S$ thì $a+4 \\in S$\n(ii) $1, 2, 3 \\in S$, nếu $a \\in S$ thì $a+4 \\in S$, $a-4 \\in S$\n(iii) nếu $a \\in S$ thì $a+4 \\in S$, $a-4 \\in S$\n(iv) $1, 2, 3 \\in S$, nếu $a \\in S$ thì $a+4 \\in S$",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)",
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "D",
    "note": "Một số nguyên dương không chia hết cho 4 khi và chỉ khi nó có dạng $4k + 1$, $4k + 2$ hoặc $4k + 3$ với $k \\ge 0$.\n- Bước cơ sở (Basis step): $1, 2, 3 \\in S$.\n- Bước đệ quy (Recursive step): nếu $a \\in S$ thì $a+4 \\in S$ (chỉ tăng lên theo chiều dương, không tạo ra số âm hay số 0 như quy tắc $a-4 \\in S$ ở (ii)).\n- Các mục (i) và (iii) không có bước cơ sở nên tập $S$ rỗng.\nDo đó đáp án đúng là D: (iv).",
    "source_image": "assets/exam_gallery/highres/De_04/Cau_026.webp"
  },
  {
    "id": "MAD101_DE04_027",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 4,
    "chapter_name": "Đề 04: MAD101_FA26_RE_864043 (50 câu)",
    "topic": "Induction & Recursion",
    "question": "Given the set $S \\subseteq \\mathbb{Z}$ defined recursively as follows:\nBasis step: $4, 6 \\in S$,\nRecursive step: If $m, n \\in S$ then $\\begin{cases} -m \\in S \\\\ m + n \\in S \\end{cases}$.\n\nFind $S$.\n\n(i) $S = \\{a \\in \\mathbb{Z} \\mid a \\text{ is divisible by } 2\\}$\n(ii) $S = \\{a \\in \\mathbb{Z} \\mid a \\text{ is divisible by } 3\\}$\n(iii) $S = \\{a \\in \\mathbb{Z} \\mid a \\text{ is divisible by } 4\\}$\n(iv) $S = \\{a \\in \\mathbb{Z} \\mid a \\text{ is divisible by } 6\\}$",
    "question_vn": "Cho tập hợp $S \\subseteq \\mathbb{Z}$ được định nghĩa đệ quy như sau:\nBước cơ sở: $4, 6 \\in S$,\nBước đệ quy: Nếu $m, n \\in S$ thì $\\begin{cases} -m \\in S \\\\ m + n \\in S \\end{cases}$.\n\nTìm $S$.\n\n(i) $S = \\{a \\in \\mathbb{Z} \\mid a \\text{ chia hết cho } 2\\}$\n(ii) $S = \\{a \\in \\mathbb{Z} \\mid a \\text{ chia hết cho } 3\\}$\n(iii) $S = \\{a \\in \\mathbb{Z} \\mid a \\text{ chia hết cho } 4\\}$\n(iv) $S = \\{a \\in \\mathbb{Z} \\mid a \\text{ chia hết cho } 6\\}$",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)",
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "A",
    "note": "Vì $4, 6 \\in S$ nên $-4 \\in S$. Khi đó $6 + (-4) = 2 \\in S$, và $-2 \\in S$.\nTừ $2$ và $-2$, bằng phép cộng lặp lại ta tạo được mọi bội số nguyên của $2$ (bao gồm $0 = 2 + (-2)$). Ngược lại, $4$ và $6$ đều chẵn, và tổng hoặc số đối của các số chẵn luôn là số chẵn.\nVậy $S = \\{a \\in \\mathbb{Z} \\mid a \\text{ chia hết cho } 2\\}$, tức (i). Đáp án đúng là A.",
    "source_image": "assets/exam_gallery/highres/De_04/Cau_027.webp"
  },
  {
    "id": "MAD101_DE04_028",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 4,
    "chapter_name": "Đề 04: MAD101_FA26_RE_864043 (50 câu)",
    "topic": "Induction & Recursion",
    "question": "Which of the following statements are TRUE?\n\n(i) An algorithm is called recursive if it solves a problem by reducing it to an instance of the same problem.\n(ii) The value of a recursively defined function can be obtained by a recursive algorithm.\n(iii) If a problem can be solved utilizing solutions to smaller versions of the same problem, and the smaller versions reduce to easily solvable cases, then one can use a recursive algorithm to solve that problem.",
    "question_vn": "Những phát biểu nào sau đây là ĐÚNG?\n\n(i) Một thuật toán được gọi là đệ quy (recursive algorithm) nếu nó giải quyết một bài toán bằng cách quy nó về một thể hiện của chính bài toán đó.\n(ii) Giá trị của một hàm được định nghĩa đệ quy có thể thu được bằng một thuật toán đệ quy.\n(iii) Nếu một bài toán có thể được giải bằng cách sử dụng lời giải của các phiên bản nhỏ hơn của cùng bài toán đó, và các phiên bản nhỏ hơn này quy về các trường hợp cơ sở dễ giải, thì ta có thể dùng thuật toán đệ quy để giải bài toán đó.",
    "options": {
      "A": "all of them",
      "B": "(i) and (ii) only",
      "C": "(i) and (iii) only",
      "D": "(ii) and (iii) only",
      "E": "none of them"
    },
    "options_vn": {
      "A": "tất cả đều đúng",
      "B": "chỉ (i) và (ii)",
      "C": "chỉ (i) và (iii)",
      "D": "chỉ (ii) và (iii)",
      "E": "không có phát biểu nào đúng"
    },
    "correct": "A",
    "note": "Cả 3 phát biểu đều là định nghĩa và tính chất chuẩn trong giáo trình Toán rời rạc (Rosen) về thuật toán đệ quy:\n- (i) Đúng: định nghĩa thuật toán đệ quy.\n- (ii) Đúng: hàm định nghĩa đệ quy luôn tính được trực tiếp bằng thuật toán đệ quy.\n- (iii) Đúng: điều kiện áp dụng thuật toán đệ quy (bài toán con nhỏ hơn cùng loại + quy về trường hợp cơ sở).\nVậy chọn A.",
    "source_image": "assets/exam_gallery/highres/De_04/Cau_028.webp"
  },
  {
    "id": "MAD101_DE04_029",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 4,
    "chapter_name": "Đề 04: MAD101_FA26_RE_864043 (50 câu)",
    "topic": "Algorithms & Complexity",
    "question": "How many comparisons are required to merge the following pair of lists using the merge algorithm?\n\n$1, 4, 6, 9$;\n$3, 5, 8, 10, 12, 14$",
    "question_vn": "Cần bao nhiêu phép so sánh (comparisons) để trộn cặp danh sách đã sắp xếp sau bằng thuật toán trộn (merge algorithm)?\n\n$1, 4, 6, 9$;\n$3, 5, 8, 10, 12, 14$",
    "options": {
      "A": "7",
      "B": "10",
      "C": "9",
      "D": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "7",
      "B": "10",
      "C": "9",
      "D": "Không có lựa chọn nào đúng"
    },
    "correct": "A",
    "note": "Mô phỏng từng bước so sánh khi trộn $L_1 = [1, 4, 6, 9]$ và $L_2 = [3, 5, 8, 10, 12, 14]$:\n1. So sánh $1 < 3$ $\\to$ chọn $1$.\n2. So sánh $4 > 3$ $\\to$ chọn $3$.\n3. So sánh $4 < 5$ $\\to$ chọn $4$.\n4. So sánh $6 > 5$ $\\to$ chọn $5$.\n5. So sánh $6 < 8$ $\\to$ chọn $6$.\n6. So sánh $9 > 8$ $\\to$ chọn $8$.\n7. So sánh $9 < 10$ $\\to$ chọn $9$.\nLúc này $L_1$ đã rỗng, các phần tử còn lại của $L_2$ ($10, 12, 14$) được nối trực tiếp vào cuối mà không cần so sánh thêm.\nTổng cộng cần $7$ phép so sánh. Đáp án đúng là A.",
    "source_image": "assets/exam_gallery/highres/De_04/Cau_029.webp"
  },
  {
    "id": "MAD101_DE04_030",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 4,
    "chapter_name": "Đề 04: MAD101_FA26_RE_864043 (50 câu)",
    "topic": "Counting / Combinatorics & Probability",
    "question": "Let $A = \\{1, 2, 3, 4, 5, 6\\}$. How many functions $f$ from $A$ to $A$ such that $f(1)$ is different from $f(2)$ and $f(6)$ is different from $f(1)$ and $f(2)$?",
    "question_vn": "Cho $A = \\{1, 2, 3, 4, 5, 6\\}$. Có bao nhiêu hàm $f$ đi từ $A$ vào $A$ sao cho $f(1)$ khác $f(2)$ và $f(6)$ khác cả $f(1)$ lẫn $f(2)$?",
    "options": {
      "A": "25920",
      "B": "46656",
      "C": "38880",
      "D": "31104",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "25920",
      "B": "46656",
      "C": "38880",
      "D": "31104",
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "A",
    "note": "Áp dụng quy tắc nhân (Product Rule) để chọn giá trị cho từng phần tử trong tập nguồn $A = \\{1,2,3,4,5,6\\}$:\n- Chọn $f(1)$: có $6$ cách.\n- Chọn $f(2) \\ne f(1)$: có $5$ cách.\n- Chọn $f(6) \\ne f(1)$ và $f(6) \\ne f(2)$: có $4$ cách (vì $f(1) \\ne f(2)$).\n- Chọn $f(3), f(4), f(5)$: mỗi giá trị có $6$ cách tự do.\nTổng số hàm thỏa mãn là:\n$$6 \\times 5 \\times 4 \\times 6^3 = 120 \\times 216 = 25920.$$\nĐáp án đúng là A.",
    "source_image": "assets/exam_gallery/highres/De_04/Cau_030.webp"
  },
  {
    "id": "MAD101_DE04_031",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 4,
    "chapter_name": "Đề 04: MAD101_FA26_RE_864043 (50 câu)",
    "topic": "Counting / Combinatorics & Probability",
    "question": "How many positive integers not exceeding 200 and are divisible by 3 or 5?",
    "question_vn": "Có bao nhiêu số nguyên dương không vượt quá 200 và chia hết cho 3 hoặc 5?",
    "options": {
      "A": "80",
      "B": "106",
      "C": "90",
      "D": "None of the other choices is correct",
      "E": "93"
    },
    "options_vn": {
      "A": "80",
      "B": "106",
      "C": "90",
      "D": "Không có lựa chọn nào đúng",
      "E": "93"
    },
    "correct": "E",
    "note": "Áp dụng nguyên lý bù trừ (Inclusion-Exclusion Principle) trong khoảng $\\{1, 2, \\dots, 200\\}$:\n- Số bội của $3$: $\\lfloor 200 / 3 \\rfloor = 66$.\n- Số bội của $5$: $\\lfloor 200 / 5 \\rfloor = 40$.\n- Số bội của cả $3$ và $5$ (tức chia hết cho $\\text{lcm}(3,5) = 15$): $\\lfloor 200 / 15 \\rfloor = 13$.\nSố các số nguyên dương cần tìm là:\n$$66 + 40 - 13 = 93.$$\nĐáp án đúng là E.",
    "source_image": "assets/exam_gallery/highres/De_04/Cau_031.webp"
  },
  {
    "id": "MAD101_DE04_032",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 4,
    "chapter_name": "Đề 04: MAD101_FA26_RE_864043 (50 câu)",
    "topic": "Recurrence Relations",
    "question": "Suppose that the number of ways to solve an $n$-piece puzzle satisfies the recurrence relation\n\n$$f_n = 2f_{n-1} + f_{n-3}$$\n\nwith the initial conditions\n\n$$f_1 = 1, f_2 = 2, f_3 = 3.$$\n\nHow many ways are there to solve a 6-piece puzzle of this kind?",
    "question_vn": "Giả sử số cách giải một trò chơi xếp hình $n$ mảnh thỏa mãn hệ thức truy hồi (recurrence relation)\n\n$$f_n = 2f_{n-1} + f_{n-3}$$\n\nvới các điều kiện ban đầu\n\n$$f_1 = 1, f_2 = 2, f_3 = 3.$$\n\nCó bao nhiêu cách để giải một trò chơi xếp hình 6 mảnh loại này?",
    "options": {
      "A": "15",
      "B": "25",
      "C": "35",
      "D": "45",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "15",
      "B": "25",
      "C": "35",
      "D": "45",
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "C",
    "note": "Tính lần lượt theo hệ thức truy hồi $f_n = 2f_{n-1} + f_{n-3}$:\n- $f_4 = 2f_3 + f_1 = 2(3) + 1 = 7$\n- $f_5 = 2f_4 + f_2 = 2(7) + 2 = 16$\n- $f_6 = 2f_5 + f_3 = 2(16) + 3 = 35$\nVậy đáp án đúng là C.",
    "source_image": "assets/exam_gallery/highres/De_04/Cau_032.webp"
  },
  {
    "id": "MAD101_DE04_033",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 4,
    "chapter_name": "Đề 04: MAD101_FA26_RE_864043 (50 câu)",
    "topic": "Recurrence Relations",
    "question": "Let $f(n) = 3f(n/7)$ and $f(1) = 2$. Find $f(343)$",
    "question_vn": "Cho $f(n) = 3f(n/7)$ và $f(1) = 2$. Tìm $f(343)$",
    "options": {
      "A": "None of the other choices is correct",
      "B": "54",
      "C": "18",
      "D": "6"
    },
    "options_vn": {
      "A": "Không có lựa chọn nào đúng",
      "B": "54",
      "C": "18",
      "D": "6"
    },
    "correct": "B",
    "note": "Ta có $343 = 7^3$. Áp dụng công thức truy hồi $f(n) = 3f(n/7)$:\n- $f(7) = 3f(1) = 3 \\times 2 = 6$\n- $f(49) = 3f(7) = 3 \\times 6 = 18$\n- $f(343) = 3f(49) = 3 \\times 18 = 54$\nĐáp án đúng là B.",
    "source_image": "assets/exam_gallery/highres/De_04/Cau_033.webp"
  },
  {
    "id": "MAD101_DE04_034",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 4,
    "chapter_name": "Đề 04: MAD101_FA26_RE_864043 (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "Let $G$ be a simple graph whose vertices are of the same degree. If $G$ has 15 edges and 10 vertices, what is the degree of each vertex of $G$?",
    "question_vn": "Cho $G$ là một đơn đồ thị (simple graph) có tất cả các đỉnh cùng bậc. Nếu $G$ có 15 cạnh và 10 đỉnh, bậc của mỗi đỉnh trong $G$ là bao nhiêu?",
    "options": {
      "A": "3",
      "B": "30",
      "C": "5",
      "D": "15",
      "E": "Such G does not exist"
    },
    "options_vn": {
      "A": "3",
      "B": "30",
      "C": "5",
      "D": "15",
      "E": "Không tồn tại đồ thị G như vậy"
    },
    "correct": "A",
    "note": "Theo bổ đề bắt tay (Handshaking Theorem), tổng bậc của tất cả các đỉnh bằng 2 lần số cạnh:\n$$\\sum_{v \\in V} \\deg(v) = 2|E|$$\nGọi $d$ là bậc chung của 10 đỉnh, ta có:\n$$10 \\cdot d = 2 \\cdot 15 = 30 \\implies d = 3.$$\nĐơn đồ thị 3-chính quy có 10 đỉnh hoàn toàn tồn tại (ví dụ đồ thị Petersen). Đáp án đúng là A.",
    "source_image": "assets/exam_gallery/highres/De_04/Cau_034.webp"
  },
  {
    "id": "MAD101_DE04_035",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 4,
    "chapter_name": "Đề 04: MAD101_FA26_RE_864043 (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "Fill in the blank: \"The graph ... has ... edges\"\n\n(i) $C_n, 2n$\n(ii) $K_{m,n}, mn$\n(iii) $W_n, 2n + 1$\n(iv) $K_n, n^2$",
    "question_vn": "Điền vào chỗ trống: \"Đồ thị ... có ... cạnh\"\n\n(i) $C_n, 2n$\n(ii) $K_{m,n}, mn$\n(iii) $W_n, 2n + 1$\n(iv) $K_n, n^2$",
    "options": {
      "A": "(iv)",
      "B": "None of the other choices is correct",
      "C": "(ii)",
      "D": "(i)",
      "E": "(iii)"
    },
    "options_vn": {
      "A": "(iv)",
      "B": "Không có lựa chọn nào đúng",
      "C": "(ii)",
      "D": "(i)",
      "E": "(iii)"
    },
    "correct": "C",
    "note": "Kiểm tra số cạnh của từng họ đồ thị đặc biệt:\n- (i) Đồ thị vòng $C_n$ có $n$ cạnh (không phải $2n$).\n- (ii) Đồ thị hai phía đầy đủ $K_{m,n}$ có $m \\cdot n$ cạnh $\\to$ ĐÚNG.\n- (iii) Đồ thị bánh xe $W_n$ có $2n$ cạnh (gồm $n$ cạnh viền và $n$ nan hoa, không phải $2n+1$).\n- (iv) Đồ thị đầy đủ $K_n$ có $\\frac{n(n-1)}{2}$ cạnh (không phải $n^2$).\nĐáp án đúng là C.",
    "source_image": "assets/exam_gallery/highres/De_04/Cau_035.webp"
  },
  {
    "id": "MAD101_DE04_036",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 4,
    "chapter_name": "Đề 04: MAD101_FA26_RE_864043 (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "Are these two graphs isomorphic? If not, what is the reason?",
    "question_vn": "Hai đồ thị sau đây có đẳng cấu (isomorphic) với nhau không? Nếu không, lý do là gì?",
    "options": {
      "A": "No, they are not isomorphic because the vertices of degree 3 of the graph on the right form a circuit, and the graph on the left does not have that property.",
      "B": "No, they are not isomorphic because the graph on the left is connected, and the graph on the right is not.",
      "C": "No, they are not isomorphic because they do not have the same number of vertices of degree 3.",
      "D": "Yes, they are isomorphic.",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "Không, chúng không đẳng cấu vì các đỉnh bậc 3 của đồ thị bên phải tạo thành một chu trình, còn đồ thị bên trái thì không có tính chất đó.",
      "B": "Không, chúng không đẳng cấu vì đồ thị bên trái liên thông còn đồ thị bên phải thì không.",
      "C": "Không, chúng không đẳng cấu vì chúng không có cùng số đỉnh bậc 3.",
      "D": "Có, chúng đẳng cấu với nhau.",
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "A",
    "note": "Quan sát hai đồ thị trong hình:\n- Cả hai đồ thị đều liên thông, có 8 đỉnh (trong đó có 4 đỉnh bậc 2 và 4 đỉnh bậc 3) và 10 cạnh.\n- Tuy nhiên, ở đồ thị bên phải, 4 đỉnh bậc 3 nối với nhau tạo thành một chu trình độ dài 4 (hình chữ nhật ở giữa).\n- Ở đồ thị bên trái, các đỉnh bậc 3 không liên kết thành một chu trình chỉ gồm các đỉnh bậc 3 như vậy.\nVì phép đẳng cấu bảo toàn cấu trúc đồ thị con cảm sinh bởi các đỉnh bậc 3, hai đồ thị không đẳng cấu. Đáp án đúng là A.",
    "source_image": "assets/exam_gallery/highres/De_04/Cau_036.webp",
    "image": "assets/mad101_fe_diagrams/MAD101_DE04_036.webp"
  },
  {
    "id": "MAD101_DE04_037",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 4,
    "chapter_name": "Đề 04: MAD101_FA26_RE_864043 (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "Given two undirected simple graphs $G$ and $H$ with adjacency matrices as shown below (vertices ordered $a, b, c, d$ for $A_G$ and $x, y, z, t$ for $A_H$):\n\n$$A_G = \\begin{bmatrix} 0 & 1 & 1 & 1 \\\\ 1 & 0 & 1 & 0 \\\\ 1 & 1 & 0 & 0 \\\\ 1 & 0 & 0 & 0 \\end{bmatrix}, \\quad A_H = \\begin{bmatrix} 0 & 1 & 1 & 0 \\\\ 1 & 0 & 1 & 1 \\\\ 1 & 1 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\end{bmatrix}$$\n\nWhich statements are correct?\n\n(i) $G$ and $H$ are not isomorphic because they have different adjacency matrices.\n(ii) The function $f: \\{a,b,c,d\\} \\to \\{x,y,z,t\\}$ determined by $f(a)=y, f(b)=x, f(c)=z, f(d)=t$ is an isomorphism.",
    "question_vn": "Cho hai đơn đồ thị vô hướng $G$ và $H$ với ma trận kề (adjacency matrices) như sau (thứ tự đỉnh là $a, b, c, d$ cho $A_G$ và $x, y, z, t$ cho $A_H$):\n\n$$A_G = \\begin{bmatrix} 0 & 1 & 1 & 1 \\\\ 1 & 0 & 1 & 0 \\\\ 1 & 1 & 0 & 0 \\\\ 1 & 0 & 0 & 0 \\end{bmatrix}, \\quad A_H = \\begin{bmatrix} 0 & 1 & 1 & 0 \\\\ 1 & 0 & 1 & 1 \\\\ 1 & 1 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\end{bmatrix}$$\n\nNhững phát biểu nào đúng?\n\n(i) $G$ và $H$ không đẳng cấu vì chúng có ma trận kề khác nhau.\n(ii) Hàm $f: \\{a,b,c,d\\} \\to \\{x,y,z,t\\}$ xác định bởi $f(a)=y, f(b)=x, f(c)=z, f(d)=t$ là một phép đẳng cấu (isomorphism).",
    "options": {
      "A": "Both (i) and (ii)",
      "B": "Only (i)",
      "C": "Only (ii)",
      "D": "None of (i) or (ii)"
    },
    "options_vn": {
      "A": "Cả (i) và (ii)",
      "B": "Chỉ (i)",
      "C": "Chỉ (ii)",
      "D": "Không có phát biểu nào đúng"
    },
    "correct": "C",
    "note": "- Phát biểu (i) SAI: Hai đồ thị đẳng cấu hoàn toàn có thể có ma trận kề khác nhau nếu thứ tự liệt kê các đỉnh khác nhau.\n- Phát biểu (ii) ĐÚNG: Xét ánh xạ $f(a)=y, f(b)=x, f(c)=z, f(d)=t$. Khi hoán vị 2 hàng/cột đầu của $A_H$ (đặt $y$ lên trước $x$ theo thứ tự $y, x, z, t$), ma trận kề của $H$ trở thành giống hệt $A_G$:\n  - $a$ kề $b,c,d$ $\\leftrightarrow$ $y$ kề $x,z,t$\n  - $b$ kề $a,c$ $\\leftrightarrow$ $x$ kề $y,z$\n  - $c$ kề $a,b$ $\\leftrightarrow$ $z$ kề $y,x$\n  - $d$ kề $a$ $\\leftrightarrow$ $t$ kề $y$.\nVậy chỉ có (ii) đúng. Đáp án là C.",
    "source_image": "assets/exam_gallery/highres/De_04/Cau_037.webp"
  },
  {
    "id": "MAD101_DE04_038",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 4,
    "chapter_name": "Đề 04: MAD101_FA26_RE_864043 (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "How many vertices in the strongly connected component containing A?",
    "question_vn": "Có bao nhiêu đỉnh trong thành phần liên thông mạnh (strongly connected component) chứa đỉnh A?",
    "options": {
      "A": "4",
      "B": "3",
      "C": "2",
      "D": "1",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "4",
      "B": "3",
      "C": "2",
      "D": "1",
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "B",
    "note": "Gọi 6 đỉnh trong đồ thị có hướng theo 2 hàng (trên: $A, V_2, V_3$; dưới: $V_4, V_5, V_6$):\n- Từ $A$ có cung chéo xuống $V_5$ (giữa hàng dưới), từ $V_5$ đi sang trái tới $V_4$ (góc dưới trái), và từ $V_4$ đi thẳng lên $A$. Như vậy $A \\to V_5 \\to V_4 \\to A$ tạo thành một chu trình có hướng, nên $\\{A, V_4, V_5\\}$ cùng thuộc một thành phần liên thông mạnh.\n- Các cung đi ra khỏi $\\{A, V_4, V_5\\}$ là $A \\to V_2$, $V_5 \\to V_2$ (hướng lên trên) và $V_5 \\to V_6$. Tuy nhiên các đỉnh $V_2, V_3, V_6$ không có đường đi có hướng nào quay trở lại $\\{A, V_4, V_5\\}$.\nDo đó thành phần liên thông mạnh chứa $A$ có đúng $3$ đỉnh. Đáp án đúng là B.",
    "source_image": "assets/exam_gallery/highres/De_04/Cau_038.webp",
    "image": "assets/mad101_fe_diagrams/MAD101_DE04_038.webp"
  },
  {
    "id": "MAD101_DE04_039",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 4,
    "chapter_name": "Đề 04: MAD101_FA26_RE_864043 (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "How many connected components in the graph?",
    "question_vn": "Có bao nhiêu thành phần liên thông (connected components) trong đồ thị?",
    "options": {
      "A": "3",
      "B": "0",
      "C": "1",
      "D": "2",
      "E": "13",
      "F": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "3",
      "B": "0",
      "C": "1",
      "D": "2",
      "E": "13",
      "F": "Không có lựa chọn nào đúng"
    },
    "correct": "D",
    "note": "Quan sát kỹ các đỉnh (hình tròn) và các cạnh trong hình (lưu ý giao điểm giữa cạnh hình vuông bên trong và cạnh hình thoi không có đỉnh):\n- Thành phần thứ nhất: Hình vuông lớn bên ngoài (4 đỉnh) nối với hình vuông nhỏ bên trong (4 đỉnh) thông qua cạnh ở góc trên bên phải $\\to$ tạo thành 1 thành phần liên thông gồm 8 đỉnh.\n- Thành phần thứ hai: Hình thoi xoay chéo (4 đỉnh) nối với 1 đỉnh nằm ở chính giữa $\\to$ tạo thành 1 thành phần liên thông riêng biệt gồm 5 đỉnh (không có cạnh nào nối với hai hình vuông).\nVậy đồ thị có tất cả $2$ thành phần liên thông. Đáp án đúng là D.",
    "source_image": "assets/exam_gallery/highres/De_04/Cau_039.webp",
    "image": "assets/mad101_fe_diagrams/MAD101_DE04_039.webp"
  },
  {
    "id": "MAD101_DE04_040",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 4,
    "chapter_name": "Đề 04: MAD101_FA26_RE_864043 (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "Choose a pair of values $(m,n)$ for which the graph $K_{m,n}$ has Hamilton paths but no Hamilton circuits.",
    "question_vn": "Chọn cặp giá trị $(m,n)$ để đồ thị $K_{m,n}$ có đường đi Hamilton (Hamilton paths) nhưng không có chu trình Hamilton (Hamilton circuits).",
    "options": {
      "A": "(3,2)",
      "B": "(4,6)",
      "C": "(2,5)",
      "D": "(1,3)"
    },
    "options_vn": {
      "A": "(3,2)",
      "B": "(4,6)",
      "C": "(2,5)",
      "D": "(1,3)"
    },
    "correct": "A",
    "note": "Đối với đồ thị hai phía đầy đủ $K_{m,n}$:\n- Có chu trình Hamilton khi và chỉ khi $m = n \\ge 2$.\n- Có đường đi Hamilton khi và chỉ khi $|m - n| \\le 1$ (với $m, n \\ge 1$, vì mỗi bước đi trên đường đi Hamilton phải luân phiên giữa hai tập đỉnh).\nKiểm tra các đáp án:\n- $(3,2)$: $|3 - 2| = 1 \\le 1$ và $3 \\ne 2$ $\\implies$ có đường đi Hamilton nhưng không có chu trình Hamilton.\n- $(4,6)$, $(2,5)$, $(1,3)$ đều có $|m-n| \\ge 2$ nên không có cả đường đi lẫn chu trình Hamilton.\nĐáp án đúng là A.",
    "source_image": "assets/exam_gallery/highres/De_04/Cau_040.webp"
  },
  {
    "id": "MAD101_DE04_041",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 4,
    "chapter_name": "Đề 04: MAD101_FA26_RE_864043 (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "For what values of $n$ does the graph $W_n$ have Hamilton circuits?",
    "question_vn": "Với những giá trị nào của $n$ thì đồ thị bánh xe $W_n$ có chu trình Hamilton (Hamilton circuits)?",
    "options": {
      "A": "$n$ is odd",
      "B": "$n > 2$",
      "C": "$n$ is even",
      "D": "no values of $n$",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "$n$ là số lẻ",
      "B": "$n > 2$",
      "C": "$n$ là số chẵn",
      "D": "không có giá trị nào của $n$",
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "B",
    "note": "Đồ thị bánh xe $W_n$ (định nghĩa chuẩn với $n \\ge 3$, tức $n > 2$) gồm một chu trình $C_n$ ở viền ngoài và 1 đỉnh tâm nối tới tất cả $n$ đỉnh trên viền. Ta luôn xây dựng được chu trình Hamilton bằng cách đi từ đỉnh tâm đến một đỉnh viền, đi vòng qua tất cả các đỉnh viền theo $C_n$ rồi quay về đỉnh tâm.\nDo đó $W_n$ có chu trình Hamilton với mọi $n > 2$ (lưu ý ảnh gốc hiển thị lỗi HTML `&gt;` cho dấu `>`). Đáp án đúng là B.",
    "source_image": "assets/exam_gallery/highres/De_04/Cau_041.webp"
  },
  {
    "id": "MAD101_DE04_042",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 4,
    "chapter_name": "Đề 04: MAD101_FA26_RE_864043 (50 câu)",
    "topic": "Graphs / Shortest Path (Dijkstra)",
    "question": "The complexity of Dijkstra's algorithm, in terms of additions and comparisons, to find the length of a shortest path between two vertices in a connected simple undirected weighted graph with $n$ vertices is ______\n\n(i) $O(n \\log n)$\n(ii) $O(n^2)$\n(iii) $O(n)$\n(iv) $O(n^2 \\log n)$",
    "question_vn": "Độ phức tạp của thuật toán Dijkstra, tính theo số phép cộng và phép so sánh, để tìm độ dài đường đi ngắn nhất giữa hai đỉnh trong một đơn đồ thị vô hướng liên thông có trọng số với $n$ đỉnh là ______\n\n(i) $O(n \\log n)$\n(ii) $O(n^2)$\n(iii) $O(n)$\n(iv) $O(n^2 \\log n)$",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "correct": "B",
    "note": "Trong giáo trình Toán rời rạc (Rosen), thuật toán Dijkstra chuẩn thực hiện tối đa $n$ vòng lặp; ở mỗi vòng lặp cần tìm đỉnh có nhãn nhỏ nhất (tốn $O(n)$ phép so sánh) và cập nhật nhãn các đỉnh kề (tốn $O(n)$ phép cộng và so sánh).\nDo đó tổng số phép cộng và so sánh là $O(n^2)$, tức (ii). Đáp án đúng là B.",
    "source_image": "assets/exam_gallery/highres/De_04/Cau_042.webp"
  },
  {
    "id": "MAD101_DE04_043",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 4,
    "chapter_name": "Đề 04: MAD101_FA26_RE_864043 (50 câu)",
    "topic": "Trees / MST (Prim, Kruskal) & Traversals",
    "question": "Which rooted trees are full 3-ary?",
    "question_vn": "Những cây có gốc (rooted trees) nào là cây 3-phân đầy đủ (full 3-ary)?",
    "options": {
      "A": "(ii)",
      "B": "(i) and (iii)",
      "C": "(ii) and (iii)",
      "D": "(i), (ii) and (iii)",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "(ii)",
      "B": "(i) và (iii)",
      "C": "(ii) và (iii)",
      "D": "(i), (ii) và (iii)",
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "A",
    "note": "Một cây có gốc là cây $3$-phân đầy đủ (full $3$-ary tree) nếu mọi đỉnh trong (internal vertex) của nó có đúng $3$ con:\n- Cây (i): mỗi đỉnh trong có 2 con $\\to$ là cây nhị phân (2-ary) đầy đủ, không phải 3-ary.\n- Cây (ii): gốc (hồng) có 3 con (xanh dương), và mỗi nút xanh dương đều có đúng 3 con (xanh lá) $\\to$ là cây 3-ary đầy đủ.\n- Cây (iii): nút $d$ chỉ có 2 con ($h, i$), nút $e$ chỉ có 1 con ($j$), các nút $g, h, i$ có 2 con $\\to$ không phải full 3-ary.\nVậy chỉ có (ii) đúng. Đáp án là A.",
    "source_image": "assets/exam_gallery/highres/De_04/Cau_043.webp",
    "image": "assets/mad101_fe_diagrams/MAD101_DE04_043.webp"
  },
  {
    "id": "MAD101_DE04_044",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 4,
    "chapter_name": "Đề 04: MAD101_FA26_RE_864043 (50 câu)",
    "topic": "Trees / MST (Prim, Kruskal) & Traversals",
    "question": "How many internal vertices does a full 4-ary tree with 34 leaves have?",
    "question_vn": "Một cây 4-phân đầy đủ (full 4-ary tree) có 34 lá (leaves) thì có bao nhiêu đỉnh trong (internal vertices)?",
    "options": {
      "A": "11",
      "B": "12",
      "C": "13",
      "D": "10",
      "E": "14"
    },
    "options_vn": {
      "A": "11",
      "B": "12",
      "C": "13",
      "D": "10",
      "E": "14"
    },
    "correct": "A",
    "note": "Trong một cây $m$-phân đầy đủ có $i$ đỉnh trong và $l$ lá, ta có công thức:\n$$l = (m - 1)i + 1$$\nThay $m = 4$ và $l = 34$:\n$$34 = (4 - 1)i + 1 = 3i + 1 \\implies 3i = 33 \\implies i = 11.$$\nĐáp án đúng là A.",
    "source_image": "assets/exam_gallery/highres/De_04/Cau_044.webp"
  },
  {
    "id": "MAD101_DE04_045",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 4,
    "chapter_name": "Đề 04: MAD101_FA26_RE_864043 (50 câu)",
    "topic": "Trees / Huffman & Prefix Codes",
    "question": "Use Huffman coding to encode the message \"glaciology\". What is the average number of bits required to encode a character?\n\nRound your answer to 2 decimal places.",
    "question_vn": "Sử dụng mã hóa Huffman (Huffman coding) để mã hóa thông điệp \"glaciology\". Số bit trung bình cần thiết để mã hóa một ký tự là bao nhiêu?\n\nLàm tròn kết quả đến 2 chữ số thập phân.",
    "options": {
      "A": "3.00",
      "B": "3.21",
      "C": "2.80",
      "D": "4.00"
    },
    "options_vn": {
      "A": "3.00",
      "B": "3.21",
      "C": "2.80",
      "D": "4.00"
    },
    "correct": "C",
    "note": "Đếm tần suất xuất hiện của từng ký tự trong chuỗi `glaciology` (độ dài 10 ký tự):\n- `g`: 2, `l`: 2, `o`: 2\n- `a`: 1, `c`: 1, `i`: 1, `y`: 1\n\nXây dựng cây Huffman:\n1. Gộp `a`(1) + `c`(1) = 2; gộp `i`(1) + `y`(1) = 2. Lúc này có 5 nút trọng số 2.\n2. Gộp hai nút 2 thành 4; gộp hai nút 2 khác thành 4; còn lại một nút 2.\n3. Gộp nút 2 với một nút 4 thành 6; cuối cùng gộp 4 + 6 = 10.\n\nĐộ dài mã của các ký tự (theo một cây Huffman hợp lệ):\n- 3 ký tự tần suất 2 có độ dài mã lần lượt là 2, 2, 3 (hoặc 2, 2, 2 nếu hai nhánh 1+1 cùng gộp với nhau rồi xuống sâu hơn). Cụ thể tổng số bit của toàn thông điệp luôn bằng:\n  - 3 ký tự tần suất 2 ở độ sâu 2 $\\to 3 \\times 2 \\times 2 = 12$ bit\n  - 4 ký tự tần suất 1 ở độ sâu 4 $\\to 4 \\times 1 \\times 4 = 16$ bit\nTổng số bit = $12 + 16 = 28$ bit.\nSố bit trung bình cho mỗi ký tự là $\\frac{28}{10} = 2.80$. Đáp án đúng là C.",
    "source_image": "assets/exam_gallery/highres/De_04/Cau_045.webp"
  },
  {
    "id": "MAD101_DE04_046",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 4,
    "chapter_name": "Đề 04: MAD101_FA26_RE_864043 (50 câu)",
    "topic": "Trees / Huffman & Prefix Codes",
    "question": "Give the coding scheme\n\na: 001; b: 0001; e: 11; r: 0000; s: 0100; t: 011; x: 0101.\n\nFind the word represented by `011110101011`",
    "question_vn": "Cho bảng mã hóa:\n\na: 001; b: 0001; e: 11; r: 0000; s: 0100; t: 011; x: 0101.\n\nTìm từ được biểu diễn bởi chuỗi bit `011110101011`",
    "options": {
      "A": "test",
      "B": "text",
      "C": "tea",
      "D": "teat"
    },
    "options_vn": {
      "A": "test",
      "B": "text",
      "C": "tea",
      "D": "teat"
    },
    "correct": "B",
    "note": "Đây là mã tiền tố (prefix code) nên giải mã duy nhất từ trái sang phải:\n- `011` $\\to$ `t` (còn lại `110101011`)\n- `11` $\\to$ `e` (còn lại `0101011`)\n- `0101` $\\to$ `x` (còn lại `011`)\n- `011` $\\to$ `t`\nTừ thu được là `text`. Đáp án đúng là B.",
    "source_image": "assets/exam_gallery/highres/De_04/Cau_046.webp"
  },
  {
    "id": "MAD101_DE04_047",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 4,
    "chapter_name": "Đề 04: MAD101_FA26_RE_864043 (50 câu)",
    "topic": "Trees / MST (Prim, Kruskal) & Traversals",
    "question": "Find the prefix notation for the expression\n\n`a / b + (c - d) * e`",
    "question_vn": "Tìm ký pháp tiền tố (prefix notation) cho biểu thức\n\n`a / b + (c - d) * e`",
    "options": {
      "A": "/ab+cd-e*",
      "B": "None of the other choices is correct",
      "C": "+/ab*-cde",
      "D": "ab/cd-e*+"
    },
    "options_vn": {
      "A": "/ab+cd-e*",
      "B": "Không có lựa chọn nào đúng",
      "C": "+/ab*-cde",
      "D": "ab/cd-e*+"
    },
    "correct": "C",
    "note": "Chuyển biểu thức trung tố `a / b + (c - d) * e` sang ký pháp tiền tố (tiền tự - duyệt cây biểu thức theo thứ tự trước):\n- `a / b` $\\to$ `/ a b`\n- `c - d` $\\to$ `- c d`\n- `(c - d) * e` $\\to$ `* - c d e`\n- `(a / b) + ((c - d) * e)` $\\to$ `+ / a b * - c d e`\nViết liền ta được `+/ab*-cde`. Đáp án đúng là C.",
    "source_image": "assets/exam_gallery/highres/De_04/Cau_047.webp"
  },
  {
    "id": "MAD101_DE04_048",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 4,
    "chapter_name": "Đề 04: MAD101_FA26_RE_864043 (50 câu)",
    "topic": "Trees / MST (Prim, Kruskal) & Traversals",
    "question": "Find the value of the prefix expression\n\n$$+ \\; - \\; \\uparrow \\; 3 \\; 2 \\; \\uparrow \\; 2 \\; 3 \\; / \\; 6 \\; - \\; 4 \\; 2$$",
    "question_vn": "Tính giá trị của biểu thức tiền tố (prefix expression)\n\n$$+ \\; - \\; \\uparrow \\; 3 \\; 2 \\; \\uparrow \\; 2 \\; 3 \\; / \\; 6 \\; - \\; 4 \\; 2$$",
    "options": {
      "A": "4",
      "B": "3",
      "C": "5",
      "D": "6",
      "E": "7"
    },
    "options_vn": {
      "A": "4",
      "B": "3",
      "C": "5",
      "D": "6",
      "E": "7"
    },
    "correct": "A",
    "note": "Tính giá trị biểu thức tiền tố từ phải sang trái (hoặc nhóm các phép toán con):\n- `- 4 2` $= 4 - 2 = 2$\n- `/ 6 2` $= 6 / 2 = 3$\n- `↑ 2 3` $= 2^3 = 8$\n- `↑ 3 2` $= 3^2 = 9$\n- `- 9 8` $= 9 - 8 = 1$\n- `+ 1 3` $= 1 + 3 = 4$\nVậy giá trị của biểu thức là $4$. Đáp án đúng là A.",
    "source_image": "assets/exam_gallery/highres/De_04/Cau_048.webp"
  },
  {
    "id": "MAD101_DE04_049",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 4,
    "chapter_name": "Đề 04: MAD101_FA26_RE_864043 (50 câu)",
    "topic": "Trees / MST (Prim, Kruskal) & Traversals",
    "question": "How many edges must be removed from a connected graph with 5 vertices and 8 edges to produce a spanning tree?",
    "question_vn": "Cần loại bỏ bao nhiêu cạnh từ một đồ thị liên thông có 5 đỉnh và 8 cạnh để thu được một cây khung (spanning tree)?",
    "options": {
      "A": "3",
      "B": "4",
      "C": "5",
      "D": "6"
    },
    "options_vn": {
      "A": "3",
      "B": "4",
      "C": "5",
      "D": "6"
    },
    "correct": "B",
    "note": "Một cây khung của đồ thị có $n = 5$ đỉnh luôn có đúng $n - 1 = 5 - 1 = 4$ cạnh.\nĐồ thị ban đầu có $8$ cạnh, nên số cạnh cần loại bỏ để tạo thành cây khung là:\n$$8 - 4 = 4 \\text{ (cạnh)}.$$\nĐáp án đúng là B.",
    "source_image": "assets/exam_gallery/highres/De_04/Cau_049.webp"
  },
  {
    "id": "MAD101_DE04_050",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 4,
    "chapter_name": "Đề 04: MAD101_FA26_RE_864043 (50 câu)",
    "topic": "Trees / MST (Prim, Kruskal) & Traversals",
    "question": "Apply Prim's algorithm, starting from vertex A, for the weighted graph below.\n\nWhich edge is selected THIRD?",
    "question_vn": "Áp dụng thuật toán Prim, bắt đầu từ đỉnh A, cho đồ thị có trọng số bên dưới.\n\nCạnh nào được chọn THỨ BA?",
    "options": {
      "A": "AC",
      "B": "BD",
      "C": "CD",
      "D": "AD",
      "E": "DE"
    },
    "options_vn": {
      "A": "AC",
      "B": "BD",
      "C": "CD",
      "D": "AD",
      "E": "DE"
    },
    "correct": "A",
    "note": "Các cạnh và trọng số trong đồ thị: $AB(1), AD(2), BD(3), AC(4), CD(5), DE(6)$.\nThực hiện thuật toán Prim bắt đầu từ đỉnh $A$:\n1. Tập đỉnh hiện tại $\\{A\\}$: các cạnh nối ra ngoài là $AB(1), AD(2), AC(4)$ $\\to$ chọn **lần 1**: $AB$ (trọng số $1$). Tập đỉnh: $\\{A, B\\}$.\n2. Các cạnh nối từ $\\{A, B\\}$ ra ngoài là $AD(2), BD(3), AC(4)$ $\\to$ chọn **lần 2**: $AD$ (trọng số $2$). Tập đỉnh: $\\{A, B, D\\}$.\n3. Các cạnh nối từ $\\{A, B, D\\}$ ra ngoài là $AC(4), CD(5), DE(6)$ $\\to$ chọn **lần 3**: $AC$ (trọng số $4$).\nVậy cạnh được chọn thứ ba là $AC$. Đáp án đúng là A.",
    "source_image": "assets/exam_gallery/highres/De_04/Cau_050.webp",
    "image": "assets/mad101_fe_diagrams/MAD101_DE04_050.webp"
  },
  {
    "id": "MAD101_DE05_001",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 5,
    "chapter_name": "Đề 05: MAD101_SU26_B5_FE_334451 (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Given the propositions\n$p =$ \"You pass this course\"\n$q =$ \"Your average grade is above 5\"\n$r =$ \"You turn in assignment by the deadline\"\n\nExpress the following sentence into a logical expression:\n*\"You turned in the assignment by the deadline and have an average grade above 5, but you still did not pass this course.\"*\n\n(i) $q \\land r \\land \\neg p$\n(ii) $q \\land r \\rightarrow \\neg p$\n(iii) $p \\land r \\land \\neg q$\n(iv) $\\neg p \\rightarrow (\\neg q \\lor \\neg r)$",
    "question_vn": "Cho các mệnh đề (propositions):\n$p =$ \"Bạn qua môn học này\"\n$q =$ \"Điểm trung bình của bạn trên 5\"\n$r =$ \"Bạn nộp bài tập đúng hạn\"\n\nHãy biểu diễn câu sau thành một biểu thức logic (logical expression):\n*\"Bạn đã nộp bài tập đúng hạn và có điểm trung bình trên 5, nhưng bạn vẫn không qua môn học này.\"*\n\n(i) $q \\land r \\land \\neg p$\n(ii) $q \\land r \\rightarrow \\neg p$\n(iii) $p \\land r \\land \\neg q$\n(iv) $\\neg p \\rightarrow (\\neg q \\lor \\neg r)$",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "A",
    "note": "Phân tích từng vế của câu:\n- \"Bạn đã nộp bài tập đúng hạn\": $r$\n- \"và có điểm trung bình trên 5\": $\\land q$\n- \"nhưng bạn vẫn không qua môn học này\" (từ \"but\"/\"nhưng\" trong logic mệnh đề tương ứng với phép hội $\\land$): $\\land \\neg p$\n\nKết hợp lại ta được $r \\land q \\land \\neg p$, tương đương với $q \\land r \\land \\neg p$, tức là biểu thức (i). Vậy đáp án đúng là A.",
    "source_image": "assets/exam_gallery/highres/De_05/Cau_001.webp"
  },
  {
    "id": "MAD101_DE05_002",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 5,
    "chapter_name": "Đề 05: MAD101_SU26_B5_FE_334451 (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Find the value of the expression\n$$(101101 \\lor 110001) \\oplus 001101$$",
    "question_vn": "Tìm giá trị của biểu thức bit (bitwise expression):\n$$(101101 \\lor 110001) \\oplus 001101$$",
    "options": {
      "A": "101100",
      "B": "110000",
      "C": "001101",
      "D": "111101",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "101100",
      "B": "110000",
      "C": "001101",
      "D": "111101",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "B",
    "note": "Thực hiện từng phép toán theo từng bit (từ trái sang phải):\n1. Phép OR ($\\lor$): $101101 \\lor 110001 = 111101$.\n2. Phép XOR ($\\oplus$): $111101 \\oplus 001101 = 110000$ (hai bit giống nhau cho $0$, khác nhau cho $1$).\n\nVậy kết quả là $110000$, chọn đáp án B.",
    "source_image": "assets/exam_gallery/highres/De_05/Cau_002.webp"
  },
  {
    "id": "MAD101_DE05_003",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 5,
    "chapter_name": "Đề 05: MAD101_SU26_B5_FE_334451 (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Which of the following compound propositions are tautologies?\n\n(i) $(p \\oplus q) \\rightarrow (p \\lor q)$\n(ii) $(p \\lor q) \\rightarrow (p \\oplus q)$",
    "question_vn": "Mệnh đề phức hợp (compound proposition) nào sau đây là hằng đúng (tautology)?\n\n(i) $(p \\oplus q) \\rightarrow (p \\lor q)$\n(ii) $(p \\lor q) \\rightarrow (p \\oplus q)$",
    "options": {
      "A": "Only (i)",
      "B": "Both (i) and (ii)",
      "C": "Only (ii)",
      "D": "None of them is correct"
    },
    "options_vn": {
      "A": "Chỉ (i)",
      "B": "Cả (i) và (ii)",
      "C": "Chỉ (ii)",
      "D": "Không có phát biểu nào đúng"
    },
    "correct": "A",
    "note": "Kiểm tra từng mệnh đề:\n- Với (i): Khi $p \\oplus q$ đúng, $p$ và $q$ phải khác chân trị nhau, tức là có đúng một biến đúng và một biến sai. Khi đó $p \\lor q$ chắc chắn đúng. Vì vậy không bao giờ xảy ra trường hợp $T \\rightarrow F$, nên $(p \\oplus q) \\rightarrow (p \\lor q)$ luôn đúng (là hằng đúng).\n- Với (ii): Chọn $p = T, q = T$. Khi đó $p \\lor q = T$ nhưng $p \\oplus q = F$, suy ra $T \\rightarrow F = F$. Do đó (ii) không phải là hằng đúng.\n\nVậy chỉ có (i) là hằng đúng, chọn đáp án A.",
    "source_image": "assets/exam_gallery/highres/De_05/Cau_003.webp"
  },
  {
    "id": "MAD101_DE05_004",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 5,
    "chapter_name": "Đề 05: MAD101_SU26_B5_FE_334451 (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Which of the following statements are TRUE, where $x$ represents an integer?\n\n(M) $\\exists x [(x > 0) \\land (x^3 < 1)]$\n(N) $\\forall x [(x > 0) \\lor (x^3 < 0)]$",
    "question_vn": "Phát biểu nào sau đây là ĐÚNG, trong đó $x$ là một số nguyên (integer)?\n\n(M) $\\exists x [(x > 0) \\land (x^3 < 1)]$\n(N) $\\forall x [(x > 0) \\lor (x^3 < 0)]$",
    "options": {
      "A": "None of the other choices is correct",
      "B": "Only (M) is True",
      "C": "Only (N) is True",
      "D": "Both (M), (N) are True"
    },
    "options_vn": {
      "A": "Không có lựa chọn nào khác đúng",
      "B": "Chỉ (M) đúng",
      "C": "Chỉ (N) đúng",
      "D": "Cả (M) và (N) đều đúng"
    },
    "correct": "A",
    "note": "Miền giá trị của $x$ là tập số nguyên $\\mathbb{Z}$:\n- Xét (M): Nếu $x \\in \\mathbb{Z}$ và $x > 0$ thì $x \\ge 1$, suy ra $x^3 \\ge 1$, do đó không thể có $x^3 < 1$. Vậy (M) SAI.\n- Xét (N): Với $x = 0 \\in \\mathbb{Z}$, ta có $0 > 0$ (Sai) và $0^3 < 0$ (Sai), nên $(0 > 0) \\lor (0^3 < 0)$ là Sai. Vậy (N) SAI.\n\nVì cả (M) và (N) đều sai nên không có lựa chọn B, C, D nào đúng. Đáp án đúng là A.",
    "source_image": "assets/exam_gallery/highres/De_05/Cau_004.webp"
  },
  {
    "id": "MAD101_DE05_005",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 5,
    "chapter_name": "Đề 05: MAD101_SU26_B5_FE_334451 (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Let\n$C(x) =$ \"$x$ is a student\",\n$D(x) =$ \"$x$ studies Discrete Mathematics\",\nwhere the domain of $x$ consists of all people.\n\nTranslate the sentence into a logical expression:\n**\"Every student studies Discrete Mathematics\"**\n\n(i) $\\forall x (C(x) \\rightarrow D(x))$\n(ii) $\\forall x (C(x) \\land D(x))$\n(iii) $\\exists x (C(x) \\rightarrow D(x))$\n(iv) $\\exists x (C(x) \\land D(x))$",
    "question_vn": "Cho\n$C(x) =$ \"$x$ là sinh viên\",\n$D(x) =$ \"$x$ học môn Toán Rời Rạc\",\nvới miền xác định (domain) của $x$ gồm tất cả mọi người.\n\nHãy dịch câu sau sang biểu thức logic:\n**\"Mọi sinh viên đều học môn Toán Rời Rạc\"**\n\n(i) $\\forall x (C(x) \\rightarrow D(x))$\n(ii) $\\forall x (C(x) \\land D(x))$\n(iii) $\\exists x (C(x) \\rightarrow D(x))$\n(iv) $\\exists x (C(x) \\land D(x))$",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "correct": "A",
    "note": "Vì miền xác định là tất cả mọi người, câu \"Mọi sinh viên đều học môn Toán Rời Rạc\" có nghĩa là: với mọi người $x$, nếu $x$ là sinh viên thì $x$ học môn Toán Rời Rạc, tức là $\\forall x (C(x) \\rightarrow D(x))$.\n(Lưu ý: $\\forall x (C(x) \\land D(x))$ mang nghĩa mọi người trên thế giới đều là sinh viên và đều học Toán Rời Rạc, là sai nghĩa).\nVậy chọn biểu thức (i), đáp án A.",
    "source_image": "assets/exam_gallery/highres/De_05/Cau_005.webp"
  },
  {
    "id": "MAD101_DE05_006",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 5,
    "chapter_name": "Đề 05: MAD101_SU26_B5_FE_334451 (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Translate the sentence into a logical expression with the domain consisting of all real numbers:\n\"The quotient of any two positive real numbers is also positive\"\n\n(i) $\\forall x \\forall y \\left((x > 0) \\land (y > 0) \\longrightarrow \\left(\\frac{x}{y} > 0\\right)\\right)$\n(ii) $\\forall x \\forall y \\left((x > 0) \\land (y > 0) \\land \\left(\\frac{x}{y} > 0\\right)\\right)$\n(iii) $(x > 0) \\land (y > 0) \\longrightarrow \\left(\\frac{x}{y} > 0\\right)$\n(iv) $\\exists x \\exists y \\left((x > 0) \\land (y > 0) \\longrightarrow \\left(\\frac{x}{y} > 0\\right)\\right)$",
    "question_vn": "Hãy dịch câu sau sang biểu thức logic với miền xác định (domain) gồm tất cả các số thực (real numbers):\n\"Thương của hai số thực dương bất kỳ cũng là một số dương\"\n\n(i) $\\forall x \\forall y \\left((x > 0) \\land (y > 0) \\longrightarrow \\left(\\frac{x}{y} > 0\\right)\\right)$\n(ii) $\\forall x \\forall y \\left((x > 0) \\land (y > 0) \\land \\left(\\frac{x}{y} > 0\\right)\\right)$\n(iii) $(x > 0) \\land (y > 0) \\longrightarrow \\left(\\frac{x}{y} > 0\\right)$\n(iv) $\\exists x \\exists y \\left((x > 0) \\land (y > 0) \\longrightarrow \\left(\\frac{x}{y} > 0\\right)\\right)$",
    "options": {
      "A": "(iv)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(i)",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "(iv)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(i)",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "D",
    "note": "Với miền xác định là mọi số thực, phát biểu \"Thương của hai số thực dương bất kỳ cũng là số dương\" được diễn đạt là: với mọi số thực $x$ và $y$, nếu $x > 0$ và $y > 0$ thì $\\frac{x}{y} > 0$. Biểu thức tương ứng là $\\forall x \\forall y ((x > 0) \\land (y > 0) \\longrightarrow (\\frac{x}{y} > 0))$, tức là (i).\n\nĐáp án đúng là D.",
    "source_image": "assets/exam_gallery/highres/De_05/Cau_006.webp"
  },
  {
    "id": "MAD101_DE05_007",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 5,
    "chapter_name": "Đề 05: MAD101_SU26_B5_FE_334451 (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Let $T(x, y)$ mean that \"student $x$ likes cuisine $y$\", where the domain for $x$ consists of all students at your school and the domain for $y$ consists of all cuisines.\n\nTranslate the statement into logical expression:\n*\"There are two students at your school who have the exact same taste (they like exactly the same cuisine)\"*\n\n(i) $\\exists x \\exists y \\forall z (T(x, z) \\leftrightarrow T(y, z))$\n(ii) $\\exists x \\forall y \\forall z (T(x, z) \\leftrightarrow T(y, z))$\n(iii) $\\forall x \\forall y \\exists z (T(x, z) \\leftrightarrow T(y, z))$\n(iv) $\\exists x \\exists y \\exists z (T(x, z) \\leftrightarrow T(y, z))$",
    "question_vn": "Cho vị từ (predicate) $T(x, y)$ có nghĩa là \"sinh viên $x$ thích món ăn/ẩm thực $y$\", trong đó miền xác định của $x$ gồm tất cả sinh viên ở trường bạn và miền xác định của $y$ gồm tất cả các món ăn.\n\nHãy dịch phát biểu sau sang biểu thức logic:\n*\"Có hai sinh viên ở trường bạn có khẩu vị giống hệt nhau (họ thích chính xác cùng các món ăn)\"*\n\n(i) $\\exists x \\exists y \\forall z (T(x, z) \\leftrightarrow T(y, z))$\n(ii) $\\exists x \\forall y \\forall z (T(x, z) \\leftrightarrow T(y, z))$\n(iii) $\\forall x \\forall y \\exists z (T(x, z) \\leftrightarrow T(y, z))$\n(iv) $\\exists x \\exists y \\exists z (T(x, z) \\leftrightarrow T(y, z))$",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "A",
    "note": "Để diễn đạt \"tồn tại hai sinh viên $x, y$ có khẩu vị giống hệt nhau\" (với mọi món ăn $z$, $x$ thích $z$ khi và chỉ khi $y$ thích $z$), ta sử dụng cặp lượng từ tồn tại cho hai sinh viên $\\exists x \\exists y$ và lượng từ với mọi cho món ăn $\\forall z$, kết hợp với phép tương đương $T(x, z) \\leftrightarrow T(y, z)$.\n\nDo đó biểu thức chuẩn theo bài tập trong giáo trình Rosen (Section 1.5) là (i): $\\exists x \\exists y \\forall z (T(x, z) \\leftrightarrow T(y, z))$ (lưu ý về mặt hình thức chặt chẽ có thể bổ sung $x \\neq y$, nhưng trong bốn phương án so sánh thứ tự lượng từ ở đây thì (i) là biểu thức đúng). Vậy đáp án là A.",
    "source_image": "assets/exam_gallery/highres/De_05/Cau_007.webp"
  },
  {
    "id": "MAD101_DE05_008",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 5,
    "chapter_name": "Đề 05: MAD101_SU26_B5_FE_334451 (50 câu)",
    "topic": "Proofs & Rules of Inference",
    "question": "Recall some rules of inference:\n\n| Rule | Form |\n|---|---|\n| Modus ponens | $p \\land (p \\rightarrow q) \\rightarrow q$ |\n| Modus tollens | $\\neg q \\land (p \\rightarrow q) \\rightarrow \\neg p$ |\n| Hypothetical syllogism | $(p \\rightarrow q) \\land (q \\rightarrow r) \\rightarrow (p \\rightarrow r)$ |\n| Disjunctive syllogism | $[(p \\lor q) \\land \\neg p] \\rightarrow q$ |\n\nDetermine the rule used in the argument:\n*\"If I wake up early then I will read a book. I woke up early today. Therefore I will read a book.\"*",
    "question_vn": "Nhắc lại một số quy tắc suy diễn (rules of inference):\n\n| Quy tắc | Dạng thức |\n|---|---|\n| Modus ponens | $p \\land (p \\rightarrow q) \\rightarrow q$ |\n| Modus tollens | $\\neg q \\land (p \\rightarrow q) \\rightarrow \\neg p$ |\n| Tam đoạn luận giả định (Hypothetical syllogism) | $(p \\rightarrow q) \\land (q \\rightarrow r) \\rightarrow (p \\rightarrow r)$ |\n| Tam đoạn luận tuyển (Disjunctive syllogism) | $[(p \\lor q) \\land \\neg p] \\rightarrow q$ |\n\nXác định quy tắc được sử dụng trong lập luận sau:\n*\"Nếu tôi dậy sớm thì tôi sẽ đọc sách. Hôm nay tôi đã dậy sớm. Do đó tôi sẽ đọc sách.\"*",
    "options": {
      "A": "Modus ponens",
      "B": "Modus tollens",
      "C": "Hypothetical syllogism",
      "D": "Disjunctive syllogism",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "Modus ponens",
      "B": "Modus tollens",
      "C": "Hypothetical syllogism",
      "D": "Disjunctive syllogism",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "A",
    "note": "Đặt $p =$ \"Tôi dậy sớm\" và $q =$ \"Tôi sẽ đọc sách\".\nLập luận gồm các tiền đề: $p \\rightarrow q$ và $p$, từ đó suy ra kết luận $q$.\nĐây chính là dạng thức $[p \\land (p \\rightarrow q)] \\rightarrow q$, tức là quy tắc **Modus ponens**. Vậy chọn đáp án A.",
    "source_image": "assets/exam_gallery/highres/De_05/Cau_008.webp"
  },
  {
    "id": "MAD101_DE05_009",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 5,
    "chapter_name": "Đề 05: MAD101_SU26_B5_FE_334451 (50 câu)",
    "topic": "Sets, Functions & Sequences / Matrices",
    "question": "Find the cardinality of the set\n$$\\{1, \\{1\\}, 1, 3, \\{1, 3\\}\\}$$",
    "question_vn": "Tìm lực lượng (cardinality — số phần tử phân biệt) của tập hợp:\n$$\\{1, \\{1\\}, 1, 3, \\{1, 3\\}\\}$$",
    "options": {
      "A": "2",
      "B": "3",
      "C": "5",
      "D": "4",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "2",
      "B": "3",
      "C": "5",
      "D": "4",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "D",
    "note": "Trong tập hợp, các phần tử trùng lặp chỉ được tính một lần. Liệt kê các phần tử phân biệt của tập $\\{1, \\{1\\}, 1, 3, \\{1, 3\\}\\}$:\n1. $1$\n2. $\\{1\\}$\n3. $3$\n4. $\\{1, 3\\}$\n\nSố phần tử phân biệt là $4$. Vậy chọn đáp án D.",
    "source_image": "assets/exam_gallery/highres/De_05/Cau_009.webp"
  },
  {
    "id": "MAD101_DE05_010",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 5,
    "chapter_name": "Đề 05: MAD101_SU26_B5_FE_334451 (50 câu)",
    "topic": "Sets, Functions & Sequences / Matrices",
    "question": "Let $U = \\{1, 2, 3, 4, 5, 6, 7, 8, 9, 10\\}$. Find the bit string representation of the subset $\\{2, 5, 7, 9\\}$.",
    "question_vn": "Cho tập vũ trụ (universal set) $U = \\{1, 2, 3, 4, 5, 6, 7, 8, 9, 10\\}$. Tìm biểu diễn xâu bit (bit string representation) của tập con $\\{2, 5, 7, 9\\}$.",
    "options": {
      "A": "1001010100",
      "B": "0101010010",
      "C": "1011010101",
      "D": "0100101010",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "1001010100",
      "B": "0101010010",
      "C": "1011010101",
      "D": "0100101010",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "D",
    "note": "Sắp xếp các phần tử của $U$ theo thứ tự tăng dần: $1, 2, 3, 4, 5, 6, 7, 8, 9, 10$.\nBit ở vị trí thứ $i$ bằng $1$ nếu phần tử thứ $i$ thuộc tập con $\\{2, 5, 7, 9\\}$, ngược lại bằng $0$:\n- Vị trí $1, 3, 4, 6, 8, 10 \\rightarrow 0$\n- Vị trí $2, 5, 7, 9 \\rightarrow 1$\n\nTa thu được xâu bit 10 ký tự: `0100101010`. Vậy chọn đáp án D.",
    "source_image": "assets/exam_gallery/highres/De_05/Cau_010.webp"
  },
  {
    "id": "MAD101_DE05_011",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 5,
    "chapter_name": "Đề 05: MAD101_SU26_B5_FE_334451 (50 câu)",
    "topic": "Sets, Functions & Sequences / Matrices",
    "question": "Given that the bit string representations for the subsets $A$ and $B$ are `11 0000 1100` and `11 0011 0010`. What is the bit string representation for the set $A \\oplus B$?",
    "question_vn": "Cho biết biểu diễn xâu bit (bit string) của hai tập con $A$ và $B$ lần lượt là `11 0000 1100` và `11 0011 0010`. Biểu diễn xâu bit của tập hợp hiệu đối xứng (symmetric difference) $A \\oplus B$ là gì?",
    "options": {
      "A": "00 0011 1110",
      "B": "11 0000 1101",
      "C": "11 0011 1110",
      "D": "00 1100 0001"
    },
    "options_vn": {
      "A": "00 0011 1110",
      "B": "11 0000 1101",
      "C": "11 0011 1110",
      "D": "00 1100 0001"
    },
    "correct": "A",
    "note": "Hiệu đối xứng $A \\oplus B$ tương ứng với phép XOR từng bit của hai xâu bit:\n`11 0000 1100` $\\oplus$ `11 0011 0010`:\n- `11` $\\oplus$ `11` = `00`\n- `0000` $\\oplus$ `0011` = `0011`\n- `1100` $\\oplus$ `0010` = `1110`\n\nKết quả là `00 0011 1110`, chọn đáp án A.",
    "source_image": "assets/exam_gallery/highres/De_05/Cau_011.webp"
  },
  {
    "id": "MAD101_DE05_012",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 5,
    "chapter_name": "Đề 05: MAD101_SU26_B5_FE_334451 (50 câu)",
    "topic": "Sets, Functions & Sequences / Matrices",
    "question": "Find the composite function $(f \\circ g)(x) = f(g(x))$ given that $f(x) = 2x$ and $g(x) = x^2$.\n\n(i) $2x^2$\n(ii) $x^2$\n(iii) $4x^2$\n(iv) $3x^2$",
    "question_vn": "Tìm hàm hợp (composite function) $(f \\circ g)(x) = f(g(x))$ biết rằng $f(x) = 2x$ và $g(x) = x^2$.\n\n(i) $2x^2$\n(ii) $x^2$\n(iii) $4x^2$\n(iv) $3x^2$",
    "options": {
      "A": "(iv)",
      "B": "None of the other choices is correct",
      "C": "(iii)",
      "D": "(ii)",
      "E": "(i)"
    },
    "options_vn": {
      "A": "(iv)",
      "B": "Không có lựa chọn nào khác đúng",
      "C": "(iii)",
      "D": "(ii)",
      "E": "(i)"
    },
    "correct": "E",
    "note": "Thay $g(x) = x^2$ vào hàm $f$:\n$$(f \\circ g)(x) = f(g(x)) = f(x^2) = 2x^2$$\n\nBiểu thức đúng là (i), tương ứng với đáp án E.",
    "source_image": "assets/exam_gallery/highres/De_05/Cau_012.webp"
  },
  {
    "id": "MAD101_DE05_013",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 5,
    "chapter_name": "Đề 05: MAD101_SU26_B5_FE_334451 (50 câu)",
    "topic": "Sets, Functions & Sequences / Matrices",
    "question": "Let $f$ be the function from $\\mathbf{N}$ to $\\mathbf{N}$ such that $f(x) = \\lfloor x/2 \\rfloor$. Which of the following statements is true?",
    "question_vn": "Cho $f$ là hàm từ $\\mathbf{N}$ vào $\\mathbf{N}$ xác định bởi $f(x) = \\lfloor x/2 \\rfloor$. Phát biểu nào sau đây là đúng?",
    "options": {
      "A": "f is onto but not one-to-one",
      "B": "f is one-to-one but not onto",
      "C": "f is a bijection",
      "D": "f is neither one-to-one nor onto"
    },
    "options_vn": {
      "A": "f là toàn ánh (onto) nhưng không phải đơn ánh (one-to-one)",
      "B": "f là đơn ánh (one-to-one) nhưng không phải toàn ánh (onto)",
      "C": "f là song ánh (bijection)",
      "D": "f không phải đơn ánh cũng không phải toàn ánh"
    },
    "correct": "A",
    "note": "Trong giáo trình Toán Rời Rạc (Rosen), $\\mathbf{N} = \\{0, 1, 2, 3, \\dots\\}$:\n- Kiểm tra đơn ánh (one-to-one): Ta có $f(0) = \\lfloor 0/2 \\rfloor = 0$ và $f(1) = \\lfloor 1/2 \\rfloor = 0$. Vì $0 \\neq 1$ mà $f(0) = f(1)$, nên $f$ **không phải** đơn ánh.\n- Kiểm tra toàn ánh (onto): Với mọi $y \\in \\mathbf{N}$, chọn $x = 2y \\in \\mathbf{N}$, ta có $f(2y) = \\lfloor 2y/2 \\rfloor = y$. Do đó mọi phần tử thuộc tập đích đều có tạo ảnh, nên $f$ **là toàn ánh**.\n\nVậy chọn đáp án A.",
    "source_image": "assets/exam_gallery/highres/De_05/Cau_013.webp"
  },
  {
    "id": "MAD101_DE05_014",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 5,
    "chapter_name": "Đề 05: MAD101_SU26_B5_FE_334451 (50 câu)",
    "topic": "Counting / Combinatorics & Probability",
    "question": "Given sequence number $1; 2; 3; 4; 5; \\dots; 24; 25$. How many digits are there in total?",
    "question_vn": "Cho dãy các số $1; 2; 3; 4; 5; \\dots; 24; 25$. Hỏi có tổng cộng bao nhiêu chữ số (digits)?",
    "options": {
      "A": "40",
      "B": "42",
      "C": "39",
      "D": "43",
      "E": "41"
    },
    "options_vn": {
      "A": "40",
      "B": "42",
      "C": "39",
      "D": "43",
      "E": "41"
    },
    "correct": "E",
    "note": "Chia dãy số thành 2 nhóm:\n- Các số có 1 chữ số (từ $1$ đến $9$): có $9$ số $\\Rightarrow 9 \\times 1 = 9$ chữ số.\n- Các số có 2 chữ số (từ $10$ đến $25$): có $25 - 10 + 1 = 16$ số $\\Rightarrow 16 \\times 2 = 32$ chữ số.\n\nTổng số chữ số là $9 + 32 = 41$. Chọn đáp án E.",
    "source_image": "assets/exam_gallery/highres/De_05/Cau_014.webp"
  },
  {
    "id": "MAD101_DE05_015",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 5,
    "chapter_name": "Đề 05: MAD101_SU26_B5_FE_334451 (50 câu)",
    "topic": "Algorithms & Complexity",
    "question": "Given the algorithm to find the maximum element of a list:\n\n```text\nProcedure Max (a1, a2, ..., an: integers)\nMax := a1\nfor i := 2 to n do\n    if Max < ai then Max := ai\n```\n\nIf the input is the sequence $4, 1, 5, 2, 3, 9, 7$, then all the values of the variable `Max` are \\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_",
    "question_vn": "Cho thuật toán tìm phần tử lớn nhất trong một danh sách:\n\n```text\nProcedure Max (a1, a2, ..., an: integers)\nMax := a1\nfor i := 2 to n do\n    if Max < ai then Max := ai\n```\n\nNếu đầu vào là dãy $4, 1, 5, 2, 3, 9, 7$, thì tất cả các giá trị mà biến `Max` nhận được lần lượt là \\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_",
    "options": {
      "A": "4, 1, 5, 9",
      "B": "4, 5, 9, 7",
      "C": "1, 4, 5, 2, 9, 7",
      "D": "4, 5, 9"
    },
    "options_vn": {
      "A": "4, 1, 5, 9",
      "B": "4, 5, 9, 7",
      "C": "1, 4, 5, 2, 9, 7",
      "D": "4, 5, 9"
    },
    "correct": "D",
    "note": "Theo dõi sự thay đổi của biến `Max` qua từng bước với dãy $a = (4, 1, 5, 2, 3, 9, 7)$:\n- Khởi tạo: `Max := a1 = 4`\n- $i = 2, a_2 = 1$: $4 < 1$ (Sai) $\\rightarrow$ `Max` giữ nguyên $4$\n- $i = 3, a_3 = 5$: $4 < 5$ (Đúng) $\\rightarrow$ `Max := 5`\n- $i = 4, a_4 = 2$: $5 < 2$ (Sai)\n- $i = 5, a_5 = 3$: $5 < 3$ (Sai)\n- $i = 6, a_6 = 9$: $5 < 9$ (Đúng) $\\rightarrow$ `Max := 9`\n- $i = 7, a_7 = 7$: $9 < 7$ (Sai)\n\nCác giá trị của `Max` là `4, 5, 9`. Chọn đáp án D.",
    "source_image": "assets/exam_gallery/highres/De_05/Cau_015.webp"
  },
  {
    "id": "MAD101_DE05_016",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 5,
    "chapter_name": "Đề 05: MAD101_SU26_B5_FE_334451 (50 câu)",
    "topic": "Algorithms & Complexity",
    "question": "Given the Binary search algorithm:\n\n```text\nprocedure Binarysearch(a1 < a2 < ... < an, x: integer)\ni := 1\nj := n\nwhile (i < j)\n    m := floor((i + j) / 2)\n    if x > am then i := m + 1\n    else j := m\nif x = ai then location := i\nelse location := 0\n```\n\nIf input $= 2, 4, 5, 7, 8, 9, 10, 13$ and $x = 11$, after the second time of dividing into sublists, the sublist to be considered is \\_\\_",
    "question_vn": "Cho thuật toán tìm kiếm nhị phân (Binary search):\n\n```text\nprocedure Binarysearch(a1 < a2 < ... < an, x: integer)\ni := 1\nj := n\nwhile (i < j)\n    m := floor((i + j) / 2)\n    if x > am then i := m + 1\n    else j := m\nif x = ai then location := i\nelse location := 0\n```\n\nNếu đầu vào là $2, 4, 5, 7, 8, 9, 10, 13$ và $x = 11$, sau lần chia thành danh sách con thứ hai, danh sách con cần xét tiếp là \\_\\_",
    "options": {
      "A": "10, 13",
      "B": "9, 10, 13",
      "C": "9, 10",
      "D": "10"
    },
    "options_vn": {
      "A": "10, 13",
      "B": "9, 10, 13",
      "C": "9, 10",
      "D": "10"
    },
    "correct": "A",
    "note": "Đánh chỉ số mảng từ $1$ đến $n=8$: $a_1=2, a_2=4, a_3=5, a_4=7, a_5=8, a_6=9, a_7=10, a_8=13$.\nKhởi tạo $i = 1, j = 8$:\n- **Lần chia 1**: $m = \\lfloor (1 + 8)/2 \\rfloor = 4$, $a_4 = 7$. Vì $x = 11 > 7$, ta gán $i := 4 + 1 = 5$ (và $j = 8$). Danh sách con còn lại là $a_5, a_6, a_7, a_8 = 8, 9, 10, 13$.\n- **Lần chia 2**: $m = \\lfloor (5 + 8)/2 \\rfloor = 6$, $a_6 = 9$. Vì $x = 11 > 9$, ta gán $i := 6 + 1 = 7$ (và $j = 8$). Danh sách con cần xét tiếp là $a_7, a_8 = 10, 13$.\n\nVậy chọn đáp án A.",
    "source_image": "assets/exam_gallery/highres/De_05/Cau_016.webp"
  },
  {
    "id": "MAD101_DE05_017",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 5,
    "chapter_name": "Đề 05: MAD101_SU26_B5_FE_334451 (50 câu)",
    "topic": "Algorithms & Complexity",
    "question": "Find the smallest integer $n$ such that the following function is $O(x^n)$.\n$$\\frac{x^5 \\log x - x^4 + \\log^{10} x}{x \\log^2 x - 1}$$",
    "question_vn": "Tìm số nguyên $n$ nhỏ nhất sao cho hàm số sau thuộc lớp $O(x^n)$ (Big-O):\n$$\\frac{x^5 \\log x - x^4 + \\log^{10} x}{x \\log^2 x - 1}$$",
    "options": {
      "A": "3",
      "B": "4",
      "C": "7",
      "D": "8",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "3",
      "B": "4",
      "C": "7",
      "D": "8",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "B",
    "note": "Xét bậc tăng trưởng của tử số và mẫu số khi $x \\to \\infty$:\n- Tử số: $x^5 \\log x - x^4 + \\log^{10} x = O(x^5 \\log x)$ (số hạng trội là $x^5 \\log x$).\n- Mẫu số: $x \\log^2 x - 1 \\sim x \\log^2 x$.\n- Do đó biểu thức ban đầu có dạng tiệm cận $\\frac{x^5 \\log x}{x \\log^2 x} = \\frac{x^4}{\\log x}$.\n\nVì $\\frac{x^4}{\\log x} \\le x^4$ với mọi $x$ đủ lớn nên hàm số là $O(x^4)$. Tuy nhiên với $n = 3$, $\\lim_{x\\to\\infty} \\frac{x^4/\\log x}{x^3} = \\lim_{x\\to\\infty} \\frac{x}{\\log x} = \\infty$, nên hàm không phải là $O(x^3)$.\nVậy số nguyên $n$ nhỏ nhất là $4$, chọn đáp án B.",
    "source_image": "assets/exam_gallery/highres/De_05/Cau_017.webp"
  },
  {
    "id": "MAD101_DE05_018",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 5,
    "chapter_name": "Đề 05: MAD101_SU26_B5_FE_334451 (50 câu)",
    "topic": "Algorithms & Complexity",
    "question": "Given the algorithm:\n\n```text\nProcedure NMT(a11, a12, ..., ann, b11, b12, ..., bnn : integer)\nfor i := 1 to n do\n    for j := 1 to n do\n        cij := 0;\nfor i := 1 to n do\n    for j := 1 to n do\n        for k := 1 to n do\n            cij := cij + aik * bkj;\n```\n\nIf $n = 5$, how many multiplications are required?",
    "question_vn": "Cho thuật toán nhân ma trận sau:\n\n```text\nProcedure NMT(a11, a12, ..., ann, b11, b12, ..., bnn : integer)\nfor i := 1 to n do\n    for j := 1 to n do\n        cij := 0;\nfor i := 1 to n do\n    for j := 1 to n do\n        for k := 1 to n do\n            cij := cij + aik * bkj;\n```\n\nNếu $n = 5$, thuật toán cần thực hiện bao nhiêu phép nhân (multiplications)?",
    "options": {
      "A": "125",
      "B": "250",
      "C": "5",
      "D": "25",
      "E": "1"
    },
    "options_vn": {
      "A": "125",
      "B": "250",
      "C": "5",
      "D": "25",
      "E": "1"
    },
    "correct": "A",
    "note": "Trong cặp vòng lặp đầu tiên không có phép nhân nào.\nTrong cụm 3 vòng lặp lồng nhau `for i := 1 to n`, `for j := 1 to n`, `for k := 1 to n`, câu lệnh `cij := cij + aik * bkj` thực hiện đúng $1$ phép nhân ở mỗi lần lặp.\nSố lần lặp tổng cộng là $n \\times n \\times n = n^3$. Với $n = 5$, số phép nhân là $5^3 = 125$.\n\nVậy chọn đáp án A.",
    "source_image": "assets/exam_gallery/highres/De_05/Cau_018.webp"
  },
  {
    "id": "MAD101_DE05_019",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 5,
    "chapter_name": "Đề 05: MAD101_SU26_B5_FE_334451 (50 câu)",
    "topic": "Number Theory / Modular Arithmetic",
    "question": "Let $\\{x_n\\}$ be a sequence of pseudorandom numbers such that\n$$x_0 = 2,$$\n$$x_{n+1} = 3x_n \\bmod 11 \\quad \\text{for } n \\ge 0$$\nFind the least positive integer $k$ such that $x_k = x_0$.",
    "question_vn": "Cho $\\{x_n\\}$ là một dãy số giả ngẫu nhiên (pseudorandom numbers) thỏa mãn:\n$$x_0 = 2,$$\n$$x_{n+1} = 3x_n \\bmod 11 \\quad \\text{với } n \\ge 0$$\nTìm số nguyên dương $k$ nhỏ nhất sao cho $x_k = x_0$.",
    "options": {
      "A": "2",
      "B": "4",
      "C": "5",
      "D": "10",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "2",
      "B": "4",
      "C": "5",
      "D": "10",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "C",
    "note": "Tính lần lượt các số hạng của dãy:\n- $x_0 = 2$\n- $x_1 = 3 \\cdot 2 \\bmod 11 = 6$\n- $x_2 = 3 \\cdot 6 \\bmod 11 = 18 \\bmod 11 = 7$\n- $x_3 = 3 \\cdot 7 \\bmod 11 = 21 \\bmod 11 = 10$\n- $x_4 = 3 \\cdot 10 \\bmod 11 = 30 \\bmod 11 = 8$\n- $x_5 = 3 \\cdot 8 \\bmod 11 = 24 \\bmod 11 = 2 = x_0$\n\nVậy số nguyên dương $k$ nhỏ nhất để $x_k = x_0$ là $k = 5$. Chọn đáp án C.",
    "source_image": "assets/exam_gallery/highres/De_05/Cau_019.webp"
  },
  {
    "id": "MAD101_DE05_020",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 5,
    "chapter_name": "Đề 05: MAD101_SU26_B5_FE_334451 (50 câu)",
    "topic": "Number Theory / Modular Arithmetic",
    "question": "Let $a = 137 \\operatorname{div} 31$ and $b = -137 \\operatorname{div} 31$. Find $a + b$.",
    "question_vn": "Cho $a = 137 \\operatorname{div} 31$ và $b = -137 \\operatorname{div} 31$. Hãy tính $a + b$.",
    "options": {
      "A": "-1",
      "B": "4",
      "C": "0",
      "D": "-2",
      "E": "3"
    },
    "options_vn": {
      "A": "-1",
      "B": "4",
      "C": "0",
      "D": "-2",
      "E": "3"
    },
    "correct": "A",
    "note": "Theo thuật toán chia (Division Algorithm) trong Toán Rời Rạc, với $x = q d + r$ và $0 \\le r < d$ thì $q = x \\operatorname{div} d$:\n- Với $137$ chia cho $31$: $137 = 4 \\times 31 + 13$ ($0 \\le 13 < 31$), suy ra $a = 137 \\operatorname{div} 31 = 4$.\n- Với $-137$ chia cho $31$: $-137 = (-5) \\times 31 + 18$ ($0 \\le 18 < 31$), suy ra $b = -137 \\operatorname{div} 31 = -5$.\n\nVậy $a + b = 4 + (-5) = -1$. Chọn đáp án A.",
    "source_image": "assets/exam_gallery/highres/De_05/Cau_020.webp"
  },
  {
    "id": "MAD101_DE05_021",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 5,
    "chapter_name": "Đề 05: MAD101_SU26_B5_FE_334451 (50 câu)",
    "topic": "Number Theory / Modular Arithmetic",
    "question": "Let $a, b$ be integers such that\n$$\\gcd(a, b) = 5^2 \\cdot 13^5 \\cdot 11^2 \\quad \\text{and} \\quad \\operatorname{lcm}(a, b) = 2^5 \\cdot 5^4 \\cdot 11^{13} \\cdot 13^7.$$\nChoose correct statements:\n\n(i) $a = 2^5 \\cdot 5^4 \\cdot 11^{13} \\cdot 13^5$ and $b = 5^2 \\cdot 11^2 \\cdot 13^7$\n(ii) $a = 2^5 \\cdot 5^4 \\cdot 11^{13}$ and $b = 5^2 \\cdot 11^2 \\cdot 13^7$\n(iii) $a = 2^5 \\cdot 5^2 \\cdot 11^2 \\cdot 13^5$ and $b = 5^4 \\cdot 11^{13} \\cdot 13^7$",
    "question_vn": "Cho $a, b$ là các số nguyên sao cho:\n$$\\gcd(a, b) = 5^2 \\cdot 13^5 \\cdot 11^2 \\quad \\text{và} \\quad \\operatorname{lcm}(a, b) = 2^5 \\cdot 5^4 \\cdot 11^{13} \\cdot 13^7.$$\nChọn các khẳng định đúng:\n\n(i) $a = 2^5 \\cdot 5^4 \\cdot 11^{13} \\cdot 13^5$ và $b = 5^2 \\cdot 11^2 \\cdot 13^7$\n(ii) $a = 2^5 \\cdot 5^4 \\cdot 11^{13}$ và $b = 5^2 \\cdot 11^2 \\cdot 13^7$\n(iii) $a = 2^5 \\cdot 5^2 \\cdot 11^2 \\cdot 13^5$ và $b = 5^4 \\cdot 11^{13} \\cdot 13^7$",
    "options": {
      "A": "Only (i)",
      "B": "Only (ii)",
      "C": "Only (iii)",
      "D": "(i) and (ii)",
      "E": "(i) and (iii)"
    },
    "options_vn": {
      "A": "Chỉ (i)",
      "B": "Chỉ (ii)",
      "C": "Chỉ (iii)",
      "D": "(i) và (ii)",
      "E": "(i) và (iii)"
    },
    "correct": "E",
    "note": "Viết theo thứ tự các thừa số nguyên tố $(2, 5, 11, 13)$:\n- $\\gcd(a, b) = 2^0 \\cdot 5^2 \\cdot 11^2 \\cdot 13^5$\n- $\\operatorname{lcm}(a, b) = 2^5 \\cdot 5^4 \\cdot 11^{13} \\cdot 13^7$\nVới mỗi thừa số nguyên tố $p$, cặp số mũ trong $a$ và $b$ phải có $\\min$ bằng số mũ trong $\\gcd$ và $\\max$ bằng số mũ trong $\\operatorname{lcm}$:\n- Với (i): $a \\leftrightarrow (5, 4, 13, 5)$ và $b \\leftrightarrow (0, 2, 2, 7)$. Lấy $\\min$ được $(0, 2, 2, 5)$ và $\\max$ được $(5, 4, 13, 7)$ $\\rightarrow$ **Đúng**.\n- Với (ii): $a \\leftrightarrow (5, 4, 13, 0)$ và $b \\leftrightarrow (0, 2, 2, 7)$. Số mũ của $13$ có $\\min(0, 7) = 0 \\neq 5$ $\\rightarrow$ **Sai**.\n- Với (iii): $a \\leftrightarrow (5, 2, 2, 5)$ và $b \\leftrightarrow (0, 4, 13, 7)$. Lấy $\\min$ được $(0, 2, 2, 5)$ và $\\max$ được $(5, 4, 13, 7)$ $\\rightarrow$ **Đúng**.\n\nVậy cả (i) và (iii) đều đúng, chọn đáp án E.",
    "source_image": "assets/exam_gallery/highres/De_05/Cau_021.webp"
  },
  {
    "id": "MAD101_DE05_022",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 5,
    "chapter_name": "Đề 05: MAD101_SU26_B5_FE_334451 (50 câu)",
    "topic": "Number Theory / Modular Arithmetic",
    "question": "If the product of two integers is $2^6 3^7 5^2 7^3$ and their greatest common divisor is $2^2 3^3 5$, then their least common multiple is \\_\\_\\_\\_\\_\\_\\_\\_\\_\\_",
    "question_vn": "Nếu tích của hai số nguyên bằng $2^6 3^7 5^2 7^3$ và ước chung lớn nhất (greatest common divisor) của chúng là $2^2 3^3 5$, thì bội chung nhỏ nhất (least common multiple) của chúng là \\_\\_\\_\\_\\_\\_\\_\\_\\_\\_",
    "options": {
      "A": "3,333,960",
      "B": "2,222,640",
      "C": "3,111,696",
      "D": "1,968,300",
      "E": "None of the other choices"
    },
    "options_vn": {
      "A": "3,333,960",
      "B": "2,222,640",
      "C": "3,111,696",
      "D": "1,968,300",
      "E": "Không có lựa chọn nào khác"
    },
    "correct": "B",
    "note": "Áp dụng công thức $\\gcd(a, b) \\cdot \\operatorname{lcm}(a, b) = a \\cdot b$:\n$$\\operatorname{lcm}(a, b) = \\frac{2^6 3^7 5^2 7^3}{2^2 3^3 5} = 2^4 \\cdot 3^4 \\cdot 5^1 \\cdot 7^3$$\nTính giá trị cụ thể:\n$$16 \\times 81 \\times 5 \\times 343 = 80 \\times 27\\,783 = 2\\,222\\,640$$\n\nVậy đáp án đúng là B.",
    "source_image": "assets/exam_gallery/highres/De_05/Cau_022.webp"
  },
  {
    "id": "MAD101_DE05_023",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 5,
    "chapter_name": "Đề 05: MAD101_SU26_B5_FE_334451 (50 câu)",
    "topic": "Number Theory / Modular Arithmetic",
    "question": "Find the product of $a = (1110)_2$ and $b = (1011)_2$.",
    "question_vn": "Tìm tích của hai số nhị phân $a = (1110)_2$ và $b = (1011)_2$.",
    "options": {
      "A": "10011010",
      "B": "11001001",
      "C": "10001110",
      "D": "11110000",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "10011010",
      "B": "11001001",
      "C": "10001110",
      "D": "11110000",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "A",
    "note": "Đổi sang hệ thập phân để kiểm tra nhanh:\n- $a = (1110)_2 = 8 + 4 + 2 = 14$\n- $b = (1011)_2 = 8 + 2 + 1 = 11$\n- Tích $a \\cdot b = 14 \\times 11 = 154$\n\nĐổi $154$ sang hệ nhị phân:\n$154 = 128 + 16 + 8 + 2 = 2^7 + 2^4 + 2^3 + 2^1 = (10011010)_2$.\n\nVậy chọn đáp án A.",
    "source_image": "assets/exam_gallery/highres/De_05/Cau_023.webp"
  },
  {
    "id": "MAD101_DE05_024",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 5,
    "chapter_name": "Đề 05: MAD101_SU26_B5_FE_334451 (50 câu)",
    "topic": "Number Theory / Modular Arithmetic",
    "question": "Convert $(122)_3$ to base 7 expansion.\n\n(i) $(65)_7$\n(ii) $(233)_7$\n(iii) $(23)_7$\n(iv) $(17)_7$",
    "question_vn": "Chuyển đổi số $(122)_3$ sang biểu diễn ở cơ số $7$ (base 7 expansion).\n\n(i) $(65)_7$\n(ii) $(233)_7$\n(iii) $(23)_7$\n(iv) $(17)_7$",
    "options": {
      "A": "(ii)",
      "B": "(i)",
      "C": "None of the other choices is correct",
      "D": "(iv)",
      "E": "(iii)"
    },
    "options_vn": {
      "A": "(ii)",
      "B": "(i)",
      "C": "Không có lựa chọn nào khác đúng",
      "D": "(iv)",
      "E": "(iii)"
    },
    "correct": "E",
    "note": "Bước 1: Đổi từ cơ số $3$ sang cơ số $10$:\n$$(122)_3 = 1 \\cdot 3^2 + 2 \\cdot 3^1 + 2 \\cdot 3^0 = 9 + 6 + 2 = 17_{10}$$\nBước 2: Đổi $17_{10}$ sang cơ số $7$:\n$$17 = 2 \\times 7 + 3 \\implies (23)_7$$\n\nKết quả là (iii), tương ứng với đáp án E.",
    "source_image": "assets/exam_gallery/highres/De_05/Cau_024.webp"
  },
  {
    "id": "MAD101_DE05_025",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 5,
    "chapter_name": "Đề 05: MAD101_SU26_B5_FE_334451 (50 câu)",
    "topic": "Induction & Recursion",
    "question": "Find the correct order of steps of a proof by induction method for the problem:\n*\"Prove that for all positive integers $n$ we have $n^3 + 2n$ is divisible by $3$\"*.\n\n1. Indeed, $(k+1)^3 + 2(k+1) = (k^3 + 2k) + 3(k^2 + 3k + 1)$ is divisible by 3 by inductive hypothesis.\n2. Assume $k^3 + 2k$ is divisible by 3 for some positive integer $k$.\n3. If $n = 1$ then $1^3 + 2(1) = 3$ is divisible by 3.\n4. We need to show that $(k+1)^3 + 2(k+1)$ is divisible by 3.\n5. Therefore, $n^3 + 2n$ is divisible by 3 for all positive integer $n$.",
    "question_vn": "Tìm thứ tự đúng của các bước chứng minh bằng phương pháp quy nạp toán học (mathematical induction) cho bài toán:\n*\"Chứng minh rằng với mọi số nguyên dương $n$, ta có $n^3 + 2n$ chia hết cho $3$\"*.\n\n1. Thật vậy, $(k+1)^3 + 2(k+1) = (k^3 + 2k) + 3(k^2 + 3k + 1)$ chia hết cho 3 theo giả thiết quy nạp.\n2. Giả sử $k^3 + 2k$ chia hết cho 3 với một số nguyên dương $k$ nào đó.\n3. Nếu $n = 1$ thì $1^3 + 2(1) = 3$ chia hết cho 3.\n4. Ta cần chứng minh $(k+1)^3 + 2(k+1)$ chia hết cho 3.\n5. Do đó, $n^3 + 2n$ chia hết cho 3 với mọi số nguyên dương $n$.",
    "options": {
      "A": "3, 4, 2, 1, 5",
      "B": "3, 2, 4, 1, 5",
      "C": "1, 3, 2, 5, 4",
      "D": "1, 2, 3, 4, 5",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "3, 4, 2, 1, 5",
      "B": "3, 2, 4, 1, 5",
      "C": "1, 3, 2, 5, 4",
      "D": "1, 2, 3, 4, 5",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "B",
    "note": "Trình tự chuẩn của một phép chứng minh quy nạp gồm:\n1. Bước cơ sở (Base step) — **3**: Kiểm tra $n = 1$, $1^3 + 2(1) = 3$ chia hết cho 3.\n2. Giả thiết quy nạp (Inductive hypothesis) — **2**: Giả sử $k^3 + 2k$ chia hết cho 3.\n3. Mục tiêu bước quy nạp — **4**: Cần chứng minh $(k+1)^3 + 2(k+1)$ chia hết cho 3.\n4. Biến đổi chứng minh — **1**: Khai triển $(k+1)^3 + 2(k+1)$ sử dụng giả thiết quy nạp (lưu ý đề gốc in nhầm hệ số thành $3(k^2 + 3k + 1)$ thay vì $3(k^2 + k + 1)$).\n5. Kết luận — **5**: Khẳng định mệnh đề đúng với mọi số nguyên dương $n$.\n\nThứ tự đúng là `3, 2, 4, 1, 5`, chọn đáp án B.",
    "source_image": "assets/exam_gallery/highres/De_05/Cau_025.webp"
  },
  {
    "id": "MAD101_DE05_026",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 5,
    "chapter_name": "Đề 05: MAD101_SU26_B5_FE_334451 (50 câu)",
    "topic": "Induction & Recursion",
    "question": "Let $S$ be the subset of the set of ordered pairs of integers defined recursively by\n\n**Basis step:** $(0, 0) \\in S$.\n**Recursive step:** If $(a, b) \\in S$, then $(a + 2, b + 3) \\in S$ and $(a + 3, b + 2) \\in S$.\n\nWhich element is in $S$?",
    "question_vn": "Cho $S$ là tập con của tập các cặp số nguyên có thứ tự được định nghĩa đệ quy (recursively defined) bởi:\n\n**Bước cơ sở (Basis step):** $(0, 0) \\in S$.\n**Bước đệ quy (Recursive step):** Nếu $(a, b) \\in S$, thì $(a + 2, b + 3) \\in S$ và $(a + 3, b + 2) \\in S$.\n\nPhần tử nào sau đây thuộc $S$?",
    "options": {
      "A": "$(7, 8)$",
      "B": "$(6, 7)$",
      "C": "$(8, 9)$",
      "D": "$(5, 10)$"
    },
    "options_vn": {
      "A": "$(7, 8)$",
      "B": "$(6, 7)$",
      "C": "$(8, 9)$",
      "D": "$(5, 10)$"
    },
    "correct": "A",
    "note": "Mọi phần tử $(a, b) \\in S$ đều được tạo thành từ $(0, 0)$ bằng cách cộng $x$ lần cặp $(2, 3)$ và $y$ lần cặp $(3, 2)$ với $x, y \\in \\mathbb{Z}_{\\ge 0}$:\n$$a = 2x + 3y, \\quad b = 3x + 2y$$\nSuy ra $a + b = 5(x + y)$, tức $a + b$ phải chia hết cho $5$.\n- Kiểm tra B: $6 + 7 = 13$ không chia hết cho $5$ (loại).\n- Kiểm tra C: $8 + 9 = 17$ không chia hết cho $5$ (loại).\n- Kiểm tra D: $5 + 10 = 15 \\Rightarrow x + y = 3$. Giải $2x + 3y = 5 \\Rightarrow 2(3 - y) + 3y = 5 \\Rightarrow y = -1 < 0$ (vô nghiệm nguyên không âm, loại).\n- Kiểm tra A: $7 + 8 = 15 \\Rightarrow x + y = 3$. Với $x = 2, y = 1$, ta có $(0, 0) \\to (2, 3) \\to (4, 6) \\to (7, 8) \\in S$.\nVậy đáp án đúng là **A**.",
    "source_image": "assets/exam_gallery/highres/De_05/Cau_026.webp"
  },
  {
    "id": "MAD101_DE05_027",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 5,
    "chapter_name": "Đề 05: MAD101_SU26_B5_FE_334451 (50 câu)",
    "topic": "Induction & Recursion",
    "question": "Find a recursive relation for the sequence $\\{a_n = n^2 + n\\}$, $n = 1, 2, \\dots$\n\n(i) $a_1 = 2, a_n = a_{n-1} + 2n - 2, \\forall n \\ge 2$\n(ii) $a_1 = 2, a_n = a_{n-1} + 2n, \\forall n \\ge 2$\n(iii) $a_n = a_{n-1} + 2n - 2, \\forall n \\ge 2$\n(iv) $a_n = a_{n-1} + 2n, \\forall n \\ge 2$",
    "question_vn": "Tìm hệ thức đệ quy (recursive relation) cho dãy số $\\{a_n = n^2 + n\\}$, $n = 1, 2, \\dots$\n\n(i) $a_1 = 2, a_n = a_{n-1} + 2n - 2, \\forall n \\ge 2$\n(ii) $a_1 = 2, a_n = a_{n-1} + 2n, \\forall n \\ge 2$\n(iii) $a_n = a_{n-1} + 2n - 2, \\forall n \\ge 2$\n(iv) $a_n = a_{n-1} + 2n, \\forall n \\ge 2$",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "B",
    "note": "Ta có $a_n = n^2 + n$ với $n \\ge 1$.\n- Điều kiện ban đầu: $a_1 = 1^2 + 1 = 2$.\n- Với mọi $n \\ge 2$, ta tính hiệu:\n$$a_n - a_{n-1} = (n^2 + n) - ((n-1)^2 + (n-1)) = (n^2 + n) - (n^2 - 2n + 1 + n - 1) = (n^2 + n) - (n^2 - n) = 2n$$\nSuy ra $a_n = a_{n-1} + 2n$ với $\\forall n \\ge 2$ và $a_1 = 2$.\nLưu ý: Một định nghĩa đệ quy đầy đủ cho dãy cần có cả điều kiện ban đầu $a_1 = 2$ (nên (iv) thiếu điều kiện đầu). Vậy **(ii)** là đáp án đúng (**B**).",
    "source_image": "assets/exam_gallery/highres/De_05/Cau_027.webp"
  },
  {
    "id": "MAD101_DE05_028",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 5,
    "chapter_name": "Đề 05: MAD101_SU26_B5_FE_334451 (50 câu)",
    "topic": "Induction & Recursion",
    "question": "Which of the following statements are TRUE?\n\n(i) An algorithm is called recursive if it solves a problem by reducing it to an instance of the same problem.\n(ii) The value of a recursively defined function can be obtained by a recursive algorithm.\n(iii) If a problem can be solved utilizing solutions to smaller versions of the same problem, and the smaller versions reduce to easily solvable cases, then one can use a recursive algorithm to solve that problem.",
    "question_vn": "Phát biểu nào sau đây là ĐÚNG?\n\n(i) Một thuật toán được gọi là đệ quy (recursive) nếu nó giải quyết một bài toán bằng cách quy bài toán đó về một thể hiện của chính bài toán đó.\n(ii) Giá trị của một hàm được định nghĩa đệ quy có thể thu được bằng một thuật toán đệ quy.\n(iii) Nếu một bài toán có thể được giải quyết bằng cách sử dụng lời giải của các phiên bản nhỏ hơn của chính bài toán đó, và các phiên bản nhỏ hơn quy về được các trường hợp cơ sở dễ giải, thì có thể dùng thuật toán đệ quy để giải bài toán đó.",
    "options": {
      "A": "all of them",
      "B": "(i) and (ii) only",
      "C": "(i) and (iii) only",
      "D": "(ii) and (iii) only",
      "E": "none of them"
    },
    "options_vn": {
      "A": "tất cả các phát biểu",
      "B": "chỉ (i) và (ii)",
      "C": "chỉ (i) và (iii)",
      "D": "chỉ (ii) và (iii)",
      "E": "không có phát biểu nào"
    },
    "correct": "D",
    "note": "Xét từng phát biểu theo giáo trình Rosen (Mục 5.4 - Recursive Algorithms):\n- **(i) Sai:** Định nghĩa chuẩn của thuật toán đệ quy đòi hỏi phải quy bài toán về một thể hiện của chính bài toán đó **với đầu vào nhỏ hơn** (*with smaller input*). Nếu không có điều kiện đầu vào nhỏ hơn (như phát biểu (i) đã lược bỏ), phép quy giản có thể lặp vô hạn và không phải là thuật toán đệ quy hợp lệ.\n- **(ii) Đúng:** Mọi hàm định nghĩa đệ quy (có bước cơ sở và bước đệ quy) đều có thể tính giá trị trực tiếp bằng một thuật toán đệ quy tương ứng.\n- **(iii) Đúng:** Đây là nguyên lý cốt lõi của thuật toán đệ quy (chia về các phiên bản nhỏ hơn và dừng ở trường hợp cơ sở dễ giải).\nVậy chỉ có **(ii) và (iii)** đúng (**D**).",
    "source_image": "assets/exam_gallery/highres/De_05/Cau_028.webp"
  },
  {
    "id": "MAD101_DE05_029",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 5,
    "chapter_name": "Đề 05: MAD101_SU26_B5_FE_334451 (50 câu)",
    "topic": "Algorithms & Complexity",
    "question": "How many comparisons are needed to merge two ordered lists: $[1, 3, 5, 7, 9]$ and $[2, 6]$ to an increasingly ordered list?",
    "question_vn": "Cần bao nhiêu phép so sánh (comparisons) để trộn (merge) hai danh sách đã sắp xếp tăng dần $[1, 3, 5, 7, 9]$ và $[2, 6]$ thành một danh sách tăng dần?",
    "options": {
      "A": "5",
      "B": "6",
      "C": "7",
      "D": "8",
      "E": "9"
    },
    "options_vn": {
      "A": "5",
      "B": "6",
      "C": "7",
      "D": "8",
      "E": "9"
    },
    "correct": "A",
    "note": "Theo thuật toán trộn hai danh sách đã sắp xếp $L_1 = [1, 3, 5, 7, 9]$ và $L_2 = [2, 6]$:\n1. So sánh $1$ và $2$: chọn $1$. Còn $[3, 5, 7, 9]$ và $[2, 6]$.\n2. So sánh $3$ và $2$: chọn $2$. Còn $[3, 5, 7, 9]$ và $[6]$.\n3. So sánh $3$ và $6$: chọn $3$. Còn $[5, 7, 9]$ và $[6]$.\n4. So sánh $5$ và $6$: chọn $5$. Còn $[7, 9]$ và $[6]$.\n5. So sánh $7$ và $6$: chọn $6$. Còn $[7, 9]$ và $[]$.\nKhi $L_2$ rỗng, các phần tử còn lại $[7, 9]$ của $L_1$ được nối thẳng vào kết quả mà không cần thêm phép so sánh nào.\nTổng cộng cần **5** phép so sánh (**A**).",
    "source_image": "assets/exam_gallery/highres/De_05/Cau_029.webp"
  },
  {
    "id": "MAD101_DE05_030",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 5,
    "chapter_name": "Đề 05: MAD101_SU26_B5_FE_334451 (50 câu)",
    "topic": "Counting / Combinatorics & Probability",
    "question": "A soccer tournament has 20 teams. Each team plays each other twice (first leg and second leg). How many games are there in the tournament?",
    "question_vn": "Một giải bóng đá có 20 đội. Mỗi đội thi đấu với mỗi đội khác hai lần (lượt đi và lượt về). Hỏi giải đấu có tất cả bao nhiêu trận?",
    "options": {
      "A": "40",
      "B": "400",
      "C": "380",
      "D": "190",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "40",
      "B": "400",
      "C": "380",
      "D": "190",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "C",
    "note": "Số cặp đội khác nhau được chọn từ 20 đội là $\\binom{20}{2} = \\frac{20 \\times 19}{2} = 190$ cặp.\nVì mỗi cặp đấu với nhau 2 trận (lượt đi và lượt về), tổng số trận đấu là:\n$$2 \\times 190 = 380$$\n(Hoặc tính theo chỉnh hợp: $P(20, 2) = 20 \\times 19 = 380$). Vậy đáp án là **C**.",
    "source_image": "assets/exam_gallery/highres/De_05/Cau_030.webp"
  },
  {
    "id": "MAD101_DE05_031",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 5,
    "chapter_name": "Đề 05: MAD101_SU26_B5_FE_334451 (50 câu)",
    "topic": "Counting / Combinatorics & Probability",
    "question": "How many positive integers not exceeding 200 are divisible by 2 or 3?",
    "question_vn": "Có bao nhiêu số nguyên dương không vượt quá 200 chia hết cho 2 hoặc 3?",
    "options": {
      "A": "133",
      "B": "135",
      "C": "153",
      "D": "None of the other choices is correct",
      "E": "166"
    },
    "options_vn": {
      "A": "133",
      "B": "135",
      "C": "153",
      "D": "Không có lựa chọn nào khác đúng",
      "E": "166"
    },
    "correct": "A",
    "note": "Áp dụng nguyên lý bù trừ (Inclusion-Exclusion Principle) cho các số nguyên dương trong đoạn $[1, 200]$:\n- Số bội của $2$: $\\lfloor 200 / 2 \\rfloor = 100$.\n- Số bội của $3$: $\\lfloor 200 / 3 \\rfloor = 66$.\n- Số bội của cả $2$ và $3$ (tức chia hết cho $6$): $\\lfloor 200 / 6 \\rfloor = 33$.\nVậy số các số nguyên dương $\\le 200$ chia hết cho $2$ hoặc $3$ là:\n$$100 + 66 - 33 = 133$$\nĐáp án đúng là **A**.",
    "source_image": "assets/exam_gallery/highres/De_05/Cau_031.webp"
  },
  {
    "id": "MAD101_DE05_032",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 5,
    "chapter_name": "Đề 05: MAD101_SU26_B5_FE_334451 (50 câu)",
    "topic": "Recurrence Relations",
    "question": "Suppose that the number of ways to solve an $n$-piece puzzle satisfies the recurrence relation\n$$f_n = f_{n-2} + n f_{n-3}$$\nwith the initial conditions\n$$f_1 = 1, f_2 = 2, f_3 = 3.$$\nHow many ways are there to solve a 6-piece puzzle of this kind?",
    "question_vn": "Giả sử số cách giải một câu đố ghép hình $n$ mảnh thỏa mãn hệ thức truy hồi (recurrence relation)\n$$f_n = f_{n-2} + n f_{n-3}$$\nvới các điều kiện ban đầu\n$$f_1 = 1, f_2 = 2, f_3 = 3.$$\nCó bao nhiêu cách giải câu đố 6 mảnh loại này?",
    "options": {
      "A": "15",
      "B": "18",
      "C": "21",
      "D": "24",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "15",
      "B": "18",
      "C": "21",
      "D": "24",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "D",
    "note": "Ta tính lần lượt từ $f_1 = 1, f_2 = 2, f_3 = 3$:\n- Với $n = 4$: $f_4 = f_2 + 4 f_1 = 2 + 4 \\cdot 1 = 6$.\n- Với $n = 5$: $f_5 = f_3 + 5 f_2 = 3 + 5 \\cdot 2 = 13$.\n- Với $n = 6$: $f_6 = f_4 + 6 f_3 = 6 + 6 \\cdot 3 = 6 + 18 = 24$.\nVậy có **24** cách (**D**).",
    "source_image": "assets/exam_gallery/highres/De_05/Cau_032.webp"
  },
  {
    "id": "MAD101_DE05_033",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 5,
    "chapter_name": "Đề 05: MAD101_SU26_B5_FE_334451 (50 câu)",
    "topic": "Algorithms & Complexity",
    "question": "Suppose that $f(n) = f(n/5) + 2n^3$ when $n$ is a positive integer divisible by $5$. Give the best big-O estimate for $f(n)$ if $f$ is an increasing function.\n\n(i) $O(n^5)$\n(ii) $O(n^3)$\n(iii) $O(n^3 \\log n)$\n(iv) $O(n^{\\log_2 5})$\n(v) $O(n^{\\log_2 3})$",
    "question_vn": "Giả sử $f(n) = f(n/5) + 2n^3$ khi $n$ là số nguyên dương chia hết cho $5$. Hãy đưa ra đánh giá big-O tốt nhất cho $f(n)$ nếu $f$ là hàm tăng.\n\n(i) $O(n^5)$\n(ii) $O(n^3)$\n(iii) $O(n^3 \\log n)$\n(iv) $O(n^{\\log_2 5})$\n(v) $O(n^{\\log_2 3})$",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)",
      "E": "(v)"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)",
      "E": "(v)"
    },
    "correct": "B",
    "note": "Áp dụng Định lý Thợ (Master Theorem) cho hệ thức $f(n) = a f(n/b) + c n^d$ với $a = 1$, $b = 5$, $c = 2$, $d = 3$:\nTa so sánh $a$ với $b^d$: $a = 1 < b^d = 5^3 = 125$.\nVì $a < b^d$ (và $f$ là hàm tăng), theo Master Theorem ta có:\n$$f(n) = O(n^d) = O(n^3)$$\nĐánh giá chặt (tốt nhất) là **(ii)** $O(n^3)$ (**B**).",
    "source_image": "assets/exam_gallery/highres/De_05/Cau_033.webp"
  },
  {
    "id": "MAD101_DE05_034",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 5,
    "chapter_name": "Đề 05: MAD101_SU26_B5_FE_334451 (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "For $n = 4$, which of the following special graphs is bipartite?",
    "question_vn": "Với $n = 4$, đồ thị đặc biệt nào sau đây là đồ thị hai phía (bipartite)?",
    "options": {
      "A": "$W_n$",
      "B": "$C_n$",
      "C": "$K_n$",
      "D": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "$W_n$",
      "B": "$C_n$",
      "C": "$K_n$",
      "D": "Không có lựa chọn nào khác đúng"
    },
    "correct": "B",
    "note": "Một đồ thị là đồ thị hai phía (bipartite) khi và chỉ khi nó không chứa chu trình độ dài lẻ. Với $n = 4$:\n- $W_4$ (đồ thị bánh xe gồm đỉnh tâm nối với tất cả 4 đỉnh của $C_4$): chứa các tam giác (chu trình độ dài 3) nên không là đồ thị hai phía.\n- $C_4$ (chu trình độ dài 4): chỉ có chu trình độ dài chẵn (4), có thể phân hoạch đỉnh thành 2 tập độc lập $\\{v_1, v_3\\}$ và $\\{v_2, v_4\\}$ nên **là đồ thị hai phía**.\n- $K_4$ (đồ thị đầy đủ 4 đỉnh): chứa tam giác $K_3$ nên không là đồ thị hai phía.\nVậy đáp án đúng là **B**.",
    "source_image": "assets/exam_gallery/highres/De_05/Cau_034.webp"
  },
  {
    "id": "MAD101_DE05_035",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 5,
    "chapter_name": "Đề 05: MAD101_SU26_B5_FE_334451 (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "Find the in-degree and out-degree of vertex $e$ in the following directed graph.",
    "question_vn": "Tìm bán bậc vào (in-degree) và bán bậc ra (out-degree) của đỉnh $e$ trong đồ thị có hướng (directed graph) sau đây.",
    "options": {
      "A": "2;2",
      "B": "3;2",
      "C": "2;3",
      "D": "3;3"
    },
    "options_vn": {
      "A": "2;2",
      "B": "3;2",
      "C": "2;3",
      "D": "3;3"
    },
    "correct": "D",
    "note": "Quan sát các cung liên thuộc với đỉnh $e$ trong đồ thị có hướng:\n- Các cung đi vào đỉnh $e$ (đóng góp vào $\\deg^-(e)$): cung $a \\to e$, cung $d \\to e$, và khuyên (self-loop) tại $e$. Vậy $\\deg^-(e) = 3$.\n- Các cung đi ra từ đỉnh $e$ (đóng góp vào $\\deg^+(e)$): cung $e \\to a$, cung $e \\to d$, và khuyên tại $e$ (mỗi khuyên tại đỉnh đóng góp 1 vào bậc vào và 1 vào bậc ra). Vậy $\\deg^+(e) = 3$.\nDo đó cặp $(\\deg^-(e); \\deg^+(e))$ là **3;3** (**D**).",
    "source_image": "assets/exam_gallery/highres/De_05/Cau_035.webp",
    "image": "assets/mad101_fe_diagrams/MAD101_DE05_035.webp"
  },
  {
    "id": "MAD101_DE05_036",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 5,
    "chapter_name": "Đề 05: MAD101_SU26_B5_FE_334451 (50 câu)",
    "topic": "Sets, Functions & Sequences / Matrices",
    "question": "How many 0s are there in the adjacency matrix of the graph $K_{m,n}$?\n\n(i) $mn$\n(ii) $2mn$\n(iii) $m^2 + n^2$\n(iv) $m^2 + n^2 + mn$",
    "question_vn": "Có bao nhiêu số 0 trong ma trận kề (adjacency matrix) của đồ thị $K_{m,n}$?\n\n(i) $mn$\n(ii) $2mn$\n(iii) $m^2 + n^2$\n(iv) $m^2 + n^2 + mn$",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "correct": "C",
    "note": "Đồ thị hai phía đầy đủ $K_{m,n}$ có $m + n$ đỉnh và $mn$ cạnh.\n- Ma trận kề của $K_{m,n}$ có kích thước $(m+n) \\times (m+n)$, nên có tổng cộng $(m+n)^2 = m^2 + 2mn + n^2$ phần tử.\n- Mỗi cạnh vô hướng đóng góp hai số $1$ đối xứng trong ma trận kề, nên số phần tử bằng $1$ là $2mn$.\n- Vậy số phần tử bằng $0$ là:\n$$(m+n)^2 - 2mn = m^2 + n^2$$\nĐáp án đúng là **(iii)** (**C**).",
    "source_image": "assets/exam_gallery/highres/De_05/Cau_036.webp"
  },
  {
    "id": "MAD101_DE05_037",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 5,
    "chapter_name": "Đề 05: MAD101_SU26_B5_FE_334451 (50 câu)",
    "topic": "Sets, Functions & Sequences / Matrices",
    "question": "Let $M$ be the incidence matrix of the given graph with the rows indexed by $v_1, v_2, v_3, v_4$, and the columns indexed by $e_1, e_2, e_3, e_4, e_5$. What is the sum of the entries in the fourth row of $M$?",
    "question_vn": "Cho $M$ là ma trận liên thuộc (incidence matrix) của đồ thị đã cho với các hàng được đánh chỉ số theo $v_1, v_2, v_3, v_4$, và các cột theo $e_1, e_2, e_3, e_4, e_5$. Tổng các phần tử ở hàng thứ tư của $M$ bằng bao nhiêu?",
    "options": {
      "A": "3",
      "B": "1",
      "C": "2",
      "D": "0"
    },
    "options_vn": {
      "A": "3",
      "B": "1",
      "C": "2",
      "D": "0"
    },
    "correct": "A",
    "note": "Hàng thứ tư của ma trận liên thuộc $M$ ứng với đỉnh $v_4$.\nTrong ma trận liên thuộc của đồ thị không có khuyên, phần tử $M_{4, j} = 1$ nếu cạnh $e_j$ liên thuộc với $v_4$, và $0$ nếu ngược lại.\nQuan sát hình vẽ, đỉnh $v_4$ liên thuộc với 3 cạnh là $e_2$, $e_3$ và $e_5$.\nVậy hàng thứ tư của $M$ là $[0, 1, 1, 0, 1]$, có tổng bằng $\\deg(v_4) = 3$ (**A**).",
    "source_image": "assets/exam_gallery/highres/De_05/Cau_037.webp",
    "image": "assets/mad101_fe_diagrams/MAD101_DE05_037.webp"
  },
  {
    "id": "MAD101_DE05_038",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 5,
    "chapter_name": "Đề 05: MAD101_SU26_B5_FE_334451 (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "Let $u, v$ be two vertices on different sides of the bipartite graph $K_{2,2}$. How many paths of length 3 from $u$ to $v$?",
    "question_vn": "Cho $u, v$ là hai đỉnh thuộc hai phía khác nhau của đồ thị hai phía $K_{2,2}$. Có bao nhiêu đường đi (paths) độ dài 3 từ $u$ đến $v$?",
    "options": {
      "A": "4",
      "B": "2",
      "C": "0",
      "D": "8",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "4",
      "B": "2",
      "C": "0",
      "D": "8",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "A",
    "note": "Trong giáo trình Rosen (Mục 10.4), một đường đi độ dài $3$ (có thể lặp đỉnh/cạnh, tương ứng phần tử $(u, v)$ của lũy thừa ma trận kề $A^3$) từ $u$ sang $v$ ở hai phía khác nhau của $K_{2,2}$ (gồm hai tập đỉnh $\\{u, u'\\}$ và $\\{v, v'\\}$) có dạng $u \\to x \\to y \\to v$:\n- Bước 1: chọn $x \\in \\{v, v'\\}$ có $2$ cách.\n- Bước 2: chọn $y \\in \\{u, u'\\}$ có $2$ cách.\n- Bước 3: đi từ $y$ đến $v$ có $1$ cách.\nTổng số đường đi độ dài $3$ từ $u$ đến $v$ là $2 \\times 2 \\times 1 = 4$ (**A**).",
    "source_image": "assets/exam_gallery/highres/De_05/Cau_038.webp"
  },
  {
    "id": "MAD101_DE05_039",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 5,
    "chapter_name": "Đề 05: MAD101_SU26_B5_FE_334451 (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "How many vertices in the strongly connected component containing $A$?",
    "question_vn": "Có bao nhiêu đỉnh trong thành phần liên thông mạnh (strongly connected component) chứa đỉnh $A$?",
    "options": {
      "A": "4",
      "B": "3",
      "C": "2",
      "D": "1",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "4",
      "B": "3",
      "C": "2",
      "D": "1",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "B",
    "note": "Gọi các đỉnh theo lưới $2 \\times 3$ là hàng trên $(A, B, C)$ và hàng dưới $(D, E, F)$.\nQuan sát các cung có hướng:\n- Có chu trình có hướng $A \\to E \\to D \\to A$, nên $A, D, E$ liên thông mạnh với nhau.\n- Các cung đi ra từ $\\{A, D, E\\}$ gồm $A \\to B$, $E \\to B$, $E \\to F$, nhưng từ $B, C, F$ không có cung nào quay ngược về $\\{A, D, E\\}$ (vì từ $B$ chỉ có $B \\to C$, $C$ không có cung ra, từ $F$ chỉ có $F \\to B$ và $F \\to C$).\nVậy thành phần liên thông mạnh chứa $A$ là $\\{A, D, E\\}$, gồm **3** đỉnh (**B**).",
    "source_image": "assets/exam_gallery/highres/De_05/Cau_039.webp",
    "image": "assets/mad101_fe_diagrams/MAD101_DE05_039.webp"
  },
  {
    "id": "MAD101_DE05_040",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 5,
    "chapter_name": "Đề 05: MAD101_SU26_B5_FE_334451 (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "Given 4 graphs. (See picture)\n\nHow many graphs that have Euler circuits?",
    "question_vn": "Cho 4 đồ thị như hình vẽ. Có bao nhiêu đồ thị có chu trình Euler (Euler circuit)?",
    "options": {
      "A": "2",
      "B": "3",
      "C": "4",
      "D": "1",
      "E": "0"
    },
    "options_vn": {
      "A": "2",
      "B": "3",
      "C": "4",
      "D": "1",
      "E": "0"
    },
    "correct": "A",
    "note": "Một đồ thị vô hướng liên thông có chu trình Euler khi và chỉ khi **mọi đỉnh đều có bậc chẵn**.\nXét 4 đồ thị:\n1. **Hình trên-trái:** Các đỉnh có bậc 2 hoặc 4 (tất cả đều chẵn) $\\Rightarrow$ **Có** chu trình Euler.\n2. **Hình trên-phải:** Đỉnh trên-giữa và đỉnh ngoài cùng bên trái có bậc 3 (lẻ) $\\Rightarrow$ Không có chu trình Euler.\n3. **Hình dưới-trái:** Hai đỉnh chung giữa hình vuông và tam giác đều có bậc 3 (lẻ) $\\Rightarrow$ Không có chu trình Euler.\n4. **Hình dưới-phải:** Có 4 đỉnh bậc 2 và 2 đỉnh bậc 4 (tất cả đều chẵn) $\\Rightarrow$ **Có** chu trình Euler.\nVậy có **2** đồ thị có chu trình Euler (**A**).",
    "source_image": "assets/exam_gallery/highres/De_05/Cau_040.webp",
    "image": "assets/mad101_fe_diagrams/MAD101_DE05_040.webp"
  },
  {
    "id": "MAD101_DE05_041",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 5,
    "chapter_name": "Đề 05: MAD101_SU26_B5_FE_334451 (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "Consider the graph $Q_4$. Choose the correct answer.",
    "question_vn": "Xét đồ thị siêu lập phương $Q_4$. Chọn câu trả lời đúng.",
    "options": {
      "A": "It has an Euler circuit.",
      "B": "It does not have Euler circuits but it has an Euler path.",
      "C": "It has no Euler paths"
    },
    "options_vn": {
      "A": "Đồ thị có chu trình Euler (Euler circuit).",
      "B": "Đồ thị không có chu trình Euler nhưng có đường đi Euler (Euler path).",
      "C": "Đồ thị không có đường đi Euler."
    },
    "correct": "A",
    "note": "Đồ thị siêu lập phương $Q_n$ là đồ thị liên thông đều bậc $n$ (mỗi đỉnh có bậc $n$).\nVới $n = 4$, $Q_4$ liên thông và mọi đỉnh đều có bậc $4$ (bậc chẵn).\nTheo định lý Euler, $Q_4$ **có chu trình Euler** (**A**).",
    "source_image": "assets/exam_gallery/highres/De_05/Cau_041.webp"
  },
  {
    "id": "MAD101_DE05_042",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 5,
    "chapter_name": "Đề 05: MAD101_SU26_B5_FE_334451 (50 câu)",
    "topic": "Graphs / Shortest Path (Dijkstra)",
    "question": "What is the shortest path from vertex $A$ to vertex $G$ in the given weighted graph?",
    "question_vn": "Đường đi ngắn nhất (shortest path) từ đỉnh $A$ đến đỉnh $G$ trong đồ thị có trọng số đã cho là gì?",
    "options": {
      "A": "$A \\to D \\to E \\to G$",
      "B": "$A \\to B \\to E \\to G$",
      "C": "$A \\to C \\to F \\to G$",
      "D": "$A \\to D \\to C \\to F \\to G$"
    },
    "options_vn": {
      "A": "$A \\to D \\to E \\to G$",
      "B": "$A \\to B \\to E \\to G$",
      "C": "$A \\to C \\to F \\to G$",
      "D": "$A \\to D \\to C \\to F \\to G$"
    },
    "correct": "A",
    "note": "Áp dụng thuật toán Dijkstra từ $A$ đến $G$:\n- Khởi tạo $d(A) = 0$. Các đỉnh kề $A$: $d(D) = 1$, $d(B) = 2$, $d(C) = 4$.\n- Chọn $D$ ($d(D)=1$): cập nhật $d(E) = 1 + 3 = 4$ (qua $A \\to D \\to E$).\n- Chọn $B$ ($d(B)=2$): qua $B$, $d(C) = \\min(4, 2+3)=4$, $d(E) = \\min(4, 2+3)=4$.\n- Chọn $E$ ($d(E)=4$): cập nhật $d(G) = 4 + 2 = 6$ (qua $A \\to D \\to E \\to G$) và $d(F) = 4 + 4 = 8$.\nKiểm tra các phương án: A có tổng trọng số $1+3+2=6$, B bằng $2+3+2=7$, C bằng $4+5+3=12$, D bằng $1+6+5+3=15$.\nVậy đường đi ngắn nhất là **$A \\to D \\to E \\to G$** (**A**).",
    "source_image": "assets/exam_gallery/highres/De_05/Cau_042.webp",
    "image": "assets/mad101_fe_diagrams/MAD101_DE05_042.webp"
  },
  {
    "id": "MAD101_DE05_043",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 5,
    "chapter_name": "Đề 05: MAD101_SU26_B5_FE_334451 (50 câu)",
    "topic": "Trees / MST (Prim, Kruskal) & Traversals",
    "question": "How many ancestors of the vertex $e$?",
    "question_vn": "Đỉnh $e$ có bao nhiêu đỉnh tổ tiên (ancestors)?",
    "options": {
      "A": "2",
      "B": "3",
      "C": "4",
      "D": "1",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "2",
      "B": "3",
      "C": "4",
      "D": "1",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "A",
    "note": "Trong cây có gốc (rooted tree) ở hình vẽ, đỉnh gốc là $a$.\nTổ tiên (ancestors) của đỉnh $e$ là tất cả các đỉnh nằm trên đường đi từ gốc $a$ đến $e$ (không tính chính $e$).\nĐường đi từ $a$ đến $e$ là $a \\to b \\to e$, do đó các tổ tiên của $e$ là $a$ và $b$.\nVậy đỉnh $e$ có **2** tổ tiên (**A**).",
    "source_image": "assets/exam_gallery/highres/De_05/Cau_043.webp",
    "image": "assets/mad101_fe_diagrams/MAD101_DE05_043.webp"
  },
  {
    "id": "MAD101_DE05_044",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 5,
    "chapter_name": "Đề 05: MAD101_SU26_B5_FE_334451 (50 câu)",
    "topic": "Trees / MST (Prim, Kruskal) & Traversals",
    "question": "Which graphs are trees?",
    "question_vn": "Những đồ thị nào sau đây là cây (trees)?",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "All of (i), (ii) and (iii)",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "Tất cả (i), (ii) và (iii)",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "A",
    "note": "Một đồ thị vô hướng là cây khi và chỉ khi nó **liên thông** và **không chứa chu trình** (cũng không có cạnh bội hay khuyên).\n- **(i):** Liên thông (7 đỉnh, 6 cạnh) và không có chu trình $\\Rightarrow$ **Là cây**.\n- **(ii):** Có 2 cạnh song song (cạnh bội) nối hai đỉnh ở hàng trên cùng, tạo thành chu trình độ dài 2 $\\Rightarrow$ Không phải cây.\n- **(iii):** Không liên thông (hai đỉnh nối với nhau ở góc dưới-phải tách rời khỏi phần còn lại) $\\Rightarrow$ Không phải cây.\nVậy chỉ có **(i)** là cây (**A**).",
    "source_image": "assets/exam_gallery/highres/De_05/Cau_044.webp",
    "image": "assets/mad101_fe_diagrams/MAD101_DE05_044.webp"
  },
  {
    "id": "MAD101_DE05_045",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 5,
    "chapter_name": "Đề 05: MAD101_SU26_B5_FE_334451 (50 câu)",
    "source_image": "assets/exam_gallery/highres/De_05/Cau_045.webp",
    "topic": "Trees / Huffman & Prefix Codes",
    "question": "To encode a message in which there are 9 distinct characters {a, b, c, d, e, f, g, h, i}, we want to use a coding scheme where the 8 characters a, b, c, d, e, f, g, h are encoded as\n\na: 000, b: 111, c: 010, d: 011, e: 100, f: 101, g: 110, h: 001\n\nFor this coding scheme to be a prefix code, which of the following strings can be used for the character \"i\"?",
    "question_vn": "Để mã hóa một thông điệp gồm 9 ký tự phân biệt {a, b, c, d, e, f, g, h, i}, ta muốn dùng một sơ đồ mã trong đó 8 ký tự a, b, c, d, e, f, g, h được mã hóa như sau:\n\na: 000, b: 111, c: 010, d: 011, e: 100, f: 101, g: 110, h: 001\n\nĐể sơ đồ mã này là một mã tiền tố (prefix code), chuỗi nào dưới đây có thể được dùng cho ký tự \"i\"?",
    "options": {
      "A": "None of the other choices is correct",
      "B": "0110001",
      "C": "1100010",
      "D": "11100011"
    },
    "options_vn": {
      "A": "Không có lựa chọn nào khác đúng",
      "B": "0110001",
      "C": "1100010",
      "D": "11100011"
    },
    "correct": "A",
    "note": "Mã tiền tố là bộ mã mà không có từ mã nào là tiền tố (phần đầu) của từ mã khác.\n8 ký tự đã dùng **tất cả** 8 chuỗi nhị phân độ dài 3 (000, 001, 010, 011, 100, 101, 110, 111). Do đó mọi chuỗi nhị phân dài hơn 3 bit đều bắt đầu bằng đúng một trong các từ mã đó:\n- B `0110001` bắt đầu bằng `011` = mã của $d$.\n- C `1100010` bắt đầu bằng `110` = mã của $g$.\n- D `11100011` bắt đầu bằng `111` = mã của $b$.\nCả ba đều vi phạm tính chất tiền tố; chuỗi ngắn hơn 3 bit thì lại là tiền tố của một từ mã nào đó. Vậy không có lựa chọn nào hợp lệ → **A**."
  },
  {
    "id": "MAD101_DE05_046",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 5,
    "chapter_name": "Đề 05: MAD101_SU26_B5_FE_334451 (50 câu)",
    "source_image": "assets/exam_gallery/highres/De_05/Cau_046.webp",
    "topic": "Algorithms & Complexity",
    "question": "There are 5 coins among which there is a conterfeit coin that is heavier than the others. With a balance scale, how many weighings are needed to determine the conterfeit coin?",
    "question_vn": "Có 5 đồng xu, trong đó có một đồng giả nặng hơn các đồng còn lại. Dùng một cân đĩa (balance scale), cần bao nhiêu lần cân để xác định đồng xu giả?",
    "options": {
      "A": "2",
      "B": "1",
      "C": "3",
      "D": "4",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "2",
      "B": "1",
      "C": "3",
      "D": "4",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "A",
    "note": "Mỗi lần cân có 3 kết quả (nghiêng trái, nghiêng phải, cân bằng) nên $k$ lần cân phân biệt được tối đa $3^k$ trường hợp. Với 5 đồng cần $3^k \\ge 5 \\Rightarrow k \\ge 2$.\nCách làm với 2 lần cân: chia thành nhóm $2 + 2 + 1$.\n- Lần 1: cân 2 đồng với 2 đồng. Nếu cân bằng → đồng thứ 5 là giả.\n- Nếu một bên nặng hơn → đồng giả nằm trong cặp nặng; lần 2 cân hai đồng đó, đồng nặng hơn là giả.\nVậy cần **2** lần cân → **A**."
  },
  {
    "id": "MAD101_DE05_047",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 5,
    "chapter_name": "Đề 05: MAD101_SU26_B5_FE_334451 (50 câu)",
    "source_image": "assets/exam_gallery/highres/De_05/Cau_047.webp",
    "topic": "Trees / MST (Prim, Kruskal) & Traversals",
    "question": "Find the infix notation for the expression\n\n`(x-y)↑2+x*(y+5)`\n\n(i) `x-y↑2+x*y+5`\n(ii) `+↑-xy2*x+y5`\n(iii) `+↑-xy2*x+5y`\n(iv) `xy-2↑xy5+*+`",
    "question_vn": "Tìm ký pháp trung tố (infix notation) cho biểu thức\n\n`(x-y)↑2+x*(y+5)`\n\n(i) `x-y↑2+x*y+5`\n(ii) `+↑-xy2*x+y5`\n(iii) `+↑-xy2*x+5y`\n(iv) `xy-2↑xy5+*+`",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "None of the other choices is correct",
      "D": "(iii)",
      "E": "(iv)"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "Không có lựa chọn nào khác đúng",
      "D": "(iii)",
      "E": "(iv)"
    },
    "correct": "C",
    "note": "Biểu thức đã cho **đã ở dạng trung tố** (có dấu ngoặc). Xét từng phương án:\n- (i) `x-y↑2+x*y+5` đã bỏ mất dấu ngoặc nên theo thứ tự ưu tiên được hiểu là $x-(y\\uparrow 2)+x\\cdot y+5$ — khác biểu thức gốc.\n- (ii) `+↑-xy2*x+y5` là ký pháp **tiền tố** (Ba Lan) đúng của biểu thức: $+\\,(\\uparrow(-xy)\\,2)\\,(*\\,x\\,(+\\,y\\,5))$ — không phải trung tố.\n- (iii) `+↑-xy2*x+5y` tiền tố của $(x-y)\\uparrow 2 + x(5+y)$ — thứ tự toán hạng khác.\n- (iv) `xy-2↑xy5+*+` là ký pháp **hậu tố** (Ba Lan ngược) đúng của biểu thức — cũng không phải trung tố.\nKhông phương án nào là dạng trung tố đúng của biểu thức → **C**.\n(Lưu ý: nếu đề gốc thực chất hỏi ký pháp tiền tố thì đáp án là (ii); nếu hỏi hậu tố thì là (iv). Với nội dung đề như đang hiển thị, đáp án chặt chẽ là C.)"
  },
  {
    "id": "MAD101_DE05_048",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 5,
    "chapter_name": "Đề 05: MAD101_SU26_B5_FE_334451 (50 câu)",
    "source_image": "assets/exam_gallery/highres/De_05/Cau_048.webp",
    "topic": "Trees / MST (Prim, Kruskal) & Traversals",
    "question": "If using preorder traversal to visit the vertices of the given rooted tree, what is the position of vertex $d$?",
    "question_vn": "Nếu dùng phép duyệt tiền thứ tự (preorder traversal) để thăm các đỉnh của cây có gốc đã cho, đỉnh $d$ ở vị trí thứ mấy?",
    "options": {
      "A": "4th",
      "B": "7th",
      "C": "11th",
      "D": "13th",
      "E": "None of the choices is correct"
    },
    "options_vn": {
      "A": "Thứ 4",
      "B": "Thứ 7",
      "C": "Thứ 11",
      "D": "Thứ 13",
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "D",
    "note": "Cây: gốc $a$ có con $b, c, d$; $b$ có con $e, f, g$; $e$ có con $k, l, m$; $g$ có con $n$; $n$ có con $r, s$; $d$ có con $h, i, j$; $h$ có con $o$; $j$ có con $p, q$.\nDuyệt tiền thứ tự (gốc → các cây con từ trái sang phải): $a, b, e, k, l, m, f, g, n, r, s, c, d, \\dots$\nĐỉnh $d$ đứng ở vị trí thứ **13** → **D**.",
    "image": "assets/mad101_fe_diagrams/MAD101_DE05_048.webp"
  },
  {
    "id": "MAD101_DE05_049",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 5,
    "chapter_name": "Đề 05: MAD101_SU26_B5_FE_334451 (50 câu)",
    "source_image": "assets/exam_gallery/highres/De_05/Cau_049.webp",
    "topic": "Trees / MST (Prim, Kruskal) & Traversals",
    "question": "How many edges must be removed from the graph to get a spanning tree?",
    "question_vn": "Phải loại bỏ bao nhiêu cạnh khỏi đồ thị để thu được một cây khung (spanning tree)?",
    "options": {
      "A": "9",
      "B": "12",
      "C": "10",
      "D": "11",
      "E": "7",
      "F": "None of the choices is correct"
    },
    "options_vn": {
      "A": "9",
      "B": "12",
      "C": "10",
      "D": "11",
      "E": "7",
      "F": "Không có lựa chọn nào đúng"
    },
    "correct": "E",
    "note": "Đồ thị liên thông có $n = 14$ đỉnh ($a,b,c,d,e,f,g,h,i,j,k,l,m,n$).\nĐếm cạnh: $ab, ag, bc, bg, ch, hm, de, ef, di, ei, ej, fk, gh, hi, ij, jk, gl, im, in, jn$ → $m = 20$ cạnh.\nCây khung có đúng $n - 1 = 13$ cạnh nên phải loại bỏ $20 - 13 = 7$ cạnh → **E**.",
    "image": "assets/mad101_fe_diagrams/MAD101_DE05_049.webp"
  },
  {
    "id": "MAD101_DE05_050",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 5,
    "chapter_name": "Đề 05: MAD101_SU26_B5_FE_334451 (50 câu)",
    "source_image": "assets/exam_gallery/highres/De_05/Cau_050.webp",
    "topic": "Trees / MST (Prim, Kruskal) & Traversals",
    "question": "If we use the Kruskal algorithm to find a minimum tree, what are the seventh and eighth edges (in correct order) added?\n\nWe always assume that an edge is written with two endpoints following the alphabet order (which means we write edge \"ad\" instead of \"da\"). We suppose that at each stage, if we have many choices, we will choose in reverse dictionary order. For example, if we have to choose between edges 'bc', 'de', 'az', we will choose 'de' first.",
    "question_vn": "Nếu dùng thuật toán Kruskal để tìm cây khung nhỏ nhất, thì cạnh thứ bảy và cạnh thứ tám (theo đúng thứ tự) được thêm vào là những cạnh nào?\n\nTa luôn giả sử mỗi cạnh được viết với hai đầu mút theo thứ tự bảng chữ cái (nghĩa là viết cạnh \"ad\" thay vì \"da\"). Giả sử ở mỗi bước, nếu có nhiều lựa chọn thì ta chọn theo thứ tự từ điển ngược. Ví dụ, nếu phải chọn giữa các cạnh 'bc', 'de', 'az' thì ta chọn 'de' trước.",
    "options": {
      "A": "gh, bc",
      "B": "gh, bd",
      "C": "bc, be",
      "D": "bc, fi"
    },
    "options_vn": {
      "A": "gh, bc",
      "B": "gh, bd",
      "C": "bc, be",
      "D": "bc, fi"
    },
    "correct": "A",
    "note": "Trọng số các cạnh: $ef=1$; $ad=2, hi=2$; $bd=3, cf=3, eh=3$; $bc=4, fh=4, fi=4, gh=4$; $ab=5, be=5$; $bf=6, dg=6$; $de=7$; $dh=8$.\nKruskal (cạnh bằng nhau chọn theo thứ tự từ điển ngược):\n1. $ef$ (1)\n2. $hi$ (2) — trước $ad$ vì từ điển ngược\n3. $ad$ (2)\n4. $eh$ (3) — ghép $\\{e,f\\}$ với $\\{h,i\\}$\n5. $cf$ (3)\n6. $bd$ (3)\n7. $gh$ (4) — các cạnh trọng số 4 xét theo thứ tự từ điển ngược: $gh, fi, fh, bc$; $gh$ nối $g$ vào thành phần chứa $h$ nên được chọn (cạnh thứ 7)\n8. $fi$ và $fh$ bị loại vì tạo chu trình; tiếp theo $bc$ (4) nối hai thành phần nên được chọn (cạnh thứ 8)\nVậy cạnh thứ bảy và thứ tám là **gh, bc** → **A**.",
    "image": "assets/mad101_fe_diagrams/MAD101_DE05_050.webp"
  },
  {
    "id": "MAD101_DE06_001",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 6,
    "chapter_name": "Đề 06: MAD101_SU26_FE (50 câu)",
    "topic": "Algorithms & Complexity",
    "question": "How many comparisons are needed to merge two ordered lists: $[2, 3, 5, 6]$ and $[1, 4]$ to an increasingly ordered list?",
    "question_vn": "Cần bao nhiêu phép so sánh (comparisons) để trộn (merge) hai danh sách đã sắp xếp tăng dần $[2, 3, 5, 6]$ và $[1, 4]$ thành một danh sách tăng dần?",
    "options": {
      "A": "4",
      "B": "5",
      "C": "3",
      "D": "6"
    },
    "options_vn": {
      "A": "4",
      "B": "5",
      "C": "3",
      "D": "6"
    },
    "correct": "A",
    "note": "Thực hiện thuật toán trộn (merge) hai danh sách $L_1 = [2, 3, 5, 6]$ và $L_2 = [1, 4]$ theo từng bước so sánh phần tử đầu của hai danh sách:\n1. So sánh $2$ và $1$: chọn $1$ ($1 < 2$). Còn lại $L_1 = [2, 3, 5, 6]$, $L_2 = [4]$.\n2. So sánh $2$ và $4$: chọn $2$ ($2 < 4$). Còn lại $L_1 = [3, 5, 6]$, $L_2 = [4]$.\n3. So sánh $3$ và $4$: chọn $3$ ($3 < 4$). Còn lại $L_1 = [5, 6]$, $L_2 = [4]$.\n4. So sánh $5$ và $4$: chọn $4$ ($4 < 5$). Còn lại $L_1 = [5, 6]$, $L_2 = []$.\nKhi $L_2$ rỗng, các phần tử còn lại của $L_1$ ($[5, 6]$) được nối trực tiếp vào kết quả mà không cần thêm phép so sánh nào. Vậy tổng cộng cần $4$ phép so sánh. (Đáp án B trong ảnh là sai vì $5 = m + n - 1$ là cận trên ở trường hợp xấu nhất, không phải số phép so sánh thực tế với cặp danh sách này).",
    "source_image": "assets/exam_gallery/highres/De_06/Cau_001.webp"
  },
  {
    "id": "MAD101_DE06_002",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 6,
    "chapter_name": "Đề 06: MAD101_SU26_FE (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Choose a tuple of values of $p, q, r$ such that the proposition $(p \\to q) \\land r$ is True.",
    "question_vn": "Chọn bộ giá trị của $p, q, r$ sao cho mệnh đề $(p \\to q) \\land r$ nhận giá trị Đúng (True).",
    "options": {
      "A": "$p = T, q = F, r = T$",
      "B": "$p = q = r = F$",
      "C": "$p = F, q = T, r = F$",
      "D": "$p = F, q = F, r = T$",
      "E": "None of the mentioned"
    },
    "options_vn": {
      "A": "$p = T, q = F, r = T$",
      "B": "$p = q = r = F$",
      "C": "$p = F, q = T, r = F$",
      "D": "$p = F, q = F, r = T$",
      "E": "Không có đáp án nào ở trên"
    },
    "correct": "D",
    "note": "Để $(p \\to q) \\land r$ đúng (True), cả $p \\to q$ và $r$ đều phải đúng:\n- Đáp án A: $(T \\to F) \\land T \\equiv F \\land T \\equiv F$.\n- Đáp án B: $(F \\to F) \\land F \\equiv T \\land F \\equiv F$.\n- Đáp án C: $(F \\to T) \\land F \\equiv T \\land F \\equiv F$.\n- Đáp án D: $(F \\to F) \\land T \\equiv T \\land T \\equiv T$.\nDo đó đáp án đúng là D.",
    "source_image": "assets/exam_gallery/highres/De_06/Cau_002.webp"
  },
  {
    "id": "MAD101_DE06_003",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 6,
    "chapter_name": "Đề 06: MAD101_SU26_FE (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Given the propositions\n$p =$ \"Tom washed the car\" and\n$q =$ \"Tom went to mercantile\".\n\nExpress the following sentence into a logical expression\n\"Tom neither washed the car nor went to mercantile\".\n(i) $\\neg(p \\lor q)$\n(ii) $\\neg(p \\land q)$\n(iii) $\\neg p \\lor q$\n(iv) $p \\lor \\neg q$",
    "question_vn": "Cho các mệnh đề (propositions)\n$p =$ \"Tom đã rửa xe\" và\n$q =$ \"Tom đã đi đến cửa hàng tạp hóa\".\n\nBiểu diễn câu sau thành biểu thức logic:\n\"Tom không rửa xe cũng không đi đến cửa hàng tạp hóa\" (neither ... nor ...).\n(i) $\\neg(p \\lor q)$\n(ii) $\\neg(p \\land q)$\n(iii) $\\neg p \\lor q$\n(iv) $p \\lor \\neg q$",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "correct": "A",
    "note": "Cấu trúc \"neither $p$ nor $q$\" (không $p$ cũng không $q$) có nghĩa là $\\neg p \\land \\neg q$. Theo định luật De Morgan:\n$$\\neg p \\land \\neg q \\equiv \\neg(p \\lor q)$$\nĐây chính là biểu thức (i), tương ứng đáp án A. (Biểu thức (ii) $\\neg(p \\land q) \\equiv \\neg p \\lor \\neg q$ có nghĩa là \"không làm đồng thời cả hai\", không đúng nghĩa của câu).",
    "source_image": "assets/exam_gallery/highres/De_06/Cau_003.webp"
  },
  {
    "id": "MAD101_DE06_004",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 6,
    "chapter_name": "Đề 06: MAD101_SU26_FE (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Which of the following is a tautology?\ni. $(p \\land q) \\to (p \\to q)$\nii. $(p \\lor q) \\to (p \\to q)$",
    "question_vn": "Biểu thức nào sau đây là một hằng đúng (tautology)?\ni. $(p \\land q) \\to (p \\to q)$\nii. $(p \\lor q) \\to (p \\to q)$",
    "options": {
      "A": "Both (i) and (ii)",
      "B": "None of the other choices is correct",
      "C": "(i)",
      "D": "(ii)"
    },
    "options_vn": {
      "A": "Cả (i) và (ii)",
      "B": "Không có đáp án nào khác đúng",
      "C": "(i)",
      "D": "(ii)"
    },
    "correct": "C",
    "note": "Kiểm tra từng biểu thức:\n- Với (i): Giả sử $p \\land q$ đúng, khi đó $q$ đúng nên $p \\to q$ cũng đúng. Do đó $(p \\land q) \\to (p \\to q)$ luôn đúng với mọi giá trị chân trị của $p, q$, tức là hằng đúng (tautology).\n- Với (ii): Xét $p = T, q = F$. Khi đó $p \\lor q = T$ nhưng $p \\to q = F$, nên $(p \\lor q) \\to (p \\to q) = T \\to F = F$. Vì vậy (ii) không phải hằng đúng.\nVậy chỉ có (i) là hằng đúng (đáp án C).",
    "source_image": "assets/exam_gallery/highres/De_06/Cau_004.webp"
  },
  {
    "id": "MAD101_DE06_005",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 6,
    "chapter_name": "Đề 06: MAD101_SU26_FE (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Let $C(x)$ be the statement \"$x$ is a student in your school\",\n$P(x)$ the statement \"$x$ plays badminton\"\n$J(x)$ the statement \"$x$ knows the computer language Java.\"\nThe domain for quantifiers consists of all people.\n\nExpress the sentence\n\"Some students at your school either play badminton or know Java, or both.\"\nin terms of $C(x), P(x), J(x)$, quantifiers, and logical connectives.\n(i) $\\exists x (C(x) \\land (P(x) \\lor J(x)))$\n(ii) $\\exists x (C(x) \\to (P(x) \\lor J(x)))$\n(iii) $\\exists x (C(x) \\to (P(x) \\oplus J(x)))$\n(iv) $\\exists x (C(x) \\land (P(x) \\oplus J(x)))$",
    "question_vn": "Cho $C(x)$ là mệnh đề \"$x$ là sinh viên ở trường bạn\", $P(x)$ là mệnh đề \"$x$ chơi cầu lông\", $J(x)$ là mệnh đề \"$x$ biết ngôn ngữ lập trình Java\". Miền giá trị (domain) của các lượng từ (quantifiers) gồm tất cả mọi người.\n\nBiểu diễn câu sau:\n\"Một số sinh viên ở trường bạn hoặc chơi cầu lông hoặc biết Java, hoặc cả hai.\"\ntheo $C(x), P(x), J(x)$, các lượng từ và phép nối logic.\n(i) $\\exists x (C(x) \\land (P(x) \\lor J(x)))$\n(ii) $\\exists x (C(x) \\to (P(x) \\lor J(x)))$\n(iii) $\\exists x (C(x) \\to (P(x) \\oplus J(x)))$\n(iv) $\\exists x (C(x) \\land (P(x) \\oplus J(x)))$",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "correct": "A",
    "note": "Cụm từ \"either ... or ..., or both\" biểu thị phép tuyển bao hàm (inclusive OR: $\\lor$), không phải phép tuyển loại trừ ($\\oplus$). Ngoài ra, với lượng từ tồn tại \"Some students ...\" (Tồn tại ít nhất một người vừa là sinh viên trường bạn vừa thỏa mãn điều kiện đó), ta phải dùng phép hội $\\land$ giữa $C(x)$ và $P(x) \\lor J(x)$:\n$$\\exists x (C(x) \\land (P(x) \\lor J(x)))$$\nĐây là biểu thức (i), chọn đáp án A.",
    "source_image": "assets/exam_gallery/highres/De_06/Cau_005.webp"
  },
  {
    "id": "MAD101_DE06_006",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 6,
    "chapter_name": "Đề 06: MAD101_SU26_FE (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Which statements are False over the domain of positive integers?\n(i) $\\forall x (x^2 > x)$\n(ii) $\\exists x (x^2 \\ge x)$\n(iii) $\\forall x (|x| > 0)$",
    "question_vn": "Những phát biểu nào là Sai (False) trên miền các số nguyên dương (positive integers)?\n(i) $\\forall x (x^2 > x)$\n(ii) $\\exists x (x^2 \\ge x)$\n(iii) $\\forall x (|x| > 0)$",
    "options": {
      "A": "Only (i)",
      "B": "Only (ii)",
      "C": "Only (iii)",
      "D": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "Chỉ (i)",
      "B": "Chỉ (ii)",
      "C": "Chỉ (iii)",
      "D": "Không có đáp án nào khác đúng"
    },
    "correct": "A",
    "note": "Trên miền số nguyên dương $\\mathbb{Z}^+ = \\{1, 2, 3, \\dots\\}$:\n- (i) $\\forall x (x^2 > x)$ là Sai vì với $x = 1$, ta có $1^2 = 1 \\not> 1$.\n- (ii) $\\exists x (x^2 \\ge x)$ là Đúng (ví dụ $x = 1$ cho $1 \\ge 1$).\n- (iii) $\\forall x (|x| > 0)$ là Đúng vì mọi số nguyên dương đều có $|x| = x \\ge 1 > 0$.\nVậy chỉ có (i) Sai (đáp án A).",
    "source_image": "assets/exam_gallery/highres/De_06/Cau_006.webp"
  },
  {
    "id": "MAD101_DE06_007",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 6,
    "chapter_name": "Đề 06: MAD101_SU26_FE (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Let $F(x, y)$ be the statement \"$x$ can fool $y$\" where the domain consists of all people in the world. Translate the sentence into a logical expression\n\n\"There is exactly one person whom everybody can fool.\"\n(i) $\\exists y \\forall x F(x, y)$\n(ii) $\\forall y \\exists x F(x, y)$\n(iii) $\\exists y (\\forall x F(x, y) \\land \\forall z (\\forall x F(x, z) \\to y = z))$\n(iv) $\\exists y (\\forall x F(x, y) \\land \\exists z (\\forall x F(x, z) \\to y = z))$",
    "question_vn": "Cho $F(x, y)$ là mệnh đề \"$x$ có thể lừa được $y$\" với miền giá trị gồm tất cả mọi người trên thế giới. Dịch câu sau thành biểu thức logic:\n\n\"Có đúng một người mà mọi người đều có thể lừa được.\"\n(i) $\\exists y \\forall x F(x, y)$\n(ii) $\\forall y \\exists x F(x, y)$\n(iii) $\\exists y (\\forall x F(x, y) \\land \\forall z (\\forall x F(x, z) \\to y = z))$\n(iv) $\\exists y (\\forall x F(x, y) \\land \\exists z (\\forall x F(x, z) \\to y = z))$",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "None of the other choices is correct",
      "E": "(iv)"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "Không có đáp án nào khác đúng",
      "E": "(iv)"
    },
    "correct": "C",
    "note": "Câu \"Có đúng một người $y$ mà mọi người $x$ đều có thể lừa được\" gồm hai ý:\n1. Tồn tại người $y$ sao cho mọi người đều lừa được $y$: $\\forall x F(x, y)$.\n2. Tính duy nhất: với mọi người $z$, nếu mọi người đều lừa được $z$ ($\\forall x F(x, z)$) thì $z$ phải chính là $y$ ($y = z$).\nKết hợp lại bằng lượng từ $\\exists y$ ta được:\n$$\\exists y \\bigl(\\forall x F(x, y) \\land \\forall z (\\forall x F(x, z) \\to y = z)\\bigr)$$\nĐây chính là biểu thức (iii), tương ứng đáp án C.",
    "source_image": "assets/exam_gallery/highres/De_06/Cau_007.webp"
  },
  {
    "id": "MAD101_DE06_008",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 6,
    "chapter_name": "Đề 06: MAD101_SU26_FE (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Let\n$P(x) =$ \"$x$ is a student\"\n$Q(x, y) =$ \"$x$ knows the programming language $y$\"\nTranslate the sentence into a logical expression\n\"Every student knows some programming language\"\n(i) $\\forall y \\exists x (P(x) \\to Q(x, y))$\n(ii) $\\forall x \\exists y (P(x) \\to Q(x, y))$\n(iii) $\\forall x \\exists y (P(x) \\land Q(x, y))$\n(iv) $\\forall y \\exists x (P(x) \\land Q(x, y))$",
    "question_vn": "Cho:\n$P(x) =$ \"$x$ là sinh viên\"\n$Q(x, y) =$ \"$x$ biết ngôn ngữ lập trình $y$\"\nDịch câu sau thành biểu thức logic:\n\"Mọi sinh viên đều biết một ngôn ngữ lập trình nào đó\"\n(i) $\\forall y \\exists x (P(x) \\to Q(x, y))$\n(ii) $\\forall x \\exists y (P(x) \\to Q(x, y))$\n(iii) $\\forall x \\exists y (P(x) \\land Q(x, y))$\n(iv) $\\forall y \\exists x (P(x) \\land Q(x, y))$",
    "options": {
      "A": "(iii)",
      "B": "(i)",
      "C": "(ii)",
      "D": "(iv)",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "(iii)",
      "B": "(i)",
      "C": "(ii)",
      "D": "(iv)",
      "E": "Không có đáp án nào khác đúng"
    },
    "correct": "C",
    "note": "Với mọi $x$, nếu $x$ là sinh viên thì tồn tại ngôn ngữ lập trình $y$ mà $x$ biết:\n$$\\forall x (P(x) \\to \\exists y Q(x, y))$$\nVì $y$ không xuất hiện tự do trong $P(x)$, ta có thể đưa lượng từ $\\exists y$ ra ngoài phép kéo theo:\n$$\\forall x \\exists y (P(x) \\to Q(x, y))$$\nBiểu thức (iii) $\\forall x \\exists y (P(x) \\land Q(x, y))$ lại khẳng định mọi đối tượng $x$ trong miền đều là sinh viên, nên sai. Do đó biểu thức đúng là (ii), chọn đáp án C.",
    "source_image": "assets/exam_gallery/highres/De_06/Cau_008.webp"
  },
  {
    "id": "MAD101_DE06_009",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 6,
    "chapter_name": "Đề 06: MAD101_SU26_FE (50 câu)",
    "topic": "Proofs & Rules of Inference",
    "question": "Consider the argument with the hypotheses:\n\n\"I will be happy if your project succeeds.\nYour project can become successful only if you change the method.\"\n\nand the conclusion:\n\n\"Therefore, if you change the method, then I will be very happy.\"\n\nChoose the right answer.",
    "question_vn": "Xét lập luận (argument) với các giả thiết (hypotheses):\n\n\"Tôi sẽ vui nếu dự án của bạn thành công.\nDự án của bạn chỉ có thể thành công nếu bạn thay đổi phương pháp.\"\n\nvà kết luận (conclusion):\n\n\"Do đó, nếu bạn thay đổi phương pháp, thì tôi sẽ rất vui.\"\n\nChọn đáp án đúng.",
    "options": {
      "A": "The argument is valid using hypothetical syllogism",
      "B": "The argument is invalid",
      "C": "The argument is valid using modus tollens",
      "D": "The argument is valid using simplification",
      "E": "The argument is valid using modus ponens"
    },
    "options_vn": {
      "A": "Lập luận hợp lệ theo quy tắc tam đoạn luận giả định (hypothetical syllogism)",
      "B": "Lập luận không hợp lệ (invalid)",
      "C": "Lập luận hợp lệ theo quy tắc phủ định hậu kiện (modus tollens)",
      "D": "Lập luận hợp lệ theo quy tắc rút gọn (simplification)",
      "E": "Lập luận hợp lệ theo quy tắc khẳng định tiền kiện (modus ponens)"
    },
    "correct": "B",
    "note": "Đặt các mệnh đề:\n- $S$: \"Dự án của bạn thành công\"\n- $H$: \"Tôi sẽ vui\"\n- $M$: \"Bạn thay đổi phương pháp\"\n\nCác giả thiết là:\n1. $S \\to H$ (\"I will be happy if your project succeeds\")\n2. $S \\to M$ (\"Your project can become successful only if you change the method\")\nKết luận là: $M \\to H$.\n\nNếu chọn $M = T$, $S = F$, $H = F$: khi đó $S \\to H$ đúng ($F \\to F = T$) và $S \\to M$ đúng ($F \\to T = T$), nhưng kết luận $M \\to H$ sai ($T \\to F = F$). Vì vậy lập luận không hợp lệ (invalid), chọn B.",
    "source_image": "assets/exam_gallery/highres/De_06/Cau_009.webp"
  },
  {
    "id": "MAD101_DE06_010",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 6,
    "chapter_name": "Đề 06: MAD101_SU26_FE (50 câu)",
    "topic": "Sets, Functions & Sequences / Matrices",
    "question": "Which set has the most number of elements?\n(i) $\\{x \\mid x \\text{ is an even integer and } |x| < 11\\}$\n(ii) $\\{x \\mid x \\text{ is an odd integer and } |x| < 11\\}$\n(iii) $\\{x \\mid x \\text{ is a prime number and } x < 30\\}$",
    "question_vn": "Tập hợp nào có nhiều phần tử nhất?\n(i) $\\{x \\mid x \\text{ là số nguyên chẵn và } |x| < 11\\}$\n(ii) $\\{x \\mid x \\text{ là số nguyên lẻ và } |x| < 11\\}$\n(iii) $\\{x \\mid x \\text{ là số nguyên tố và } x < 30\\}$",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)"
    },
    "correct": "A",
    "note": "Liệt kê số phần tử của từng tập hợp:\n- (i) $\\{-10, -8, -6, -4, -2, 0, 2, 4, 6, 8, 10\\}$ có $11$ phần tử.\n- (ii) $\\{-9, -7, -5, -3, -1, 1, 3, 5, 7, 9\\}$ có $10$ phần tử.\n- (iii) $\\{2, 3, 5, 7, 11, 13, 17, 19, 23, 29\\}$ có $10$ phần tử.\nVậy tập (i) có nhiều phần tử nhất ($11$ phần tử), chọn A.",
    "source_image": "assets/exam_gallery/highres/De_06/Cau_010.webp"
  },
  {
    "id": "MAD101_DE06_011",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 6,
    "chapter_name": "Đề 06: MAD101_SU26_FE (50 câu)",
    "topic": "Sets, Functions & Sequences / Matrices",
    "question": "Let $A, B$ be sets such that $|B| = |A| + 1$. Assume that the set $A \\times B$ has $90$ elements. Find $|A|$.",
    "question_vn": "Cho $A, B$ là hai tập hợp sao cho $|B| = |A| + 1$. Giả sử tích Đề-các $A \\times B$ có $90$ phần tử. Tìm $|A|$.",
    "options": {
      "A": "9",
      "B": "None of the other choices is correct",
      "C": "8",
      "D": "10",
      "E": "12"
    },
    "options_vn": {
      "A": "9",
      "B": "Không có đáp án nào khác đúng",
      "C": "8",
      "D": "10",
      "E": "12"
    },
    "correct": "A",
    "note": "Ta có $|A \\times B| = |A| \\cdot |B| = |A|(|A| + 1) = 90$.\nVì $|A| \\ge 0$ và $9 \\times 10 = 90$, suy ra $|A| = 9$. Chọn A.",
    "source_image": "assets/exam_gallery/highres/De_06/Cau_011.webp"
  },
  {
    "id": "MAD101_DE06_012",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 6,
    "chapter_name": "Đề 06: MAD101_SU26_FE (50 câu)",
    "topic": "Sets, Functions & Sequences / Matrices",
    "question": "Find the sets $A$ and $B$ if $A - B = \\{1, 4, 5, 8\\}$, $B - A = \\{2, 7, 10\\}$, and $A \\cap B = \\{3, 9\\}$.",
    "question_vn": "Tìm hai tập hợp $A$ và $B$ biết $A - B = \\{1, 4, 5, 8\\}$, $B - A = \\{2, 7, 10\\}$ và $A \\cap B = \\{3, 9\\}$.",
    "options": {
      "A": "$A = \\{1, 4, 5, 8\\}, B = \\{2, 7, 10\\}$",
      "B": "$A = \\{2, 7, 10\\}, B = \\{1, 4, 5, 8\\}$",
      "C": "$A = \\{1, 2, 4, 5, 7, 8, 10\\}, B = \\{2, 3, 7, 9, 10\\}$",
      "D": "$A = \\{1, 3, 4, 5, 8, 9\\}, B = \\{2, 3, 7, 9, 10\\}$",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "$A = \\{1, 4, 5, 8\\}, B = \\{2, 7, 10\\}$",
      "B": "$A = \\{2, 7, 10\\}, B = \\{1, 4, 5, 8\\}$",
      "C": "$A = \\{1, 2, 4, 5, 7, 8, 10\\}, B = \\{2, 3, 7, 9, 10\\}$",
      "D": "$A = \\{1, 3, 4, 5, 8, 9\\}, B = \\{2, 3, 7, 9, 10\\}$",
      "E": "Không có đáp án nào khác đúng"
    },
    "correct": "D",
    "note": "Ta có:\n- $A = (A - B) \\cup (A \\cap B) = \\{1, 4, 5, 8\\} \\cup \\{3, 9\\} = \\{1, 3, 4, 5, 8, 9\\}$.\n- $B = (B - A) \\cup (A \\cap B) = \\{2, 7, 10\\} \\cup \\{3, 9\\} = \\{2, 3, 7, 9, 10\\}$.\nChọn đáp án D.",
    "source_image": "assets/exam_gallery/highres/De_06/Cau_012.webp"
  },
  {
    "id": "MAD101_DE06_013",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 6,
    "chapter_name": "Đề 06: MAD101_SU26_FE (50 câu)",
    "topic": "Sets, Functions & Sequences / Matrices",
    "question": "Let $f: \\mathbb{Z} \\to \\mathbb{N}$ be the function defined as follows\n\n$$f(n) = \\begin{cases} -2n, & n \\le 0 \\\\ 2n + 1, & n > 0 \\end{cases}$$\n\nChoose the correct answer.",
    "question_vn": "Cho hàm $f: \\mathbb{Z} \\to \\mathbb{N}$ được xác định như sau:\n\n$$f(n) = \\begin{cases} -2n, & n \\le 0 \\\\ 2n + 1, & n > 0 \\end{cases}$$\n\nChọn đáp án đúng.",
    "options": {
      "A": "$f$ is one-to-one but not onto.",
      "B": "$f$ is onto but not one-to-one.",
      "C": "$f$ is both one-to-one and onto.",
      "D": "$f$ is neither one-to-one nor onto."
    },
    "options_vn": {
      "A": "$f$ là đơn ánh (one-to-one) nhưng không phải toàn ánh (onto).",
      "B": "$f$ là toàn ánh (onto) nhưng không phải đơn ánh (one-to-one).",
      "C": "$f$ vừa là đơn ánh vừa là toàn ánh.",
      "D": "$f$ không phải đơn ánh cũng không phải toàn ánh."
    },
    "correct": "A",
    "note": "Phân tích tập ảnh của $f$:\n- Với $n \\le 0$: $f(n) = -2n$ nhận các giá trị chẵn không âm $\\{0, 2, 4, 6, \\dots\\}$, đơn điệu giảm ngặt nên không có hai giá trị $n \\le 0$ khác nhau cho cùng ảnh.\n- Với $n > 0$: $f(n) = 2n + 1$ nhận các giá trị lẻ $\\{3, 5, 7, \\dots\\}$, đơn điệu tăng ngặt.\nVì tập số chẵn và tập số lẻ rời nhau, nên $f$ là **đơn ánh (one-to-one)**.\nTuy nhiên, $1 \\in \\mathbb{N}$ không có tạo ảnh nào (vì $-2n$ luôn chẵn còn $2n + 1 \\ge 3$ với $n \\ge 1$), nên $f$ **không phải toàn ánh (not onto)**. Chọn A.",
    "source_image": "assets/exam_gallery/highres/De_06/Cau_013.webp"
  },
  {
    "id": "MAD101_DE06_014",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 6,
    "chapter_name": "Đề 06: MAD101_SU26_FE (50 câu)",
    "topic": "Sets, Functions & Sequences / Matrices",
    "question": "Let $\\mathbb{N} = \\{0, 1, 2, \\dots\\}$. Let $f, g$ be two functions from $\\mathbb{N}$ to $\\mathbb{N}$ with $f(x) = x^2 + 1$ and $g(x) = x + 1$.\nWhich functions are one-to-one?",
    "question_vn": "Cho $\\mathbb{N} = \\{0, 1, 2, \\dots\\}$. Cho $f, g$ là hai hàm từ $\\mathbb{N}$ vào $\\mathbb{N}$ với $f(x) = x^2 + 1$ và $g(x) = x + 1$.\nHàm nào là đơn ánh (one-to-one)?",
    "options": {
      "A": "None of the other choices is correct",
      "B": "$g$",
      "C": "$f$",
      "D": "$f$ and $g$"
    },
    "options_vn": {
      "A": "Không có đáp án nào khác đúng",
      "B": "$g$",
      "C": "$f$",
      "D": "$f$ và $g$"
    },
    "correct": "D",
    "note": "Trên tập số tự nhiên $\\mathbb{N} = \\{0, 1, 2, \\dots\\}$:\n- Với $f(x) = x^2 + 1$: nếu $f(a) = f(b) \\implies a^2 + 1 = b^2 + 1 \\implies a^2 = b^2 \\implies a = b$ (vì $a, b \\ge 0$). Vậy $f$ là đơn ánh.\n- Với $g(x) = x + 1$: nếu $g(a) = g(b) \\implies a + 1 = b + 1 \\implies a = b$. Vậy $g$ cũng là đơn ánh.\nDo đó cả $f$ và $g$ đều là đơn ánh (đáp án D).",
    "source_image": "assets/exam_gallery/highres/De_06/Cau_014.webp"
  },
  {
    "id": "MAD101_DE06_015",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 6,
    "chapter_name": "Đề 06: MAD101_SU26_FE (50 câu)",
    "topic": "Sets, Functions & Sequences / Matrices",
    "question": "Find $\\sum_{i=1}^{100} (-1)^i i$",
    "question_vn": "Tính tổng $\\sum_{i=1}^{100} (-1)^i i$",
    "options": {
      "A": "100",
      "B": "5050",
      "C": "50",
      "D": "0"
    },
    "options_vn": {
      "A": "100",
      "B": "5050",
      "C": "50",
      "D": "0"
    },
    "correct": "C",
    "note": "Nhóm các số hạng thành từng cặp liên tiếp:\n$$\\sum_{i=1}^{100} (-1)^i i = (-1 + 2) + (-3 + 4) + \\dots + (-99 + 100)$$\nMỗi cặp đều có tổng bằng $1$, và có tất cả $100 / 2 = 50$ cặp.\nDo đó tổng bằng $50 \\times 1 = 50$. Chọn đáp án C.",
    "source_image": "assets/exam_gallery/highres/De_06/Cau_015.webp"
  },
  {
    "id": "MAD101_DE06_016",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 6,
    "chapter_name": "Đề 06: MAD101_SU26_FE (50 câu)",
    "topic": "Algorithms & Complexity",
    "question": "What is the output of the algorithm?\n\n```text\nprocedure tt(a_1, a_2, ..., a_n: integers)\nd := 0\nFor i := 1 to n do\n    if a_i < 0 then d := d + 1\nPrint(d)\n```",
    "question_vn": "Đầu ra (output) của thuật toán sau là gì?\n\n```text\nprocedure tt(a_1, a_2, ..., a_n: integers)\nd := 0\nFor i := 1 to n do\n    if a_i < 0 then d := d + 1\nPrint(d)\n```",
    "options": {
      "A": "The number of elements in a list of integers",
      "B": "The sum of all negative elements in a list of integers",
      "C": "The number of negative elements in a list of integers",
      "D": "The sum of all numbers in a list of integers",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "Số lượng phần tử trong danh sách các số nguyên",
      "B": "Tổng của tất cả các phần tử âm trong danh sách các số nguyên",
      "C": "Số lượng các phần tử âm trong danh sách các số nguyên",
      "D": "Tổng của tất cả các số trong danh sách các số nguyên",
      "E": "Không có đáp án nào khác đúng"
    },
    "correct": "C",
    "note": "Biến đếm $d$ được khởi tạo bằng $0$. Vòng lặp duyệt qua từng phần tử $a_i$ từ $1$ đến $n$; mỗi khi gặp $a_i < 0$ (số âm), $d$ tăng thêm $1$. Cuối cùng thuật toán in ra $d$, tức là số lượng các phần tử âm trong danh sách số nguyên. Chọn C.",
    "source_image": "assets/exam_gallery/highres/De_06/Cau_016.webp"
  },
  {
    "id": "MAD101_DE06_017",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 6,
    "chapter_name": "Đề 06: MAD101_SU26_FE (50 câu)",
    "topic": "Algorithms & Complexity",
    "question": "Given the Insertion sort algorithm:\n\n```text\nprocedure Insertionsort(a_1, a_2, ..., a_n: integer)\nfor i = 2 to n do\n    j := 1\n    while a_j < a_i\n        j := j + 1\n    temp := a_i\n    for k := i down to j + 1\n        a_k := a_{k-1}\n    a_j := temp\n```\n\nIf input $= 7, 2, 4, 3, 1, 6, 5$, after running the outer loop with $i = 5$, the order of the elements in the list is ________.",
    "question_vn": "Cho thuật toán sắp xếp chèn (Insertion sort):\n\n```text\nprocedure Insertionsort(a_1, a_2, ..., a_n: integer)\nfor i = 2 to n do\n    j := 1\n    while a_j < a_i\n        j := j + 1\n    temp := a_i\n    for k := i down to j + 1\n        a_k := a_{k-1}\n    a_j := temp\n```\n\nNếu đầu vào là $7, 2, 4, 3, 1, 6, 5$, sau khi chạy xong vòng lặp ngoài với $i = 5$, thứ tự các phần tử trong danh sách là ________.",
    "options": {
      "A": "1, 2, 3, 4, 7, 6, 5",
      "B": "2, 3, 4, 7, 1, 6, 5",
      "C": "2, 4, 7, 3, 1, 6, 5",
      "D": "1, 2, 3, 4, 5, 6, 7"
    },
    "options_vn": {
      "A": "1, 2, 3, 4, 7, 6, 5",
      "B": "2, 3, 4, 7, 1, 6, 5",
      "C": "2, 4, 7, 3, 1, 6, 5",
      "D": "1, 2, 3, 4, 5, 6, 7"
    },
    "correct": "A",
    "note": "Theo dõi danh sách ban đầu $[7, 2, 4, 3, 1, 6, 5]$ qua từng giá trị $i$:\n- $i = 2$: chèn $2$ vào đoạn $[7]$ $\\rightarrow [2, 7, 4, 3, 1, 6, 5]$\n- $i = 3$: chèn $4$ vào đoạn $[2, 7]$ $\\rightarrow [2, 4, 7, 3, 1, 6, 5]$\n- $i = 4$: chèn $3$ vào đoạn $[2, 4, 7]$ $\\rightarrow [2, 3, 4, 7, 1, 6, 5]$\n- $i = 5$: chèn $1$ vào đoạn $[2, 3, 4, 7]$ $\\rightarrow [1, 2, 3, 4, 7, 6, 5]$\nVậy sau khi kết thúc $i = 5$, thứ tự danh sách là `1, 2, 3, 4, 7, 6, 5`. Chọn A.",
    "source_image": "assets/exam_gallery/highres/De_06/Cau_017.webp"
  },
  {
    "id": "MAD101_DE06_018",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 6,
    "chapter_name": "Đề 06: MAD101_SU26_FE (50 câu)",
    "topic": "Algorithms & Complexity",
    "question": "Find the least integer $n$ such that $f(x) = O(x^n)$.\n\n$$f(x) = \\frac{(x^3 + 7x^2 + 3)^2}{(2x + 1)^2}$$",
    "question_vn": "Tìm số nguyên $n$ nhỏ nhất sao cho $f(x) = O(x^n)$.\n\n$$f(x) = \\frac{(x^3 + 7x^2 + 3)^2}{(2x + 1)^2}$$",
    "options": {
      "A": "3",
      "B": "4",
      "C": "2",
      "D": "1",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "3",
      "B": "4",
      "C": "2",
      "D": "1",
      "E": "Không có đáp án nào khác đúng"
    },
    "correct": "B",
    "note": "Xét bậc của tử số và mẫu số khi $x \\to \\infty$:\n- Tử số $(x^3 + 7x^2 + 3)^2$ có số hạng bậc cao nhất là $x^6$.\n- Mẫu số $(2x + 1)^2$ có số hạng bậc cao nhất là $4x^2$.\nDo đó $f(x) \\sim \\frac{x^6}{4x^2} = \\frac{1}{4} x^4$.\nVậy $n$ nguyên nhỏ nhất để $f(x) = O(x^n)$ là $n = 4$. Chọn B.",
    "source_image": "assets/exam_gallery/highres/De_06/Cau_018.webp"
  },
  {
    "id": "MAD101_DE06_019",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 6,
    "chapter_name": "Đề 06: MAD101_SU26_FE (50 câu)",
    "topic": "Algorithms & Complexity",
    "question": "Given the algorithm\n\n```text\nProcedure product(n: integer)\np := 0;\nfor i := 1 to n do\n    for j := 1 to (n + 1) do\n        for k := 1 to (n + 2) do\n            p := i * j * k;\nPrint(p)\n```\n\nHow many multiplications are used if $n = 5$?",
    "question_vn": "Cho thuật toán:\n\n```text\nProcedure product(n: integer)\np := 0;\nfor i := 1 to n do\n    for j := 1 to (n + 1) do\n        for k := 1 to (n + 2) do\n            p := i * j * k;\nPrint(p)\n```\n\nCó bao nhiêu phép nhân (multiplications) được thực hiện nếu $n = 5$?",
    "options": {
      "A": "420",
      "B": "210",
      "C": "125",
      "D": "250"
    },
    "options_vn": {
      "A": "420",
      "B": "210",
      "C": "125",
      "D": "250"
    },
    "correct": "A",
    "note": "Trong thân vòng lặp lồng nhau ba cấp, câu lệnh `p := i * j * k` thực hiện $2$ phép nhân mỗi lần lặp.\nSố lần lặp với $n = 5$ là:\n$$n \\times (n + 1) \\times (n + 2) = 5 \\times 6 \\times 7 = 210$$\nTổng số phép nhân được thực hiện là $2 \\times 210 = 420$. Chọn đáp án A.",
    "source_image": "assets/exam_gallery/highres/De_06/Cau_019.webp"
  },
  {
    "id": "MAD101_DE06_020",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 6,
    "chapter_name": "Đề 06: MAD101_SU26_FE (50 câu)",
    "topic": "Number Theory / Modular Arithmetic",
    "question": "A pseudorandom number sequence is generated as follows:\n\n$$x_0 = 2, \\quad x_n = (3x_{n-1} + 2) \\bmod 11.$$\n\nFind $x_3$.",
    "question_vn": "Một dãy số giả ngẫu nhiên (pseudorandom number sequence) được tạo theo công thức:\n\n$$x_0 = 2, \\quad x_n = (3x_{n-1} + 2) \\bmod 11.$$\n\nTìm $x_3$.",
    "options": {
      "A": "5",
      "B": "8",
      "C": "3",
      "D": "4",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "5",
      "B": "8",
      "C": "3",
      "D": "4",
      "E": "Không có đáp án nào khác đúng"
    },
    "correct": "C",
    "note": "Tính lần lượt từng số hạng từ $x_0 = 2$:\n- $x_1 = (3 \\cdot 2 + 2) \\bmod 11 = 8 \\bmod 11 = 8$\n- $x_2 = (3 \\cdot 8 + 2) \\bmod 11 = 26 \\bmod 11 = 4$\n- $x_3 = (3 \\cdot 4 + 2) \\bmod 11 = 14 \\bmod 11 = 3$\nVậy $x_3 = 3$. Chọn đáp án C.",
    "source_image": "assets/exam_gallery/highres/De_06/Cau_020.webp"
  },
  {
    "id": "MAD101_DE06_021",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 6,
    "chapter_name": "Đề 06: MAD101_SU26_FE (50 câu)",
    "topic": "Number Theory / Modular Arithmetic",
    "question": "Let $\\{x_n\\}$ be a sequence of pseudorandom numbers such that\n\n$$x_{n+1} = 3x_n \\bmod 11 \\text{ for } n > 0$$\n\nSuppose $x_3 = 7$. Find $x_2$ and $x_4$.",
    "question_vn": "Cho $\\{x_n\\}$ là một dãy số giả ngẫu nhiên thỏa mãn:\n\n$$x_{n+1} = 3x_n \\bmod 11 \\text{ với } n > 0$$\n\nGiả sử $x_3 = 7$. Tìm $x_2$ và $x_4$.",
    "options": {
      "A": "6 and 10",
      "B": "6 and 21",
      "C": "2 and 10",
      "D": "3 and 10",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "6 và 10",
      "B": "6 và 21",
      "C": "2 và 10",
      "D": "3 và 10",
      "E": "Không có đáp án nào khác đúng"
    },
    "correct": "A",
    "note": "Từ $x_3 = 7$:\n- Tìm $x_4$: $x_4 = (3 \\cdot x_3) \\bmod 11 = 21 \\bmod 11 = 10$.\n- Tìm $x_2$: $3x_2 \\equiv 7 \\pmod{11}$ với $0 \\le x_2 < 11$. Nhân hai vế với nghịch đảo của $3$ theo modulo $11$ là $4$ (vì $3 \\cdot 4 = 12 \\equiv 1 \\pmod{11}$): $x_2 \\equiv 4 \\cdot 7 = 28 \\equiv 6 \\pmod{11}$. Kiểm tra lại: $3 \\cdot 6 = 18 \\equiv 7 \\pmod{11}$.\nVậy $x_2 = 6$ và $x_4 = 10$. Chọn A.",
    "source_image": "assets/exam_gallery/highres/De_06/Cau_021.webp"
  },
  {
    "id": "MAD101_DE06_022",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 6,
    "chapter_name": "Đề 06: MAD101_SU26_FE (50 câu)",
    "topic": "Number Theory / Modular Arithmetic",
    "question": "Let $m = 7^5 \\cdot 11^{12} \\cdot 13^{90}$ and $mn = 2^4 \\cdot 7^8 \\cdot 11^{26} \\cdot 13^{90}$. Find $\\gcd(m, n)$.\n(i) $11^4 \\cdot 13^{90}$\n(ii) $2^4 \\cdot 7^{90}$\n(iii) $11^4 \\cdot 7^5$\n(iv) $7^3 \\cdot 11^{12}$",
    "question_vn": "Cho $m = 7^5 \\cdot 11^{12} \\cdot 13^{90}$ và $mn = 2^4 \\cdot 7^8 \\cdot 11^{26} \\cdot 13^{90}$. Tìm ước chung lớn nhất $\\gcd(m, n)$.\n(i) $11^4 \\cdot 13^{90}$\n(ii) $2^4 \\cdot 7^{90}$\n(iii) $11^4 \\cdot 7^5$\n(iv) $7^3 \\cdot 11^{12}$",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "correct": "D",
    "note": "Trước hết tìm phân tích thừa số nguyên tố của $n$:\n$$n = \\frac{mn}{m} = \\frac{2^4 \\cdot 7^8 \\cdot 11^{26} \\cdot 13^{90}}{7^5 \\cdot 11^{12} \\cdot 13^{90}} = 2^4 \\cdot 7^3 \\cdot 11^{14}$$\nSo sánh số mũ từng thừa số nguyên tố giữa $m = 2^0 \\cdot 7^5 \\cdot 11^{12} \\cdot 13^{90}$ và $n = 2^4 \\cdot 7^3 \\cdot 11^{14} \\cdot 13^0$, lấy số mũ nhỏ nhất cho mỗi thừa số:\n$$\\gcd(m, n) = 2^{\\min(0,4)} \\cdot 7^{\\min(5,3)} \\cdot 11^{\\min(12,14)} \\cdot 13^{\\min(90,0)} = 7^3 \\cdot 11^{12}$$\nĐây là biểu thức (iv), chọn đáp án D.",
    "source_image": "assets/exam_gallery/highres/De_06/Cau_022.webp"
  },
  {
    "id": "MAD101_DE06_023",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 6,
    "chapter_name": "Đề 06: MAD101_SU26_FE (50 câu)",
    "topic": "Number Theory / Modular Arithmetic",
    "question": "Let $m = 29^5 \\cdot 31^{12} \\cdot 37^{90}$ and $n = 29^4 \\cdot 17^3 \\cdot 37^{14}$. Choose the correct statements:\n(i) $\\gcd(m, n) = 29^4 \\cdot 37^{14}$\n(ii) $\\gcd(m, n) = 29^5 \\cdot 37^{90}$\n(iii) $\\operatorname{lcm}(m, n) = 29^5 \\cdot 37^{90} \\cdot 31^{12} \\cdot 17^3$",
    "question_vn": "Cho $m = 29^5 \\cdot 31^{12} \\cdot 37^{90}$ và $n = 29^4 \\cdot 17^3 \\cdot 37^{14}$. Chọn các phát biểu đúng:\n(i) $\\gcd(m, n) = 29^4 \\cdot 37^{14}$\n(ii) $\\gcd(m, n) = 29^5 \\cdot 37^{90}$\n(iii) $\\operatorname{lcm}(m, n) = 29^5 \\cdot 37^{90} \\cdot 31^{12} \\cdot 17^3$",
    "options": {
      "A": "(i), (ii)",
      "B": "(ii), (iii)",
      "C": "(iii), (i)",
      "D": "(i)",
      "E": "(iii)",
      "F": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "(i), (ii)",
      "B": "(ii), (iii)",
      "C": "(iii), (i)",
      "D": "(i)",
      "E": "(iii)",
      "F": "Không có đáp án nào khác đúng"
    },
    "correct": "C",
    "note": "Vì $17, 29, 31, 37$ đều là các số nguyên tố:\n- $\\gcd(m, n)$ lấy số mũ $\\min$ ở mỗi thừa số nguyên tố chung: $29^{\\min(5,4)} \\cdot 37^{\\min(90,14)} = 29^4 \\cdot 37^{14}$, nên **(i) đúng** và (ii) sai.\n- $\\operatorname{lcm}(m, n)$ lấy số mũ $\\max$ ở mỗi thừa số nguyên tố: $29^5 \\cdot 37^{90} \\cdot 31^{12} \\cdot 17^3$, nên **(iii) đúng**.\nVậy hai phát biểu đúng là (iii) và (i). Chọn đáp án C.",
    "source_image": "assets/exam_gallery/highres/De_06/Cau_023.webp"
  },
  {
    "id": "MAD101_DE06_024",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 6,
    "chapter_name": "Đề 06: MAD101_SU26_FE (50 câu)",
    "topic": "Number Theory / Modular Arithmetic",
    "question": "Find $11^5 \\bmod 101$.",
    "question_vn": "Tìm $11^5 \\bmod 101$.",
    "options": {
      "A": "57",
      "B": "58",
      "C": "59",
      "D": "60",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "57",
      "B": "58",
      "C": "59",
      "D": "60",
      "E": "Không có đáp án nào khác đúng"
    },
    "correct": "A",
    "note": "Dùng bình phương có lặp (modular exponentiation) modulo $101$:\n- $11^2 = 121 \\equiv 20 \\pmod{101}$\n- $11^4 = (11^2)^2 \\equiv 20^2 = 400 \\equiv 400 - 4 \\cdot 101 = -4 \\pmod{101}$\n- $11^5 = 11^4 \\cdot 11 \\equiv -4 \\cdot 11 = -44 \\equiv 101 - 44 = 57 \\pmod{101}$\nVậy $11^5 \\bmod 101 = 57$. Chọn đáp án A.",
    "source_image": "assets/exam_gallery/highres/De_06/Cau_024.webp"
  },
  {
    "id": "MAD101_DE06_025",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 6,
    "chapter_name": "Đề 06: MAD101_SU26_FE (50 câu)",
    "topic": "Number Theory / Modular Arithmetic",
    "question": "Find the greatest common divisor of $667$ and $1189$.",
    "question_vn": "Tìm ước chung lớn nhất (greatest common divisor) của $667$ và $1189$.",
    "options": {
      "A": "41",
      "B": "23",
      "C": "29",
      "D": "31",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "41",
      "B": "23",
      "C": "29",
      "D": "31",
      "E": "Không có đáp án nào khác đúng"
    },
    "correct": "C",
    "note": "Áp dụng thuật toán Euclid:\n- $1189 = 1 \\cdot 667 + 522$\n- $667 = 1 \\cdot 522 + 145$\n- $522 = 3 \\cdot 145 + 87$\n- $145 = 1 \\cdot 87 + 58$\n- $87 = 1 \\cdot 58 + 29$\n- $58 = 2 \\cdot 29 + 0$\nSố dư khác $0$ cuối cùng là $29$ (chú ý $667 = 29 \\cdot 23$ và $1189 = 29 \\cdot 41$). Vậy $\\gcd(667, 1189) = 29$. Chọn đáp án C.",
    "source_image": "assets/exam_gallery/highres/De_06/Cau_025.webp"
  },
  {
    "id": "MAD101_DE06_026",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 6,
    "chapter_name": "Đề 06: MAD101_SU26_FE (50 câu)",
    "topic": "Induction & Recursion",
    "question": "Find the correct order of the steps of the proof by induction of the following problem:\n\nProblem: Prove that for all $n \\ge 12$ we have $n = 4a + 5b$ with $a, b$ non-negative integers.\n\nStep 1. Suppose for some $k \\ge 16$ we have $n = 4x + 5y$ with $x, y$ non-negative integers for all $n \\le k$.\n\nStep 2.\n$n = 12$ we have $12 = 4 \\times 3 + 5 \\times 0$\n$n = 13$ we have $13 = 4 \\times 2 + 5 \\times 1$\n$n = 14$ we have $14 = 4 \\times 1 + 5 \\times 2$\n$n = 15$ we have $15 = 4 \\times 0 + 5 \\times 3$\n\nStep 3. So for all $n \\ge 12$ we have $n = 4a + 5b$ with $a, b$ non-negative integers.\n\nStep 4. For $n = k + 1$ we have $k + 1 = 1 \\times 4 + (k - 3)$. Since $12 \\le k - 3 < k$, by induction hypothesis we have $k - 3 = 4a + 5b$ for some non-negative integers $a$ and $b$. Then $k + 1 = 4(a + 1) + 5b$.",
    "question_vn": "Tìm thứ tự đúng của các bước chứng minh bằng quy nạp (proof by induction) cho bài toán sau:\n\nBài toán: Chứng minh rằng với mọi $n \\ge 12$, ta có $n = 4a + 5b$ với $a, b$ là các số nguyên không âm.\n\nBước 1. Giả sử với một số $k \\ge 16$ nào đó ta có $n = 4x + 5y$ với $x, y$ là các số nguyên không âm cho mọi $n \\le k$.\n\nBước 2.\nVới $n = 12$ ta có $12 = 4 \\times 3 + 5 \\times 0$\nVới $n = 13$ ta có $13 = 4 \\times 2 + 5 \\times 1$\nVới $n = 14$ ta có $14 = 4 \\times 1 + 5 \\times 2$\nVới $n = 15$ ta có $15 = 4 \\times 0 + 5 \\times 3$\n\nBước 3. Vậy với mọi $n \\ge 12$ ta có $n = 4a + 5b$ với $a, b$ là các số nguyên không âm.\n\nBước 4. Với $n = k + 1$ ta có $k + 1 = 1 \\times 4 + (k - 3)$. Vì $12 \\le k - 3 < k$, theo giả thiết quy nạp ta có $k - 3 = 4a + 5b$ với một số nguyên không âm $a$ và $b$ nào đó. Khi đó $k + 1 = 4(a + 1) + 5b$.",
    "options": {
      "A": "2, 1, 4, 3",
      "B": "1, 2, 4, 3",
      "C": "2, 1, 3, 4",
      "D": "1, 2, 3, 4"
    },
    "options_vn": {
      "A": "2, 1, 4, 3",
      "B": "1, 2, 4, 3",
      "C": "2, 1, 3, 4",
      "D": "1, 2, 3, 4"
    },
    "correct": "A",
    "note": "Một chứng minh bằng quy nạp mạnh (strong induction) chuẩn gồm 4 phần theo thứ tự:\n1. **Bước cơ sở (Basis step) — Bước 2**: Kiểm tra trực tiếp với $n = 12, 13, 14, 15$.\n2. **Giả thiết quy nạp (Inductive hypothesis) — Bước 1**: Giả sử mệnh đề đúng với mọi $n \\le k$ ($k \\ge 16$).\n3. **Bước quy nạp (Inductive step) — Bước 4**: Chứng minh mệnh đề đúng với $n = k + 1$ dựa trên $k - 3$.\n4. **Kết luận (Conclusion) — Bước 3**: Kết luận mệnh đề đúng với mọi $n \\ge 12$.\n\nVậy thứ tự đúng là `2, 1, 4, 3` (đáp án A).",
    "source_image": "assets/exam_gallery/highres/De_06/Cau_026.webp"
  },
  {
    "id": "MAD101_DE06_027",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 6,
    "chapter_name": "Đề 06: MAD101_SU26_FE (50 câu)",
    "topic": "Recurrence Relations",
    "question": "Find a recursive relation for the sequence $\\{a_n = n^2 - n + 1\\}$.\n\n(i) $a_1 = 1$, $a_{n+1} = a_n + 2n + 1$, $n \\ge 1$\n(ii) $a_1 = 1$, $a_{n+1} = a_n + 2n$, $n \\ge 1$\n(iii) $a_1 = 1$, $a_{n+1} = a_n + 2n - 1$, $n \\ge 1$\n(iv) $a_1 = 1$, $a_{n+1} = a_n + 2n - 2$, $n \\ge 1$",
    "question_vn": "Tìm hệ thức truy hồi (recursive relation) cho dãy số $\\{a_n = n^2 - n + 1\\}$.\n\n(i) $a_1 = 1$, $a_{n+1} = a_n + 2n + 1$, $n \\ge 1$\n(ii) $a_1 = 1$, $a_{n+1} = a_n + 2n$, $n \\ge 1$\n(iii) $a_1 = 1$, $a_{n+1} = a_n + 2n - 1$, $n \\ge 1$\n(iv) $a_1 = 1$, $a_{n+1} = a_n + 2n - 2$, $n \\ge 1$",
    "options": {
      "A": "(ii)",
      "B": "(iv)",
      "C": "(i)",
      "D": "(iii)",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "(ii)",
      "B": "(iv)",
      "C": "(i)",
      "D": "(iii)",
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "A",
    "note": "Ta có:\n- Giá trị đầu: $a_1 = 1^2 - 1 + 1 = 1$.\n- Hiệu giữa hai số hạng liên tiếp với $n \\ge 1$:\n$$a_{n+1} - a_n = [(n+1)^2 - (n+1) + 1] - [n^2 - n + 1]$$\n$$= (n^2 + 2n + 1 - n - 1 + 1) - (n^2 - n + 1) = (n^2 + n + 1) - (n^2 - n + 1) = 2n.$$\nDo đó $a_{n+1} = a_n + 2n$ với $n \\ge 1$, đúng với (ii) (đáp án A).",
    "source_image": "assets/exam_gallery/highres/De_06/Cau_027.webp"
  },
  {
    "id": "MAD101_DE06_028",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 6,
    "chapter_name": "Đề 06: MAD101_SU26_FE (50 câu)",
    "topic": "Induction & Recursion",
    "question": "Give a recursive definition of the sequence $\\{a_n = 5n\\}, n = 1, 2, 3, \\dots$\n\n(i) $a_0 = 0, a_n = a_{n-1} + 5$ for $n = 1, 2, 3, \\dots$\n(ii) $a_1 = 1, a_n = a_{n-1} + 5$ for $n = 2, 3, \\dots$\n(iii) $a_1 = 5, a_{n-1} = a_n + 5$ for $n = 2, 3, \\dots$\n(iv) $a_1 = 5, a_n = a_{n-1} + 5$ for $n = 2, 3, \\dots$",
    "question_vn": "Hãy đưa ra định nghĩa đệ quy (recursive definition) của dãy số $\\{a_n = 5n\\}, n = 1, 2, 3, \\dots$\n\n(i) $a_0 = 0, a_n = a_{n-1} + 5$ với $n = 1, 2, 3, \\dots$\n(ii) $a_1 = 1, a_n = a_{n-1} + 5$ với $n = 2, 3, \\dots$\n(iii) $a_1 = 5, a_{n-1} = a_n + 5$ với $n = 2, 3, \\dots$\n(iv) $a_1 = 5, a_n = a_{n-1} + 5$ với $n = 2, 3, \\dots$",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)",
      "E": "None of the other choices"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)",
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "D",
    "note": "Dãy $\\{a_n = 5n\\}$ với $n = 1, 2, 3, \\dots$ có số hạng đầu tiên là $a_1 = 5 \\cdot 1 = 5$ và mỗi số hạng sau lớn hơn số hạng trước $5$ đơn vị:\n$$a_n = 5n = 5(n - 1) + 5 = a_{n-1} + 5 \\quad (n = 2, 3, \\dots).$$\n- (i) định nghĩa thêm $a_0 = 0$ ngoài miền $n = 1, 2, 3, \\dots$.\n- (ii) cho $a_1 = 1$ (sai).\n- (iii) viết $a_{n-1} = a_n + 5 \\iff a_n = a_{n-1} - 5$ tạo ra dãy $5, 0, -5, \\dots$ (sai).\n- (iv) chính xác là $a_1 = 5, a_n = a_{n-1} + 5$ với $n = 2, 3, \\dots$ (đáp án D).",
    "source_image": "assets/exam_gallery/highres/De_06/Cau_028.webp"
  },
  {
    "id": "MAD101_DE06_029",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 6,
    "chapter_name": "Đề 06: MAD101_SU26_FE (50 câu)",
    "topic": "Algorithms & Complexity",
    "question": "How many comparisons are needed to merge the two lists\n$1, 3, 5, 7, 8, 10$ and $2, 4, 6, 9$?",
    "question_vn": "Cần bao nhiêu phép so sánh (comparisons) để trộn (merge) hai danh sách đã sắp xếp $1, 3, 5, 7, 8, 10$ và $2, 4, 6, 9$?",
    "options": {
      "A": "6",
      "B": "7",
      "C": "8",
      "D": "9",
      "E": "10"
    },
    "options_vn": {
      "A": "6",
      "B": "7",
      "C": "8",
      "D": "9",
      "E": "10"
    },
    "correct": "D",
    "note": "Theo dõi từng bước so sánh phần tử đầu của hai danh sách $L_1 = [1, 3, 5, 7, 8, 10]$ và $L_2 = [2, 4, 6, 9]$:\n1. $1 < 2$ (lấy $1$)\n2. $3 > 2$ (lấy $2$)\n3. $3 < 4$ (lấy $3$)\n4. $5 > 4$ (lấy $4$)\n5. $5 < 6$ (lấy $5$)\n6. $7 > 6$ (lấy $6$)\n7. $7 < 9$ (lấy $7$)\n8. $8 < 9$ (lấy $8$)\n9. $10 > 9$ (lấy $9$)\n\nLúc này $L_2$ rỗng, ta nối phần tử còn lại $10$ vào kết quả mà không cần so sánh thêm. Tổng cộng có $9$ phép so sánh (đáp án D).",
    "source_image": "assets/exam_gallery/highres/De_06/Cau_029.webp"
  },
  {
    "id": "MAD101_DE06_030",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 6,
    "chapter_name": "Đề 06: MAD101_SU26_FE (50 câu)",
    "topic": "Counting / Combinatorics & Probability",
    "question": "How many strings of three decimal digits have exactly two digits that are 4s?",
    "question_vn": "Có bao nhiêu chuỗi gồm ba chữ số thập phân (decimal digits) chứa đúng hai chữ số 4?",
    "options": {
      "A": "27",
      "B": "28",
      "C": "29",
      "D": "30"
    },
    "options_vn": {
      "A": "27",
      "B": "28",
      "C": "29",
      "D": "30"
    },
    "correct": "A",
    "note": "Một chuỗi gồm $3$ chữ số thập phân (cho phép chữ số $0$ đứng đầu) có đúng hai chữ số $4$ được tạo theo 2 bước:\n- Bước 1: Chọn $2$ trong $3$ vị trí để đặt chữ số $4$: có $\\binom{3}{2} = 3$ cách.\n- Bước 2: Vị trí còn lại có thể là bất kỳ chữ số thập phân nào khác $4$ (tức $0, 1, 2, 3, 5, 6, 7, 8, 9$): có $9$ cách.\n\nTheo quy tắc nhân, số chuỗi thỏa mãn là $3 \\times 9 = 27$ (đáp án A).",
    "source_image": "assets/exam_gallery/highres/De_06/Cau_030.webp"
  },
  {
    "id": "MAD101_DE06_031",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 6,
    "chapter_name": "Đề 06: MAD101_SU26_FE (50 câu)",
    "topic": "Counting / Combinatorics & Probability",
    "question": "In a wedding, how many ways to arrange 5 people in a row, (including the bride and the groom), so that the bride stands somewhere on the right of the groom?",
    "question_vn": "Trong một đám cưới, có bao nhiêu cách xếp 5 người thành một hàng ngang (bao gồm cô dâu và chú rể) sao cho cô dâu đứng ở một vị trí nào đó bên phải chú rể?",
    "options": {
      "A": "120",
      "B": "60",
      "C": "10",
      "D": "100",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "120",
      "B": "60",
      "C": "10",
      "D": "100",
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "B",
    "note": "Tổng số cách xếp $5$ người thành một hàng ngang là $5! = 120$.\nDo tính đối xứng, trong một nửa số hoán vị thì cô dâu đứng bên phải chú rể, và nửa còn lại thì đứng bên trái chú rể.\nVậy số cách xếp thỏa mãn là $\\frac{5!}{2} = \\frac{120}{2} = 60$ (đáp án B).",
    "source_image": "assets/exam_gallery/highres/De_06/Cau_031.webp"
  },
  {
    "id": "MAD101_DE06_032",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 6,
    "chapter_name": "Đề 06: MAD101_SU26_FE (50 câu)",
    "topic": "Recurrence Relations",
    "question": "Let $a_n$ be the number of ways to score exactly $n$ points in a game (for $n \\ge 3$) if a player can score 1, 2, or 3 points in a single move. Which of the following recurrence relations can be used to determine $a_n$, given the appropriate initial conditions?\n\n(i) $a_n = a_{n-1} + a_{n-3}$;\n(ii) $a_n = 2a_{n-1} + a_{n-2}$;\n(iii) $a_n = a_{n-1} + 2a_{n-2} + 3a_{n-3}$;\n(iv) $a_n = a_{n-1} + a_{n-2} + a_{n-3}$;\n(v) $a_n = a_{n-1} + 2a_{n-2} + a_{n-3}$.",
    "question_vn": "Gọi $a_n$ là số cách ghi được chính xác $n$ điểm trong một trò chơi (với $n \\ge 3$) nếu người chơi có thể ghi $1$, $2$, hoặc $3$ điểm trong mỗi lượt. Hệ thức truy hồi (recurrence relation) nào sau đây có thể dùng để xác định $a_n$ (khi biết các điều kiện ban đầu thích hợp)?\n\n(i) $a_n = a_{n-1} + a_{n-3}$;\n(ii) $a_n = 2a_{n-1} + a_{n-2}$;\n(iii) $a_n = a_{n-1} + 2a_{n-2} + 3a_{n-3}$;\n(iv) $a_n = a_{n-1} + a_{n-2} + a_{n-3}$;\n(v) $a_n = a_{n-1} + 2a_{n-2} + a_{n-3}$.",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)",
      "E": "(v)"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)",
      "E": "(v)"
    },
    "correct": "D",
    "note": "Để đạt được tổng cộng $n$ điểm ($n \\ge 3$), lượt đi cuối cùng của người chơi có thể thuộc $3$ trường hợp rời nhau:\n- Lượt cuối ghi $1$ điểm: trước đó đã có $n-1$ điểm, có $a_{n-1}$ cách.\n- Lượt cuối ghi $2$ điểm: trước đó đã có $n-2$ điểm, có $a_{n-2}$ cách.\n- Lượt cuối ghi $3$ điểm: trước đó đã có $n-3$ điểm, có $a_{n-3}$ cách.\n\nTheo quy tắc cộng, ta có $a_n = a_{n-1} + a_{n-2} + a_{n-3}$, tương ứng với (iv) (đáp án D).",
    "source_image": "assets/exam_gallery/highres/De_06/Cau_032.webp"
  },
  {
    "id": "MAD101_DE06_033",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 6,
    "chapter_name": "Đề 06: MAD101_SU26_FE (50 câu)",
    "topic": "Recurrence Relations",
    "question": "Find $f(25)$ if $f(1) = 3$ and $f(n) = f(n/5) + n^2/3$.",
    "question_vn": "Tìm $f(25)$ biết $f(1) = 3$ và $f(n) = f(n/5) + n^2/3$.",
    "options": {
      "A": "784/3",
      "B": "659/3",
      "C": "34/3",
      "D": "3",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "784/3",
      "B": "659/3",
      "C": "34/3",
      "D": "3",
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "B",
    "note": "Thay $n = 5$ vào hệ thức truy hồi:\n$$f(5) = f(1) + \\frac{5^2}{3} = 3 + \\frac{25}{3} = \\frac{34}{3}.$$\nTiếp tục thay $n = 25$:\n$$f(25) = f(5) + \\frac{25^2}{3} = \\frac{34}{3} + \\frac{625}{3} = \\frac{659}{3}.$$\nVậy đáp án đúng là B.",
    "source_image": "assets/exam_gallery/highres/De_06/Cau_033.webp"
  },
  {
    "id": "MAD101_DE06_034",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 6,
    "chapter_name": "Đề 06: MAD101_SU26_FE (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "Which of the following graphs is (are) bipartite?",
    "question_vn": "Đồ thị nào sau đây là đồ thị hai phía (bipartite graph)?",
    "options": {
      "A": "H",
      "B": "Both G and H.",
      "C": "G",
      "D": "Neither G nor H."
    },
    "options_vn": {
      "A": "H",
      "B": "Cả G và H.",
      "C": "G",
      "D": "Không có đồ thị nào (cả G và H đều không phải)."
    },
    "correct": "C",
    "note": "- Xét đồ thị $G$: Có thể phân hoạch tập đỉnh thành hai tập độc lập $V_1 = \\{a, b, d\\}$ và $V_2 = \\{g, f, e, c\\}$. Kiểm tra mọi cạnh của $G$: $a$ chỉ nối với $g, f, e, c$; $b$ chỉ nối với $f, e, c$; $d$ chỉ nối với $g, f, e, c$. Không có cạnh nào nối hai đỉnh trong cùng $V_1$ hoặc cùng $V_2$, nên $G$ là đồ thị hai phía.\n- Xét đồ thị $H$: Có chứa chu trình độ dài lẻ $3$ (ví dụ tam giác $a-b-f-a$ và $d-e-f-d$), nên $H$ không phải là đồ thị hai phía.\n\nVậy chỉ có đồ thị $G$ là đồ thị hai phía (đáp án C).",
    "source_image": "assets/exam_gallery/highres/De_06/Cau_034.webp",
    "image": "assets/mad101_fe_diagrams/MAD101_DE06_034.webp"
  },
  {
    "id": "MAD101_DE06_035",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 6,
    "chapter_name": "Đề 06: MAD101_SU26_FE (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "Fill in the blank: \"The graph...has...edges\"\n\n(i) $C_n, 2n$\n(ii) $K_{m,n}, mn$\n(iii) $W_n, 2n + 1$\n(iv) $K_n, n^2$",
    "question_vn": "Điền vào chỗ trống: \"Đồ thị... có... cạnh\"\n\n(i) $C_n, 2n$\n(ii) $K_{m,n}, mn$\n(iii) $W_n, 2n + 1$\n(iv) $K_n, n^2$",
    "options": {
      "A": "(iv)",
      "B": "None of the other choices is correct",
      "C": "(ii)",
      "D": "(i)",
      "E": "(iii)"
    },
    "options_vn": {
      "A": "(iv)",
      "B": "Không có lựa chọn nào đúng",
      "C": "(ii)",
      "D": "(i)",
      "E": "(iii)"
    },
    "correct": "C",
    "note": "Kiểm tra số cạnh của từng loại đồ thị đặc biệt:\n- (i) Đồ thị vòng (cycle graph) $C_n$ có $n$ cạnh (không phải $2n$).\n- (ii) Đồ thị hai phía đầy đủ (complete bipartite graph) $K_{m,n}$ có đúng $m \\cdot n$ cạnh nối mỗi đỉnh trong tập $m$ đỉnh với mỗi đỉnh trong tập $n$ đỉnh -> **Đúng**.\n- (iii) Đồ thị bánh xe (wheel graph) $W_n$ có $2n$ cạnh ($n$ cạnh vòng ngoài và $n$ nan hoa), không phải $2n + 1$.\n- (iv) Đồ thị đầy đủ (complete graph) $K_n$ có $\\frac{n(n-1)}{2}$ cạnh, không phải $n^2$.\n\nVậy (ii) là phương án đúng (đáp án C).",
    "source_image": "assets/exam_gallery/highres/De_06/Cau_035.webp"
  },
  {
    "id": "MAD101_DE06_036",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 6,
    "chapter_name": "Đề 06: MAD101_SU26_FE (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "Are these two graphs isomorphic? If not, what is the reason?",
    "question_vn": "Hai đồ thị này có đẳng cấu (isomorphic) với nhau không? Nếu không, lý do là gì?",
    "options": {
      "A": "Yes, they are isomorphic",
      "B": "No, they are not isomorphic because they do not have the same number of edges",
      "C": "No, they are not isomorphic because they do not have the same number of vertices of degree 4",
      "D": "No, they are not isomorphic because they do not have the same number of simple circuits of length 3",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "Có, chúng đẳng cấu với nhau",
      "B": "Không, chúng không đẳng cấu vì không có cùng số cạnh",
      "C": "Không, chúng không đẳng cấu vì không có cùng số đỉnh bậc 4",
      "D": "Không, chúng không đẳng cấu vì không có cùng số chu trình đơn độ dài 3",
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "A",
    "note": "Cả hai đồ thị đều có $5$ đỉnh và $8$ cạnh:\n- Đồ thị bên phải là đồ thị bánh xe $W_4$: gồm $1$ đỉnh tâm bậc $4$ kề với cả $4$ đỉnh còn lại, và $4$ đỉnh còn lại tạo thành chu trình $C_4$.\n- Ở đồ thị bên trái: đỉnh giữa bên trái (bậc $4$) kề với cả $4$ đỉnh còn lại (trên-trái, trên-phải, giữa-phải, dưới cùng), và $4$ đỉnh đó nối với nhau theo đúng một chu trình độ dài $4$ (trên-trái — trên-phải — giữa-phải — dưới cùng — trên-trái).\n\nÁnh xạ đỉnh bậc $4$ vào tâm của $W_4$ và $4$ đỉnh còn lại theo thứ tự vòng vào $4$ góc của $W_4$ tạo thành một phép đẳng cấu. Ngoài ra cả hai đều có đúng $4$ chu trình đơn độ dài $3$. Vậy hai đồ thị đẳng cấu với nhau (đáp án A).",
    "source_image": "assets/exam_gallery/highres/De_06/Cau_036.webp",
    "image": "assets/mad101_fe_diagrams/MAD101_DE06_036.webp"
  },
  {
    "id": "MAD101_DE06_037",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 6,
    "chapter_name": "Đề 06: MAD101_SU26_FE (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "Are these two graphs isomorphic? If not, what is the reason?",
    "question_vn": "Hai đồ thị này có đẳng cấu (isomorphic) với nhau không? Nếu không, lý do là gì?",
    "options": {
      "A": "No, they are not isomorphic because they do not have the same number of connected components",
      "B": "No, they are not isomorphic because they do not have the same number of vertices of degree 2",
      "C": "No, they are not isomorphic because they do not have the same number of edges",
      "D": "Yes, they are isomorphic",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "Không, chúng không đẳng cấu vì không có cùng số thành phần liên thông",
      "B": "Không, chúng không đẳng cấu vì không có cùng số đỉnh bậc 2",
      "C": "Không, chúng không đẳng cấu vì không có cùng số cạnh",
      "D": "Có, chúng đẳng cấu với nhau",
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "A",
    "note": "Cả hai đồ thị đều có $8$ đỉnh, $8$ cạnh và mọi đỉnh đều có bậc $2$. Tuy nhiên:\n- Đồ thị bên trái gồm $2$ chu trình $C_4$ rời nhau (hai hình vuông lồng lệch nhau), nên có **$2$ thành phần liên thông (connected components)**.\n- Đồ thị bên phải là một ngôi sao $8$ cánh nối liền một mạch (một chu trình $C_8$), nên chỉ có **$1$ thành phần liên thông**.\n\nDo khác nhau về số thành phần liên thông nên hai đồ thị không đẳng cấu (đáp án A).",
    "source_image": "assets/exam_gallery/highres/De_06/Cau_037.webp",
    "image": "assets/mad101_fe_diagrams/MAD101_DE06_037.webp"
  },
  {
    "id": "MAD101_DE06_038",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 6,
    "chapter_name": "Đề 06: MAD101_SU26_FE (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "Find the TOTAL number of cut-edges in the two graphs.",
    "question_vn": "Tìm TỔNG số cạnh cầu (cut-edges) trong hai đồ thị sau.",
    "options": {
      "A": "0",
      "B": "1",
      "C": "2",
      "D": "3",
      "E": "4",
      "F": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "0",
      "B": "1",
      "C": "2",
      "D": "3",
      "E": "4",
      "F": "Không có lựa chọn nào đúng"
    },
    "correct": "A",
    "note": "Một cạnh là cạnh cầu (cut-edge / bridge) khi và chỉ khi nó không nằm trên bất kỳ chu trình đơn nào.\n- Đồ thị $X$ là một chu trình độ dài $5$ ($C_5$), mọi cạnh đều nằm trên chu trình này nên $X$ có $0$ cạnh cầu.\n- Đồ thị $Y$ gồm $2$ tam giác chung một đỉnh ở chính giữa, nên mọi cạnh của $Y$ đều nằm trên một tam giác (chu trình độ dài $3$), do đó $Y$ cũng có $0$ cạnh cầu (đỉnh ở giữa là đỉnh khớp / cut-vertex, không phải cạnh cầu).\n\nTổng số cạnh cầu của cả hai đồ thị là $0 + 0 = 0$ (đáp án A).",
    "source_image": "assets/exam_gallery/highres/De_06/Cau_038.webp",
    "image": "assets/mad101_fe_diagrams/MAD101_DE06_038.webp"
  },
  {
    "id": "MAD101_DE06_039",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 6,
    "chapter_name": "Đề 06: MAD101_SU26_FE (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "How many paths of length 3 between two different vertices in the graph $K_4$?",
    "question_vn": "Có bao nhiêu đường đi (paths) có độ dài $3$ giữa hai đỉnh phân biệt trong đồ thị $K_4$?",
    "options": {
      "A": "5",
      "B": "9",
      "C": "3",
      "D": "7",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "5",
      "B": "9",
      "C": "3",
      "D": "7",
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "D",
    "note": "Trong giáo trình MAD101 (Rosen), số đường đi (cho phép lặp đỉnh/cạnh) độ dài $r$ giữa hai đỉnh phân biệt $u, v$ bằng phần tử $(u, v)$ của ma trận kề lũy thừa $A^r$. Với $K_4$ ($4$ đỉnh $\\{u, v, x, y\\}$), xét các đường đi độ dài $3$ dạng $u \\to w_1 \\to w_2 \\to v$:\n- Nếu $w_1 = v$ ($1$ cách): vì $w_2$ phải kề cả $v$ lẫn $v$ (trên cạnh đến $v$) nên $w_2 \\in \\{u, x, y\\}$ ($3$ cách). Có $1 \\times 3 = 3$ đường đi.\n- Nếu $w_1 \\in \\{x, y\\}$ ($2$ cách): $w_2$ phải kề cả $w_1$ và $v$, tức $w_2 \\in \\{u, x, y\\} \\setminus \\{w_1\\}$ ($2$ cách). Có $2 \\times 2 = 4$ đường đi.\n\nTổng cộng có $3 + 4 = 7$ đường đi (đáp án D).",
    "source_image": "assets/exam_gallery/highres/De_06/Cau_039.webp"
  },
  {
    "id": "MAD101_DE06_040",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 6,
    "chapter_name": "Đề 06: MAD101_SU26_FE (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "Which graphs have Euler paths?\n\n(i) $K_{1,2}$  (ii) $K_2$  (iii) $K_{2,5}$  (iv) $Q_3$",
    "question_vn": "Những đồ thị nào có đường đi Euler (Euler paths)?\n\n(i) $K_{1,2}$  (ii) $K_2$  (iii) $K_{2,5}$  (iv) $Q_3$",
    "options": {
      "A": "(i), (ii) and (iii)",
      "B": "Only (iii)",
      "C": "Only (iv)",
      "D": "(i) and (iv)"
    },
    "options_vn": {
      "A": "(i), (ii) và (iii)",
      "B": "Chỉ (iii)",
      "C": "Chỉ (iv)",
      "D": "(i) và (iv)"
    },
    "correct": "A",
    "note": "Một đồ thị liên thông có đường đi Euler khi và chỉ khi nó có $0$ hoặc đúng $2$ đỉnh bậc lẻ:\n- (i) $K_{1,2}$: bậc các đỉnh là $2, 1, 1$ (có $2$ đỉnh bậc lẻ) $\\implies$ Có đường đi Euler.\n- (ii) $K_2$: bậc các đỉnh là $1, 1$ (có $2$ đỉnh bậc lẻ) $\\implies$ Có đường đi Euler.\n- (iii) $K_{2,5}$: gồm $2$ đỉnh bậc $5$ (lẻ) và $5$ đỉnh bậc $2$ (chẵn), có đúng $2$ đỉnh bậc lẻ $\\implies$ Có đường đi Euler.\n- (iv) $Q_3$: cả $8$ đỉnh đều có bậc $3$ (lẻ) $\\implies$ Không có đường đi Euler.\n\nVậy (i), (ii) và (iii) đều có đường đi Euler (đáp án A).",
    "source_image": "assets/exam_gallery/highres/De_06/Cau_040.webp"
  },
  {
    "id": "MAD101_DE06_041",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 6,
    "chapter_name": "Đề 06: MAD101_SU26_FE (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "What is the length of a Hamilton circuit in the graph $Q_3$?",
    "question_vn": "Độ dài của một chu trình Hamilton (Hamilton circuit) trong đồ thị lập phương $Q_3$ là bao nhiêu?",
    "options": {
      "A": "8",
      "B": "7",
      "C": "12",
      "D": "3"
    },
    "options_vn": {
      "A": "8",
      "B": "7",
      "C": "12",
      "D": "3"
    },
    "correct": "A",
    "note": "Đồ thị khối lập phương $Q_3$ có $2^3 = 8$ đỉnh.\nMột chu trình Hamilton đi qua mỗi đỉnh của đồ thị đúng một lần rồi quay về đỉnh xuất phát, nên số cạnh (độ dài) của chu trình bằng đúng số đỉnh của đồ thị, tức là $8$ (ví dụ theo mã Gray: $000 \\to 001 \\to 011 \\to 010 \\to 110 \\to 111 \\to 101 \\to 100 \\to 000$). Vậy đáp án đúng là A.",
    "source_image": "assets/exam_gallery/highres/De_06/Cau_041.webp"
  },
  {
    "id": "MAD101_DE06_042",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 6,
    "chapter_name": "Đề 06: MAD101_SU26_FE (50 câu)",
    "topic": "Graphs / Shortest Path (Dijkstra)",
    "question": "What is the shortest distance between A and G?",
    "question_vn": "Khoảng cách ngắn nhất giữa hai đỉnh A và G là bao nhiêu?",
    "options": {
      "A": "18",
      "B": "19",
      "C": "20",
      "D": "21"
    },
    "options_vn": {
      "A": "18",
      "B": "19",
      "C": "20",
      "D": "21"
    },
    "correct": "B",
    "note": "Áp dụng thuật toán Dijkstra từ đỉnh $A$:\n- $d(A) = 0$. Cập nhật: $d(B) = 4$, $d(C) = 8$.\n- Chọn $B$ ($d=4$): $d(E) = 4 + 5 = 9$, $d(D) = 4 + 9 = 13$, $d(C) = \\min(8, 4+6) = 8$.\n- Chọn $C$ ($d=8$): $d(F) = 8 + 5 = 13$, $d(E) = \\min(9, 8+6) = 9$.\n- Chọn $E$ ($d=9$): $d(F) = \\min(13, 9+3) = 12$, $d(D) = \\min(13, 9+4) = 13$.\n- Chọn $F$ ($d=12$): $d(G) = 12 + 7 = 19$.\n- Chọn $D$ ($d=13$): $d(G) = \\min(19, 13+8) = 19$.\n\nĐường đi ngắn nhất là $A \\to B \\to E \\to F \\to G$ với tổng trọng số $4 + 5 + 3 + 7 = 19$ (đáp án B).",
    "source_image": "assets/exam_gallery/highres/De_06/Cau_042.webp",
    "image": "assets/mad101_fe_diagrams/MAD101_DE06_042.webp"
  },
  {
    "id": "MAD101_DE06_043",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 6,
    "chapter_name": "Đề 06: MAD101_SU26_FE (50 câu)",
    "topic": "Trees / MST (Prim, Kruskal) & Traversals",
    "question": "What is the maximum height of a full binary tree with 101 vertices?",
    "question_vn": "Chiều cao lớn nhất (maximum height) của một cây nhị phân đầy đủ (full binary tree) có 101 đỉnh là bao nhiêu?",
    "options": {
      "A": "50",
      "B": "100",
      "C": "6",
      "D": "101",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "50",
      "B": "100",
      "C": "6",
      "D": "101",
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "A",
    "note": "Trong một cây nhị phân đầy đủ (full binary tree, mỗi đỉnh trong có đúng $2$ con) với $n = 101$ đỉnh:\n- Số đỉnh trong là $i = \\frac{n - 1}{2} = \\frac{101 - 1}{2} = 50$.\n- Số lá là $l = \\frac{n + 1}{2} = 51$.\n\nĐể chiều cao đạt giá trị **lớn nhất**, cây bị lệch tối đa: ở mỗi mức $0, 1, \\dots, h-1$ chỉ có đúng $1$ đỉnh trong (mỗi đỉnh trong sinh ra $1$ lá và $1$ đỉnh trong ở mức kế tiếp, riêng đỉnh trong cuối cùng sinh ra $2$ lá ở mức $h$). Khi đó chiều cao tối đa bằng số đỉnh trong:\n$$h_{\\max} = i = 50.$$\n(Lưu ý: $6$ là chiều cao nhỏ nhất, không phải lớn nhất). Vậy đáp án đúng là A.",
    "source_image": "assets/exam_gallery/highres/De_06/Cau_043.webp"
  },
  {
    "id": "MAD101_DE06_044",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 6,
    "chapter_name": "Đề 06: MAD101_SU26_FE (50 câu)",
    "topic": "Trees / MST (Prim, Kruskal) & Traversals",
    "question": "How many non-isomorphic trees of 4 vertices?",
    "question_vn": "Có bao nhiêu cây không đẳng cấu (non-isomorphic trees) có 4 đỉnh?",
    "options": {
      "A": "4",
      "B": "None of the other choices is correct",
      "C": "3",
      "D": "2",
      "E": "1"
    },
    "options_vn": {
      "A": "4",
      "B": "Không có lựa chọn nào đúng",
      "C": "3",
      "D": "2",
      "E": "1"
    },
    "correct": "D",
    "note": "Một cây có $4$ đỉnh có $3$ cạnh và tổng bậc của các đỉnh là $6$. Các dãy bậc hợp lệ cho một cây đơn $4$ đỉnh (mọi bậc $\\ge 1$, ít nhất $2$ lá bậc $1$) chỉ có thể là:\n1. $(2, 2, 1, 1)$: đồ thị đường đi $P_4$.\n2. $(3, 1, 1, 1)$: đồ thị sao $K_{1,3}$.\n\nDo đó có đúng $2$ cây không đẳng cấu có $4$ đỉnh (đáp án D).",
    "source_image": "assets/exam_gallery/highres/De_06/Cau_044.webp"
  },
  {
    "id": "MAD101_DE06_045",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 6,
    "chapter_name": "Đề 06: MAD101_SU26_FE (50 câu)",
    "topic": "Trees / Huffman & Prefix Codes",
    "question": "Find the length of the bit string obtained by using Huffman coding to encode the message \"AILILI\".",
    "question_vn": "Tìm độ dài chuỗi bit thu được khi sử dụng mã hóa Huffman (Huffman coding) để mã hóa thông điệp \"AILILI\".",
    "options": {
      "A": "6",
      "B": "12",
      "C": "9",
      "D": "None of the other choices is correct",
      "E": "15"
    },
    "options_vn": {
      "A": "6",
      "B": "12",
      "C": "9",
      "D": "Không có lựa chọn nào đúng",
      "E": "15"
    },
    "correct": "C",
    "note": "Thống kê tần suất xuất hiện của các ký tự trong thông điệp `\"AILILI\"`:\n- `A`: $1$\n- `L`: $2$\n- `I`: $3$\n\nXây dựng cây Huffman:\n1. Ghép hai ký tự có tần suất nhỏ nhất là `A` ($1$) và `L` ($2$) thành nút `(AL)` có trọng số $3$.\n2. Ghép `(AL)` ($3$) với `I` ($3$) thành gốc cây có trọng số $6$.\n\nKhi đó độ dài từ mã của mỗi ký tự là: `I` có độ dài $1$ bit, `A` có độ dài $2$ bit, `L` có độ dài $2$ bit.\nTổng độ dài chuỗi bit mã hóa `\"AILILI\"` là:\n$$1 \\times 2 + 2 \\times 2 + 3 \\times 1 = 9 \\text{ bit}.$$\nVậy đáp án đúng là C.",
    "source_image": "assets/exam_gallery/highres/De_06/Cau_045.webp"
  },
  {
    "id": "MAD101_DE06_046",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 6,
    "chapter_name": "Đề 06: MAD101_SU26_FE (50 câu)",
    "topic": "Trees / MST (Prim, Kruskal) & Traversals",
    "question": "What is the height of the binary search tree of the following list?\n$\\{4, 11, 1, 5, 7, 9, 0, 2, 8, 13\\}$",
    "question_vn": "Chiều cao (height) của cây tìm kiếm nhị phân (binary search tree) được tạo từ danh sách sau là bao nhiêu?\n$\\{4, 11, 1, 5, 7, 9, 0, 2, 8, 13\\}$",
    "options": {
      "A": "2",
      "B": "3",
      "C": "4",
      "D": "5",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "2",
      "B": "3",
      "C": "4",
      "D": "5",
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "D",
    "note": "Chèn lần lượt các phần tử vào cây tìm kiếm nhị phân (gốc ở mức $0$):\n- `4`: gốc (mức $0$)\n- `11`: con phải của `4` (mức $1$)\n- `1`: con trái của `4` (mức $1$)\n- `5`: con trái của `11` (mức $2$)\n- `7`: con phải của `5` (mức $3$)\n- `9`: con phải của `7` (mức $4$)\n- `0`: con trái của `1` (mức $2$)\n- `2`: con phải của `1` (mức $2$)\n- `8`: con trái của `9` (mức $5$)\n- `13`: con phải của `11` (mức $2$)\n\nĐường đi dài nhất từ gốc tới lá là `4 -> 11 -> 5 -> 7 -> 9 -> 8` gồm $5$ cạnh, nên chiều cao của cây là $5$ (đáp án D).",
    "source_image": "assets/exam_gallery/highres/De_06/Cau_046.webp"
  },
  {
    "id": "MAD101_DE06_047",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 6,
    "chapter_name": "Đề 06: MAD101_SU26_FE (50 câu)",
    "topic": "Trees / MST (Prim, Kruskal) & Traversals",
    "question": "Compute the value of the postfix notation\n`5 6 7 - *`",
    "question_vn": "Tính giá trị của biểu thức hậu tố (postfix notation) sau:\n`5 6 7 - *`",
    "options": {
      "A": "5",
      "B": "-5",
      "C": "37",
      "D": "None of the other choices is correct",
      "E": "-37"
    },
    "options_vn": {
      "A": "5",
      "B": "-5",
      "C": "37",
      "D": "Không có lựa chọn nào đúng",
      "E": "-37"
    },
    "correct": "B",
    "note": "Đánh giá biểu thức hậu tố `5 6 7 - *` bằng ngăn xếp (stack) từ trái sang phải:\n1. Đẩy `5`, `6`, `7` vào ngăn xếp $\\implies [5, 6, 7]$.\n2. Gặp toán tử `-`: lấy $7$ (phải) và $6$ (trái), tính $6 - 7 = -1$, đẩy lại vào ngăn xếp $\\implies [5, -1]$.\n3. Gặp toán tử `*`: lấy $-1$ và $5$, tính $5 \\times (-1) = -5$.\n\nGiá trị của biểu thức là $-5$ (đáp án B).",
    "source_image": "assets/exam_gallery/highres/De_06/Cau_047.webp"
  },
  {
    "id": "MAD101_DE06_048",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 6,
    "chapter_name": "Đề 06: MAD101_SU26_FE (50 câu)",
    "topic": "Trees / MST (Prim, Kruskal) & Traversals",
    "question": "Find the prefix notation for the expression\n`a / b + (c - d) * e`",
    "question_vn": "Tìm dạng ký pháp tiền tố (prefix notation) cho biểu thức:\n`a / b + (c - d) * e`",
    "options": {
      "A": "/ab+cd-e*",
      "B": "None of the other choices is correct",
      "C": "+/ab*-cde",
      "D": "ab/cd-e*+"
    },
    "options_vn": {
      "A": "/ab+cd-e*",
      "B": "Không có lựa chọn nào đúng",
      "C": "+/ab*-cde",
      "D": "ab/cd-e*+"
    },
    "correct": "C",
    "note": "Chuyển biểu thức trung tố `a / b + (c - d) * e` sang tiền tố (đặt toán tử lên trước hai toán hạng theo đúng thứ tự ưu tiên):\n- `a / b` $\\to$ `/ab`\n- `c - d` $\\to$ `-cd`\n- `(c - d) * e` $\\to$ `*-cde`\n- `(a / b) + ((c - d) * e)` $\\to$ `+/ab*-cde`.\n\nVậy ký pháp tiền tố đúng là `+/ab*-cde` (đáp án C).",
    "source_image": "assets/exam_gallery/highres/De_06/Cau_048.webp"
  },
  {
    "id": "MAD101_DE06_049",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 6,
    "chapter_name": "Đề 06: MAD101_SU26_FE (50 câu)",
    "topic": "Trees / MST (Prim, Kruskal) & Traversals",
    "question": "What is the height of the spanning tree obtained from the complete bipartite graph $K_{4,3}$ by **depth-first search**, starting at a vertex of degree 4?",
    "question_vn": "Chiều cao của cây khung (spanning tree) thu được từ đồ thị hai phía đầy đủ $K_{4,3}$ bằng thuật toán **tìm kiếm theo chiều sâu (depth-first search)**, bắt đầu tại một đỉnh bậc 4, là bao nhiêu?",
    "options": {
      "A": "4",
      "B": "3",
      "C": "1",
      "D": "5",
      "E": "None of the other choices",
      "F": "2"
    },
    "options_vn": {
      "A": "4",
      "B": "3",
      "C": "1",
      "D": "5",
      "E": "Không có lựa chọn nào đúng",
      "F": "2"
    },
    "correct": "D",
    "note": "Trong đồ thị hai phía đầy đủ $K_{4,3}$, tập $U$ gồm $4$ đỉnh bậc $3$ và tập $V$ gồm $3$ đỉnh bậc $4$. Bắt đầu DFS tại một đỉnh $v_1 \\in V$ (bậc $4$, mức $0$), thuật toán đi luân phiên qua hai phía:\n$$v_1 \\text{ (mức } 0) \\to u_1 \\text{ (mức } 1) \\to v_2 \\text{ (mức } 2) \\to u_2 \\text{ (mức } 3) \\to v_3 \\text{ (mức } 4) \\to u_3 \\text{ (mức } 5).$$\nKhi đến $u_3$, cả $3$ đỉnh thuộc $V$ đều đã được thăm nên $u_3$ không còn đỉnh kề chưa thăm, quay lui về $v_3$ (mức $4$). Khi đó $v_3$ thăm nốt đỉnh cuối cùng $u_4 \\in U$ làm con của $v_3$ (mức $5$).\n\nCây khung DFS luôn có chiều cao là $5$ (đáp án D).",
    "source_image": "assets/exam_gallery/highres/De_06/Cau_049.webp"
  },
  {
    "id": "MAD101_DE06_050",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 6,
    "chapter_name": "Đề 06: MAD101_SU26_FE (50 câu)",
    "topic": "Trees / MST (Prim, Kruskal) & Traversals",
    "question": "What is the total weight of a minimal spanning tree of the graph?",
    "question_vn": "Tổng trọng số của cây khung nhỏ nhất (minimal spanning tree) của đồ thị là bao nhiêu?",
    "options": {
      "A": "14",
      "B": "13",
      "C": "15",
      "D": "12",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "14",
      "B": "13",
      "C": "15",
      "D": "12",
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "D",
    "note": "Đồ thị có $6$ đỉnh ($A, B, C, D, E, Z$), nên cây khung nhỏ nhất gồm $5$ cạnh. Áp dụng thuật toán Kruskal:\n1. Chọn $AB$ (trọng số $2$)\n2. Chọn $BC$ (trọng số $2$)\n3. Chọn $DZ$ (trọng số $2$)\n4. Chọn $BD$ (trọng số $3$)\n5. Chọn $BE$ (hoặc $EZ$, trọng số $3$) để nối nốt đỉnh $E$.\n\nTổng trọng số của cây khung nhỏ nhất là $2 + 2 + 2 + 3 + 3 = 12$ (đáp án D).",
    "source_image": "assets/exam_gallery/highres/De_06/Cau_050.webp",
    "image": "assets/mad101_fe_diagrams/MAD101_DE06_050.webp"
  },
  {
    "id": "MAD101_DE07_001",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 7,
    "chapter_name": "Đề 07: MAD101_SU26_B5_FE_451 (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Given the propositions\n$p =$ \"You pass this course\"\n$q =$ \"Your average grade is above 5\"\n$r =$ \"You turn in assignment by the deadline\"\n\nExpress the following sentence into a logical expression:\n*\"You turned in the assignment by the deadline and have an average grade above 5, but you still did not pass this course.\"*\n\n(i) $q \\land r \\land \\neg p$\n(ii) $q \\land r \\to \\neg p$\n(iii) $p \\land r \\land \\neg q$\n(iv) $\\neg p \\to (\\neg q \\lor \\neg r)$",
    "question_vn": "Cho các mệnh đề (propositions):\n$p =$ \"Bạn qua môn học này\"\n$q =$ \"Điểm trung bình của bạn trên 5\"\n$r =$ \"Bạn nộp bài tập đúng hạn\"\n\nHãy biểu diễn câu sau thành biểu thức logic:\n*\"Bạn đã nộp bài tập đúng hạn và có điểm trung bình trên 5, nhưng bạn vẫn không qua môn học này.\"*\n\n(i) $q \\land r \\land \\neg p$\n(ii) $q \\land r \\to \\neg p$\n(iii) $p \\land r \\land \\neg q$\n(iv) $\\neg p \\to (\\neg q \\lor \\neg r)$",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)",
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "A",
    "note": "Phân tích từng mệnh đề trong câu:\n- \"Bạn đã nộp bài tập đúng hạn\" tương ứng với $r$.\n- \"và có điểm trung bình trên 5\" tương ứng với $\\land q$.\n- \"nhưng bạn vẫn không qua môn học này\": trong logic mệnh đề, từ \"but\" (nhưng) biểu thị phép hội ($\\land$), và \"không qua môn\" là $\\neg p$.\nKết hợp lại ta được $r \\land q \\land \\neg p$, theo tính giao hoán chính là $q \\land r \\land \\neg p$, tức biểu thức (i). Chọn A.",
    "source_image": "assets/exam_gallery/highres/De_07/Cau_001.webp"
  },
  {
    "id": "MAD101_DE07_002",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 7,
    "chapter_name": "Đề 07: MAD101_SU26_B5_FE_451 (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Find the value of the expression:\n$$(101101 \\lor 110001) \\oplus 001101$$",
    "question_vn": "Tìm giá trị của biểu thức xâu bit (bit string):\n$$(101101 \\lor 110001) \\oplus 001101$$",
    "options": {
      "A": "101100",
      "B": "110000",
      "C": "001101",
      "D": "111101",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "101100",
      "B": "110000",
      "C": "001101",
      "D": "111101",
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "B",
    "note": "Thực hiện phép toán theo từng bit:\n1. Phép OR từng bit ($\\lor$): $101101 \\lor 110001 = 111101$.\n2. Phép XOR từng bit ($\\oplus$): $111101 \\oplus 001101 = 110000$ (hai bit giống nhau cho $0$, khác nhau cho $1$).\nVậy kết quả là `110000`. Chọn B.",
    "source_image": "assets/exam_gallery/highres/De_07/Cau_002.webp"
  },
  {
    "id": "MAD101_DE07_003",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 7,
    "chapter_name": "Đề 07: MAD101_SU26_B5_FE_451 (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Which of the following compound propositions are tautologies?\n\n(i) $(p \\oplus q) \\to (p \\lor q)$\n(ii) $(p \\lor q) \\to (p \\oplus q)$",
    "question_vn": "Mệnh đề phức hợp (compound proposition) nào sau đây là hằng đúng (tautology)?\n\n(i) $(p \\oplus q) \\to (p \\lor q)$\n(ii) $(p \\lor q) \\to (p \\oplus q)$",
    "options": {
      "A": "Only (i)",
      "B": "Both (i) and (ii)",
      "C": "Only (ii)",
      "D": "None of them is correct"
    },
    "options_vn": {
      "A": "Chỉ (i)",
      "B": "Cả (i) và (ii)",
      "C": "Chỉ (ii)",
      "D": "Không có mệnh đề nào đúng"
    },
    "correct": "A",
    "note": "Kiểm tra từng mệnh đề:\n- (i): $(p \\oplus q)$ đúng khi và chỉ khi có đúng một trong hai biến $p, q$ đúng. Khi đó chắc chắn có ít nhất một biến đúng, nên $(p \\lor q)$ cũng đúng. Do đó phép kéo theo $(p \\oplus q) \\to (p \\lor q)$ không bao giờ có dạng $T \\to F$, tức luôn đúng (hằng đúng).\n- (ii): Xét $p = T, q = T$. Khi đó $p \\lor q = T$ nhưng $p \\oplus q = F$, nên $(p \\lor q) \\to (p \\oplus q)$ có giá trị $T \\to F = F$. Vì vậy (ii) không phải hằng đúng.\nVậy chỉ có (i) là hằng đúng. Chọn A.",
    "source_image": "assets/exam_gallery/highres/De_07/Cau_003.webp"
  },
  {
    "id": "MAD101_DE07_004",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 7,
    "chapter_name": "Đề 07: MAD101_SU26_B5_FE_451 (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Which of the following statements are TRUE, where $x$ represents an integer?\n\n(M) $\\exists x [(x > 0) \\land (x^3 < 1)]$\n(N) $\\forall x [(x > 0) \\lor (x^3 < 0)]$",
    "question_vn": "Phát biểu nào sau đây là ĐÚNG (TRUE), với miền xác định của $x$ là tập hợp các số nguyên ($\\mathbb{Z}$)?\n\n(M) $\\exists x [(x > 0) \\land (x^3 < 1)]$\n(N) $\\forall x [(x > 0) \\lor (x^3 < 0)]$",
    "options": {
      "A": "None of the other choices is correct",
      "B": "Only (M) is True",
      "C": "Only (N) is True",
      "D": "Both (M), (N) are True"
    },
    "options_vn": {
      "A": "Không có lựa chọn nào đúng",
      "B": "Chỉ (M) đúng",
      "C": "Chỉ (N) đúng",
      "D": "Cả (M) và (N) đều đúng"
    },
    "correct": "A",
    "note": "Vì $x$ là số nguyên ($x \\in \\mathbb{Z}$):\n- Xét (M): Nếu $x > 0$ và $x \\in \\mathbb{Z}$ thì $x \\ge 1$, suy ra $x^3 \\ge 1$, không thể có $x^3 < 1$. Vậy không tồn tại $x$ nguyên thỏa mãn, nên (M) SAI.\n- Xét (N): Lấy phản ví dụ $x = 0 \\in \\mathbb{Z}$. Khi đó $0 > 0$ là Sai và $0^3 < 0$ cũng là Sai, nên $(x > 0) \\lor (x^3 < 0)$ nhận giá trị Sai. Vậy (N) SAI.\nVì cả (M) và (N) đều sai, chọn A (None of the other choices is correct).",
    "source_image": "assets/exam_gallery/highres/De_07/Cau_004.webp"
  },
  {
    "id": "MAD101_DE07_005",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 7,
    "chapter_name": "Đề 07: MAD101_SU26_B5_FE_451 (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Let\n$C(x) =$ \"$x$ is a student\",\n$D(x) =$ \"$x$ studies Discrete Mathematics\",\nwhere the domain of $x$ consists of all people.\n\nTranslate the sentence into a logical expression:\n**\"Every student studies Discrete Mathematics\"**\n\n(i) $\\forall x (C(x) \\to D(x))$\n(ii) $\\forall x (C(x) \\land D(x))$\n(iii) $\\exists x (C(x) \\to D(x))$\n(iv) $\\exists x (C(x) \\land D(x))$",
    "question_vn": "Cho các vị từ:\n$C(x) =$ \"$x$ là sinh viên\",\n$D(x) =$ \"$x$ học môn Toán rời rạc\",\nvới miền giá trị của $x$ là tất cả mọi người.\n\nHãy dịch câu sau sang biểu thức logic:\n**\"Mọi sinh viên đều học môn Toán rời rạc\"**\n\n(i) $\\forall x (C(x) \\to D(x))$\n(ii) $\\forall x (C(x) \\land D(x))$\n(iii) $\\exists x (C(x) \\to D(x))$\n(iv) $\\exists x (C(x) \\land D(x))$",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "correct": "A",
    "note": "Câu \"Mọi sinh viên đều học Toán rời rạc\" nghĩa là: với mọi người $x$, nếu $x$ là sinh viên ($C(x)$) thì $x$ học Toán rời rạc ($D(x)$). Lượng từ phổ dụng (universal quantifier) đi với phép kéo theo: $\\forall x (C(x) \\to D(x))$, tức (i). (Lưu ý $\\forall x (C(x) \\land D(x))$ có nghĩa là tất cả mọi người đều là sinh viên và đều học Toán rời rạc, sai nghĩa). Chọn A.",
    "source_image": "assets/exam_gallery/highres/De_07/Cau_005.webp"
  },
  {
    "id": "MAD101_DE07_006",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 7,
    "chapter_name": "Đề 07: MAD101_SU26_B5_FE_451 (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Translate the sentence into a logical expression with the domain consisting of all real numbers:\n*\"The quotient of any two positive real numbers is also positive\"*\n\n(i) $\\forall x \\forall y \\left((x > 0) \\land (y > 0) \\to \\left(\\frac{x}{y} > 0\\right)\\right)$\n(ii) $\\forall x \\forall y \\left((x > 0) \\land (y > 0) \\land \\left(\\frac{x}{y} > 0\\right)\\right)$\n(iii) $(x > 0) \\land (y > 0) \\to \\left(\\frac{x}{y} > 0\\right)$\n(iv) $\\exists x \\exists y \\left((x > 0) \\land (y > 0) \\to \\left(\\frac{x}{y} > 0\\right)\\right)$",
    "question_vn": "Dịch câu sau sang biểu thức logic với miền giá trị gồm tất cả các số thực ($\\mathbb{R}$):\n*\"Thương của hai số thực dương bất kỳ cũng là một số dương\"*\n\n(i) $\\forall x \\forall y \\left((x > 0) \\land (y > 0) \\to \\left(\\frac{x}{y} > 0\\right)\\right)$\n(ii) $\\forall x \\forall y \\left((x > 0) \\land (y > 0) \\land \\left(\\frac{x}{y} > 0\\right)\\right)$\n(iii) $(x > 0) \\land (y > 0) \\to \\left(\\frac{x}{y} > 0\\right)$\n(iv) $\\exists x \\exists y \\left((x > 0) \\land (y > 0) \\to \\left(\\frac{x}{y} > 0\\right)\\right)$",
    "options": {
      "A": "(iv)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(i)",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "(iv)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(i)",
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "D",
    "note": "Phát biểu có nghĩa là: với mọi số thực $x$ và $y$, nếu $x > 0$ và $y > 0$ thì $\\frac{x}{y} > 0$. Biểu thức đúng là $\\forall x \\forall y \\left((x > 0) \\land (y > 0) \\to \\left(\\frac{x}{y} > 0\\right)\\right)$, tức (i). Đối chiếu đáp án thì (i) nằm ở phương án D. Chọn D.",
    "source_image": "assets/exam_gallery/highres/De_07/Cau_006.webp"
  },
  {
    "id": "MAD101_DE07_007",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 7,
    "chapter_name": "Đề 07: MAD101_SU26_B5_FE_451 (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Let $T(x, y)$ mean that \"student $x$ likes cuisine $y$\", where the domain for $x$ consists of all students at your school and the domain for $y$ consists of all cuisines.\n\nTranslate the statement into logical expression:\n*\"There are two students at your school who have the exact same taste (they like exactly the same cuisine)\"*\n\n(i) $\\exists x \\exists y \\forall z (T(x, z) \\leftrightarrow T(y, z))$\n(ii) $\\exists x \\forall y \\forall z (T(x, z) \\leftrightarrow T(y, z))$\n(iii) $\\forall x \\forall y \\exists z (T(x, z) \\leftrightarrow T(y, z))$\n(iv) $\\exists x \\exists y \\exists z (T(x, z) \\leftrightarrow T(y, z))$",
    "question_vn": "Cho $T(x, y)$ có nghĩa là \"sinh viên $x$ thích món ăn $y$\", trong đó miền của $x$ là tất cả sinh viên ở trường bạn và miền của $y$ là tất cả các món ăn.\n\nHãy dịch phát biểu sau sang biểu thức logic:\n*\"Có hai sinh viên ở trường bạn có khẩu vị giống hệt nhau (họ thích chính xác cùng các món ăn)\"*\n\n(i) $\\exists x \\exists y \\forall z (T(x, z) \\leftrightarrow T(y, z))$\n(ii) $\\exists x \\forall y \\forall z (T(x, z) \\leftrightarrow T(y, z))$\n(iii) $\\forall x \\forall y \\exists z (T(x, z) \\leftrightarrow T(y, z))$\n(iv) $\\exists x \\exists y \\exists z (T(x, z) \\leftrightarrow T(y, z))$",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)",
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "A",
    "note": "Phân tích lượng từ:\n- \"Có hai sinh viên\" dùng lượng từ tồn tại $\\exists x \\exists y$ (theo quy ước đề bài, $x, y$ đại diện cho hai sinh viên được xét).\n- \"thích chính xác cùng các món ăn\" có nghĩa là với mọi món ăn $z$, sinh viên $x$ thích $z$ khi và chỉ khi sinh viên $y$ thích $z$, tức $\\forall z (T(x, z) \\leftrightarrow T(y, z))$.\nGhép lại được $\\exists x \\exists y \\forall z (T(x, z) \\leftrightarrow T(y, z))$, là biểu thức (i). Chọn A.",
    "source_image": "assets/exam_gallery/highres/De_07/Cau_007.webp"
  },
  {
    "id": "MAD101_DE07_008",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 7,
    "chapter_name": "Đề 07: MAD101_SU26_B5_FE_451 (50 câu)",
    "topic": "Proofs & Rules of Inference",
    "question": "Recall some rules of inference:\n\n| Rule | Tautology |\n| --- | --- |\n| Modus ponens | $p \\land (p \\to q) \\to q$ |\n| Modus tollens | $\\neg q \\land (p \\to q) \\to \\neg p$ |\n| Hypothetical syllogism | $(p \\to q) \\land (q \\to r) \\to (p \\to r)$ |\n| Disjunctive syllogism | $[(p \\lor q) \\land \\neg p] \\to q$ |\n\nDetermine the rule used in the argument:\n*\"If I wake up early then I will read a book. I woke up early today. Therefore I will read a book.\"*",
    "question_vn": "Nhắc lại một số quy tắc suy diễn (rules of inference):\n\n| Quy tắc | Hằng đúng |\n| --- | --- |\n| Modus ponens | $p \\land (p \\to q) \\to q$ |\n| Modus tollens | $\\neg q \\land (p \\to q) \\to \\neg p$ |\n| Tam đoạn luận giả định (Hypothetical syllogism) | $(p \\to q) \\land (q \\to r) \\to (p \\to r)$ |\n| Tam đoạn luận tuyển (Disjunctive syllogism) | $[(p \\lor q) \\land \\neg p] \\to q$ |\n\nXác định quy tắc được dùng trong lập luận sau:\n*\"Nếu tôi thức dậy sớm thì tôi sẽ đọc sách. Hôm nay tôi đã thức dậy sớm. Do đó tôi sẽ đọc sách.\"*",
    "options": {
      "A": "Modus ponens",
      "B": "Modus tollens",
      "C": "Hypothetical syllogism",
      "D": "Disjunctive syllogism",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "Modus ponens",
      "B": "Modus tollens",
      "C": "Tam đoạn luận giả định (Hypothetical syllogism)",
      "D": "Tam đoạn luận tuyển (Disjunctive syllogism)",
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "A",
    "note": "Đặt $p =$ \"Tôi thức dậy sớm\" và $q =$ \"Tôi sẽ đọc sách\".\nLập luận có dạng:\n- Tiền đề 1: $p \\to q$\n- Tiền đề 2: $p$\n- Kết luận: $q$\nĐây chính là quy tắc khẳng định (Modus ponens): $[p \\land (p \\to q)] \\to q$. Chọn A.",
    "source_image": "assets/exam_gallery/highres/De_07/Cau_008.webp"
  },
  {
    "id": "MAD101_DE07_009",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 7,
    "chapter_name": "Đề 07: MAD101_SU26_B5_FE_451 (50 câu)",
    "topic": "Sets, Functions & Sequences / Matrices",
    "question": "Find the cardinality of the set:\n$$\\{1, \\{1\\}, 1, 3, \\{1, 3\\}\\}$$",
    "question_vn": "Tìm lực lượng (cardinality - số phần tử) của tập hợp:\n$$\\{1, \\{1\\}, 1, 3, \\{1, 3\\}\\}$$",
    "options": {
      "A": "2",
      "B": "3",
      "C": "5",
      "D": "4",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "2",
      "B": "3",
      "C": "5",
      "D": "4",
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "D",
    "note": "Trong tập hợp, các phần tử trùng lặp chỉ được tính một lần. Tập hợp trên gồm 4 phần tử phân biệt là: $1$, $\\{1\\}$, $3$, và $\\{1, 3\\}$. Vậy lực lượng của tập hợp là $4$. Chọn D.",
    "source_image": "assets/exam_gallery/highres/De_07/Cau_009.webp"
  },
  {
    "id": "MAD101_DE07_010",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 7,
    "chapter_name": "Đề 07: MAD101_SU26_B5_FE_451 (50 câu)",
    "topic": "Sets, Functions & Sequences / Matrices",
    "question": "Let $U = \\{1, 2, 3, 4, 5, 6, 7, 8, 9, 10\\}$. Find the bit string representation of the subset $\\{2, 5, 7, 9\\}$.",
    "question_vn": "Cho tập vũ trụ $U = \\{1, 2, 3, 4, 5, 6, 7, 8, 9, 10\\}$. Tìm biểu diễn xâu bit (bit string representation) của tập con $\\{2, 5, 7, 9\\}$.",
    "options": {
      "A": "1001010100",
      "B": "0101010010",
      "C": "1011010101",
      "D": "0100101010",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "1001010100",
      "B": "0101010010",
      "C": "1011010101",
      "D": "0100101010",
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "D",
    "note": "Ứng với mỗi phần tử từ $1$ đến $10$ trong $U$, bit bằng $1$ nếu phần tử thuộc tập con và bằng $0$ nếu không thuộc:\n- Vị trí $1, 2, 3, 4, 5, 6, 7, 8, 9, 10$\n- Có mặt: $2, 5, 7, 9$\n- Xâu bit tương ứng: `0100101010`.\nChọn D.",
    "source_image": "assets/exam_gallery/highres/De_07/Cau_010.webp"
  },
  {
    "id": "MAD101_DE07_011",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 7,
    "chapter_name": "Đề 07: MAD101_SU26_B5_FE_451 (50 câu)",
    "topic": "Sets, Functions & Sequences / Matrices",
    "question": "Given that the bit string representations for the subsets $A$ and $B$ are `11 0000 1100` and `11 0011 0010`. What is the bit string representation for the set $A \\oplus B$?",
    "question_vn": "Biết rằng biểu diễn xâu bit (bit string) cho hai tập con $A$ và $B$ lần lượt là `11 0000 1100` và `11 0011 0010`. Biểu diễn xâu bit cho tập hợp $A \\oplus B$ (hiệu đối xứng - symmetric difference) là gì?",
    "options": {
      "A": "00 0011 1110",
      "B": "11 0000 1101",
      "C": "11 0011 1110",
      "D": "00 1100 0001"
    },
    "options_vn": {
      "A": "00 0011 1110",
      "B": "11 0000 1101",
      "C": "11 0011 1110",
      "D": "00 1100 0001"
    },
    "correct": "A",
    "note": "Hiệu đối xứng $A \\oplus B$ tương ứng với phép XOR từng bit giữa hai xâu bit của $A$ và $B$:\n- $A = 11\\ 0000\\ 1100$\n- $B = 11\\ 0011\\ 0010$\n- $A \\oplus B = (11\\oplus 11)\\ (0000\\oplus 0011)\\ (1100\\oplus 0010) = 00\\ 0011\\ 1110$.\nChọn A.",
    "source_image": "assets/exam_gallery/highres/De_07/Cau_011.webp"
  },
  {
    "id": "MAD101_DE07_012",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 7,
    "chapter_name": "Đề 07: MAD101_SU26_B5_FE_451 (50 câu)",
    "topic": "Sets, Functions & Sequences / Matrices",
    "question": "Find the composite function $(f \\circ g)(x) = f(g(x))$ given that $f(x) = 2x$ and $g(x) = x^2$.\n\n(i) $2x^2$\n(ii) $x^2$\n(iii) $4x^2$\n(iv) $3x^2$",
    "question_vn": "Tìm hàm hợp (composite function) $(f \\circ g)(x) = f(g(x))$ biết rằng $f(x) = 2x$ và $g(x) = x^2$.\n\n(i) $2x^2$\n(ii) $x^2$\n(iii) $4x^2$\n(iv) $3x^2$",
    "options": {
      "A": "(iv)",
      "B": "None of the other choices is correct",
      "C": "(iii)",
      "D": "(ii)",
      "E": "(i)"
    },
    "options_vn": {
      "A": "(iv)",
      "B": "Không có lựa chọn nào đúng",
      "C": "(iii)",
      "D": "(ii)",
      "E": "(i)"
    },
    "correct": "E",
    "note": "Ta tính trực tiếp:\n$$(f \\circ g)(x) = f(g(x)) = f(x^2) = 2x^2$$\nKết quả là biểu thức (i), tương ứng với phương án E. Chọn E.",
    "source_image": "assets/exam_gallery/highres/De_07/Cau_012.webp"
  },
  {
    "id": "MAD101_DE07_013",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 7,
    "chapter_name": "Đề 07: MAD101_SU26_B5_FE_451 (50 câu)",
    "topic": "Sets, Functions & Sequences / Matrices",
    "question": "Let $f$ be the function from $\\mathbb{N}$ to $\\mathbb{N}$ such that $f(x) = \\lfloor x/2 \\rfloor$. Which of the following statements is true?",
    "question_vn": "Cho hàm số $f$ từ $\\mathbb{N}$ đến $\\mathbb{N}$ xác định bởi $f(x) = \\lfloor x/2 \\rfloor$. Khẳng định nào sau đây là đúng?",
    "options": {
      "A": "f is onto but not one-to-one",
      "B": "f is one-to-one but not onto",
      "C": "f is a bijection",
      "D": "f is neither one-to-one nor onto"
    },
    "options_vn": {
      "A": "f là toàn ánh (onto) nhưng không phải đơn ánh (one-to-one)",
      "B": "f là đơn ánh (one-to-one) nhưng không phải toàn ánh (onto)",
      "C": "f là song ánh (bijection)",
      "D": "f không phải đơn ánh cũng không phải toàn ánh"
    },
    "correct": "A",
    "note": "Kiểm tra hai tính chất của hàm $f: \\mathbb{N} \\to \\mathbb{N}$ với $f(x) = \\lfloor x/2 \\rfloor$:\n1. Đơn ánh (one-to-one): Ta có $f(2) = \\lfloor 2/2 \\rfloor = 1$ và $f(3) = \\lfloor 3/2 \\rfloor = 1$. Vì $f(2) = f(3)$ nhưng $2 \\ne 3$, nên $f$ KHÔNG phải đơn ánh.\n2. Toàn ánh (onto): Với mọi phần tử $y \\in \\mathbb{N}$, luôn tồn tại $x = 2y \\in \\mathbb{N}$ sao cho $f(x) = \\lfloor 2y/2 \\rfloor = y$. Do đó $f$ là toàn ánh.\nVậy $f$ là toàn ánh nhưng không phải đơn ánh. Chọn A.",
    "source_image": "assets/exam_gallery/highres/De_07/Cau_013.webp"
  },
  {
    "id": "MAD101_DE07_014",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 7,
    "chapter_name": "Đề 07: MAD101_SU26_B5_FE_451 (50 câu)",
    "topic": "Counting / Combinatorics & Probability",
    "question": "Given sequence number $1; 2; 3; 4; 5; \\dots; 24; 25$. How many digits are there in total?",
    "question_vn": "Cho dãy các số $1; 2; 3; 4; 5; \\dots; 24; 25$. Hỏi có tổng cộng bao nhiêu chữ số (digits)?",
    "options": {
      "A": "40",
      "B": "42",
      "C": "39",
      "D": "43",
      "E": "41"
    },
    "options_vn": {
      "A": "40",
      "B": "42",
      "C": "39",
      "D": "43",
      "E": "41"
    },
    "correct": "E",
    "note": "Đếm số chữ số theo từng nhóm:\n- Các số có 1 chữ số (từ $1$ đến $9$): có $9$ số $\\Rightarrow 9 \\times 1 = 9$ chữ số.\n- Các số có 2 chữ số (từ $10$ đến $25$): có $25 - 10 + 1 = 16$ số $\\Rightarrow 16 \\times 2 = 32$ chữ số.\nTổng số chữ số là: $9 + 32 = 41$. Chọn E.",
    "source_image": "assets/exam_gallery/highres/De_07/Cau_014.webp"
  },
  {
    "id": "MAD101_DE07_015",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 7,
    "chapter_name": "Đề 07: MAD101_SU26_B5_FE_451 (50 câu)",
    "topic": "Algorithms & Complexity",
    "question": "Given the algorithm to find the maximum element of a list:\n\n```text\nProcedure Max(a_1, a_2, ..., a_n: integers)\nMax := a_1\nfor i := 2 to n do\n    if Max < a_i then Max := a_i\n```\n\nIf the input is the sequence $4, 1, 5, 2, 3, 9, 7$, then all the values of the variable `Max` are ________",
    "question_vn": "Cho thuật toán tìm phần tử lớn nhất của một danh sách:\n\n```text\nProcedure Max(a_1, a_2, ..., a_n: integers)\nMax := a_1\nfor i := 2 to n do\n    if Max < a_i then Max := a_i\n```\n\nNếu đầu vào là dãy $4, 1, 5, 2, 3, 9, 7$, thì tất cả các giá trị mà biến `Max` nhận được là ________",
    "options": {
      "A": "4, 1, 5, 9",
      "B": "4, 5, 9, 7",
      "C": "1, 4, 5, 2, 9, 7",
      "D": "4, 5, 9"
    },
    "options_vn": {
      "A": "4, 1, 5, 9",
      "B": "4, 5, 9, 7",
      "C": "1, 4, 5, 2, 9, 7",
      "D": "4, 5, 9"
    },
    "correct": "D",
    "note": "Theo dõi sự thay đổi của biến `Max`:\n- Khởi tạo: `Max := a_1 = 4`.\n- $i = 2, a_2 = 1$: $4 < 1$ (Sai) $\\Rightarrow$ `Max` vẫn là $4$.\n- $i = 3, a_3 = 5$: $4 < 5$ (Đúng) $\\Rightarrow$ `Max := 5`.\n- $i = 4, a_4 = 2$: $5 < 2$ (Sai) $\\Rightarrow$ `Max` vẫn là $5$.\n- $i = 5, a_5 = 3$: $5 < 3$ (Sai) $\\Rightarrow$ `Max` vẫn là $5$.\n- $i = 6, a_6 = 9$: $5 < 9$ (Đúng) $\\Rightarrow$ `Max := 9`.\n- $i = 7, a_7 = 7$: $9 < 7$ (Sai) $\\Rightarrow$ `Max` vẫn là $9$.\nVậy các giá trị của biến `Max` lần lượt là $4, 5, 9$. Chọn D.",
    "source_image": "assets/exam_gallery/highres/De_07/Cau_015.webp"
  },
  {
    "id": "MAD101_DE07_016",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 7,
    "chapter_name": "Đề 07: MAD101_SU26_B5_FE_451 (50 câu)",
    "topic": "Algorithms & Complexity",
    "question": "Given the Binary search algorithm:\n\n```text\nprocedure Binarysearch(a_1 < a_2 < ... < a_n, x: integer)\ni := 1\nj := n\nwhile (i < j)\n    m := floor((i + j)/2)\n    if x > a_m then i := m + 1\n    else j := m\nif x = a_i then location := i\nelse location := 0\n```\n\nIf $\\text{input} = 2, 4, 5, 7, 8, 9, 10, 13$ and $x = 11$, after the second time of dividing into sublists, the sublist to be considered is ________",
    "question_vn": "Cho thuật toán tìm kiếm nhị phân (Binary search):\n\n```text\nprocedure Binarysearch(a_1 < a_2 < ... < a_n, x: integer)\ni := 1\nj := n\nwhile (i < j)\n    m := floor((i + j)/2)\n    if x > a_m then i := m + 1\n    else j := m\nif x = a_i then location := i\nelse location := 0\n```\n\nNếu đầu vào là $2, 4, 5, 7, 8, 9, 10, 13$ và $x = 11$, sau lần chia danh sách con thứ hai, danh sách con được xét tiếp theo là ________",
    "options": {
      "A": "10, 13",
      "B": "9, 10, 13",
      "C": "9, 10",
      "D": "10"
    },
    "options_vn": {
      "A": "10, 13",
      "B": "9, 10, 13",
      "C": "9, 10",
      "D": "10"
    },
    "correct": "A",
    "note": "Đánh chỉ số $a_1=2, a_2=4, a_3=5, a_4=7, a_5=8, a_6=9, a_7=10, a_8=13$ ($n = 8, x = 11$).\n- Ban đầu: $i = 1, j = 8$.\n- Lần chia 1: $m = \\lfloor (1 + 8)/2 \\rfloor = 4$, có $a_4 = 7$. Vì $11 > 7$ nên $i := 4 + 1 = 5$, giữ $j = 8$. Danh sách con còn: $8, 9, 10, 13$.\n- Lần chia 2: $m = \\lfloor (5 + 8)/2 \\rfloor = 6$, có $a_6 = 9$. Vì $11 > 9$ nên $i := 6 + 1 = 7$, giữ $j = 8$. Danh sách con còn: $a_7, a_8$ tức `10, 13`.\nChọn A.",
    "source_image": "assets/exam_gallery/highres/De_07/Cau_016.webp"
  },
  {
    "id": "MAD101_DE07_017",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 7,
    "chapter_name": "Đề 07: MAD101_SU26_B5_FE_451 (50 câu)",
    "topic": "Algorithms & Complexity",
    "question": "Find the smallest integer $n$ such that the following function is $O(x^n)$.\n$$\\frac{x^5 \\log x - x^4 + \\log^{10} x}{x \\log^2 x - 1}$$",
    "question_vn": "Tìm số nguyên $n$ nhỏ nhất sao cho hàm số sau có độ phức tạp $O(x^n)$:\n$$\\frac{x^5 \\log x - x^4 + \\log^{10} x}{x \\log^2 x - 1}$$",
    "options": {
      "A": "3",
      "B": "4",
      "C": "7",
      "D": "8",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "3",
      "B": "4",
      "C": "7",
      "D": "8",
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "B",
    "note": "Khi $x \\to \\infty$, số hạng trội của tử số là $x^5 \\log x$ và của mẫu số là $x \\log^2 x$. Do đó:\n$$f(x) = \\frac{x^5 \\log x - x^4 + \\log^{10} x}{x \\log^2 x - 1} \\sim \\frac{x^5 \\log x}{x \\log^2 x} = \\frac{x^4}{\\log x}$$\nKiểm tra với các số nguyên $n$:\n- Với $n = 3$: $\\lim_{x \\to \\infty} \\frac{x^4 / \\log x}{x^3} = \\lim_{x \\to \\infty} \\frac{x}{\\log x} = \\infty$, nên $f(x)$ KHÔNG phải $O(x^3)$.\n- Với $n = 4$: $\\lim_{x \\to \\infty} \\frac{x^4 / \\log x}{x^4} = \\lim_{x \\to \\infty} \\frac{1}{\\log x} = 0$, nên $f(x) = O(x^4)$.\nVậy số nguyên $n$ nhỏ nhất là $4$. Chọn B.",
    "source_image": "assets/exam_gallery/highres/De_07/Cau_017.webp"
  },
  {
    "id": "MAD101_DE07_018",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 7,
    "chapter_name": "Đề 07: MAD101_SU26_B5_FE_451 (50 câu)",
    "topic": "Algorithms & Complexity",
    "question": "Given the algorithm:\n\n```text\nProcedure NMT(a_11, a_12, ..., a_nn, b_11, b_12, ..., b_nn : integer)\n\nfor i := 1 to n do\n    for j := 1 to n do\n        c_ij := 0;\nfor i := 1 to n do\n    for j := 1 to n do\n        for k := 1 to n do\n            c_ij := c_ij + a_ik * b_kj;\n```\n\nIf $n = 5$, how many multiplications are required?",
    "question_vn": "Cho thuật toán sau:\n\n```text\nProcedure NMT(a_11, a_12, ..., a_nn, b_11, b_12, ..., b_nn : integer)\n\nfor i := 1 to n do\n    for j := 1 to n do\n        c_ij := 0;\nfor i := 1 to n do\n    for j := 1 to n do\n        for k := 1 to n do\n            c_ij := c_ij + a_ik * b_kj;\n```\n\nNếu $n = 5$, cần thực hiện bao nhiêu phép nhân (multiplications)?",
    "options": {
      "A": "125",
      "B": "250",
      "C": "5",
      "D": "25",
      "E": "1"
    },
    "options_vn": {
      "A": "125",
      "B": "250",
      "C": "5",
      "D": "25",
      "E": "1"
    },
    "correct": "A",
    "note": "Trong thuật toán nhân hai ma trận vuông cấp $n$ ở trên, phép nhân duy nhất $a_{ik} \\cdot b_{kj}$ nằm trong 3 vòng lặp `for` lồng nhau (`i`, `j`, `k`), mỗi vòng lặp chạy $n$ lần.\nDo đó tổng số phép nhân là $n \\times n \\times n = n^3$.\nVới $n = 5$: số phép nhân là $5^3 = 125$. Chọn A.",
    "source_image": "assets/exam_gallery/highres/De_07/Cau_018.webp"
  },
  {
    "id": "MAD101_DE07_019",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 7,
    "chapter_name": "Đề 07: MAD101_SU26_B5_FE_451 (50 câu)",
    "topic": "Number Theory / Modular Arithmetic",
    "question": "Let $\\{x_n\\}$ be a sequence of pseudorandom numbers such that\n$$x_0 = 2, \\quad x_{n+1} = 3x_n \\bmod 11 \\quad \\text{for } n \\ge 0$$\nFind the least positive integer $k$ such that $x_k = x_0$.",
    "question_vn": "Cho $\\{x_n\\}$ là dãy số giả ngẫu nhiên (pseudorandom numbers) xác định bởi:\n$$x_0 = 2, \\quad x_{n+1} = 3x_n \\bmod 11 \\quad \\text{với } n \\ge 0$$\nTìm số nguyên dương $k$ nhỏ nhất sao cho $x_k = x_0$.",
    "options": {
      "A": "2",
      "B": "4",
      "C": "5",
      "D": "10",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "2",
      "B": "4",
      "C": "5",
      "D": "10",
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "C",
    "note": "Tính lần lượt các số hạng của dãy:\n- $x_0 = 2$\n- $x_1 = (3 \\cdot 2) \\bmod 11 = 6$\n- $x_2 = (3 \\cdot 6) \\bmod 11 = 18 \\bmod 11 = 7$\n- $x_3 = (3 \\cdot 7) \\bmod 11 = 21 \\bmod 11 = 10$\n- $x_4 = (3 \\cdot 10) \\bmod 11 = 30 \\bmod 11 = 8$\n- $x_5 = (3 \\cdot 8) \\bmod 11 = 24 \\bmod 11 = 2 = x_0$\nVậy số nguyên dương $k$ nhỏ nhất là $5$. Chọn C.",
    "source_image": "assets/exam_gallery/highres/De_07/Cau_019.webp"
  },
  {
    "id": "MAD101_DE07_020",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 7,
    "chapter_name": "Đề 07: MAD101_SU26_B5_FE_451 (50 câu)",
    "topic": "Number Theory / Modular Arithmetic",
    "question": "Let $a = 137 \\operatorname{div} 31$ and $b = -137 \\operatorname{div} 31$. Find $a + b$.",
    "question_vn": "Cho $a = 137 \\operatorname{div} 31$ và $b = -137 \\operatorname{div} 31$. Tính $a + b$.",
    "options": {
      "A": "-1",
      "B": "4",
      "C": "0",
      "D": "-2",
      "E": "3"
    },
    "options_vn": {
      "A": "-1",
      "B": "4",
      "C": "0",
      "D": "-2",
      "E": "3"
    },
    "correct": "A",
    "note": "Theo thuật toán chia trong Toán rời rạc, với $n = d \\cdot q + r$ ($0 \\le r < d$), thương $q = n \\operatorname{div} d = \\lfloor n/d \\rfloor$:\n- $137 = 31 \\cdot 4 + 13$ ($0 \\le 13 < 31$) $\\Rightarrow a = 137 \\operatorname{div} 31 = 4$.\n- $-137 = 31 \\cdot (-5) + 18$ ($0 \\le 18 < 31$) $\\Rightarrow b = -137 \\operatorname{div} 31 = -5$.\nVậy $a + b = 4 + (-5) = -1$. Chọn A.",
    "source_image": "assets/exam_gallery/highres/De_07/Cau_020.webp"
  },
  {
    "id": "MAD101_DE07_021",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 7,
    "chapter_name": "Đề 07: MAD101_SU26_B5_FE_451 (50 câu)",
    "topic": "Number Theory / Modular Arithmetic",
    "question": "Let $a, b$ be integers such that\n$$\\gcd(a, b) = 5^2 \\cdot 13^5 \\cdot 11^2 \\quad \\text{and} \\quad \\operatorname{lcm}(a, b) = 2^5 \\cdot 5^4 \\cdot 11^{13} \\cdot 13^7$$\nChoose correct statements:\n\n(i) $a = 2^5 \\cdot 5^4 \\cdot 11^{13} \\cdot 13^5$ and $b = 5^2 \\cdot 11^2 \\cdot 13^7$\n(ii) $a = 2^5 \\cdot 5^4 \\cdot 11^{13}$ and $b = 5^2 \\cdot 11^2 \\cdot 13^7$\n(iii) $a = 2^5 \\cdot 5^2 \\cdot 11^2 \\cdot 13^5$ and $b = 5^4 \\cdot 11^{13} \\cdot 13^7$",
    "question_vn": "Cho $a, b$ là các số nguyên sao cho:\n$$\\gcd(a, b) = 5^2 \\cdot 13^5 \\cdot 11^2 \\quad \\text{và} \\quad \\operatorname{lcm}(a, b) = 2^5 \\cdot 5^4 \\cdot 11^{13} \\cdot 13^7$$\nChọn các khẳng định đúng:\n\n(i) $a = 2^5 \\cdot 5^4 \\cdot 11^{13} \\cdot 13^5$ và $b = 5^2 \\cdot 11^2 \\cdot 13^7$\n(ii) $a = 2^5 \\cdot 5^4 \\cdot 11^{13}$ và $b = 5^2 \\cdot 11^2 \\cdot 13^7$\n(iii) $a = 2^5 \\cdot 5^2 \\cdot 11^2 \\cdot 13^5$ và $b = 5^4 \\cdot 11^{13} \\cdot 13^7$",
    "options": {
      "A": "Only (i)",
      "B": "Only (ii)",
      "C": "Only (iii)",
      "D": "(i) and (ii)",
      "E": "(i) and (iii)"
    },
    "options_vn": {
      "A": "Chỉ (i)",
      "B": "Chỉ (ii)",
      "C": "Chỉ (iii)",
      "D": "(i) và (ii)",
      "E": "(i) và (iii)"
    },
    "correct": "E",
    "note": "Số mũ của từng thừa số nguyên tố trong $\\gcd(a, b)$ phải là $\\min$ và trong $\\operatorname{lcm}(a, b)$ phải là $\\max$ của hai số mũ tương ứng trong $a$ và $b$:\n- Thừa số $2$: $\\min = 0, \\max = 5$.\n- Thừa số $5$: $\\min = 2, \\max = 4$.\n- Thừa số $11$: $\\min = 2, \\max = 13$.\n- Thừa số $13$: $\\min = 5, \\max = 7$.\nKiểm tra từng trường hợp:\n- (i): Cặp số mũ $(5,0)$ cho $2$, $(4,2)$ cho $5$, $(13,2)$ cho $11$, $(5,7)$ cho $13$ $\\Rightarrow$ ĐÚNG.\n- (ii): Số mũ của $13$ là $(0,7)$, cho $\\min = 0 \\ne 5$ $\\Rightarrow$ SAI.\n- (iii): Cặp số mũ $(5,0)$ cho $2$, $(2,4)$ cho $5$, $(2,13)$ cho $11$, $(5,7)$ cho $13$ $\\Rightarrow$ ĐÚNG.\nVậy cả (i) và (iii) đều đúng. Chọn E.",
    "source_image": "assets/exam_gallery/highres/De_07/Cau_021.webp"
  },
  {
    "id": "MAD101_DE07_022",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 7,
    "chapter_name": "Đề 07: MAD101_SU26_B5_FE_451 (50 câu)",
    "topic": "Number Theory / Modular Arithmetic",
    "question": "If the product of two integers is $2^6 3^7 5^2 7^3$ and their greatest common divisor is $2^2 3^3 5$, then their least common multiple is ________",
    "question_vn": "Nếu tích của hai số nguyên là $2^6 3^7 5^2 7^3$ và ước chung lớn nhất (greatest common divisor) của chúng là $2^2 3^3 5$, thì bội chung nhỏ nhất (least common multiple) của chúng là ________",
    "options": {
      "A": "3,333,960",
      "B": "2,222,640",
      "C": "3,111,696",
      "D": "1,968,300",
      "E": "None of the other choices"
    },
    "options_vn": {
      "A": "3,333,960",
      "B": "2,222,640",
      "C": "3,111,696",
      "D": "1,968,300",
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "B",
    "note": "Áp dụng công thức $a \\cdot b = \\gcd(a, b) \\cdot \\operatorname{lcm}(a, b)$:\n$$\\operatorname{lcm}(a, b) = \\frac{2^6 \\cdot 3^7 \\cdot 5^2 \\cdot 7^3}{2^2 \\cdot 3^3 \\cdot 5} = 2^4 \\cdot 3^4 \\cdot 5 \\cdot 7^3$$\nTính giá trị:\n$$2^4 \\cdot 3^4 \\cdot 5 \\cdot 7^3 = 16 \\cdot 81 \\cdot 5 \\cdot 343 = 80 \\cdot 27783 = 2,222,640$$\nChọn B.",
    "source_image": "assets/exam_gallery/highres/De_07/Cau_022.webp"
  },
  {
    "id": "MAD101_DE07_023",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 7,
    "chapter_name": "Đề 07: MAD101_SU26_B5_FE_451 (50 câu)",
    "topic": "Number Theory / Modular Arithmetic",
    "question": "Find the product of $a = (1110)_2$ and $b = (1011)_2$.",
    "question_vn": "Tìm tích của hai số nhị phân $a = (1110)_2$ và $b = (1011)_2$.",
    "options": {
      "A": "10011010",
      "B": "11001001",
      "C": "10001110",
      "D": "11110000",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "10011010",
      "B": "11001001",
      "C": "10001110",
      "D": "11110000",
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "A",
    "note": "Đổi sang hệ thập phân để kiểm tra nhanh:\n- $a = (1110)_2 = 8 + 4 + 2 = 14$\n- $b = (1011)_2 = 8 + 2 + 1 = 11$\n- Tích $a \\cdot b = 14 \\times 11 = 154$.\nĐổi $154$ sang hệ nhị phân:\n$$154 = 128 + 16 + 8 + 2 = 2^7 + 2^4 + 2^3 + 2^1 = (10011010)_2$$\nChọn A.",
    "source_image": "assets/exam_gallery/highres/De_07/Cau_023.webp"
  },
  {
    "id": "MAD101_DE07_024",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 7,
    "chapter_name": "Đề 07: MAD101_SU26_B5_FE_451 (50 câu)",
    "topic": "Number Theory / Modular Arithmetic",
    "question": "Convert $(122)_3$ to base 7 expansion.\n\n(i) $(65)_7$\n(ii) $(233)_7$\n(iii) $(23)_7$\n(iv) $(17)_7$",
    "question_vn": "Chuyển đổi số $(122)_3$ sang biểu diễn cơ số 7 (base 7).\n\n(i) $(65)_7$\n(ii) $(233)_7$\n(iii) $(23)_7$\n(iv) $(17)_7$",
    "options": {
      "A": "(ii)",
      "B": "(i)",
      "C": "None of the other choices is correct",
      "D": "(iv)",
      "E": "(iii)"
    },
    "options_vn": {
      "A": "(ii)",
      "B": "(i)",
      "C": "Không có lựa chọn nào đúng",
      "D": "(iv)",
      "E": "(iii)"
    },
    "correct": "E",
    "note": "Bước 1: Đổi $(122)_3$ sang hệ thập phân:\n$$(122)_3 = 1 \\cdot 3^2 + 2 \\cdot 3^1 + 2 \\cdot 3^0 = 9 + 6 + 2 = 17$$\nBước 2: Đổi $17$ sang hệ cơ số 7:\n$$17 = 2 \\cdot 7 + 3 \\Rightarrow 17 = (23)_7$$\nKết quả là $(23)_7$, tức mục (iii), tương ứng với phương án E. Chọn E.",
    "source_image": "assets/exam_gallery/highres/De_07/Cau_024.webp"
  },
  {
    "id": "MAD101_DE07_025",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 7,
    "chapter_name": "Đề 07: MAD101_SU26_B5_FE_451 (50 câu)",
    "topic": "Induction & Recursion",
    "question": "Find the correct order of steps of a proof by induction method for the problem:\n*\"Prove that for all positive integers $n$ we have $n^3 + 2n$ is divisible by 3\"*.\n\n1. Indeed, $(k+1)^3 + 2(k+1) = (k^3 + 2k) + 3(k^2 + 3k + 1)$ is divisible by 3 by inductive hypothesis.\n2. Assume $k^3 + 2k$ is divisible by 3 for some positive integer $k$.\n3. If $n = 1$ then $1^3 + 2(1) = 3$ is divisible by 3.\n4. We need to show that $(k+1)^3 + 2(k+1)$ is divisible by 3.\n5. Therefore, $n^3 + 2n$ is divisible by 3 for all positive integer $n$.",
    "question_vn": "Tìm thứ tự đúng của các bước chứng minh bằng phương pháp quy nạp toán học (mathematical induction) cho bài toán:\n*\"Chứng minh rằng với mọi số nguyên dương $n$, ta có $n^3 + 2n$ chia hết cho 3\"*.\n\n1. Thật vậy, $(k+1)^3 + 2(k+1) = (k^3 + 2k) + 3(k^2 + 3k + 1)$ chia hết cho 3 theo giả thiết quy nạp.\n2. Giả sử $k^3 + 2k$ chia hết cho 3 với một số nguyên dương $k$ nào đó.\n3. Nếu $n = 1$ thì $1^3 + 2(1) = 3$ chia hết cho 3.\n4. Ta cần chứng minh $(k+1)^3 + 2(k+1)$ chia hết cho 3.\n5. Do đó, $n^3 + 2n$ chia hết cho 3 với mọi số nguyên dương $n$.",
    "options": {
      "A": "3, 4, 2, 1, 5",
      "B": "3, 2, 4, 1, 5",
      "C": "1, 3, 2, 5, 4",
      "D": "1, 2, 3, 4, 5",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "3, 4, 2, 1, 5",
      "B": "3, 2, 4, 1, 5",
      "C": "1, 3, 2, 5, 4",
      "D": "1, 2, 3, 4, 5",
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "B",
    "note": "Trình tự chuẩn của một phép chứng minh quy nạp:\n1. Bước cơ sở (Basis step): Bước 3 (kiểm tra $n = 1$).\n2. Giả thiết quy nạp (Inductive hypothesis): Bước 2 (giả sử đúng với $n = k$).\n3. Mục tiêu bước quy nạp: Bước 4 (cần chứng minh đúng với $n = k + 1$).\n4. Thực hiện chứng minh bước quy nạp: Bước 1 (biến đổi biểu thức tại $k + 1$; lưu ý đề bài in nhầm nhẹ $3(k^2 + 3k + 1)$ thay vì $3(k^2 + k + 1)$).\n5. Kết luận: Bước 5.\nVậy thứ tự đúng là `3, 2, 4, 1, 5`. Chọn B.",
    "source_image": "assets/exam_gallery/highres/De_07/Cau_025.webp"
  },
  {
    "id": "MAD101_DE07_026",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 7,
    "chapter_name": "Đề 07: MAD101_SU26_B5_FE_451 (50 câu)",
    "topic": "Induction & Recursion",
    "question": "Let $S$ be the subset of the set of ordered pairs of integers defined recursively by\n\n**Basis step:** $(0, 0) \\in S$.\n**Recursive step:** If $(a, b) \\in S$, then $(a + 2, b + 3) \\in S$ and $(a + 3, b + 2) \\in S$.\n\nWhich element is in $S$?",
    "question_vn": "Cho $S$ là tập con của tập các cặp số nguyên có thứ tự được định nghĩa đệ quy (recursively) bởi:\n\n**Bước cơ sở (Basis step):** $(0, 0) \\in S$.\n**Bước đệ quy (Recursive step):** Nếu $(a, b) \\in S$, thì $(a + 2, b + 3) \\in S$ và $(a + 3, b + 2) \\in S$.\n\nPhần tử nào sau đây thuộc $S$?",
    "options": {
      "A": "$(7, 8)$",
      "B": "$(6, 7)$",
      "C": "$(8, 9)$",
      "D": "$(5, 10)$"
    },
    "options_vn": {
      "A": "$(7, 8)$",
      "B": "$(6, 7)$",
      "C": "$(8, 9)$",
      "D": "$(5, 10)$"
    },
    "correct": "A",
    "note": "Mỗi bước đệ quy cộng thêm $(2, 3)$ hoặc $(3, 2)$ vào $(a, b)$, nên tổng $a + b$ luôn tăng thêm $5$ sau mỗi bước. Do $(0, 0) \\in S$, mọi $(a, b) \\in S$ đều phải thỏa mãn $a + b$ chia hết cho $5$.\n- $(6, 7)$ có $6 + 7 = 13 \\not\\vdots 5$ (loại B).\n- $(8, 9)$ có $8 + 9 = 17 \\not\\vdots 5$ (loại C).\n- $(5, 10)$ có $5 + 10 = 15$ (cần $3$ bước), nhưng $2x + 3(3 - x) = 5 \\Rightarrow x = 4, y = -1 < 0$, vô nghiệm không âm (loại D).\n- $(7, 8)$ có thể tạo được sau $3$ bước: $(0, 0) \\to (2, 3) \\to (4, 6) \\to (7, 8)$ (gồm $2$ lần cộng $(2, 3)$ và $1$ lần cộng $(3, 2)$). Chọn A.",
    "source_image": "assets/exam_gallery/highres/De_07/Cau_026.webp"
  },
  {
    "id": "MAD101_DE07_027",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 7,
    "chapter_name": "Đề 07: MAD101_SU26_B5_FE_451 (50 câu)",
    "topic": "Recurrence Relations",
    "question": "Find a recursive relation for the sequence $\\{a_n = n^2 + n\\}, n = 1, 2, \\dots$\n\n(i) $a_1 = 2, a_n = a_{n-1} + 2n - 2, \\forall n \\ge 2$\n(ii) $a_1 = 2, a_n = a_{n-1} + 2n, \\forall n \\ge 2$\n(iii) $a_n = a_{n-1} + 2n - 2, \\forall n \\ge 2$\n(iv) $a_n = a_{n-1} + 2n, \\forall n \\ge 2$",
    "question_vn": "Tìm hệ thức truy hồi (recursive relation) cho dãy số $\\{a_n = n^2 + n\\}, n = 1, 2, \\dots$\n\n(i) $a_1 = 2, a_n = a_{n-1} + 2n - 2, \\forall n \\ge 2$\n(ii) $a_1 = 2, a_n = a_{n-1} + 2n, \\forall n \\ge 2$\n(iii) $a_n = a_{n-1} + 2n - 2, \\forall n \\ge 2$\n(iv) $a_n = a_{n-1} + 2n, \\forall n \\ge 2$",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)",
      "E": "Không có đáp án nào đúng"
    },
    "correct": "B",
    "note": "Ta có điều kiện ban đầu $a_1 = 1^2 + 1 = 2$.\nVới mọi $n \\ge 2$, tính hiệu:\n$$a_n - a_{n-1} = (n^2 + n) - \\big((n-1)^2 + (n-1)\\big) = (n^2 + n) - (n^2 - 2n + 1 + n - 1) = (n^2 + n) - (n^2 - n) = 2n.$$\nDo đó hệ thức truy hồi đầy đủ (bao gồm cả điều kiện đầu để xác định duy nhất dãy) là $a_1 = 2$ và $a_n = a_{n-1} + 2n$ với mọi $n \\ge 2$. Đây chính là phát biểu (ii), chọn B.",
    "source_image": "assets/exam_gallery/highres/De_07/Cau_027.webp"
  },
  {
    "id": "MAD101_DE07_028",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 7,
    "chapter_name": "Đề 07: MAD101_SU26_B5_FE_451 (50 câu)",
    "topic": "Induction & Recursion",
    "question": "Which of the following statements are TRUE?\n\n(i) An algorithm is called recursive if it solves a problem by reducing it to an instance of the same problem.\n(ii) The value of a recursively defined function can be obtained by a recursive algorithm.\n(iii) If a problem can be solved utilizing solutions to smaller versions of the same problem, and the smaller versions reduce to easily solvable cases, then one can use a recursive algorithm to solve that problem.",
    "question_vn": "Những phát biểu nào sau đây là ĐÚNG?\n\n(i) Một thuật toán được gọi là đệ quy (recursive) nếu nó giải một bài toán bằng cách quy bài toán đó về một thể hiện của chính bài toán đó.\n(ii) Giá trị của một hàm được định nghĩa đệ quy có thể thu được bằng một thuật toán đệ quy.\n(iii) Nếu một bài toán có thể được giải bằng cách sử dụng lời giải của các phiên bản nhỏ hơn của chính bài toán đó, và các phiên bản nhỏ hơn này quy về các trường hợp dễ giải, thì ta có thể dùng thuật toán đệ quy để giải bài toán đó.",
    "options": {
      "A": "all of them",
      "B": "(i) and (ii) only",
      "C": "(i) and (iii) only",
      "D": "(ii) and (iii) only",
      "E": "none of them"
    },
    "options_vn": {
      "A": "tất cả đều đúng",
      "B": "chỉ (i) và (ii)",
      "C": "chỉ (i) và (iii)",
      "D": "chỉ (ii) và (iii)",
      "E": "không có phát biểu nào đúng"
    },
    "correct": "D",
    "note": "Theo định nghĩa chuẩn trong giáo trình Rosen (Mục 5.4, Recursive Algorithms): \"An algorithm is called recursive if it solves a problem by reducing it to an instance of the same problem **with smaller input**\".\n- Phát biểu (i) đã lược bỏ cụm từ thiết yếu \"with smaller input\" (với đầu vào nhỏ hơn), nên nếu quy về cùng bài toán có kích thước không giảm thì thuật toán không hội tụ về trường hợp cơ sở. Do đó (i) sai.\n- Phát biểu (ii) đúng: giá trị của hàm định nghĩa đệ quy luôn tính được bằng thuật toán đệ quy tương ứng.\n- Phát biểu (iii) đúng: mô tả chính xác nguyên lý bước đệ quy (giảm kích thước) và bước cơ sở (trường hợp dễ giải).\nVậy chỉ (ii) và (iii) đúng. Chọn D.",
    "source_image": "assets/exam_gallery/highres/De_07/Cau_028.webp"
  },
  {
    "id": "MAD101_DE07_029",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 7,
    "chapter_name": "Đề 07: MAD101_SU26_B5_FE_451 (50 câu)",
    "topic": "Algorithms & Complexity",
    "question": "How many comparisons are needed to merge two ordered lists: $[1, 3, 5, 7, 9]$ and $[2, 6]$ to an increasingly ordered list?",
    "question_vn": "Cần bao nhiêu phép so sánh (comparisons) để trộn (merge) hai danh sách đã sắp xếp: $[1, 3, 5, 7, 9]$ và $[2, 6]$ thành một danh sách tăng dần?",
    "options": {
      "A": "5",
      "B": "6",
      "C": "7",
      "D": "8",
      "E": "9"
    },
    "options_vn": {
      "A": "5",
      "B": "6",
      "C": "7",
      "D": "8",
      "E": "9"
    },
    "correct": "A",
    "note": "Thực hiện thuật toán trộn hai danh sách $L_1 = [1, 3, 5, 7, 9]$ và $L_2 = [2, 6]$ bằng cách so sánh hai phần tử đầu còn lại:\n1. So sánh $1$ và $2$: chọn $1$. Còn $[3, 5, 7, 9]$ và $[2, 6]$.\n2. So sánh $3$ và $2$: chọn $2$. Còn $[3, 5, 7, 9]$ và $[6]$.\n3. So sánh $3$ và $6$: chọn $3$. Còn $[5, 7, 9]$ và $[6]$.\n4. So sánh $5$ và $6$: chọn $5$. Còn $[7, 9]$ và $[6]$.\n5. So sánh $7$ và $6$: chọn $6$. Còn $[7, 9]$ và $[]$.\nKhi $L_2$ rỗng, nối phần còn lại $[7, 9]$ mà không cần thêm phép so sánh nào. Tổng cộng cần $5$ phép so sánh. Chọn A.",
    "source_image": "assets/exam_gallery/highres/De_07/Cau_029.webp"
  },
  {
    "id": "MAD101_DE07_030",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 7,
    "chapter_name": "Đề 07: MAD101_SU26_B5_FE_451 (50 câu)",
    "topic": "Counting / Combinatorics & Probability",
    "question": "A soccer tournament has 20 teams. Each team plays each other twice (first leg and second leg). How many games are there in the tournament?",
    "question_vn": "Một giải bóng đá có 20 đội. Mỗi đội đấu với mỗi đội khác hai lần (lượt đi và lượt về). Hỏi có tất cả bao nhiêu trận đấu trong giải?",
    "options": {
      "A": "40",
      "B": "400",
      "C": "380",
      "D": "190",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "40",
      "B": "400",
      "C": "380",
      "D": "190",
      "E": "Không có đáp án nào đúng"
    },
    "correct": "C",
    "note": "Số cặp $2$ đội phân biệt được chọn từ $20$ đội là $\\binom{20}{2} = \\frac{20 \\times 19}{2} = 190$.\nVì mỗi cặp đấu với nhau $2$ trận (lượt đi và lượt về), tổng số trận đấu là:\n$$2 \\times 190 = 380$$\n(Hoặc tính theo chỉnh hợp $P(20, 2) = 20 \\times 19 = 380$). Chọn C.",
    "source_image": "assets/exam_gallery/highres/De_07/Cau_030.webp"
  },
  {
    "id": "MAD101_DE07_031",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 7,
    "chapter_name": "Đề 07: MAD101_SU26_B5_FE_451 (50 câu)",
    "topic": "Counting / Combinatorics & Probability",
    "question": "How many positive integers not exceeding 200 are divisible by 2 or 3?",
    "question_vn": "Có bao nhiêu số nguyên dương không vượt quá 200 chia hết cho 2 hoặc cho 3?",
    "options": {
      "A": "133",
      "B": "135",
      "C": "153",
      "D": "None of the other choices is correct",
      "E": "166"
    },
    "options_vn": {
      "A": "133",
      "B": "135",
      "C": "153",
      "D": "Không có đáp án nào đúng",
      "E": "166"
    },
    "correct": "A",
    "note": "Áp dụng nguyên lý bù trừ (Inclusion-Exclusion Principle) cho các số nguyên dương từ $1$ đến $200$:\n- Số bội của $2$: $\\lfloor 200/2 \\rfloor = 100$.\n- Số bội của $3$: $\\lfloor 200/3 \\rfloor = 66$.\n- Số bội của cả $2$ và $3$ (tức bội của $6$): $\\lfloor 200/6 \\rfloor = 33$.\nSố các số chia hết cho $2$ hoặc $3$ là:\n$$100 + 66 - 33 = 133$$\nChọn A.",
    "source_image": "assets/exam_gallery/highres/De_07/Cau_031.webp"
  },
  {
    "id": "MAD101_DE07_032",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 7,
    "chapter_name": "Đề 07: MAD101_SU26_B5_FE_451 (50 câu)",
    "topic": "Recurrence Relations",
    "question": "Suppose that the number of ways to solve an $n$-piece puzzle satisfies the recurrence relation\n$$f_n = f_{n-2} + n f_{n-3}$$\nwith the initial conditions\n$$f_1 = 1, f_2 = 2, f_3 = 3.$$\nHow many ways are there to solve a 6-piece puzzle of this kind?",
    "question_vn": "Giả sử số cách giải một trò chơi ghép hình $n$ mảnh thỏa mãn hệ thức truy hồi (recurrence relation)\n$$f_n = f_{n-2} + n f_{n-3}$$\nvới các điều kiện ban đầu $f_1 = 1, f_2 = 2, f_3 = 3$.\nCó bao nhiêu cách để giải một trò chơi ghép hình $6$ mảnh loại này?",
    "options": {
      "A": "15",
      "B": "18",
      "C": "21",
      "D": "24",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "15",
      "B": "18",
      "C": "21",
      "D": "24",
      "E": "Không có đáp án nào đúng"
    },
    "correct": "D",
    "note": "Tính lần lượt theo hệ thức $f_n = f_{n-2} + n f_{n-3}$:\n- $f_4 = f_2 + 4 f_1 = 2 + 4(1) = 6$.\n- $f_5 = f_3 + 5 f_2 = 3 + 5(2) = 13$.\n- $f_6 = f_4 + 6 f_3 = 6 + 6(3) = 6 + 18 = 24$.\nChọn D.",
    "source_image": "assets/exam_gallery/highres/De_07/Cau_032.webp"
  },
  {
    "id": "MAD101_DE07_033",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 7,
    "chapter_name": "Đề 07: MAD101_SU26_B5_FE_451 (50 câu)",
    "topic": "Algorithms & Complexity",
    "question": "Suppose that $f(n) = f(n/5) + 2n^3$ when $n$ is a positive integer divisible by $5$. Give the best big-O estimate for $f(n)$ if $f$ is an increasing function.\n\n(i) $O(n^5)$\n(ii) $O(n^3)$\n(iii) $O(n^3 \\log n)$\n(iv) $O(n^{\\log_2 5})$\n(v) $O(n^{\\log_2 3})$",
    "question_vn": "Giả sử $f(n) = f(n/5) + 2n^3$ khi $n$ là số nguyên dương chia hết cho $5$. Hãy cho đánh giá Big-O tốt nhất cho $f(n)$ biết $f$ là hàm tăng.\n\n(i) $O(n^5)$\n(ii) $O(n^3)$\n(iii) $O(n^3 \\log n)$\n(iv) $O(n^{\\log_2 5})$\n(v) $O(n^{\\log_2 3})$",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)",
      "E": "(v)"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)",
      "E": "(v)"
    },
    "correct": "B",
    "note": "Áp dụng Định lý Thợ (Master Theorem) cho hệ thức chia để trị dạng $f(n) = a f(n/b) + c n^d$:\nỞ đây $a = 1$, $b = 5$, $c = 2$, $d = 3$.\nTa có $b^d = 5^3 = 125$. Vì $a = 1 < b^d = 125$ và $f$ là hàm tăng, theo Định lý Thợ ta thu được:\n$$f(n) \\text{ là } O(n^d) = O(n^3).$$\n(Hoặc khai triển với $n = 5^k$: $f(5^k) = f(1) + 2\\sum_{i=1}^k 125^i = O(125^k) = O(n^3)$.)\nVậy đáp án tốt nhất là (ii). Chọn B.",
    "source_image": "assets/exam_gallery/highres/De_07/Cau_033.webp"
  },
  {
    "id": "MAD101_DE07_034",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 7,
    "chapter_name": "Đề 07: MAD101_SU26_B5_FE_451 (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "For $n = 4$, which of the following special graphs is bipartite?",
    "question_vn": "Với $n = 4$, đồ thị đặc biệt nào sau đây là đồ thị hai phía (bipartite)?",
    "options": {
      "A": "$W_n$",
      "B": "$C_n$",
      "C": "$K_n$",
      "D": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "$W_n$",
      "B": "$C_n$",
      "C": "$K_n$",
      "D": "Không có đáp án nào đúng"
    },
    "correct": "B",
    "note": "Một đồ thị là đồ thị hai phía (bipartite) khi và chỉ khi nó không chứa chu trình độ dài lẻ.\nVới $n = 4$:\n- $W_4$ (đồ thị bánh xe) chứa các tam giác ($C_3$, độ dài $3$ lẻ) nên không là đồ thị hai phía.\n- $K_4$ (đồ thị đầy đủ $4$ đỉnh) chứa các tam giác ($C_3$) nên không là đồ thị hai phía.\n- $C_4$ (đồ thị chu trình độ dài chẵn $4$) có thể chia làm $2$ tập đỉnh $\\{v_1, v_3\\}$ và $\\{v_2, v_4\\}$ nên là đồ thị hai phía.\nChọn B.",
    "source_image": "assets/exam_gallery/highres/De_07/Cau_034.webp"
  },
  {
    "id": "MAD101_DE07_035",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 7,
    "chapter_name": "Đề 07: MAD101_SU26_B5_FE_451 (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "Find the in-degree and out-degree of vertex $e$ in the following directed graph.",
    "question_vn": "Tìm bậc vào (in-degree) và bậc ra (out-degree) của đỉnh $e$ trong đồ thị có hướng (directed graph) sau.",
    "options": {
      "A": "2;2",
      "B": "3;2",
      "C": "2;3",
      "D": "3;3"
    },
    "options_vn": {
      "A": "2;2",
      "B": "3;2",
      "C": "2;3",
      "D": "3;3"
    },
    "correct": "D",
    "note": "Quan sát các cung liên thuộc với đỉnh $e$ trong đồ thị có hướng:\n- Có $1$ khuyên (loop) tại $e$, đóng góp $+1$ vào bậc vào và $+1$ vào bậc ra.\n- Giữa $a$ và $e$ có $1$ cung đi vào $e$ ($a \\to e$) và $1$ cung đi ra từ $e$ ($e \\to a$).\n- Giữa $d$ và $e$ có $1$ cung đi vào $e$ ($d \\to e$) và $1$ cung đi ra từ $e$ ($e \\to d$).\nDo đó:\n- Bậc vào $\\deg^-(e) = 1 + 1 + 1 = 3$.\n- Bậc ra $\\deg^+(e) = 1 + 1 + 1 = 3$.\nChọn D.",
    "source_image": "assets/exam_gallery/highres/De_07/Cau_035.webp",
    "image": "assets/mad101_fe_diagrams/MAD101_DE07_035.webp"
  },
  {
    "id": "MAD101_DE07_036",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 7,
    "chapter_name": "Đề 07: MAD101_SU26_B5_FE_451 (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "How many 0s are there in the adjacency matrix of the graph $K_{m,n}$?\n\n(i) $mn$\n(ii) $2mn$\n(iii) $m^2 + n^2$\n(iv) $m^2 + n^2 + mn$",
    "question_vn": "Có bao nhiêu số $0$ trong ma trận kề (adjacency matrix) của đồ thị $K_{m,n}$?\n\n(i) $mn$\n(ii) $2mn$\n(iii) $m^2 + n^2$\n(iv) $m^2 + n^2 + mn$",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "correct": "C",
    "note": "Đồ thị hai phía đầy đủ $K_{m,n}$ có tổng cộng $m + n$ đỉnh và $mn$ cạnh.\n- Tổng số phần tử của ma trận kề kích thước $(m+n) \\times (m+n)$ là $(m+n)^2 = m^2 + 2mn + n^2$.\n- Mỗi cạnh vô hướng tạo ra $2$ số $1$ đối xứng trong ma trận kề, nên có $2mn$ số $1$.\n- Vậy số lượng số $0$ trong ma trận kề là:\n$$(m^2 + 2mn + n^2) - 2mn = m^2 + n^2.$$\nĐây là biểu thức (iii), chọn C.",
    "source_image": "assets/exam_gallery/highres/De_07/Cau_036.webp"
  },
  {
    "id": "MAD101_DE07_037",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 7,
    "chapter_name": "Đề 07: MAD101_SU26_B5_FE_451 (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "Let $M$ be the incidence matrix of the given graph with the rows indexed by $v_1, v_2, v_3, v_4$, and the columns indexed by $e_1, e_2, e_3, e_4, e_5$. What is the sum of the entries in the fourth row of $M$?",
    "question_vn": "Cho $M$ là ma trận liên thuộc (incidence matrix) của đồ thị đã cho với các hàng được đánh chỉ số bởi $v_1, v_2, v_3, v_4$ và các cột bởi $e_1, e_2, e_3, e_4, e_5$. Tổng các phần tử ở hàng thứ tư của $M$ bằng bao nhiêu?",
    "options": {
      "A": "3",
      "B": "1",
      "C": "2",
      "D": "0"
    },
    "options_vn": {
      "A": "3",
      "B": "1",
      "C": "2",
      "D": "0"
    },
    "correct": "A",
    "note": "Trong ma trận liên thuộc $M$ của đơn đồ thị vô hướng, phần tử $M_{i,j} = 1$ nếu đỉnh $v_i$ liên thuộc với cạnh $e_j$, và $0$ nếu ngược lại. Do đó tổng các phần tử trên hàng thứ tư (ứng với đỉnh $v_4$) chính là bậc của $v_4$.\nTừ hình vẽ, đỉnh $v_4$ nối với $3$ cạnh là $e_2$ (nối $v_1$), $e_3$ (nối $v_2$) và $e_5$ (nối $v_3$). Hàng 4 của $M$ là $[0, 1, 1, 0, 1]$, tổng bằng $3$. Chọn A.",
    "source_image": "assets/exam_gallery/highres/De_07/Cau_037.webp",
    "image": "assets/mad101_fe_diagrams/MAD101_DE07_037.webp"
  },
  {
    "id": "MAD101_DE07_038",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 7,
    "chapter_name": "Đề 07: MAD101_SU26_B5_FE_451 (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "Let $u, v$ be two vertices on different sides of the bipartite graph $K_{2,2}$. How many paths of length 3 from $u$ to $v$?",
    "question_vn": "Cho $u, v$ là hai đỉnh nằm ở hai phía khác nhau của đồ thị hai phía $K_{2,2}$. Có bao nhiêu đường đi (paths) độ dài 3 từ $u$ đến $v$?",
    "options": {
      "A": "4",
      "B": "2",
      "C": "0",
      "D": "8",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "4",
      "B": "2",
      "C": "0",
      "D": "8",
      "E": "Không có đáp án nào đúng"
    },
    "correct": "A",
    "note": "Gọi hai tập đỉnh của $K_{2,2}$ là $U = \\{u, u'\\}$ và $V = \\{v, v'\\}$. Theo định nghĩa đường đi (path, cho phép lặp đỉnh) trong giáo trình Rosen, một đường đi độ dài $3$ từ $u \\in U$ đến $v \\in V$ có dạng $u \\to x \\to y \\to v$:\n- Đỉnh $x$ phải thuộc $V$, có $2$ cách chọn ($v$ hoặc $v'$).\n- Đỉnh $y$ phải thuộc $U$, có $2$ cách chọn ($u$ hoặc $u'$).\n- Từ $y \\in U$ luôn có cạnh nối trực tiếp tới $v \\in V$.\nVậy có $2 \\times 2 = 4$ đường đi độ dài $3$ từ $u$ đến $v$ (tương ứng phần tử $(A^3)_{u,v} = 4$). Chọn A.",
    "source_image": "assets/exam_gallery/highres/De_07/Cau_038.webp"
  },
  {
    "id": "MAD101_DE07_039",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 7,
    "chapter_name": "Đề 07: MAD101_SU26_B5_FE_451 (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "How many vertices in the strongly connected component containing $A$?",
    "question_vn": "Có bao nhiêu đỉnh trong thành phần liên thông mạnh (strongly connected component) chứa đỉnh $A$?",
    "options": {
      "A": "4",
      "B": "3",
      "C": "2",
      "D": "1",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "4",
      "B": "3",
      "C": "2",
      "D": "1",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "B",
    "note": "Gọi các đỉnh theo lưới $2 \\times 3$ là hàng trên $(A, B, C)$ và hàng dưới $(D, E, F)$.\nQuan sát các cung có hướng:\n- Có chu trình có hướng $A \\to E \\to D \\to A$, nên $A, D, E$ liên thông mạnh với nhau.\n- Các cung đi ra từ $\\{A, D, E\\}$ gồm $A \\to B$, $E \\to B$, $E \\to F$, nhưng từ $B, C, F$ không có cung nào quay ngược về $\\{A, D, E\\}$ (vì từ $B$ chỉ có $B \\to C$, $C$ không có cung ra, từ $F$ chỉ có $F \\to B$ và $F \\to C$).\nVậy thành phần liên thông mạnh chứa $A$ là $\\{A, D, E\\}$, gồm **3** đỉnh (**B**).",
    "source_image": "assets/exam_gallery/highres/De_07/Cau_039.webp",
    "image": "assets/mad101_fe_diagrams/MAD101_DE07_039.webp"
  },
  {
    "id": "MAD101_DE07_040",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 7,
    "chapter_name": "Đề 07: MAD101_SU26_B5_FE_451 (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "Given 4 graphs. (See picture)\n\nHow many graphs that have Euler circuits?",
    "question_vn": "Cho 4 đồ thị như hình vẽ. Có bao nhiêu đồ thị có chu trình Euler (Euler circuit)?",
    "options": {
      "A": "2",
      "B": "3",
      "C": "4",
      "D": "1",
      "E": "0"
    },
    "options_vn": {
      "A": "2",
      "B": "3",
      "C": "4",
      "D": "1",
      "E": "0"
    },
    "correct": "A",
    "note": "Một đồ thị vô hướng liên thông có chu trình Euler khi và chỉ khi **mọi đỉnh đều có bậc chẵn**.\nXét 4 đồ thị:\n1. **Hình trên-trái:** Các đỉnh có bậc 2 hoặc 4 (tất cả đều chẵn) $\\Rightarrow$ **Có** chu trình Euler.\n2. **Hình trên-phải:** Đỉnh trên-giữa và đỉnh ngoài cùng bên trái có bậc 3 (lẻ) $\\Rightarrow$ Không có chu trình Euler.\n3. **Hình dưới-trái:** Hai đỉnh chung giữa hình vuông và tam giác đều có bậc 3 (lẻ) $\\Rightarrow$ Không có chu trình Euler.\n4. **Hình dưới-phải:** Có 4 đỉnh bậc 2 và 2 đỉnh bậc 4 (tất cả đều chẵn) $\\Rightarrow$ **Có** chu trình Euler.\nVậy có **2** đồ thị có chu trình Euler (**A**).",
    "source_image": "assets/exam_gallery/highres/De_07/Cau_040.webp",
    "image": "assets/mad101_fe_diagrams/MAD101_DE07_040.webp"
  },
  {
    "id": "MAD101_DE07_041",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 7,
    "chapter_name": "Đề 07: MAD101_SU26_B5_FE_451 (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "Consider the graph $Q_4$. Choose the correct answer.",
    "question_vn": "Xét đồ thị siêu lập phương $Q_4$. Chọn câu trả lời đúng.",
    "options": {
      "A": "It has an Euler circuit.",
      "B": "It does not have Euler circuits but it has an Euler path.",
      "C": "It has no Euler paths"
    },
    "options_vn": {
      "A": "Đồ thị có chu trình Euler (Euler circuit).",
      "B": "Đồ thị không có chu trình Euler nhưng có đường đi Euler (Euler path).",
      "C": "Đồ thị không có đường đi Euler."
    },
    "correct": "A",
    "note": "Đồ thị siêu lập phương $Q_n$ là đồ thị liên thông đều bậc $n$ (mỗi đỉnh có bậc $n$).\nVới $n = 4$, $Q_4$ liên thông và mọi đỉnh đều có bậc $4$ (bậc chẵn).\nTheo định lý Euler, $Q_4$ **có chu trình Euler** (**A**).",
    "source_image": "assets/exam_gallery/highres/De_07/Cau_041.webp"
  },
  {
    "id": "MAD101_DE07_042",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 7,
    "chapter_name": "Đề 07: MAD101_SU26_B5_FE_451 (50 câu)",
    "topic": "Graphs / Shortest Path (Dijkstra)",
    "question": "What is the shortest path from vertex $A$ to vertex $G$ in the given weighted graph?",
    "question_vn": "Đường đi ngắn nhất (shortest path) từ đỉnh $A$ đến đỉnh $G$ trong đồ thị có trọng số đã cho là gì?",
    "options": {
      "A": "$A \\to D \\to E \\to G$",
      "B": "$A \\to B \\to E \\to G$",
      "C": "$A \\to C \\to F \\to G$",
      "D": "$A \\to D \\to C \\to F \\to G$"
    },
    "options_vn": {
      "A": "$A \\to D \\to E \\to G$",
      "B": "$A \\to B \\to E \\to G$",
      "C": "$A \\to C \\to F \\to G$",
      "D": "$A \\to D \\to C \\to F \\to G$"
    },
    "correct": "A",
    "note": "Áp dụng thuật toán Dijkstra từ $A$ đến $G$:\n- Khởi tạo $d(A) = 0$. Các đỉnh kề $A$: $d(D) = 1$, $d(B) = 2$, $d(C) = 4$.\n- Chọn $D$ ($d(D)=1$): cập nhật $d(E) = 1 + 3 = 4$ (qua $A \\to D \\to E$).\n- Chọn $B$ ($d(B)=2$): qua $B$, $d(C) = \\min(4, 2+3)=4$, $d(E) = \\min(4, 2+3)=4$.\n- Chọn $E$ ($d(E)=4$): cập nhật $d(G) = 4 + 2 = 6$ (qua $A \\to D \\to E \\to G$) và $d(F) = 4 + 4 = 8$.\nKiểm tra các phương án: A có tổng trọng số $1+3+2=6$, B bằng $2+3+2=7$, C bằng $4+5+3=12$, D bằng $1+6+5+3=15$.\nVậy đường đi ngắn nhất là **$A \\to D \\to E \\to G$** (**A**).",
    "source_image": "assets/exam_gallery/highres/De_07/Cau_042.webp",
    "image": "assets/mad101_fe_diagrams/MAD101_DE07_042.webp"
  },
  {
    "id": "MAD101_DE07_043",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 7,
    "chapter_name": "Đề 07: MAD101_SU26_B5_FE_451 (50 câu)",
    "topic": "Trees / MST (Prim, Kruskal) & Traversals",
    "question": "How many ancestors of the vertex $e$?",
    "question_vn": "Đỉnh $e$ có bao nhiêu đỉnh tổ tiên (ancestors)?",
    "options": {
      "A": "2",
      "B": "3",
      "C": "4",
      "D": "1",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "2",
      "B": "3",
      "C": "4",
      "D": "1",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "A",
    "note": "Trong cây có gốc (rooted tree) ở hình vẽ, đỉnh gốc là $a$.\nTổ tiên (ancestors) của đỉnh $e$ là tất cả các đỉnh nằm trên đường đi từ gốc $a$ đến $e$ (không tính chính $e$).\nĐường đi từ $a$ đến $e$ là $a \\to b \\to e$, do đó các tổ tiên của $e$ là $a$ và $b$.\nVậy đỉnh $e$ có **2** tổ tiên (**A**).",
    "source_image": "assets/exam_gallery/highres/De_07/Cau_043.webp",
    "image": "assets/mad101_fe_diagrams/MAD101_DE07_043.webp"
  },
  {
    "id": "MAD101_DE07_044",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 7,
    "chapter_name": "Đề 07: MAD101_SU26_B5_FE_451 (50 câu)",
    "topic": "Trees / MST (Prim, Kruskal) & Traversals",
    "question": "Which graphs are trees?",
    "question_vn": "Những đồ thị nào sau đây là cây (trees)?",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "All of (i), (ii) and (iii)",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "Tất cả (i), (ii) và (iii)",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "A",
    "note": "Một đồ thị vô hướng là cây khi và chỉ khi nó **liên thông** và **không chứa chu trình** (cũng không có cạnh bội hay khuyên).\n- **(i):** Liên thông (7 đỉnh, 6 cạnh) và không có chu trình $\\Rightarrow$ **Là cây**.\n- **(ii):** Có 2 cạnh song song (cạnh bội) nối hai đỉnh ở hàng trên cùng, tạo thành chu trình độ dài 2 $\\Rightarrow$ Không phải cây.\n- **(iii):** Không liên thông (hai đỉnh nối với nhau ở góc dưới-phải tách rời khỏi phần còn lại) $\\Rightarrow$ Không phải cây.\nVậy chỉ có **(i)** là cây (**A**).",
    "source_image": "assets/exam_gallery/highres/De_07/Cau_044.webp",
    "image": "assets/mad101_fe_diagrams/MAD101_DE07_044.webp"
  },
  {
    "id": "MAD101_DE07_045",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 7,
    "chapter_name": "Đề 07: MAD101_SU26_B5_FE_451 (50 câu)",
    "source_image": "assets/exam_gallery/highres/De_07/Cau_045.webp",
    "topic": "Trees / Huffman & Prefix Codes",
    "question": "To encode a message in which there are 9 distinct characters {a, b, c, d, e, f, g, h, i}, we want to use a coding scheme where the 8 characters a, b, c, d, e, f, g, h are encoded as\n\na: 000, b: 111, c: 010, d: 011, e: 100, f: 101, g: 110, h: 001\n\nFor this coding scheme to be a prefix code, which of the following strings can be used for the character \"i\"?",
    "question_vn": "Để mã hóa một thông điệp gồm 9 ký tự phân biệt {a, b, c, d, e, f, g, h, i}, ta muốn dùng một sơ đồ mã trong đó 8 ký tự a, b, c, d, e, f, g, h được mã hóa như sau:\n\na: 000, b: 111, c: 010, d: 011, e: 100, f: 101, g: 110, h: 001\n\nĐể sơ đồ mã này là một mã tiền tố (prefix code), chuỗi nào dưới đây có thể được dùng cho ký tự \"i\"?",
    "options": {
      "A": "None of the other choices is correct",
      "B": "0110001",
      "C": "1100010",
      "D": "11100011"
    },
    "options_vn": {
      "A": "Không có lựa chọn nào khác đúng",
      "B": "0110001",
      "C": "1100010",
      "D": "11100011"
    },
    "correct": "A",
    "note": "Mã tiền tố là bộ mã mà không có từ mã nào là tiền tố (phần đầu) của từ mã khác.\n8 ký tự đã dùng **tất cả** 8 chuỗi nhị phân độ dài 3 (000, 001, 010, 011, 100, 101, 110, 111). Do đó mọi chuỗi nhị phân dài hơn 3 bit đều bắt đầu bằng đúng một trong các từ mã đó:\n- B `0110001` bắt đầu bằng `011` = mã của $d$.\n- C `1100010` bắt đầu bằng `110` = mã của $g$.\n- D `11100011` bắt đầu bằng `111` = mã của $b$.\nCả ba đều vi phạm tính chất tiền tố; chuỗi ngắn hơn 3 bit thì lại là tiền tố của một từ mã nào đó. Vậy không có lựa chọn nào hợp lệ → **A**."
  },
  {
    "id": "MAD101_DE07_046",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 7,
    "chapter_name": "Đề 07: MAD101_SU26_B5_FE_451 (50 câu)",
    "source_image": "assets/exam_gallery/highres/De_07/Cau_046.webp",
    "topic": "Algorithms & Complexity",
    "question": "There are 5 coins among which there is a conterfeit coin that is heavier than the others. With a balance scale, how many weighings are needed to determine the conterfeit coin?",
    "question_vn": "Có 5 đồng xu, trong đó có một đồng giả nặng hơn các đồng còn lại. Dùng một cân đĩa (balance scale), cần bao nhiêu lần cân để xác định đồng xu giả?",
    "options": {
      "A": "2",
      "B": "1",
      "C": "3",
      "D": "4",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "2",
      "B": "1",
      "C": "3",
      "D": "4",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "A",
    "note": "Mỗi lần cân có 3 kết quả (nghiêng trái, nghiêng phải, cân bằng) nên $k$ lần cân phân biệt được tối đa $3^k$ trường hợp. Với 5 đồng cần $3^k \\ge 5 \\Rightarrow k \\ge 2$.\nCách làm với 2 lần cân: chia thành nhóm $2 + 2 + 1$.\n- Lần 1: cân 2 đồng với 2 đồng. Nếu cân bằng → đồng thứ 5 là giả.\n- Nếu một bên nặng hơn → đồng giả nằm trong cặp nặng; lần 2 cân hai đồng đó, đồng nặng hơn là giả.\nVậy cần **2** lần cân → **A**."
  },
  {
    "id": "MAD101_DE07_047",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 7,
    "chapter_name": "Đề 07: MAD101_SU26_B5_FE_451 (50 câu)",
    "source_image": "assets/exam_gallery/highres/De_07/Cau_047.webp",
    "topic": "Trees / MST (Prim, Kruskal) & Traversals",
    "question": "Find the infix notation for the expression\n\n`(x-y)↑2+x*(y+5)`\n\n(i) `x-y↑2+x*y+5`\n(ii) `+↑-xy2*x+y5`\n(iii) `+↑-xy2*x+5y`\n(iv) `xy-2↑xy5+*+`",
    "question_vn": "Tìm ký pháp trung tố (infix notation) cho biểu thức\n\n`(x-y)↑2+x*(y+5)`\n\n(i) `x-y↑2+x*y+5`\n(ii) `+↑-xy2*x+y5`\n(iii) `+↑-xy2*x+5y`\n(iv) `xy-2↑xy5+*+`",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "None of the other choices is correct",
      "D": "(iii)",
      "E": "(iv)"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "Không có lựa chọn nào khác đúng",
      "D": "(iii)",
      "E": "(iv)"
    },
    "correct": "C",
    "note": "Biểu thức đã cho **đã ở dạng trung tố** (có dấu ngoặc). Xét từng phương án:\n- (i) `x-y↑2+x*y+5` đã bỏ mất dấu ngoặc nên theo thứ tự ưu tiên được hiểu là $x-(y\\uparrow 2)+x\\cdot y+5$ — khác biểu thức gốc.\n- (ii) `+↑-xy2*x+y5` là ký pháp **tiền tố** (Ba Lan) đúng của biểu thức: $+\\,(\\uparrow(-xy)\\,2)\\,(*\\,x\\,(+\\,y\\,5))$ — không phải trung tố.\n- (iii) `+↑-xy2*x+5y` tiền tố của $(x-y)\\uparrow 2 + x(5+y)$ — thứ tự toán hạng khác.\n- (iv) `xy-2↑xy5+*+` là ký pháp **hậu tố** (Ba Lan ngược) đúng của biểu thức — cũng không phải trung tố.\nKhông phương án nào là dạng trung tố đúng của biểu thức → **C**.\n(Lưu ý: nếu đề gốc thực chất hỏi ký pháp tiền tố thì đáp án là (ii); nếu hỏi hậu tố thì là (iv). Với nội dung đề như đang hiển thị, đáp án chặt chẽ là C.)"
  },
  {
    "id": "MAD101_DE07_048",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 7,
    "chapter_name": "Đề 07: MAD101_SU26_B5_FE_451 (50 câu)",
    "source_image": "assets/exam_gallery/highres/De_07/Cau_048.webp",
    "topic": "Trees / MST (Prim, Kruskal) & Traversals",
    "question": "If using preorder traversal to visit the vertices of the given rooted tree, what is the position of vertex $d$?",
    "question_vn": "Nếu dùng phép duyệt tiền thứ tự (preorder traversal) để thăm các đỉnh của cây có gốc đã cho, đỉnh $d$ ở vị trí thứ mấy?",
    "options": {
      "A": "4th",
      "B": "7th",
      "C": "11th",
      "D": "13th",
      "E": "None of the choices is correct"
    },
    "options_vn": {
      "A": "Thứ 4",
      "B": "Thứ 7",
      "C": "Thứ 11",
      "D": "Thứ 13",
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "D",
    "note": "Cây: gốc $a$ có con $b, c, d$; $b$ có con $e, f, g$; $e$ có con $k, l, m$; $g$ có con $n$; $n$ có con $r, s$; $d$ có con $h, i, j$; $h$ có con $o$; $j$ có con $p, q$.\nDuyệt tiền thứ tự (gốc → các cây con từ trái sang phải): $a, b, e, k, l, m, f, g, n, r, s, c, d, \\dots$\nĐỉnh $d$ đứng ở vị trí thứ **13** → **D**.",
    "image": "assets/mad101_fe_diagrams/MAD101_DE07_048.webp"
  },
  {
    "id": "MAD101_DE07_049",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 7,
    "chapter_name": "Đề 07: MAD101_SU26_B5_FE_451 (50 câu)",
    "source_image": "assets/exam_gallery/highres/De_07/Cau_049.webp",
    "topic": "Trees / MST (Prim, Kruskal) & Traversals",
    "question": "How many edges must be removed from the graph to get a spanning tree?",
    "question_vn": "Phải loại bỏ bao nhiêu cạnh khỏi đồ thị để thu được một cây khung (spanning tree)?",
    "options": {
      "A": "9",
      "B": "12",
      "C": "10",
      "D": "11",
      "E": "7",
      "F": "None of the choices is correct"
    },
    "options_vn": {
      "A": "9",
      "B": "12",
      "C": "10",
      "D": "11",
      "E": "7",
      "F": "Không có lựa chọn nào đúng"
    },
    "correct": "E",
    "note": "Đồ thị liên thông có $n = 14$ đỉnh ($a,b,c,d,e,f,g,h,i,j,k,l,m,n$).\nĐếm cạnh: $ab, ag, bc, bg, ch, hm, de, ef, di, ei, ej, fk, gh, hi, ij, jk, gl, im, in, jn$ → $m = 20$ cạnh.\nCây khung có đúng $n - 1 = 13$ cạnh nên phải loại bỏ $20 - 13 = 7$ cạnh → **E**.",
    "image": "assets/mad101_fe_diagrams/MAD101_DE07_049.webp"
  },
  {
    "id": "MAD101_DE07_050",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 7,
    "chapter_name": "Đề 07: MAD101_SU26_B5_FE_451 (50 câu)",
    "source_image": "assets/exam_gallery/highres/De_07/Cau_050.webp",
    "topic": "Trees / MST (Prim, Kruskal) & Traversals",
    "question": "If we use the Kruskal algorithm to find a minimum tree, what are the seventh and eighth edges (in correct order) added?\n\nWe always assume that an edge is written with two endpoints following the alphabet order (which means we write edge \"ad\" instead of \"da\"). We suppose that at each stage, if we have many choices, we will choose in reverse dictionary order. For example, if we have to choose between edges 'bc', 'de', 'az', we will choose 'de' first.",
    "question_vn": "Nếu dùng thuật toán Kruskal để tìm cây khung nhỏ nhất, thì cạnh thứ bảy và cạnh thứ tám (theo đúng thứ tự) được thêm vào là những cạnh nào?\n\nTa luôn giả sử mỗi cạnh được viết với hai đầu mút theo thứ tự bảng chữ cái (nghĩa là viết cạnh \"ad\" thay vì \"da\"). Giả sử ở mỗi bước, nếu có nhiều lựa chọn thì ta chọn theo thứ tự từ điển ngược. Ví dụ, nếu phải chọn giữa các cạnh 'bc', 'de', 'az' thì ta chọn 'de' trước.",
    "options": {
      "A": "gh, bc",
      "B": "gh, bd",
      "C": "bc, be",
      "D": "bc, fi"
    },
    "options_vn": {
      "A": "gh, bc",
      "B": "gh, bd",
      "C": "bc, be",
      "D": "bc, fi"
    },
    "correct": "A",
    "note": "Trọng số các cạnh: $ef=1$; $ad=2, hi=2$; $bd=3, cf=3, eh=3$; $bc=4, fh=4, fi=4, gh=4$; $ab=5, be=5$; $bf=6, dg=6$; $de=7$; $dh=8$.\nKruskal (cạnh bằng nhau chọn theo thứ tự từ điển ngược):\n1. $ef$ (1)\n2. $hi$ (2) — trước $ad$ vì từ điển ngược\n3. $ad$ (2)\n4. $eh$ (3) — ghép $\\{e,f\\}$ với $\\{h,i\\}$\n5. $cf$ (3)\n6. $bd$ (3)\n7. $gh$ (4) — các cạnh trọng số 4 xét theo thứ tự từ điển ngược: $gh, fi, fh, bc$; $gh$ nối $g$ vào thành phần chứa $h$ nên được chọn (cạnh thứ 7)\n8. $fi$ và $fh$ bị loại vì tạo chu trình; tiếp theo $bc$ (4) nối hai thành phần nên được chọn (cạnh thứ 8)\nVậy cạnh thứ bảy và thứ tám là **gh, bc** → **A**.",
    "image": "assets/mad101_fe_diagrams/MAD101_DE07_050.webp"
  },
  {
    "id": "MAD101_DE08_001",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 8,
    "chapter_name": "Đề 08: MAD101_SU26_FE_892 (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Choose a tuple of values of $p, q, r$ such that the proposition\n$$(p \\to q) \\land r$$\nis True.",
    "question_vn": "Chọn bộ giá trị của $p, q, r$ sao cho mệnh đề (proposition)\n$$(p \\to q) \\land r$$\ncó giá trị Đúng (True).",
    "options": {
      "A": "$p=T, q=F, r=T$",
      "B": "$p=q=r=F$",
      "C": "$p=F, q=T, r=F$",
      "D": "$p=F, q=F, r=T$",
      "E": "None of the mentioned"
    },
    "options_vn": {
      "A": "$p=T, q=F, r=T$",
      "B": "$p=q=r=F$",
      "C": "$p=F, q=T, r=F$",
      "D": "$p=F, q=F, r=T$",
      "E": "Không có đáp án nào được nêu"
    },
    "correct": "D",
    "note": "Để phép hội $(p \\to q) \\land r$ nhận giá trị Đúng ($T$), cả hai thành phần $(p \\to q)$ và $r$ đều phải nhận giá trị $T$.\n- Loại B và C vì $r = F$.\n- Xét A: $p = T, q = F \\implies (p \\to q) = F$, nên $(p \\to q) \\land r = F$.\n- Xét D: $p = F, q = F \\implies (p \\to q) = (F \\to F) = T$, và $r = T$, do đó $(p \\to q) \\land r = T \\land T = T$.\nVậy đáp án đúng là D.",
    "source_image": "assets/exam_gallery/highres/De_08/Cau_001.webp"
  },
  {
    "id": "MAD101_DE08_002",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 8,
    "chapter_name": "Đề 08: MAD101_SU26_FE_892 (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Given the propositions\n$p = \\text{\"Tom washed the car\"}$ and\n$q = \\text{\"Tom went to mercantile\"}$.\nExpress the following sentence into a logical expression\n*\"Tom neither washed the car nor went to mercantile\"*.\n(i) $\\neg(p \\lor q)$\n(ii) $\\neg(p \\land q)$\n(iii) $\\neg p \\lor q$\n(iv) $p \\lor \\neg q$",
    "question_vn": "Cho các mệnh đề $p = \\text{\"Tom đã rửa xe\"}$ và $q = \\text{\"Tom đã đến cửa hàng\"}$. Biểu diễn câu sau thành biểu thức logic (logical expression):\n*\"Tom không rửa xe cũng không đến cửa hàng\"*.\n(i) $\\neg(p \\lor q)$\n(ii) $\\neg(p \\land q)$\n(iii) $\\neg p \\lor q$\n(iv) $p \\lor \\neg q$",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "correct": "A",
    "note": "Câu \"Tom neither washed the car nor went to mercantile\" (Tom vừa không rửa xe vừa không đến cửa hàng) tương đương với $\\neg p \\land \\neg q$.\nTheo định luật De Morgan, ta có:\n$$\\neg p \\land \\neg q \\equiv \\neg(p \\lor q)$$\nBiểu thức này khớp với (i). Vậy đáp án đúng là A.",
    "source_image": "assets/exam_gallery/highres/De_08/Cau_002.webp"
  },
  {
    "id": "MAD101_DE08_003",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 8,
    "chapter_name": "Đề 08: MAD101_SU26_FE_892 (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Which of the following is a tautology?\ni. $(p \\land q) \\to (p \\to q)$\nii. $(p \\lor q) \\to (p \\to q)$",
    "question_vn": "Biểu thức nào sau đây là một hằng đúng (tautology)?\ni. $(p \\land q) \\to (p \\to q)$\nii. $(p \\lor q) \\to (p \\to q)$",
    "options": {
      "A": "Both (i) and (ii)",
      "B": "None of the other choices is correct",
      "C": "(i)",
      "D": "(ii)"
    },
    "options_vn": {
      "A": "Cả (i) và (ii)",
      "B": "Không có lựa chọn nào đúng",
      "C": "(i)",
      "D": "(ii)"
    },
    "correct": "C",
    "note": "Kiểm tra từng biểu thức:\n- Với (i): $(p \\land q) \\to (p \\to q)$. Nếu vế trái $p \\land q$ đúng ($T$) thì $p=T, q=T$, suy ra vế phải $p \\to q = T \\to T = T$. Nếu vế trái sai ($F$) thì phép kéo theo luôn đúng ($T$). Do đó (i) luôn đúng với mọi $p, q$, tức là hằng đúng (tautology).\n- Với (ii): $(p \\lor q) \\to (p \\to q)$. Chọn $p = T, q = F$, khi đó $p \\lor q = T$ nhưng $p \\to q = F$, nên biểu thức có giá trị $T \\to F = F$. Vì vậy (ii) không phải là hằng đúng.\nVậy chỉ có (i) là hằng đúng. Đáp án đúng là C.",
    "source_image": "assets/exam_gallery/highres/De_08/Cau_003.webp"
  },
  {
    "id": "MAD101_DE08_004",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 8,
    "chapter_name": "Đề 08: MAD101_SU26_FE_892 (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Let $C(x)$ be the statement \"x is a student in your school\", $P(x)$ the statement \"x plays badminton\", $J(x)$ the statement \"x knows the computer language Java.\" The domain for quantifiers consists of all people.\nExpress the sentence *\"Some students at your school either play badminton or know Java, or both.\"* in terms of $C(x), P(x), J(x)$, quantifiers, and logical connectives.\n(i) $\\exists x \\big(C(x) \\land (P(x) \\lor J(x))\\big)$\n(ii) $\\exists x \\big(C(x) \\to (P(x) \\lor J(x))\\big)$\n(iii) $\\exists x \\big(C(x) \\to (P(x) \\oplus J(x))\\big)$\n(iv) $\\exists x \\big(C(x) \\land (P(x) \\oplus J(x))\\big)$",
    "question_vn": "Gọi $C(x)$ là vị từ \"$x$ là sinh viên ở trường bạn\", $P(x)$ là \"$x$ chơi cầu lông\", $J(x)$ là \"$x$ biết ngôn ngữ lập trình Java\". Miền xác định (domain) của các lượng từ là tất cả mọi người.\nBiểu diễn câu *\"Một số sinh viên ở trường bạn hoặc chơi cầu lông hoặc biết Java, hoặc cả hai\"* theo $C(x), P(x), J(x)$, lượng từ và các phép nối logic.\n(i) $\\exists x \\big(C(x) \\land (P(x) \\lor J(x))\\big)$\n(ii) $\\exists x \\big(C(x) \\to (P(x) \\lor J(x))\\big)$\n(iii) $\\exists x \\big(C(x) \\to (P(x) \\oplus J(x))\\big)$\n(iv) $\\exists x \\big(C(x) \\land (P(x) \\oplus J(x))\\big)$",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "correct": "A",
    "note": "- Cụm từ \"Some students at your school...\" (Có tồn tại người là sinh viên trường bạn...) tương ứng với lượng từ tồn tại $\\exists x$ kết hợp phép hội $\\land$ với $C(x)$ (lưu ý: không dùng phép kéo theo $\\to$ với lượng từ $\\exists$).\n- Cụm từ \"either play badminton or know Java, or both\" là phép tuyển bao hàm (inclusive OR), ký hiệu $\\lor$ (không phải tuyển loại trừ $\\oplus$).\nDo đó biểu thức đúng là $\\exists x \\big(C(x) \\land (P(x) \\lor J(x))\\big)$, tức (i). Đáp án đúng là A.",
    "source_image": "assets/exam_gallery/highres/De_08/Cau_004.webp"
  },
  {
    "id": "MAD101_DE08_005",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 8,
    "chapter_name": "Đề 08: MAD101_SU26_FE_892 (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Which statements are **False** over the domain of positive integers?\n(i) $\\forall x (x^2 > x)$\n(ii) $\\exists x (x^2 \\ge x)$\n(iii) $\\forall x (|x| > 0)$",
    "question_vn": "Phát biểu nào sau đây **Sai** (False) trên miền các số nguyên dương (positive integers)?\n(i) $\\forall x (x^2 > x)$\n(ii) $\\exists x (x^2 \\ge x)$\n(iii) $\\forall x (|x| > 0)$",
    "options": {
      "A": "Only (i)",
      "B": "Only (ii)",
      "C": "Only (iii)",
      "D": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "Chỉ (i)",
      "B": "Chỉ (ii)",
      "C": "Chỉ (iii)",
      "D": "Không có lựa chọn nào đúng"
    },
    "correct": "A",
    "note": "Trên miền số nguyên dương $\\mathbb{Z}^+ = \\{1, 2, 3, \\dots\\}$:\n- (i) $\\forall x (x^2 > x)$: Sai, vì với $x = 1 \\in \\mathbb{Z}^+$, ta có $1^2 > 1$ (tức $1 > 1$) là Sai.\n- (ii) $\\exists x (x^2 \\ge x)$: Đúng, chẳng hạn với $x = 1$ thì $1^2 \\ge 1$ đúng.\n- (iii) $\\forall x (|x| > 0)$: Đúng, vì mọi số nguyên dương $x \\ge 1$ đều có $|x| = x > 0$.\nVậy chỉ có (i) sai. Đáp án đúng là A.",
    "source_image": "assets/exam_gallery/highres/De_08/Cau_005.webp"
  },
  {
    "id": "MAD101_DE08_006",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 8,
    "chapter_name": "Đề 08: MAD101_SU26_FE_892 (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Let $F(x, y)$ be the statement \"$x$ can fool $y$\" where the domain consists of all people in the world.\nTranslate the sentence into a logical expression\n*\"There is exactly one person whom everybody can fool.\"*\n(i) $\\exists y \\forall x F(x, y)$\n(ii) $\\forall y \\exists x F(x, y)$\n(iii) $\\exists y (\\forall x F(x, y) \\land \\forall z (\\forall x F(x, z) \\to y = z))$\n(iv) $\\exists y (\\forall x F(x, y) \\land \\exists z (\\forall x F(x, z) \\to y = z))$",
    "question_vn": "Gọi $F(x, y)$ là phát biểu \"$x$ có thể đánh lừa $y$\" với miền xác định là tất cả mọi người trên thế giới.\nDịch câu sau sang biểu thức logic:\n*\"Có duy nhất một người mà tất cả mọi người đều có thể đánh lừa.\"*\n(i) $\\exists y \\forall x F(x, y)$\n(ii) $\\forall y \\exists x F(x, y)$\n(iii) $\\exists y (\\forall x F(x, y) \\land \\forall z (\\forall x F(x, z) \\to y = z))$\n(iv) $\\exists y (\\forall x F(x, y) \\land \\exists z (\\forall x F(x, z) \\to y = z))$",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "None of the other choices is correct",
      "E": "(iv)"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "Không có lựa chọn nào đúng",
      "E": "(iv)"
    },
    "correct": "C",
    "note": "Tính chất \"mọi người đều có thể đánh lừa $y$\" được biểu diễn bởi vị từ $P(y) = \\forall x F(x, y)$.\nCâu \"Có duy nhất một người $y$ thỏa mãn $P(y)$\" (lượng từ duy nhất $\\exists! y\\, P(y)$) có dạng chuẩn là:\n$$\\exists y \\big(P(y) \\land \\forall z (P(z) \\to y = z)\\big)$$\nThay $P(y)$ vào ta được:\n$$\\exists y \\big(\\forall x F(x, y) \\land \\forall z (\\forall x F(x, z) \\to y = z)\\big)$$\nĐây chính là (iii). Đáp án đúng là C.",
    "source_image": "assets/exam_gallery/highres/De_08/Cau_006.webp"
  },
  {
    "id": "MAD101_DE08_007",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 8,
    "chapter_name": "Đề 08: MAD101_SU26_FE_892 (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Let\n$P(x) = \\text{\"x is a student\"}$\n$Q(x, y) = \\text{\"x knows the programming language y\"}$\nTranslate the sentence into a logical expression\n*\"Every student knows some programming language\"*\n(i) $\\forall y \\exists x (P(x) \\to Q(x, y))$\n(ii) $\\forall x \\exists y (P(x) \\to Q(x, y))$\n(iii) $\\forall x \\exists y (P(x) \\land Q(x, y))$\n(iv) $\\forall y \\exists x (P(x) \\land Q(x, y))$",
    "question_vn": "Cho:\n$P(x) = \\text{\"x là sinh viên\"}$\n$Q(x, y) = \\text{\"x biết ngôn ngữ lập trình y\"}$\nDịch câu sau sang biểu thức logic:\n*\"Mọi sinh viên đều biết một ngôn ngữ lập trình nào đó\"*\n(i) $\\forall y \\exists x (P(x) \\to Q(x, y))$\n(ii) $\\forall x \\exists y (P(x) \\to Q(x, y))$\n(iii) $\\forall x \\exists y (P(x) \\land Q(x, y))$\n(iv) $\\forall y \\exists x (P(x) \\land Q(x, y))$",
    "options": {
      "A": "(iii)",
      "B": "(i)",
      "C": "(ii)",
      "D": "(iv)",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "(iii)",
      "B": "(i)",
      "C": "(ii)",
      "D": "(iv)",
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "C",
    "note": "Câu \"Mọi sinh viên đều biết một ngôn ngữ lập trình nào đó\" được diễn đạt là: Với mọi $x$, nếu $x$ là sinh viên thì tồn tại ngôn ngữ $y$ sao cho $x$ biết $y$:\n$$\\forall x \\big(P(x) \\to \\exists y\\, Q(x, y)\\big)$$\nVì $y$ không xuất hiện tự do trong $P(x)$, đưa lượng từ $\\exists y$ ra ngoài (dạng tiền tố prenex) ta thu được biểu thức tương đương:\n$$\\forall x \\exists y \\big(P(x) \\to Q(x, y)\\big)$$\n(Lưu ý không dùng $\\forall x (P(x) \\land \\dots)$ vì điều đó khẳng định mọi đối tượng $x$ đều là sinh viên). Biểu thức đúng là (ii). Đáp án là C.",
    "source_image": "assets/exam_gallery/highres/De_08/Cau_007.webp"
  },
  {
    "id": "MAD101_DE08_008",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 8,
    "chapter_name": "Đề 08: MAD101_SU26_FE_892 (50 câu)",
    "topic": "Proofs & Rules of Inference",
    "question": "Consider the argument with the hypotheses:\n\" I will be happy if your project succeeds.\nYour project can become successful only if you change the method.\"\nand the conclusion:\n\" Therefore, if you change the method, then I will be very happy.\"\nChoose the right answer.",
    "question_vn": "Xét suy luận (argument) với các giả thiết (hypotheses):\n\"Tôi sẽ vui nếu dự án của bạn thành công.\nDự án của bạn chỉ có thể thành công nếu bạn thay đổi phương pháp.\"\nvà kết luận (conclusion):\n\"Do đó, nếu bạn thay đổi phương pháp, thì tôi sẽ rất vui.\"\nChọn đáp án đúng.",
    "options": {
      "A": "The argument is valid using hypothetical syllogism",
      "B": "The argument is invalid",
      "C": "The argument is valid using modus tollens",
      "D": "The argument is valid using simplification",
      "E": "The argument is valid using modus ponens"
    },
    "options_vn": {
      "A": "Suy luận hợp lệ theo quy tắc tam đoạn luận giả định (hypothetical syllogism)",
      "B": "Suy luận không hợp lệ (invalid)",
      "C": "Suy luận hợp lệ theo quy tắc modus tollens",
      "D": "Suy luận hợp lệ theo quy tắc đơn giản hóa (simplification)",
      "E": "Suy luận hợp lệ theo quy tắc modus ponens"
    },
    "correct": "B",
    "note": "Đặt các mệnh đề:\n- $p$: \"Dự án của bạn thành công\"\n- $q$: \"Tôi sẽ vui\"\n- $r$: \"Bạn thay đổi phương pháp\"\n\nCác giả thiết:\n1. \"I will be happy if your project succeeds\": $p \\to q$\n2. \"Your project can become successful only if you change the method\": $p \\to r$\n\nKết luận: \"If you change the method, then I will be happy\": $r \\to q$.\n\nKiểm tra tính hợp lệ: Chọn $r = T$, $p = F$, $q = F$. Khi đó $p \\to q$ là $F \\to F = T$ và $p \\to r$ là $F \\to T = T$ (cả hai giả thiết đều đúng), nhưng kết luận $r \\to q$ là $T \\to F = F$ (sai). Do đó suy luận không hợp lệ (invalid). Đáp án đúng là B.",
    "source_image": "assets/exam_gallery/highres/De_08/Cau_008.webp"
  },
  {
    "id": "MAD101_DE08_009",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 8,
    "chapter_name": "Đề 08: MAD101_SU26_FE_892 (50 câu)",
    "topic": "Sets, Functions & Sequences / Matrices",
    "question": "Which set has the most number of elements?\n(i) $\\{x \\mid x \\text{ is an even integer and } |x| < 11\\}$\n(ii) $\\{x \\mid x \\text{ is an odd integer and } |x| < 11\\}$\n(iii) $\\{x \\mid x \\text{ is a prime number and } x < 30\\}$",
    "question_vn": "Tập hợp nào có nhiều phần tử nhất?\n(i) $\\{x \\mid x \\text{ là số nguyên chẵn và } |x| < 11\\}$\n(ii) $\\{x \\mid x \\text{ là số nguyên lẻ và } |x| < 11\\}$\n(iii) $\\{x \\mid x \\text{ là số nguyên tố và } x < 30\\}$",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)"
    },
    "correct": "A",
    "note": "Liệt kê và đếm số phần tử của từng tập:\n- (i) Các số nguyên chẵn có $|x| < 11$: $\\{-10, -8, -6, -4, -2, 0, 2, 4, 6, 8, 10\\} \\implies 11$ phần tử.\n- (ii) Các số nguyên lẻ có $|x| < 11$: $\\{-9, -7, -5, -3, -1, 1, 3, 5, 7, 9\\} \\implies 10$ phần tử.\n- (iii) Các số nguyên tố nhỏ hơn $30$: $\\{2, 3, 5, 7, 11, 13, 17, 19, 23, 29\\} \\implies 10$ phần tử.\nVậy tập (i) có nhiều phần tử nhất ($11$ phần tử). Đáp án đúng là A.",
    "source_image": "assets/exam_gallery/highres/De_08/Cau_009.webp"
  },
  {
    "id": "MAD101_DE08_010",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 8,
    "chapter_name": "Đề 08: MAD101_SU26_FE_892 (50 câu)",
    "topic": "Sets, Functions & Sequences / Matrices",
    "question": "Let $A, B$ be sets such that $|B| = |A| + 1$. Assume that the set $A \\times B$ has $90$ elements. Find $|A|$.",
    "question_vn": "Cho $A, B$ là các tập hợp sao cho $|B| = |A| + 1$. Giả sử tập tích Đề-các $A \\times B$ có $90$ phần tử. Tìm $|A|$.",
    "options": {
      "A": "9",
      "B": "None of the other choices is correct",
      "C": "8",
      "D": "10",
      "E": "12"
    },
    "options_vn": {
      "A": "9",
      "B": "Không có lựa chọn nào đúng",
      "C": "8",
      "D": "10",
      "E": "12"
    },
    "correct": "A",
    "note": "Ta có công thức lực lượng của tích Đề-các: $|A \\times B| = |A| \\cdot |B|$.\nTheo đề bài:\n$$|A|(|A| + 1) = 90$$\nVì $|A| \\ge 0$ là số nguyên và $9 \\times 10 = 90$, suy ra $|A| = 9$.\nVậy đáp án đúng là A.",
    "source_image": "assets/exam_gallery/highres/De_08/Cau_010.webp"
  },
  {
    "id": "MAD101_DE08_011",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 8,
    "chapter_name": "Đề 08: MAD101_SU26_FE_892 (50 câu)",
    "topic": "Sets, Functions & Sequences / Matrices",
    "question": "Find the sets $A$ and $B$ if $A - B = \\{1, 4, 5, 8\\}$, $B - A = \\{2, 7, 10\\}$, and $A \\cap B = \\{3, 9\\}$.",
    "question_vn": "Tìm hai tập hợp $A$ và $B$ biết $A - B = \\{1, 4, 5, 8\\}$, $B - A = \\{2, 7, 10\\}$, và $A \\cap B = \\{3, 9\\}$.",
    "options": {
      "A": "$A=\\{1, 4, 5, 8\\}, B=\\{2, 7, 10\\}$",
      "B": "$A=\\{2, 7, 10\\}, B=\\{1, 4, 5, 8\\}$",
      "C": "$A=\\{1, 2, 4, 5, 7, 8, 10\\}, B=\\{2, 3, 7, 9, 10\\}$",
      "D": "$A=\\{1, 3, 4, 5, 8, 9\\}, B=\\{2, 3, 7, 9, 10\\}$",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "$A=\\{1, 4, 5, 8\\}, B=\\{2, 7, 10\\}$",
      "B": "$A=\\{2, 7, 10\\}, B=\\{1, 4, 5, 8\\}$",
      "C": "$A=\\{1, 2, 4, 5, 7, 8, 10\\}, B=\\{2, 3, 7, 9, 10\\}$",
      "D": "$A=\\{1, 3, 4, 5, 8, 9\\}, B=\\{2, 3, 7, 9, 10\\}$",
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "D",
    "note": "Áp dụng phân hoạch của tập hợp $A$ và $B$:\n- $A = (A - B) \\cup (A \\cap B) = \\{1, 4, 5, 8\\} \\cup \\{3, 9\\} = \\{1, 3, 4, 5, 8, 9\\}$.\n- $B = (B - A) \\cup (A \\cap B) = \\{2, 7, 10\\} \\cup \\{3, 9\\} = \\{2, 3, 7, 9, 10\\}$.\nVậy đáp án đúng là D.",
    "source_image": "assets/exam_gallery/highres/De_08/Cau_011.webp"
  },
  {
    "id": "MAD101_DE08_012",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 8,
    "chapter_name": "Đề 08: MAD101_SU26_FE_892 (50 câu)",
    "topic": "Sets, Functions & Sequences / Matrices",
    "question": "Let $f: \\mathbf{Z} \\to \\mathbf{N}$ be the function defined as follows\n$$f(n) = \\begin{cases} -2n, & n \\le 0 \\\\ 2n+1, & n > 0 \\end{cases}$$\nChoose the correct answer.",
    "question_vn": "Cho hàm số $f: \\mathbf{Z} \\to \\mathbf{N}$ được định nghĩa như sau:\n$$f(n) = \\begin{cases} -2n, & n \\le 0 \\\\ 2n+1, & n > 0 \\end{cases}$$\nChọn đáp án đúng.",
    "options": {
      "A": "f is one-to-one but not onto.",
      "B": "f is onto but not one-to-one.",
      "C": "f is both one-to-one and onto.",
      "D": "f is neither one-to-one nor onto."
    },
    "options_vn": {
      "A": "$f$ là đơn ánh (one-to-one) nhưng không phải toàn ánh (onto).",
      "B": "$f$ là toàn ánh nhưng không phải đơn ánh.",
      "C": "$f$ vừa là đơn ánh vừa là toàn ánh (song ánh).",
      "D": "$f$ không phải đơn ánh cũng không phải toàn ánh."
    },
    "correct": "A",
    "note": "Xét tập giá trị của $f$ trên từng nhánh:\n- Với $n \\le 0$: $f(n) = -2n$ nhận các giá trị chẵn không âm $\\{0, 2, 4, 6, \\dots\\}$, và đơn ánh trên nhánh này.\n- Với $n > 0$ ($n \\ge 1$): $f(n) = 2n + 1$ nhận các giá trị lẻ từ $3$ trở lên $\\{3, 5, 7, 9, \\dots\\}$, và đơn ánh trên nhánh này.\n\n1. Tính đơn ánh (one-to-one): Hai nhánh cho ra hai tập giá trị rời nhau (một bên chẵn, một bên lẻ), và mỗi nhánh đều đơn ánh nên $f$ là đơn ánh.\n2. Tính toàn ánh (onto): Giá trị $1 \\in \\mathbf{N}$ không có tạo ảnh nào (không có $n \\in \\mathbf{Z}$ sao cho $f(n) = 1$), do đó $f$ không phải là toàn ánh.\nVậy đáp án đúng là A.",
    "source_image": "assets/exam_gallery/highres/De_08/Cau_012.webp"
  },
  {
    "id": "MAD101_DE08_013",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 8,
    "chapter_name": "Đề 08: MAD101_SU26_FE_892 (50 câu)",
    "topic": "Sets, Functions & Sequences / Matrices",
    "question": "Let $N = \\{0, 1, 2, \\dots\\}$. Let $f, g$ be two functions from $N$ to $N$ with $f(x) = x^2 + 1$ and $g(x) = x + 1$.\nWhich functions are one-to-one?",
    "question_vn": "Cho $N = \\{0, 1, 2, \\dots\\}$. Cho $f, g$ là hai hàm từ $N$ vào $N$ với $f(x) = x^2 + 1$ và $g(x) = x + 1$.\nHàm nào là đơn ánh (one-to-one)?",
    "options": {
      "A": "None of the other choices is correct",
      "B": "g",
      "C": "f",
      "D": "f and g"
    },
    "options_vn": {
      "A": "Không có lựa chọn nào đúng",
      "B": "$g$",
      "C": "$f$",
      "D": "$f$ và $g$"
    },
    "correct": "D",
    "note": "Trên tập $N = \\{0, 1, 2, \\dots\\}$ (các số không âm):\n- Xét $f(x) = x^2 + 1$: Nếu $f(x_1) = f(x_2) \\implies x_1^2 + 1 = x_2^2 + 1 \\implies x_1^2 = x_2^2$. Vì $x_1, x_2 \\ge 0$ nên $x_1 = x_2$. Vậy $f$ là đơn ánh (one-to-one).\n- Xét $g(x) = x + 1$: Nếu $g(x_1) = g(x_2) \\implies x_1 + 1 = x_2 + 1 \\implies x_1 = x_2$. Vậy $g$ cũng là đơn ánh.\nDo đó cả $f$ và $g$ đều là đơn ánh. Đáp án đúng là D.",
    "source_image": "assets/exam_gallery/highres/De_08/Cau_013.webp"
  },
  {
    "id": "MAD101_DE08_014",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 8,
    "chapter_name": "Đề 08: MAD101_SU26_FE_892 (50 câu)",
    "topic": "Sets, Functions & Sequences / Matrices",
    "question": "Find $\\sum_{i=1}^{100} (-1)^i i$",
    "question_vn": "Tính tổng $\\sum_{i=1}^{100} (-1)^i i$",
    "options": {
      "A": "100",
      "B": "5050",
      "C": "50",
      "D": "0"
    },
    "options_vn": {
      "A": "100",
      "B": "5050",
      "C": "50",
      "D": "0"
    },
    "correct": "C",
    "note": "Khai triển tổng và ghép từng cặp hai số hạng liên tiếp:\n$$\\sum_{i=1}^{100} (-1)^i i = (-1 + 2) + (-3 + 4) + (-5 + 6) + \\dots + (-99 + 100)$$\nCó tất cả $\\frac{100}{2} = 50$ cặp, mỗi cặp có giá trị bằng $1$.\nDo đó tổng bằng $50 \\times 1 = 50$. Đáp án đúng là C.",
    "source_image": "assets/exam_gallery/highres/De_08/Cau_014.webp"
  },
  {
    "id": "MAD101_DE08_015",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 8,
    "chapter_name": "Đề 08: MAD101_SU26_FE_892 (50 câu)",
    "topic": "Algorithms & Complexity",
    "question": "What is the output of the algorithm?\n```text\nprocedure tt(a_1, a_2, ..., a_n: integers)\nd := 0\nFor i := 1 to n do\n    if a_i < 0 then d := d + 1\nPrint(d)\n```",
    "question_vn": "Đầu ra (output) của thuật toán sau là gì?\n```text\nprocedure tt(a_1, a_2, ..., a_n: integers)\nd := 0\nFor i := 1 to n do\n    if a_i < 0 then d := d + 1\nPrint(d)\n```",
    "options": {
      "A": "The number of elements in a list of integers",
      "B": "The sum of all negative elements in a list of integers",
      "C": "The number of negative elements in a list of integers",
      "D": "The sum of all numbers in a list of integers",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "Số lượng phần tử trong danh sách số nguyên",
      "B": "Tổng của tất cả các phần tử âm trong danh sách số nguyên",
      "C": "Số lượng các phần tử âm trong danh sách số nguyên",
      "D": "Tổng của tất cả các số trong danh sách số nguyên",
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "C",
    "note": "Biến $d$ được khởi tạo bằng $0$. Vòng lặp duyệt qua từng phần tử $a_i$ từ $1$ đến $n$; mỗi khi gặp phần tử âm ($a_i < 0$), biến $d$ tăng thêm $1$. Cuối cùng in ra $d$. Do đó $d$ đếm số lượng các phần tử âm trong danh sách số nguyên. Đáp án đúng là C.",
    "source_image": "assets/exam_gallery/highres/De_08/Cau_015.webp"
  },
  {
    "id": "MAD101_DE08_016",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 8,
    "chapter_name": "Đề 08: MAD101_SU26_FE_892 (50 câu)",
    "topic": "Algorithms & Complexity",
    "question": "Given the Insertion sort algorithm:\nIf input = `7, 2, 4, 3, 1, 6, 5`, after running the outer loop with $i = 5$, the order of the elements in the list is __________\n```text\nprocedure Insertionsort(a_1, a_2, ..., a_n: integer)\nfor i = 2 to n do\n    j := 1\n    while a_j < a_i\n        j := j + 1\n    temp := a_i\n    for k := i down to j + 1\n        a_k := a_{k-1}\n    a_j := temp\n```",
    "question_vn": "Cho thuật toán sắp xếp chèn (Insertion sort):\nNếu đầu vào là `7, 2, 4, 3, 1, 6, 5`, sau khi chạy vòng lặp ngoài với $i = 5$, thứ tự các phần tử trong danh sách là __________\n```text\nprocedure Insertionsort(a_1, a_2, ..., a_n: integer)\nfor i = 2 to n do\n    j := 1\n    while a_j < a_i\n        j := j + 1\n    temp := a_i\n    for k := i down to j + 1\n        a_k := a_{k-1}\n    a_j := temp\n```",
    "options": {
      "A": "1, 2, 3, 4, 7, 6, 5",
      "B": "2, 3, 4, 7, 1, 6, 5",
      "C": "2, 4, 7, 3, 1, 6, 5",
      "D": "1, 2, 3, 4, 5, 6, 7"
    },
    "options_vn": {
      "A": "1, 2, 3, 4, 7, 6, 5",
      "B": "2, 3, 4, 7, 1, 6, 5",
      "C": "2, 4, 7, 3, 1, 6, 5",
      "D": "1, 2, 3, 4, 5, 6, 7"
    },
    "correct": "A",
    "note": "Theo dõi từng bước của vòng lặp ngoài với dãy ban đầu `7, 2, 4, 3, 1, 6, 5`:\n- $i = 2$ ($a_2 = 2$): chèn $2$ vào đầu dãy $\\to$ `2, 7, 4, 3, 1, 6, 5`\n- $i = 3$ ($a_3 = 4$): chèn $4$ vào vị trí thứ 2 $\\to$ `2, 4, 7, 3, 1, 6, 5`\n- $i = 4$ ($a_4 = 3$): chèn $3$ vào vị trí thứ 2 $\\to$ `2, 3, 4, 7, 1, 6, 5`\n- $i = 5$ ($a_5 = 1$): vì $a_1 = 2 \\not< 1$ nên $j = 1$, dịch chuyển `2, 3, 4, 7` sang phải và chèn $1$ vào đầu $\\to$ `1, 2, 3, 4, 7, 6, 5`.\nVậy đáp án đúng là A.",
    "source_image": "assets/exam_gallery/highres/De_08/Cau_016.webp"
  },
  {
    "id": "MAD101_DE08_017",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 8,
    "chapter_name": "Đề 08: MAD101_SU26_FE_892 (50 câu)",
    "topic": "Algorithms & Complexity",
    "question": "Find the least integer $n$ such that $f(x) = O(x^n)$.\n$$f(x) = \\frac{(x^3 + 7x^2 + 3)^2}{(2x + 1)^2}$$",
    "question_vn": "Tìm số nguyên $n$ nhỏ nhất sao cho $f(x) = O(x^n)$.\n$$f(x) = \\frac{(x^3 + 7x^2 + 3)^2}{(2x + 1)^2}$$",
    "options": {
      "A": "3",
      "B": "4",
      "C": "2",
      "D": "1",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "3",
      "B": "4",
      "C": "2",
      "D": "1",
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "B",
    "note": "Xác định bậc cao nhất của tử số và mẫu số khi $x \\to \\infty$:\n- Tử số: $(x^3 + 7x^2 + 3)^2$ có số hạng bậc cao nhất là $(x^3)^2 = x^6$ (bậc $6$).\n- Mẫu số: $(2x + 1)^2$ có số hạng bậc cao nhất là $(2x)^2 = 4x^2$ (bậc $2$).\nDo đó khi $x \\to \\infty$, $f(x) \\sim \\frac{x^6}{4x^2} = \\frac{1}{4}x^4$.\nSuy ra $f(x) = O(x^4)$ và không thể là $O(x^n)$ với $n < 4$. Vậy số nguyên $n$ nhỏ nhất là $4$. Đáp án đúng là B.",
    "source_image": "assets/exam_gallery/highres/De_08/Cau_017.webp"
  },
  {
    "id": "MAD101_DE08_018",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 8,
    "chapter_name": "Đề 08: MAD101_SU26_FE_892 (50 câu)",
    "topic": "Algorithms & Complexity",
    "question": "Given the algorithm\n```text\nProcedure product(n: integer)\np:=0;\nfor i:=1 to n do\n    for j:=1 to (n+1) do\n        for k:=1 to (n+2) do\n            p:=i*j*k;\nPrint(p)\n```\nHow many multiplications are used if $n = 5$?",
    "question_vn": "Cho thuật toán sau:\n```text\nProcedure product(n: integer)\np:=0;\nfor i:=1 to n do\n    for j:=1 to (n+1) do\n        for k:=1 to (n+2) do\n            p:=i*j*k;\nPrint(p)\n```\nCó bao nhiêu phép nhân (multiplications) được thực hiện nếu $n = 5$?",
    "options": {
      "A": "420",
      "B": "210",
      "C": "125",
      "D": "250"
    },
    "options_vn": {
      "A": "420",
      "B": "210",
      "C": "125",
      "D": "250"
    },
    "correct": "A",
    "note": "Với $n = 5$:\n- Vòng lặp $i$ chạy từ $1$ đến $5$ ($5$ lần).\n- Vòng lặp $j$ chạy từ $1$ đến $6$ ($6$ lần).\n- Vòng lặp $k$ chạy từ $1$ đến $7$ ($7$ lần).\nTổng số lần thực hiện câu lệnh bên trong cùng là $5 \\times 6 \\times 7 = 210$ lần.\nMỗi lần thực hiện câu lệnh `p := i*j*k;` sử dụng **2 phép nhân** ($i \\times j$ và $(i \\times j) \\times k$).\nDo đó tổng số phép nhân là $210 \\times 2 = 420$. Đáp án đúng là A.",
    "source_image": "assets/exam_gallery/highres/De_08/Cau_018.webp"
  },
  {
    "id": "MAD101_DE08_019",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 8,
    "chapter_name": "Đề 08: MAD101_SU26_FE_892 (50 câu)",
    "topic": "Number Theory / Modular Arithmetic",
    "question": "A pseudorandom number sequence is generated as follows:\n$$x_0 = 2, \\quad x_n = (3x_{n-1} + 2) \\bmod 11.$$\nFind $x_3$.",
    "question_vn": "Một dãy số giả ngẫu nhiên (pseudorandom number sequence) được sinh như sau:\n$$x_0 = 2, \\quad x_n = (3x_{n-1} + 2) \\bmod 11.$$\nTìm $x_3$.",
    "options": {
      "A": "5",
      "B": "8",
      "C": "3",
      "D": "4",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "5",
      "B": "8",
      "C": "3",
      "D": "4",
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "C",
    "note": "Tính lần lượt từng số hạng:\n- $x_0 = 2$\n- $x_1 = (3 \\cdot 2 + 2) \\bmod 11 = 8 \\bmod 11 = 8$\n- $x_2 = (3 \\cdot 8 + 2) \\bmod 11 = 26 \\bmod 11 = 4$\n- $x_3 = (3 \\cdot 4 + 2) \\bmod 11 = 14 \\bmod 11 = 3$\nVậy $x_3 = 3$. Đáp án đúng là C.",
    "source_image": "assets/exam_gallery/highres/De_08/Cau_019.webp"
  },
  {
    "id": "MAD101_DE08_020",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 8,
    "chapter_name": "Đề 08: MAD101_SU26_FE_892 (50 câu)",
    "topic": "Number Theory / Modular Arithmetic",
    "question": "Let $\\{x_n\\}$ be a sequence of pseudorandom numbers such that\n$$x_{n+1} = 3x_n \\bmod 11 \\text{ for } n > 0$$\nSuppose $x_3 = 7$. Find $x_2$ and $x_4$.",
    "question_vn": "Cho $\\{x_n\\}$ là dãy số giả ngẫu nhiên thỏa mãn:\n$$x_{n+1} = 3x_n \\bmod 11 \\text{ với } n > 0$$\nGiả sử $x_3 = 7$. Tìm $x_2$ và $x_4$.",
    "options": {
      "A": "6 and 10",
      "B": "6 and 21",
      "C": "2 and 10",
      "D": "3 and 10",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "6 và 10",
      "B": "6 và 21",
      "C": "2 và 10",
      "D": "3 và 10",
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "A",
    "note": "- Tìm $x_4$: $x_4 = 3x_3 \\bmod 11 = (3 \\cdot 7) \\bmod 11 = 21 \\bmod 11 = 10$.\n- Tìm $x_2$ ($0 \\le x_2 < 11$): Ta có $x_3 = 3x_2 \\bmod 11 \\implies 3x_2 \\equiv 7 \\pmod{11}$. Nhân hai vế với nghịch đảo modulo $11$ của $3$ là $4$ (vì $3 \\cdot 4 = 12 \\equiv 1 \\pmod{11}$):\n$$x_2 \\equiv 4 \\cdot 7 = 28 \\equiv 6 \\pmod{11}$$\nKiểm tra lại: $3 \\cdot 6 = 18 \\equiv 7 \\pmod{11}$.\nVậy $x_2 = 6$ và $x_4 = 10$. Đáp án đúng là A.",
    "source_image": "assets/exam_gallery/highres/De_08/Cau_020.webp"
  },
  {
    "id": "MAD101_DE08_021",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 8,
    "chapter_name": "Đề 08: MAD101_SU26_FE_892 (50 câu)",
    "topic": "Number Theory / Modular Arithmetic",
    "question": "Let $m = 7^5 \\, 11^{12} \\, 13^{90}$ and $mn = 2^4 \\, 7^8 \\, 11^{26} \\, 13^{90}$. Find $\\gcd(m, n)$.\n(i) $11^4 \\, 13^{90}$\n(ii) $2^4 \\, 7^{90}$\n(iii) $11^4 \\, 7^5$\n(iv) $7^3 \\, 11^{12}$",
    "question_vn": "Cho $m = 7^5 \\, 11^{12} \\, 13^{90}$ và $mn = 2^4 \\, 7^8 \\, 11^{26} \\, 13^{90}$. Tìm ước chung lớn nhất $\\gcd(m, n)$.\n(i) $11^4 \\, 13^{90}$\n(ii) $2^4 \\, 7^{90}$\n(iii) $11^4 \\, 7^5$\n(iv) $7^3 \\, 11^{12}$",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "correct": "D",
    "note": "Từ phân tích thừa số nguyên tố của $m$ và $mn$, ta tìm được $n$:\n$$n = \\frac{mn}{m} = 2^4 \\, 7^{8-5} \\, 11^{26-12} \\, 13^{90-90} = 2^4 \\, 7^3 \\, 11^{14}$$\nSo sánh số mũ từng thừa số nguyên tố của $m = 2^0 \\, 7^5 \\, 11^{12} \\, 13^{90}$ và $n = 2^4 \\, 7^3 \\, 11^{14} \\, 13^0$, lấy số mũ nhỏ nhất:\n$$\\gcd(m, n) = 2^{\\min(0,4)} \\, 7^{\\min(5,3)} \\, 11^{\\min(12,14)} \\, 13^{\\min(90,0)} = 7^3 \\, 11^{12}$$\nKết quả khớp với (iv). Đáp án đúng là D.",
    "source_image": "assets/exam_gallery/highres/De_08/Cau_021.webp"
  },
  {
    "id": "MAD101_DE08_022",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 8,
    "chapter_name": "Đề 08: MAD101_SU26_FE_892 (50 câu)",
    "topic": "Number Theory / Modular Arithmetic",
    "question": "Let $m = 29^5 \\, 31^{12} \\, 37^{90}$ and $n = 29^4 \\, 17^3 \\, 37^{14}$. Choose the correct statements:\n(i) $\\gcd(m, n) = 29^4 \\, 37^{14}$\n(ii) $\\gcd(m, n) = 29^5 \\, 37^{90}$\n(iii) $\\operatorname{lcm}(m, n) = 29^5 \\, 37^{90} \\, 31^{12} \\, 17^3$",
    "question_vn": "Cho $m = 29^5 \\, 31^{12} \\, 37^{90}$ và $n = 29^4 \\, 17^3 \\, 37^{14}$. Chọn các phát biểu đúng:\n(i) $\\gcd(m, n) = 29^4 \\, 37^{14}$\n(ii) $\\gcd(m, n) = 29^5 \\, 37^{90}$\n(iii) $\\operatorname{lcm}(m, n) = 29^5 \\, 37^{90} \\, 31^{12} \\, 17^3$",
    "options": {
      "A": "(i), (ii)",
      "B": "(ii), (iii)",
      "C": "(iii), (i)",
      "D": "(i)",
      "E": "(iii)",
      "F": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "(i), (ii)",
      "B": "(ii), (iii)",
      "C": "(iii), (i)",
      "D": "(i)",
      "E": "(iii)",
      "F": "Không có lựa chọn nào đúng"
    },
    "correct": "C",
    "note": "Viết lại đầy đủ các thừa số nguyên tố:\n$m = 17^0 \\, 29^5 \\, 31^{12} \\, 37^{90}$ và $n = 17^3 \\, 29^4 \\, 31^0 \\, 37^{14}$.\n- $\\gcd(m, n) = 17^{\\min(0,3)} \\, 29^{\\min(5,4)} \\, 31^{\\min(12,0)} \\, 37^{\\min(90,14)} = 29^4 \\, 37^{14} \\implies$ (i) đúng, (ii) sai.\n- $\\operatorname{lcm}(m, n) = 17^{\\max(0,3)} \\, 29^{\\max(5,4)} \\, 31^{\\max(12,0)} \\, 37^{\\max(90,14)} = 29^5 \\, 37^{90} \\, 31^{12} \\, 17^3 \\implies$ (iii) đúng.\nVậy cả (iii) và (i) đều đúng. Đáp án là C.",
    "source_image": "assets/exam_gallery/highres/De_08/Cau_022.webp"
  },
  {
    "id": "MAD101_DE08_023",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 8,
    "chapter_name": "Đề 08: MAD101_SU26_FE_892 (50 câu)",
    "topic": "Number Theory / Modular Arithmetic",
    "question": "Find $11^5 \\bmod 101$.",
    "question_vn": "Tìm $11^5 \\bmod 101$.",
    "options": {
      "A": "57",
      "B": "58",
      "C": "59",
      "D": "60",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "57",
      "B": "58",
      "C": "59",
      "D": "60",
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "A",
    "note": "Tính lũy thừa theo modulo $101$:\n- $11^2 = 121 \\equiv 20 \\pmod{101}$\n- $11^4 = (11^2)^2 \\equiv 20^2 = 400 \\equiv 400 - 3 \\cdot 101 = 97 \\equiv -4 \\pmod{101}$\n- $11^5 = 11^4 \\cdot 11 \\equiv (-4) \\cdot 11 = -44 \\equiv 101 - 44 = 57 \\pmod{101}$.\nVậy đáp án đúng là A.",
    "source_image": "assets/exam_gallery/highres/De_08/Cau_023.webp"
  },
  {
    "id": "MAD101_DE08_024",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 8,
    "chapter_name": "Đề 08: MAD101_SU26_FE_892 (50 câu)",
    "topic": "Number Theory / Modular Arithmetic",
    "question": "Find the greatest common divisor of $667$ and $1189$.",
    "question_vn": "Tìm ước chung lớn nhất (greatest common divisor) của $667$ và $1189$.",
    "options": {
      "A": "41",
      "B": "23",
      "C": "29",
      "D": "31",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "41",
      "B": "23",
      "C": "29",
      "D": "31",
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "C",
    "note": "Áp dụng thuật toán Euclid:\n- $1189 = 1 \\cdot 667 + 522$\n- $667 = 1 \\cdot 522 + 145$\n- $522 = 3 \\cdot 145 + 87$\n- $145 = 1 \\cdot 87 + 58$\n- $87 = 1 \\cdot 58 + 29$\n- $58 = 2 \\cdot 29 + 0$\nSố dư khác $0$ cuối cùng là $29$, suy ra $\\gcd(667, 1189) = 29$. Đáp án đúng là C.",
    "source_image": "assets/exam_gallery/highres/De_08/Cau_024.webp"
  },
  {
    "id": "MAD101_DE08_025",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 8,
    "chapter_name": "Đề 08: MAD101_SU26_FE_892 (50 câu)",
    "topic": "Induction & Recursion",
    "question": "Find the correct order of the steps of the proof by induction of the following problem:\nProblem: Prove that for all $n \\ge 12$ we have $n = 4a + 5b$ with $a, b$ non-negative integers.\nStep 1. Suppose for some $k \\ge 16$ we have $n = 4x + 5y$ with $x, y$ non-negative integers for all $n \\le k$.\nStep 2. $n = 12$ we have $12 = 4 \\times 3 + 5 \\times 0$\n$n = 13$ we have $13 = 4 \\times 2 + 5 \\times 1$\n$n = 14$ we have $14 = 4 \\times 1 + 5 \\times 2$\n$n = 15$ we have $15 = 4 \\times 0 + 5 \\times 3$\nStep 3. So for all $n \\ge 12$ we have $n = 4a + 5b$ with $a, b$ non-negative integers.\nStep 4. For $n = k + 1$ we have $k + 1 = 1 \\times 4 + (k - 3)$. Since $12 \\le k - 3 < k$, by induction hypothesis we have $k - 3 = 4a + 5b$ for some non-negative integers $a$ and $b$. Then $k + 1 = 4(a + 1) + 5b$.",
    "question_vn": "Tìm thứ tự đúng của các bước trong chứng minh quy nạp (proof by induction) cho bài toán sau:\nBài toán: Chứng minh rằng với mọi $n \\ge 12$, ta có $n = 4a + 5b$ với $a, b$ là các số nguyên không âm.\nBước 1. Giả sử với một số $k \\ge 16$ nào đó, ta có $n = 4x + 5y$ với $x, y$ là các số nguyên không âm cho mọi $n \\le k$.\nBước 2. $n = 12$ có $12 = 4 \\times 3 + 5 \\times 0$\n$n = 13$ có $13 = 4 \\times 2 + 5 \\times 1$\n$n = 14$ có $14 = 4 \\times 1 + 5 \\times 2$\n$n = 15$ có $15 = 4 \\times 0 + 5 \\times 3$\nBước 3. Vậy với mọi $n \\ge 12$ ta có $n = 4a + 5b$ với $a, b$ là các số nguyên không âm.\nBước 4. Với $n = k + 1$ ta có $k + 1 = 1 \\times 4 + (k - 3)$. Vì $12 \\le k - 3 < k$, theo giả thiết quy nạp ta có $k - 3 = 4a + 5b$ với các số nguyên không âm $a$ và $b$. Khi đó $k + 1 = 4(a + 1) + 5b$.",
    "options": {
      "A": "2, 1, 4, 3",
      "B": "1, 2, 4, 3",
      "C": "2, 1, 3, 4",
      "D": "1, 2, 3, 4"
    },
    "options_vn": {
      "A": "2, 1, 4, 3",
      "B": "1, 2, 4, 3",
      "C": "2, 1, 3, 4",
      "D": "1, 2, 3, 4"
    },
    "correct": "A",
    "note": "Trình tự chuẩn của một chứng minh quy nạp mạnh (strong induction):\n1. **Bước cơ sở (Basis step)**: Kiểm tra mệnh đề đúng với các giá trị ban đầu $n = 12, 13, 14, 15$ $\\to$ **Step 2**.\n2. **Giả thiết quy nạp (Inductive hypothesis)**: Giả sử mệnh đề đúng với mọi $n \\le k$ $\\to$ **Step 1**.\n3. **Bước quy nạp (Inductive step)**: Chứng minh mệnh đề đúng với $n = k + 1$ dựa trên giả thiết quy nạp $\\to$ **Step 4**.\n4. **Kết luận**: Khẳng định mệnh đề đúng với mọi $n \\ge 12$ $\\to$ **Step 3**.\nDo đó thứ tự đúng là `2, 1, 4, 3`. Đáp án đúng là A.",
    "source_image": "assets/exam_gallery/highres/De_08/Cau_025.webp"
  },
  {
    "id": "MAD101_DE08_026",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 8,
    "chapter_name": "Đề 08: MAD101_SU26_FE_892 (50 câu)",
    "topic": "Induction & Recursion",
    "question": "Find a recursive relation for the sequence $\\{a_n = n^2 - n + 1\\}$.\n\n(i) $a_1 = 1,\\; a_{n+1} = a_n + 2n + 1,\\; n \\ge 1$\n(ii) $a_1 = 1,\\; a_{n+1} = a_n + 2n,\\; n \\ge 1$\n(iii) $a_1 = 1,\\; a_{n+1} = a_n + 2n - 1,\\; n \\ge 1$\n(iv) $a_1 = 1,\\; a_{n+1} = a_n + 2n - 2,\\; n \\ge 1$",
    "question_vn": "Tìm hệ thức đệ quy (recursive relation) cho dãy số $\\{a_n = n^2 - n + 1\\}$.\n\n(i) $a_1 = 1,\\; a_{n+1} = a_n + 2n + 1,\\; n \\ge 1$\n(ii) $a_1 = 1,\\; a_{n+1} = a_n + 2n,\\; n \\ge 1$\n(iii) $a_1 = 1,\\; a_{n+1} = a_n + 2n - 1,\\; n \\ge 1$\n(iv) $a_1 = 1,\\; a_{n+1} = a_n + 2n - 2,\\; n \\ge 1$",
    "options": {
      "A": "(ii)",
      "B": "(iv)",
      "C": "(i)",
      "D": "(iii)",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "(ii)",
      "B": "(iv)",
      "C": "(i)",
      "D": "(iii)",
      "E": "Không có đáp án nào ở trên đúng"
    },
    "correct": "A",
    "note": "Với $a_n = n^2 - n + 1$:\n- Giá trị ban đầu tại $n = 1$: $a_1 = 1^2 - 1 + 1 = 1$.\n- Với $n \\ge 1$, tính $a_{n+1}$:\n$$a_{n+1} = (n+1)^2 - (n+1) + 1 = (n^2 + 2n + 1) - n - 1 + 1 = n^2 + n + 1.$$\n- Lấy hiệu $a_{n+1} - a_n = (n^2 + n + 1) - (n^2 - n + 1) = 2n$.\nSuy ra $a_{n+1} = a_n + 2n$ với $n \\ge 1$. Vậy đáp án đúng là **(ii)** (chọn A).",
    "source_image": "assets/exam_gallery/highres/De_08/Cau_026.webp"
  },
  {
    "id": "MAD101_DE08_027",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 8,
    "chapter_name": "Đề 08: MAD101_SU26_FE_892 (50 câu)",
    "topic": "Induction & Recursion",
    "question": "Give a recursive definition of the sequence $\\{a_n = 5n\\},\\; n = 1, 2, 3, \\dots$\n\n(i) $a_0 = 0,\\; a_n = a_{n-1} + 5$ for $n = 1, 2, 3, \\dots$\n(ii) $a_1 = 1,\\; a_n = a_{n-1} + 5$ for $n = 2, 3, \\dots$\n(iii) $a_1 = 5,\\; a_{n-1} = a_n + 5$ for $n = 2, 3, \\dots$\n(iv) $a_1 = 5,\\; a_n = a_{n-1} + 5$ for $n = 2, 3, \\dots$",
    "question_vn": "Hãy đưa ra định nghĩa đệ quy (recursive definition) của dãy số $\\{a_n = 5n\\},\\; n = 1, 2, 3, \\dots$\n\n(i) $a_0 = 0,\\; a_n = a_{n-1} + 5$ với $n = 1, 2, 3, \\dots$\n(ii) $a_1 = 1,\\; a_n = a_{n-1} + 5$ với $n = 2, 3, \\dots$\n(iii) $a_1 = 5,\\; a_{n-1} = a_n + 5$ với $n = 2, 3, \\dots$\n(iv) $a_1 = 5,\\; a_n = a_{n-1} + 5$ với $n = 2, 3, \\dots$",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)",
      "E": "None of the other choices"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)",
      "E": "Không có lựa chọn nào khác"
    },
    "correct": "D",
    "note": "Dãy số được xét với $n = 1, 2, 3, \\dots$ nên số hạng đầu tiên là $a_1 = 5 \\cdot 1 = 5$ (không dùng $a_0$ vì $0$ không thuộc tập chỉ số của dãy).\nVới $n = 2, 3, \\dots$, ta có $a_n = 5n = 5(n-1) + 5 = a_{n-1} + 5$.\nLưu ý (iii) viết ngược thành $a_{n-1} = a_n + 5$ (tức $a_n = a_{n-1} - 5$) là sai. Do đó **(iv)** đúng (chọn D).",
    "source_image": "assets/exam_gallery/highres/De_08/Cau_027.webp"
  },
  {
    "id": "MAD101_DE08_028",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 8,
    "chapter_name": "Đề 08: MAD101_SU26_FE_892 (50 câu)",
    "topic": "Algorithms & Complexity",
    "question": "How many comparisons are needed to merge the two lists $1, 3, 5, 7, 8, 10$ and $2, 4, 6, 9$?",
    "question_vn": "Cần bao nhiêu phép so sánh (comparisons) để trộn (merge) hai danh sách $1, 3, 5, 7, 8, 10$ và $2, 4, 6, 9$?",
    "options": {
      "A": "6",
      "B": "7",
      "C": "8",
      "D": "9",
      "E": "10"
    },
    "options_vn": {
      "A": "6",
      "B": "7",
      "C": "8",
      "D": "9",
      "E": "10"
    },
    "correct": "D",
    "note": "Theo dõi từng phép so sánh khi trộn hai danh sách $L_1 = [1, 3, 5, 7, 8, 10]$ và $L_2 = [2, 4, 6, 9]$:\n1. So sánh $1$ và $2 \\Rightarrow$ chọn $1$.\n2. So sánh $3$ và $2 \\Rightarrow$ chọn $2$.\n3. So sánh $3$ và $4 \\Rightarrow$ chọn $3$.\n4. So sánh $5$ và $4 \\Rightarrow$ chọn $4$.\n5. So sánh $5$ và $6 \\Rightarrow$ chọn $5$.\n6. So sánh $7$ và $6 \\Rightarrow$ chọn $6$.\n7. So sánh $7$ và $9 \\Rightarrow$ chọn $7$.\n8. So sánh $8$ và $9 \\Rightarrow$ chọn $8$.\n9. So sánh $10$ và $9 \\Rightarrow$ chọn $9$.\nLúc này $L_2$ rỗng, phần tử $10$ còn lại ở $L_1$ được nối vào cuối mà không cần thêm phép so sánh nào. Tổng cộng cần $9$ phép so sánh (chọn D).",
    "source_image": "assets/exam_gallery/highres/De_08/Cau_028.webp"
  },
  {
    "id": "MAD101_DE08_029",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 8,
    "chapter_name": "Đề 08: MAD101_SU26_FE_892 (50 câu)",
    "topic": "Algorithms & Complexity",
    "question": "How many comparisons are needed to merge two ordered lists: $[2, 3, 5, 6]$ and $[1, 4]$ to an increasingly ordered list?",
    "question_vn": "Cần bao nhiêu phép so sánh để trộn hai danh sách đã sắp xếp: $[2, 3, 5, 6]$ và $[1, 4]$ thành một danh sách tăng dần?",
    "options": {
      "A": "4",
      "B": "5",
      "C": "3",
      "D": "6"
    },
    "options_vn": {
      "A": "4",
      "B": "5",
      "C": "3",
      "D": "6"
    },
    "correct": "A",
    "note": "Theo dõi các phép so sánh giữa $L_1 = [2, 3, 5, 6]$ và $L_2 = [1, 4]$:\n1. So sánh $2$ và $1 \\Rightarrow$ chọn $1$.\n2. So sánh $2$ và $4 \\Rightarrow$ chọn $2$.\n3. So sánh $3$ và $4 \\Rightarrow$ chọn $3$.\n4. So sánh $5$ và $4 \\Rightarrow$ chọn $4$.\nLúc này $L_2$ đã hết phần tử, hai phần tử còn lại $[5, 6]$ của $L_1$ được nối thẳng vào kết quả mà không cần so sánh nữa. Tổng cộng cần $4$ phép so sánh (chọn A).",
    "source_image": "assets/exam_gallery/highres/De_08/Cau_029.webp"
  },
  {
    "id": "MAD101_DE08_030",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 8,
    "chapter_name": "Đề 08: MAD101_SU26_FE_892 (50 câu)",
    "topic": "Counting / Combinatorics & Probability",
    "question": "How many strings of three decimal digits have exactly two digits that are 4s?",
    "question_vn": "Có bao nhiêu chuỗi gồm ba chữ số thập phân (decimal digits) có đúng hai chữ số là chữ số 4?",
    "options": {
      "A": "27",
      "B": "28",
      "C": "29",
      "D": "30"
    },
    "options_vn": {
      "A": "27",
      "B": "28",
      "C": "29",
      "D": "30"
    },
    "correct": "A",
    "note": "- Chọn $2$ vị trí trong $3$ vị trí để đặt chữ số $4$: có $\\binom{3}{2} = 3$ cách.\n- Vị trí còn lại có thể là bất kỳ chữ số thập phân nào ngoại trừ $4$ (tức $0,1,2,3,5,6,7,8,9$): có $9$ cách.\nTheo quy tắc nhân, số chuỗi thỏa mãn là $3 \\times 9 = 27$ (chọn A).",
    "source_image": "assets/exam_gallery/highres/De_08/Cau_030.webp"
  },
  {
    "id": "MAD101_DE08_031",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 8,
    "chapter_name": "Đề 08: MAD101_SU26_FE_892 (50 câu)",
    "topic": "Counting / Combinatorics & Probability",
    "question": "In a wedding, how many ways to arrange 5 people in a row, (including the bride and the groom), so that the bride stands somewhere on the right of the groom?",
    "question_vn": "Trong một đám cưới, có bao nhiêu cách xếp 5 người thành một hàng ngang (trong đó có cô dâu và chú rể) sao cho cô dâu đứng ở một vị trí nào đó bên phải chú rể?",
    "options": {
      "A": "120",
      "B": "60",
      "C": "10",
      "D": "100",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "120",
      "B": "60",
      "C": "10",
      "D": "100",
      "E": "Không có đáp án nào ở trên đúng"
    },
    "correct": "B",
    "note": "Tổng số hoán vị của $5$ người là $5! = 120$.\nDo tính đối xứng, trong một nửa số cách xếp thì cô dâu đứng bên phải chú rể, và nửa còn lại thì đứng bên trái chú rể. Vậy số cách xếp thỏa mãn là $\\frac{5!}{2} = \\frac{120}{2} = 60$ (hoặc chọn 2 vị trí cho chú rể & cô dâu theo thứ tự: $\\binom{5}{2} = 10$ cách, rồi xếp 3 người còn lại theo $3! = 6$ cách $\\Rightarrow 10 \\times 6 = 60$). Chọn B.",
    "source_image": "assets/exam_gallery/highres/De_08/Cau_031.webp"
  },
  {
    "id": "MAD101_DE08_032",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 8,
    "chapter_name": "Đề 08: MAD101_SU26_FE_892 (50 câu)",
    "topic": "Recurrence Relations",
    "question": "Let $a_n$ be the number of ways to score exactly $n$ points in a game (for $n \\ge 3$) if a player can score 1, 2, or 3 points in a single move. Which of the following recurrence relations can be used to determine $a_n$, given the appropriate initial conditions?\n\n(i) $a_n = a_{n-1} + a_{n-3}$;\n(ii) $a_n = 2a_{n-1} + a_{n-2}$;\n(iii) $a_n = a_{n-1} + 2a_{n-2} + 3a_{n-3}$;\n(iv) $a_n = a_{n-1} + a_{n-2} + a_{n-3}$;\n(v) $a_n = a_{n-1} + 2a_{n-2} + a_{n-3}$.",
    "question_vn": "Gọi $a_n$ là số cách ghi được đúng $n$ điểm trong một trò chơi (với $n \\ge 3$) nếu người chơi có thể ghi 1, 2 hoặc 3 điểm trong mỗi lượt. Hệ thức truy hồi (recurrence relation) nào sau đây dùng để xác định $a_n$ khi biết các điều kiện đầu thích hợp?\n\n(i) $a_n = a_{n-1} + a_{n-3}$;\n(ii) $a_n = 2a_{n-1} + a_{n-2}$;\n(iii) $a_n = a_{n-1} + 2a_{n-2} + 3a_{n-3}$;\n(iv) $a_n = a_{n-1} + a_{n-2} + a_{n-3}$;\n(v) $a_n = a_{n-1} + 2a_{n-2} + a_{n-3}$.",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)",
      "E": "(v)"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)",
      "E": "(v)"
    },
    "correct": "D",
    "note": "Để đạt được tổng $n$ điểm ($n \\ge 3$), xét lượt đi cuối cùng của người chơi:\n- Nếu lượt cuối ghi $1$ điểm, có $a_{n-1}$ cách đạt $n-1$ điểm trước đó.\n- Nếu lượt cuối ghi $2$ điểm, có $a_{n-2}$ cách đạt $n-2$ điểm trước đó.\n- Nếu lượt cuối ghi $3$ điểm, có $a_{n-3}$ cách đạt $n-3$ điểm trước đó.\nBa trường hợp rời nhau nên theo quy tắc cộng: $a_n = a_{n-1} + a_{n-2} + a_{n-3}$. Vậy **(iv)** đúng (chọn D).",
    "source_image": "assets/exam_gallery/highres/De_08/Cau_032.webp"
  },
  {
    "id": "MAD101_DE08_033",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 8,
    "chapter_name": "Đề 08: MAD101_SU26_FE_892 (50 câu)",
    "topic": "Recurrence Relations",
    "question": "Find $f(25)$ if $f(1) = 3$ and $f(n) = f(n/5) + n^2/3$.",
    "question_vn": "Tìm $f(25)$ biết $f(1) = 3$ và $f(n) = f(n/5) + n^2/3$.",
    "options": {
      "A": "784/3",
      "B": "659/3",
      "C": "34/3",
      "D": "3",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "784/3",
      "B": "659/3",
      "C": "34/3",
      "D": "3",
      "E": "Không có đáp án nào ở trên đúng"
    },
    "correct": "B",
    "note": "Thay lần lượt $n = 5$ và $n = 25$ vào hệ thức truy hồi:\n- Với $n = 5$: $f(5) = f(5/5) + \\frac{5^2}{3} = f(1) + \\frac{25}{3} = 3 + \\frac{25}{3} = \\frac{34}{3}$.\n- Với $n = 25$: $f(25) = f(25/5) + \\frac{25^2}{3} = f(5) + \\frac{625}{3} = \\frac{34}{3} + \\frac{625}{3} = \\frac{659}{3}$.\nVậy đáp án đúng là B.",
    "source_image": "assets/exam_gallery/highres/De_08/Cau_033.webp"
  },
  {
    "id": "MAD101_DE08_034",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 8,
    "chapter_name": "Đề 08: MAD101_SU26_FE_892 (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "Which of the following graphs is (are) bipartite?",
    "question_vn": "Đồ thị nào sau đây là đồ thị hai phía (bipartite graph)?",
    "options": {
      "A": "H",
      "B": "Both G and H.",
      "C": "G",
      "D": "Neither G nor H."
    },
    "options_vn": {
      "A": "H",
      "B": "Cả G và H.",
      "C": "G",
      "D": "Không phải G cũng không phải H."
    },
    "correct": "C",
    "note": "Một đồ thị là đồ thị hai phía (bipartite) khi và chỉ khi nó không chứa chu trình độ dài lẻ (hay có thể tô 2 màu).\n- Xét đồ thị $G$: Có thể phân hoạch tập đỉnh thành hai tập $V_1 = \\{a, b, d\\}$ và $V_2 = \\{c, e, f, g\\}$. Kiểm tra tất cả các cạnh trong $G$ đều nối giữa một đỉnh thuộc $V_1$ và một đỉnh thuộc $V_2$ (không có cạnh nào nối hai đỉnh cùng thuộc $V_1$ hoặc cùng thuộc $V_2$). Do đó $G$ là đồ thị hai phía.\n- Xét đồ thị $H$: Chứa chu trình độ dài $3$ (tam giác), ví dụ $f - a - b - f$ hoặc $b - c - d - b$, nên $H$ không phải đồ thị hai phía.\nVậy chỉ có $G$ là đồ thị hai phía (chọn C).",
    "source_image": "assets/exam_gallery/highres/De_08/Cau_034.webp",
    "image": "assets/mad101_fe_diagrams/MAD101_DE08_034.webp"
  },
  {
    "id": "MAD101_DE08_035",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 8,
    "chapter_name": "Đề 08: MAD101_SU26_FE_892 (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "Fill in the blank: \"The graph ... has ... edges\"\n\n(i) $C_n, 2n$\n(ii) $K_{m,n}, mn$\n(iii) $W_n, 2n + 1$\n(iv) $K_n, n^2$",
    "question_vn": "Điền vào chỗ trống: \"Đồ thị ... có ... cạnh\"\n\n(i) $C_n, 2n$\n(ii) $K_{m,n}, mn$\n(iii) $W_n, 2n + 1$\n(iv) $K_n, n^2$",
    "options": {
      "A": "(iv)",
      "B": "None of the other choices is correct",
      "C": "(ii)",
      "D": "(i)",
      "E": "(iii)"
    },
    "options_vn": {
      "A": "(iv)",
      "B": "Không có đáp án nào ở trên đúng",
      "C": "(ii)",
      "D": "(i)",
      "E": "(iii)"
    },
    "correct": "C",
    "note": "Kiểm tra số cạnh của các đồ thị đặc biệt:\n- (i) Đồ thị vòng $C_n$ có $n$ cạnh (không phải $2n$).\n- (ii) Đồ thị hai phía đầy đủ $K_{m,n}$ có $m \\cdot n$ cạnh $\\Rightarrow$ Đúng.\n- (iii) Đồ thị bánh xe $W_n$ ($n+1$ đỉnh) có $2n$ cạnh (không phải $2n+1$).\n- (iv) Đồ thị đầy đủ $K_n$ có $\\frac{n(n-1)}{2}$ cạnh (không phải $n^2$).\nVậy **(ii)** đúng (chọn C).",
    "source_image": "assets/exam_gallery/highres/De_08/Cau_035.webp"
  },
  {
    "id": "MAD101_DE08_036",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 8,
    "chapter_name": "Đề 08: MAD101_SU26_FE_892 (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "Are these two graphs isomorphic? If not, what is the reason?",
    "question_vn": "Hai đồ thị này có đẳng cấu (isomorphic) với nhau không? Nếu không, lý do là gì?",
    "options": {
      "A": "Yes, they are isomorphic",
      "B": "No, they are not isomorphic because they do not have the same number of edges",
      "C": "No, they are not isomorphic because they do not have the same number of vertices of degree 4",
      "D": "No, they are not isomorphic because they do not have the same number of simple circuits of length 3",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "Có, chúng đẳng cấu với nhau",
      "B": "Không, chúng không đẳng cấu vì không có cùng số cạnh",
      "C": "Không, chúng không đẳng cấu vì không có cùng số đỉnh bậc 4",
      "D": "Không, chúng không đẳng cấu vì không có cùng số chu trình đơn độ dài 3",
      "E": "Không có đáp án nào ở trên đúng"
    },
    "correct": "A",
    "note": "Cả hai đồ thị đều có $5$ đỉnh và $8$ cạnh, trong đó có $1$ đỉnh bậc $4$ và $4$ đỉnh bậc $3$.\n- Ở đồ thị bên trái: đỉnh giữa bên trái (bậc $4$) nối với $4$ đỉnh còn lại, và $4$ đỉnh đó tạo thành một chu trình $4$ đỉnh (trên-trái $\\to$ trên-phải $\\to$ giữa-phải $\\to$ dưới cùng $\\to$ trên-trái).\n- Ở đồ thị bên phải: đỉnh tâm (bậc $4$) nối với $4$ đỉnh góc tạo thành hình vuông (chu trình $4$ đỉnh).\nCả hai đều đẳng cấu với đồ thị bánh xe $W_4$. Vậy chúng đẳng cấu với nhau (chọn A).",
    "source_image": "assets/exam_gallery/highres/De_08/Cau_036.webp",
    "image": "assets/mad101_fe_diagrams/MAD101_DE08_036.webp"
  },
  {
    "id": "MAD101_DE08_037",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 8,
    "chapter_name": "Đề 08: MAD101_SU26_FE_892 (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "Are these two graphs isomorphic? If not, what is the reason?",
    "question_vn": "Hai đồ thị này có đẳng cấu (isomorphic) với nhau không? Nếu không, lý do là gì?",
    "options": {
      "A": "No, they are not isomorphic because they do not have the same number of connected components",
      "B": "No, they are not isomorphic because they do not have the same number of vertices of degree 2",
      "C": "No, they are not isomorphic because they do not have the same number of edges",
      "D": "Yes, they are isomorphic",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "Không, chúng không đẳng cấu vì không có cùng số thành phần liên thông",
      "B": "Không, chúng không đẳng cấu vì không có cùng số đỉnh bậc 2",
      "C": "Không, chúng không đẳng cấu vì không có cùng số cạnh",
      "D": "Có, chúng đẳng cấu với nhau",
      "E": "Không có đáp án nào ở trên đúng"
    },
    "correct": "A",
    "note": "Cả hai đồ thị đều có $8$ đỉnh, $8$ cạnh và mọi đỉnh đều có bậc $2$. Tuy nhiên:\n- Đồ thị bên trái gồm $2$ chu trình độ dài $4$ rời nhau ($C_4 \\cup C_4$), tức có **$2$ thành phần liên thông** (connected components).\n- Đồ thị bên phải tạo thành $1$ chu trình duy nhất đi qua tất cả $8$ đỉnh ($C_8$), tức chỉ có **$1$ thành phần liên thông**.\nDo số thành phần liên thông khác nhau nên hai đồ thị không đẳng cấu (chọn A).",
    "source_image": "assets/exam_gallery/highres/De_08/Cau_037.webp",
    "image": "assets/mad101_fe_diagrams/MAD101_DE08_037.webp"
  },
  {
    "id": "MAD101_DE08_038",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 8,
    "chapter_name": "Đề 08: MAD101_SU26_FE_892 (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "Find the TOTAL number of cut-edges in the two graphs.",
    "question_vn": "Tìm TỔNG số cạnh cắt / cầu (cut-edges) trong hai đồ thị.",
    "options": {
      "A": "0",
      "B": "1",
      "C": "2",
      "D": "3",
      "E": "4",
      "F": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "0",
      "B": "1",
      "C": "2",
      "D": "3",
      "E": "4",
      "F": "Không có đáp án nào ở trên đúng"
    },
    "correct": "A",
    "note": "Một cạnh là cạnh cắt (cut-edge / bridge) khi và chỉ khi nó không nằm trên bất kỳ chu trình đơn nào (xóa nó làm tăng số thành phần liên thông).\n- Trong đồ thị $X$ (ngôi sao 5 cánh): toàn bộ $5$ cạnh tạo thành một chu trình $C_5$, nên không có cạnh cắt nào ($0$ cạnh cắt).\n- Trong đồ thị $Y$: đồ thị gồm hai tam giác ($C_3$) chung nhau đỉnh ở giữa. Mọi cạnh đều thuộc một chu trình độ dài $3$, nên việc xóa bất kỳ cạnh nào cũng không làm đồ thị mất liên thông ($0$ cạnh cắt; lưu ý đỉnh ở giữa là *đỉnh cắt*, không phải *cạnh cắt*).\nVậy tổng số cạnh cắt là $0 + 0 = 0$ (chọn A).",
    "source_image": "assets/exam_gallery/highres/De_08/Cau_038.webp",
    "image": "assets/mad101_fe_diagrams/MAD101_DE08_038.webp"
  },
  {
    "id": "MAD101_DE08_039",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 8,
    "chapter_name": "Đề 08: MAD101_SU26_FE_892 (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "How many paths of length 3 between two different vertices in the graph $K_4$?",
    "question_vn": "Có bao nhiêu đường đi (paths) độ dài 3 giữa hai đỉnh khác nhau trong đồ thị $K_4$?",
    "options": {
      "A": "5",
      "B": "9",
      "C": "3",
      "D": "7",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "5",
      "B": "9",
      "C": "3",
      "D": "7",
      "E": "Không có đáp án nào ở trên đúng"
    },
    "correct": "D",
    "note": "Trong giáo trình MAD101 (Rosen), số đường đi (paths/walks) độ dài $r$ giữa hai đỉnh $i$ và $j$ bằng phần tử ở hàng $i$, cột $j$ của lũy thừa ma trận kề $A^r$.\nVới đồ thị đầy đủ $K_4$, ma trận kề là $A = J - I$ (với $J$ là ma trận toàn $1$ kích thước $4\\times 4$, $J^2 = 4J, J^3 = 16J$):\n$$A^3 = (J - I)^3 = J^3 - 3J^2 + 3J - I = 16J - 12J + 3J - I = 7J - I.$$\nDo đó với mọi cặp đỉnh phân biệt $u \\ne v$, phần tử $(A^3)_{u,v} = 7$.\n(Đếm trực tiếp đường đi $u \\to w_1 \\to w_2 \\to v$ với tập đỉnh $\\{u, v, x, y\\}$: nếu $w_1 = v$ có $3$ lựa chọn $w_2 \\in \\{u,x,y\\}$; nếu $w_1 = x$ có $2$ lựa chọn $w_2 \\in \\{u,y\\}$; nếu $w_1 = y$ có $2$ lựa chọn $w_2 \\in \\{u,x\\}$. Tổng cộng $3 + 2 + 2 = 7$.) Chọn D.",
    "source_image": "assets/exam_gallery/highres/De_08/Cau_039.webp"
  },
  {
    "id": "MAD101_DE08_040",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 8,
    "chapter_name": "Đề 08: MAD101_SU26_FE_892 (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "Which graphs have Euler paths?\n\n(i) $K_{1,2}$    (ii) $K_2$    (iii) $K_{2,5}$    (iv) $Q_3$",
    "question_vn": "Những đồ thị nào có đường đi Euler (Euler paths)?\n\n(i) $K_{1,2}$    (ii) $K_2$    (iii) $K_{2,5}$    (iv) $Q_3$",
    "options": {
      "A": "(i), (ii) and (iii)",
      "B": "Only (iii)",
      "C": "Only (iv)",
      "D": "(i) and (iv)"
    },
    "options_vn": {
      "A": "(i), (ii) và (iii)",
      "B": "Chỉ (iii)",
      "C": "Chỉ (iv)",
      "D": "(i) và (iv)"
    },
    "correct": "A",
    "note": "Một đồ thị vô hướng liên thông có đường đi Euler (Euler path) khi và chỉ khi nó có $0$ hoặc $2$ đỉnh bậc lẻ:\n- (i) $K_{1,2}$ (đường $P_3$): bậc các đỉnh là $2, 1, 1$ $\\Rightarrow$ có $2$ đỉnh bậc lẻ $\\Rightarrow$ Có đường đi Euler.\n- (ii) $K_2$: hai đỉnh bậc $1$ $\\Rightarrow$ có $2$ đỉnh bậc lẻ $\\Rightarrow$ Có đường đi Euler.\n- (iii) $K_{2,5}$: có $2$ đỉnh bậc $5$ (lẻ) và $5$ đỉnh bậc $2$ (chẵn) $\\Rightarrow$ có $2$ đỉnh bậc lẻ $\\Rightarrow$ Có đường đi Euler.\n- (iv) $Q_3$: có $8$ đỉnh đều bậc $3$ (lẻ) $\\Rightarrow$ có $8$ đỉnh bậc lẻ $\\Rightarrow$ Không có đường đi Euler.\nVậy các đồ thị (i), (ii) và (iii) có đường đi Euler (chọn A).",
    "source_image": "assets/exam_gallery/highres/De_08/Cau_040.webp"
  },
  {
    "id": "MAD101_DE08_041",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 8,
    "chapter_name": "Đề 08: MAD101_SU26_FE_892 (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "What is the length of a Hamilton circuit in the graph $Q_3$?",
    "question_vn": "Độ dài của một chu trình Hamilton (Hamilton circuit) trong đồ thị $Q_3$ là bao nhiêu?",
    "options": {
      "A": "8",
      "B": "7",
      "C": "12",
      "D": "3"
    },
    "options_vn": {
      "A": "8",
      "B": "7",
      "C": "12",
      "D": "3"
    },
    "correct": "A",
    "note": "Một chu trình Hamilton đi qua mỗi đỉnh của đồ thị đúng một lần rồi quay về đỉnh xuất phát, nên độ dài (số cạnh) của nó luôn bằng số đỉnh $|V|$ của đồ thị.\nĐồ thị lập phương $Q_3$ có $2^3 = 8$ đỉnh (và có chu trình Hamilton, ví dụ mã Gray $000 \\to 001 \\to 011 \\to 010 \\to 110 \\to 111 \\to 101 \\to 100 \\to 000$). Vậy độ dài là $8$ (chọn A).",
    "source_image": "assets/exam_gallery/highres/De_08/Cau_041.webp"
  },
  {
    "id": "MAD101_DE08_042",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 8,
    "chapter_name": "Đề 08: MAD101_SU26_FE_892 (50 câu)",
    "topic": "Graphs / Shortest Path (Dijkstra)",
    "question": "What is the shortest distance between A and G?",
    "question_vn": "Khoảng cách ngắn nhất giữa hai đỉnh A và G là bao nhiêu?",
    "options": {
      "A": "18",
      "B": "19",
      "C": "20",
      "D": "21"
    },
    "options_vn": {
      "A": "18",
      "B": "19",
      "C": "20",
      "D": "21"
    },
    "correct": "B",
    "note": "Áp dụng thuật toán Dijkstra từ đỉnh $A$ đến $G$ (lưu ý $E$ là đỉnh giao của $BF$ và $CD$ với trọng số $BE=5, EF=3, CE=6, ED=4$):\n1. Từ $A$: $d(B) = 4,\\; d(C) = 8$.\n2. Chọn $B$ ($d=4$): $d(E) = 4 + 5 = 9,\\; d(D) = 4 + 9 = 13,\\; d(C) = \\min(8, 10) = 8$.\n3. Chọn $C$ ($d=8$): $d(F) = 8 + 5 = 13,\\; d(E) = \\min(9, 14) = 9$.\n4. Chọn $E$ ($d=9$): $d(F) = \\min(13, 9 + 3) = 12,\\; d(D) = \\min(13, 9 + 4) = 13$.\n5. Chọn $F$ ($d=12$): $d(G) = 12 + 7 = 19$.\n6. Chọn $D$ ($d=13$): $d(G) = \\min(19, 13 + 8) = 19$.\nĐường đi ngắn nhất là $A \\to B \\to E \\to F \\to G$ với tổng độ dài $4 + 5 + 3 + 7 = 19$ (chọn B).",
    "source_image": "assets/exam_gallery/highres/De_08/Cau_042.webp",
    "image": "assets/mad101_fe_diagrams/MAD101_DE08_042.webp"
  },
  {
    "id": "MAD101_DE08_043",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 8,
    "chapter_name": "Đề 08: MAD101_SU26_FE_892 (50 câu)",
    "topic": "Trees / MST (Prim, Kruskal) & Traversals",
    "question": "What is the maximum height of a full binary tree with 101 vertices?",
    "question_vn": "Chiều cao lớn nhất có thể của một cây nhị phân đầy đủ (full binary tree) có 101 đỉnh là bao nhiêu?",
    "options": {
      "A": "50",
      "B": "100",
      "C": "6",
      "D": "101",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "50",
      "B": "100",
      "C": "6",
      "D": "101",
      "E": "Không có đáp án nào ở trên đúng"
    },
    "correct": "A",
    "note": "Trong cây nhị phân đầy đủ (mỗi đỉnh trong có đúng $2$ con) với $n = 101$ đỉnh:\n- Số đỉnh trong là $i = \\frac{n - 1}{2} = \\frac{101 - 1}{2} = 50$ (và số lá là $l = i + 1 = 51$).\n- Để tối đa hóa chiều cao $h$, tại mỗi mức từ $0$ đến $h-1$ ta chỉ đặt đúng $1$ đỉnh trong (nhánh còn lại là $1$ lá), và ở mức $h$ đặt $2$ lá. Khi đó $h = i = 50$.\nVậy chiều cao lớn nhất là $50$ (chọn A).",
    "source_image": "assets/exam_gallery/highres/De_08/Cau_043.webp"
  },
  {
    "id": "MAD101_DE08_044",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 8,
    "chapter_name": "Đề 08: MAD101_SU26_FE_892 (50 câu)",
    "topic": "Trees / MST (Prim, Kruskal) & Traversals",
    "question": "How many non-isomorphic trees of 4 vertices?",
    "question_vn": "Có bao nhiêu cây không đẳng cấu (non-isomorphic trees) gồm 4 đỉnh?",
    "options": {
      "A": "4",
      "B": "None of the other choices is correct",
      "C": "3",
      "D": "2",
      "E": "1"
    },
    "options_vn": {
      "A": "4",
      "B": "Không có đáp án nào ở trên đúng",
      "C": "3",
      "D": "2",
      "E": "1"
    },
    "correct": "D",
    "note": "Một cây có $4$ đỉnh sẽ có $3$ cạnh nên tổng bậc các đỉnh là $6$, với bậc mỗi đỉnh $\\ge 1$. Chỉ có $2$ dãy bậc khả dĩ:\n1. $(2, 2, 1, 1)$: cây dạng đường thẳng $P_4$.\n2. $(3, 1, 1, 1)$: cây hình sao $K_{1,3}$.\nVậy có đúng $2$ cây không đẳng cấu với $4$ đỉnh (chọn D).",
    "source_image": "assets/exam_gallery/highres/De_08/Cau_044.webp"
  },
  {
    "id": "MAD101_DE08_045",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 8,
    "chapter_name": "Đề 08: MAD101_SU26_FE_892 (50 câu)",
    "topic": "Trees / Huffman & Prefix Codes",
    "question": "Find the length of the bit string obtained by using Huffman coding to encode the message \"AILILI\".",
    "question_vn": "Tìm độ dài của chuỗi bit thu được khi dùng mã hóa Huffman (Huffman coding) để mã hóa thông điệp \"AILILI\".",
    "options": {
      "A": "6",
      "B": "12",
      "C": "9",
      "D": "None of the other choices is correct",
      "E": "15"
    },
    "options_vn": {
      "A": "6",
      "B": "12",
      "C": "9",
      "D": "Không có đáp án nào ở trên đúng",
      "E": "15"
    },
    "correct": "C",
    "note": "Tần suất xuất hiện các ký tự trong thông điệp \"AILILI\":\n- `A`: $1$\n- `L`: $2$\n- `I`: $3$\nXây dựng cây Huffman:\n1. Gộp hai ký tự có tần suất nhỏ nhất là `A` ($1$) và `L` ($2$) thành nút `(AL)` có tần suất $3$.\n2. Gộp `(AL)` ($3$) và `I` ($3$) thành nút gốc ($6$).\nĐộ dài mã của từng ký tự: `I` dài $1$ bit, `A` dài $2$ bit, `L` dài $2$ bit.\nTổng độ dài chuỗi bit mã hóa là: $3 \\times 1 + 1 \\times 2 + 2 \\times 2 = 3 + 2 + 4 = 9$ bit (chọn C).",
    "source_image": "assets/exam_gallery/highres/De_08/Cau_045.webp"
  },
  {
    "id": "MAD101_DE08_046",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 8,
    "chapter_name": "Đề 08: MAD101_SU26_FE_892 (50 câu)",
    "topic": "Trees / MST (Prim, Kruskal) & Traversals",
    "question": "What is the height of the binary search tree of the following list?\n$\\{4, 11, 1, 5, 7, 9, 0, 2, 8, 13\\}$",
    "question_vn": "Chiều cao của cây tìm kiếm nhị phân (binary search tree) được tạo từ danh sách sau là bao nhiêu?\n$\\{4, 11, 1, 5, 7, 9, 0, 2, 8, 13\\}$",
    "options": {
      "A": "2",
      "B": "3",
      "C": "4",
      "D": "5",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "2",
      "B": "3",
      "C": "4",
      "D": "5",
      "E": "Không có đáp án nào ở trên đúng"
    },
    "correct": "D",
    "note": "Chèn lần lượt các phần tử vào cây tìm kiếm nhị phân (BST):\n- `4`: gốc (mức $0$)\n- `11`: con phải của `4` (mức $1$)\n- `1`: con trái của `4` (mức $1$)\n- `5`: con trái của `11` (mức $2$)\n- `7`: con phải của `5` (mức $3$)\n- `9`: con phải của `7` (mức $4$)\n- `0`, `2`: lần lượt là con trái, phải của `1` (mức $2$)\n- `8`: con trái của `9` (mức $5$)\n- `13`: con phải của `11` (mức $2$)\nĐường đi dài nhất từ gốc là $4 \\to 11 \\to 5 \\to 7 \\to 9 \\to 8$ gồm $5$ cạnh, nên chiều cao của cây là $5$ (chọn D).",
    "source_image": "assets/exam_gallery/highres/De_08/Cau_046.webp"
  },
  {
    "id": "MAD101_DE08_047",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 8,
    "chapter_name": "Đề 08: MAD101_SU26_FE_892 (50 câu)",
    "topic": "Trees / MST (Prim, Kruskal) & Traversals",
    "question": "Compute the value of the postfix notation\n$5\\; 6\\; 7\\; -\\; *$",
    "question_vn": "Tính giá trị của biểu thức ký pháp hậu tố (postfix notation)\n$5\\; 6\\; 7\\; -\\; *$",
    "options": {
      "A": "5",
      "B": "-5",
      "C": "37",
      "D": "None of the other choices is correct",
      "E": "-37"
    },
    "options_vn": {
      "A": "5",
      "B": "-5",
      "C": "37",
      "D": "Không có đáp án nào ở trên đúng",
      "E": "-37"
    },
    "correct": "B",
    "note": "Tính biểu thức hậu tố $5\\; 6\\; 7\\; -\\; *$ bằng ngăn xếp (stack):\n- Đẩy $5, 6, 7$ vào stack: $[5, 6, 7]$.\n- Gặp toán tử `-`: lấy $6 - 7 = -1$, stack còn $[5, -1]$.\n- Gặp toán tử `*`: lấy $5 \\times (-1) = -5$.\nVậy giá trị của biểu thức là $-5$ (chọn B).",
    "source_image": "assets/exam_gallery/highres/De_08/Cau_047.webp"
  },
  {
    "id": "MAD101_DE08_048",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 8,
    "chapter_name": "Đề 08: MAD101_SU26_FE_892 (50 câu)",
    "topic": "Trees / MST (Prim, Kruskal) & Traversals",
    "question": "Find the prefix notation for the expression\n$a / b + (c - d) * e$",
    "question_vn": "Tìm ký pháp tiền tố (prefix notation) cho biểu thức\n$a / b + (c - d) * e$",
    "options": {
      "A": "/ a b + c d - e *",
      "B": "None of the other choices is correct",
      "C": "+ / a b * - c d e",
      "D": "a b / c d - e * +"
    },
    "options_vn": {
      "A": "/ a b + c d - e *",
      "B": "Không có đáp án nào ở trên đúng",
      "C": "+ / a b * - c d e",
      "D": "a b / c d - e * +"
    },
    "correct": "C",
    "note": "Xác định thứ tự thực hiện phép toán: $(a / b) + ((c - d) * e)$.\nChuyển từng biểu thức con sang dạng tiền tố (toán tử đặt trước hai toán hạng):\n- $a / b \\to /\\; a\\; b$\n- $c - d \\to -\\; c\\; d$\n- $(c - d) * e \\to *\\; -\\; c\\; d\\; e$\n- Tổng hai vế: $+\\; /\\; a\\; b\\; *\\; -\\; c\\; d\\; e$.\nVậy đáp án đúng là `+ / a b * - c d e` (chọn C).",
    "source_image": "assets/exam_gallery/highres/De_08/Cau_048.webp"
  },
  {
    "id": "MAD101_DE08_049",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 8,
    "chapter_name": "Đề 08: MAD101_SU26_FE_892 (50 câu)",
    "topic": "Trees / MST (Prim, Kruskal) & Traversals",
    "question": "What is the height of the spanning tree obtained from the complete bipartite graph $K_{4,3}$ by **depth-first search**, starting at a vertex of degree 4?",
    "question_vn": "Chiều cao của cây khung (spanning tree) thu được từ đồ thị hai phía đầy đủ $K_{4,3}$ bằng thuật toán **tìm kiếm theo chiều sâu (depth-first search)**, bắt đầu từ một đỉnh có bậc 4 là bao nhiêu?",
    "options": {
      "A": "4",
      "B": "3",
      "C": "1",
      "D": "5",
      "E": "None of the other choices",
      "F": "2"
    },
    "options_vn": {
      "A": "4",
      "B": "3",
      "C": "1",
      "D": "5",
      "E": "Không có lựa chọn nào khác",
      "F": "2"
    },
    "correct": "D",
    "note": "Trong $K_{4,3}$, tập đỉnh chia thành hai phía $U = \\{u_1, u_2, u_3, u_4\\}$ (mỗi đỉnh bậc $3$) và $V = \\{v_1, v_2, v_3\\}$ (mỗi đỉnh bậc $4$).\nBắt đầu DFS từ một đỉnh bậc $4$, giả sử $v_1 \\in V$ (mức $0$), đường đi phải luân phiên giữa $V$ và $U$:\n- $v_1$ (mức $0$) $\\to u_1$ (mức $1$) $\\to v_2$ (mức $2$) $\\to u_2$ (mức $3$) $\\to v_3$ (mức $4$) $\\to u_3$ (mức $5$).\n- Tại $u_3$, tất cả các đỉnh kề ($v_1, v_2, v_3$) đều đã được thăm nên quay lui về $v_3$, rồi từ $v_3$ đi tiếp tới $u_4$ (mức $5$).\nVậy cây khung DFS luôn có chiều cao là $5$ (chọn D).",
    "source_image": "assets/exam_gallery/highres/De_08/Cau_049.webp"
  },
  {
    "id": "MAD101_DE08_050",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 8,
    "chapter_name": "Đề 08: MAD101_SU26_FE_892 (50 câu)",
    "topic": "Trees / MST (Prim, Kruskal) & Traversals",
    "question": "What is the total weight of a minimal spanning tree of the graph?",
    "question_vn": "Tổng trọng số của một cây khung nhỏ nhất (minimal spanning tree) của đồ thị là bao nhiêu?",
    "options": {
      "A": "14",
      "B": "13",
      "C": "15",
      "D": "12",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "14",
      "B": "13",
      "C": "15",
      "D": "12",
      "E": "Không có đáp án nào ở trên đúng"
    },
    "correct": "D",
    "note": "Đồ thị có $6$ đỉnh $A, B, C, D, E, Z$ nên cây khung nhỏ nhất (MST) gồm $5$ cạnh. Áp dụng thuật toán Kruskal chọn các cạnh theo trọng số tăng dần (không tạo chu trình):\n1. $(A, B)$ trọng số $2$\n2. $(B, C)$ trọng số $2$\n3. $(D, Z)$ trọng số $2$\n4. $(B, D)$ trọng số $3$\n5. $(B, E)$ trọng số $3$ (đã liên thông đủ $6$ đỉnh)\nTổng trọng số của MST là $2 + 2 + 2 + 3 + 3 = 12$ (chọn D).",
    "source_image": "assets/exam_gallery/highres/De_08/Cau_050.webp",
    "image": "assets/mad101_fe_diagrams/MAD101_DE08_050.webp"
  },
  {
    "id": "MAD101_DE09_001",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 9,
    "chapter_name": "Đề 09: MAD101_SU26_B5_FE_RE (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "How many cut-edges in this graph?",
    "question_vn": "Có bao nhiêu cạnh cầu (cut-edge / bridge) trong đồ thị này?",
    "options": {
      "A": "None of the other choices is correct",
      "B": "1",
      "C": "5",
      "D": "4",
      "E": "0"
    },
    "options_vn": {
      "A": "Không có lựa chọn nào khác đúng",
      "B": "1",
      "C": "5",
      "D": "4",
      "E": "0"
    },
    "correct": "C",
    "note": "Một cạnh là cạnh cầu (cut-edge/bridge) nếu việc xóa cạnh đó làm tăng số thành phần liên thông của đồ thị, tương đương với việc cạnh đó không nằm trong bất kỳ chu trình đơn nào.\n- Ở phần bên phải giữa đồ thị có một chu trình $C_3$ (tam giác gồm đỉnh giữa, đỉnh dưới cùng và đỉnh trên bên phải), nên 3 cạnh của tam giác này không phải cạnh cầu.\n- Nhánh bên trái nối từ đỉnh giữa gồm 3 cạnh nối thành đường đi đến đỉnh treo trên cùng bên trái: cả 3 cạnh này đều không thuộc chu trình nào nên đều là cạnh cầu.\n- Nhánh bên phải nối từ đỉnh trên bên phải gồm 2 cạnh nối thành đường đi đến đỉnh treo ngoài cùng bên phải: cả 2 cạnh này đều là cạnh cầu.\nTổng số cạnh cầu là $3 + 2 = 5$. Chọn C.",
    "source_image": "assets/exam_gallery/highres/De_09/Cau_001.webp",
    "image": "assets/mad101_fe_diagrams/MAD101_DE09_001.webp"
  },
  {
    "id": "MAD101_DE09_002",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 9,
    "chapter_name": "Đề 09: MAD101_SU26_B5_FE_RE (50 câu)",
    "topic": "Graphs / Shortest Path (Dijkstra)",
    "question": "What is the next vertex chosen after choosing O, A, B, C when using Dijkstra's algorithm to find the shortest path from O to T?",
    "question_vn": "Đỉnh tiếp theo được chọn sau khi đã chọn các đỉnh O, A, B, C khi sử dụng thuật toán Dijkstra (Dijkstra's algorithm) để tìm đường đi ngắn nhất từ O đến T là đỉnh nào?",
    "options": {
      "A": "The vertex E",
      "B": "The vertex T",
      "C": "The vertex F",
      "D": "The vertex D"
    },
    "options_vn": {
      "A": "Đỉnh E",
      "B": "Đỉnh T",
      "C": "Đỉnh F",
      "D": "Đỉnh D"
    },
    "correct": "A",
    "note": "Chạy thuật toán Dijkstra từ đỉnh $O$:\n1. Khởi tạo: $d(O)=0$, các đỉnh khác bằng $\\infty$. Chọn $O$: cập nhật $d(A)=2, d(B)=5, d(C)=4$.\n2. Chọn $A$ ($d(A)=2$): cập nhật $d(B)=\\min(5, 2+2)=4$, $d(D)=2+7=9$, $d(F)=2+12=14$.\n3. Chọn $B$ ($d(B)=4$): cập nhật $d(C)=\\min(4, 4+1)=4$, $d(D)=\\min(9, 4+4)=8$, $d(E)=4+3=7$.\n4. Chọn $C$ ($d(C)=4$): xét cạnh $CE$ có $4+4=8 > 7$, nên $d(E)$ giữ nguyên là $7$.\nHiện tại các đỉnh chưa được chọn có nhãn khoảng cách là: $d(E)=7$, $d(D)=8$, $d(F)=14$, $d(T)=\\infty$.\nĐỉnh có nhãn nhỏ nhất tiếp theo được chọn là $E$ (với khoảng cách $7$). Chọn A.",
    "source_image": "assets/exam_gallery/highres/De_09/Cau_002.webp",
    "image": "assets/mad101_fe_diagrams/MAD101_DE09_002.webp"
  },
  {
    "id": "MAD101_DE09_003",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 9,
    "chapter_name": "Đề 09: MAD101_SU26_B5_FE_RE (50 câu)",
    "topic": "Trees / MST (Prim, Kruskal) & Traversals",
    "question": "Find the value of the postfix expression\n$$3\\; 2\\; \\uparrow\\; 6\\; +\\; 5\\; 4\\; -\\; -\\; 3\\; 2\\; 1\\; +\\; +\\; -$$",
    "question_vn": "Tìm giá trị của biểu thức hậu tố (postfix expression):\n$$3\\; 2\\; \\uparrow\\; 6\\; +\\; 5\\; 4\\; -\\; -\\; 3\\; 2\\; 1\\; +\\; +\\; -$$",
    "options": {
      "A": "12",
      "B": "8",
      "C": "7",
      "D": "23",
      "E": "16"
    },
    "options_vn": {
      "A": "12",
      "B": "8",
      "C": "7",
      "D": "23",
      "E": "16"
    },
    "correct": "B",
    "note": "Tính giá trị biểu thức hậu tố từ trái sang phải bằng ngăn xếp (stack):\n- $3, 2, \\uparrow \\Rightarrow 3^2 = 9$. Ngăn xếp: $[9]$.\n- $6, + \\Rightarrow 9 + 6 = 15$. Ngăn xếp: $[15]$.\n- $5, 4, - \\Rightarrow 5 - 4 = 1$. Ngăn xếp: $[15, 1]$.\n- $- \\Rightarrow 15 - 1 = 14$. Ngăn xếp: $[14]$.\n- $3, 2, 1, + \\Rightarrow 2 + 1 = 3$. Ngăn xếp: $[14, 3, 3]$.\n- $+ \\Rightarrow 3 + 3 = 6$. Ngăn xếp: $[14, 6]$.\n- $- \\Rightarrow 14 - 6 = 8$.\nVậy giá trị của biểu thức là $8$. Chọn B.",
    "source_image": "assets/exam_gallery/highres/De_09/Cau_003.webp"
  },
  {
    "id": "MAD101_DE09_004",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 9,
    "chapter_name": "Đề 09: MAD101_SU26_B5_FE_RE (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Let $p, q$ be the propositions\n$p =$ \"She is out of work\"\n$q =$ \"She spends less on clothes\"\n\nTranslate the sentence into logical expression\n*\"Although she is out of work, she doesn't spend less on clothes.\"*\n\n(i) $p \\rightarrow \\neg q$\n(ii) $p \\land \\neg q$\n(iii) $p \\lor \\neg q$\n(iv) $p \\leftrightarrow \\neg q$\n(v) $\\neg q \\rightarrow p$",
    "question_vn": "Cho $p, q$ là các mệnh đề (propositions):\n$p =$ \"Cô ấy bị mất việc\"\n$q =$ \"Cô ấy chi tiêu ít hơn cho quần áo\"\n\nHãy dịch câu sau sang biểu thức logic:\n*\"Mặc dù cô ấy bị mất việc, cô ấy không chi tiêu ít hơn cho quần áo.\"*\n\n(i) $p \\rightarrow \\neg q$\n(ii) $p \\land \\neg q$\n(iii) $p \\lor \\neg q$\n(iv) $p \\leftrightarrow \\neg q$\n(v) $\\neg q \\rightarrow p$",
    "options": {
      "A": "(iv)",
      "B": "(ii)",
      "C": "(v)",
      "D": "(iii)",
      "E": "(i)"
    },
    "options_vn": {
      "A": "(iv)",
      "B": "(ii)",
      "C": "(v)",
      "D": "(iii)",
      "E": "(i)"
    },
    "correct": "B",
    "note": "Trong logic mệnh đề, từ nối \"Although A, B\" (Mặc dù A, nhưng B) biểu thị cả hai mệnh đề A và B đều đồng thời xảy ra, tức là phép hội (conjunction) $A \\land B$.\n- \"She is out of work\" là $p$.\n- \"she doesn't spend less on clothes\" là $\\neg q$.\nDo đó biểu thức logic đúng là $p \\land \\neg q$, tương ứng với (ii). Chọn B.",
    "source_image": "assets/exam_gallery/highres/De_09/Cau_004.webp"
  },
  {
    "id": "MAD101_DE09_005",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 9,
    "chapter_name": "Đề 09: MAD101_SU26_B5_FE_RE (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Suppose that the domain of the propositional function $P(x)$ consists of $-1, 0, 1, 2$. Which of the following statements is equivalent to \"$\\forall x P(x)$\"?\n\n(i) $P(-1) \\lor P(0) \\lor P(1) \\lor P(2)$\n(ii) $\\neg P(-1) \\lor P(0) \\lor P(1) \\lor P(2)$\n(iii) $\\neg P(-1) \\land P(0) \\lor P(1) \\lor P(2)$\n(iv) $P(-1) \\land P(0) \\land P(1) \\land P(2)$",
    "question_vn": "Giả sử miền giá trị (domain) của hàm mệnh đề (propositional function) $P(x)$ gồm các phần tử $-1, 0, 1, 2$. Phát biểu nào sau đây tương đương với \"$\\forall x P(x)$\"?\n\n(i) $P(-1) \\lor P(0) \\lor P(1) \\lor P(2)$\n(ii) $\\neg P(-1) \\lor P(0) \\lor P(1) \\lor P(2)$\n(iii) $\\neg P(-1) \\land P(0) \\lor P(1) \\lor P(2)$\n(iv) $P(-1) \\land P(0) \\land P(1) \\land P(2)$",
    "options": {
      "A": "(iv)",
      "B": "None of the other choice is correct",
      "C": "(i)",
      "D": "(iii)",
      "E": "(ii)"
    },
    "options_vn": {
      "A": "(iv)",
      "B": "Không có lựa chọn nào khác đúng",
      "C": "(i)",
      "D": "(iii)",
      "E": "(ii)"
    },
    "correct": "A",
    "note": "Với miền hữu hạn $D = \\{-1, 0, 1, 2\\}$, lượng từ phổ dụng (universal quantifier) $\\forall x P(x)$ có nghĩa là $P(x)$ đúng với mọi $x \\in D$, tương đương với phép hội của tất cả các trường hợp:\n$$P(-1) \\land P(0) \\land P(1) \\land P(2)$$\nĐây chính là phát biểu (iv). Chọn A.",
    "source_image": "assets/exam_gallery/highres/De_09/Cau_005.webp"
  },
  {
    "id": "MAD101_DE09_006",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 9,
    "chapter_name": "Đề 09: MAD101_SU26_B5_FE_RE (50 câu)",
    "topic": "Sets, Functions & Sequences / Matrices",
    "question": "Given $X = \\{\\emptyset, \\{\\emptyset\\}, \\{1, 2, 3\\}\\}$, $Y = \\{b, \\{z, z\\}, b\\}$.\nHow many one-to-one functions are there from $X$ to $Y$?",
    "question_vn": "Cho $X = \\{\\emptyset, \\{\\emptyset\\}, \\{1, 2, 3\\}\\}$ và $Y = \\{b, \\{z, z\\}, b\\}$.\nCó bao nhiêu hàm đơn ánh (one-to-one function) từ $X$ đến $Y$?",
    "options": {
      "A": "3",
      "B": "2",
      "C": "1",
      "D": "None of the other choices is correct",
      "E": "6"
    },
    "options_vn": {
      "A": "3",
      "B": "2",
      "C": "1",
      "D": "Không có lựa chọn nào khác đúng",
      "E": "6"
    },
    "correct": "D",
    "note": "Đếm số phần tử phân biệt của hai tập hợp:\n- Tập $X$ gồm 3 phần tử khác nhau: $\\emptyset$, $\\{\\emptyset\\}$, và $\\{1, 2, 3\\}$, nên $|X| = 3$.\n- Tập $Y = \\{b, \\{z, z\\}, b\\} = \\{b, \\{z\\}\\}$ (do trong tập hợp không tính phần tử lặp), nên $|Y| = 2$.\nĐể tồn tại hàm đơn ánh (one-to-one) từ $X$ vào $Y$ thì bắt buộc phải có $|X| \\le |Y|$. Vì $|X| = 3 > 2 = |Y|$, theo nguyên lý chuồng bồ câu (Pigeonhole Principle), không có hàm đơn ánh nào (số lượng là $0$).\nVì $0$ không nằm trong các phương án A, B, C, E nên chọn D.",
    "source_image": "assets/exam_gallery/highres/De_09/Cau_006.webp"
  },
  {
    "id": "MAD101_DE09_007",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 9,
    "chapter_name": "Đề 09: MAD101_SU26_B5_FE_RE (50 câu)",
    "topic": "Algorithms & Complexity",
    "question": "Given the algorithm\n```text\nprocedure la (a_1, a_2, ..., a_n : integers)\nm := a_1\nt := 1\nfor i := 2 to n\n  if (a_i >= m) then\n    m := a_i\n    t := i\n```\nIf the input is the list $[1, 2, 3, 6, 7, 8, 3, 4, 8, 6]$, what is the value of $t$ when the algorithm terminates?",
    "question_vn": "Cho thuật toán:\n```text\nprocedure la (a_1, a_2, ..., a_n : integers)\nm := a_1\nt := 1\nfor i := 2 to n\n  if (a_i >= m) then\n    m := a_i\n    t := i\n```\nNếu đầu vào là danh sách $[1, 2, 3, 6, 7, 8, 3, 4, 8, 6]$, giá trị của $t$ khi thuật toán kết thúc là bao nhiêu?",
    "options": {
      "A": "None of the other choices is correct",
      "B": "6",
      "C": "9",
      "D": "7",
      "E": "8"
    },
    "options_vn": {
      "A": "Không có lựa chọn nào khác đúng",
      "B": "6",
      "C": "9",
      "D": "7",
      "E": "8"
    },
    "correct": "C",
    "note": "Thuật toán tìm chỉ số (1-based) của phần tử lớn nhất **cuối cùng** vì điều kiện cập nhật là $a_i \\ge m$.\nDanh sách có $10$ phần tử: $a_1=1, a_2=2, a_3=3, a_4=6, a_5=7, a_6=8, a_7=3, a_8=4, a_9=8, a_{10}=6$.\n- Khởi tạo: $m = 1, t = 1$.\n- $i = 2..6$: $m$ tăng dần đến $8$, $t$ cập nhật thành $6$.\n- $i = 7, 8$: $a_7=3 < 8, a_8=4 < 8$, không đổi.\n- $i = 9$: $a_9 = 8 \\ge 8$ (đúng), nên cập nhật $m = 8, t = 9$.\n- $i = 10$: $a_{10} = 6 < 8$, không đổi.\nKhi kết thúc, $t = 9$. Chọn C.",
    "source_image": "assets/exam_gallery/highres/De_09/Cau_007.webp"
  },
  {
    "id": "MAD101_DE09_008",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 9,
    "chapter_name": "Đề 09: MAD101_SU26_B5_FE_RE (50 câu)",
    "topic": "Number Theory / Modular Arithmetic",
    "question": "How many divisions are needed when using Euclidean algorithm to find the greatest common divisor of $6468$ and $3135$?",
    "question_vn": "Cần bao nhiêu phép chia (divisions) khi sử dụng thuật toán Euclid (Euclidean algorithm) để tìm ước chung lớn nhất (greatest common divisor) của $6468$ và $3135$?",
    "options": {
      "A": "4",
      "B": "5",
      "C": "6",
      "D": "7"
    },
    "options_vn": {
      "A": "4",
      "B": "5",
      "C": "6",
      "D": "7"
    },
    "correct": "A",
    "note": "Áp dụng thuật toán Euclid cho cặp $(6468, 3135)$:\n1. Phép chia 1: $6468 = 3135 \\times 2 + 198$\n2. Phép chia 2: $3135 = 198 \\times 15 + 165$\n3. Phép chia 3: $198 = 165 \\times 1 + 33$\n4. Phép chia 4: $165 = 33 \\times 5 + 0$\nKhi số dư bằng $0$, thuật toán dừng và trả về $\\gcd(6468, 3135) = 33$. Tổng cộng cần $4$ phép chia. Chọn A.",
    "source_image": "assets/exam_gallery/highres/De_09/Cau_008.webp"
  },
  {
    "id": "MAD101_DE09_009",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 9,
    "chapter_name": "Đề 09: MAD101_SU26_B5_FE_RE (50 câu)",
    "topic": "Induction & Recursion",
    "question": "Given a recursive algorithm: `procedure ttdq(n); If n=0 then return 1 else return ttdq(n-1)*n;` If input $n = 5$ then what is the output?",
    "question_vn": "Cho một thuật toán đệ quy (recursive algorithm): `procedure ttdq(n); If n=0 then return 1 else return ttdq(n-1)*n;` Nếu đầu vào $n = 5$ thì kết quả đầu ra là bao nhiêu?",
    "options": {
      "A": "160",
      "B": "120",
      "C": "240",
      "D": "60",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "160",
      "B": "120",
      "C": "240",
      "D": "60",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "B",
    "note": "Hàm đệ quy `ttdq(n)` tính giai thừa $n!$ với điều kiện cơ sở `ttdq(0) = 1` và bước đệ quy `ttdq(n) = ttdq(n-1) * n`.\nVới $n = 5$:\n$$\\text{ttdq}(5) = 5! = 5 \\times 4 \\times 3 \\times 2 \\times 1 \\times 1 = 120$$\nChọn B.",
    "source_image": "assets/exam_gallery/highres/De_09/Cau_009.webp"
  },
  {
    "id": "MAD101_DE09_010",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 9,
    "chapter_name": "Đề 09: MAD101_SU26_B5_FE_RE (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "Which graphs have Euler circuits?\n\n(i) $K_4$ &nbsp;&nbsp; (ii) $C_4$ &nbsp;&nbsp; (iii) $C_5$ &nbsp;&nbsp; (iv) $Q_5$",
    "question_vn": "Những đồ thị nào sau đây có chu trình Euler (Euler circuit)?\n\n(i) $K_4$ &nbsp;&nbsp; (ii) $C_4$ &nbsp;&nbsp; (iii) $C_5$ &nbsp;&nbsp; (iv) $Q_5$",
    "options": {
      "A": "(i)",
      "B": "(iv)",
      "C": "(ii) and (iii)",
      "D": "(i) and (ii)"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(iv)",
      "C": "(ii) và (iii)",
      "D": "(i) và (ii)"
    },
    "correct": "C",
    "note": "Một đa đồ thị liên thông có chu trình Euler khi và chỉ khi mọi đỉnh của nó đều có bậc chẵn:\n- (i) $K_4$: mỗi đỉnh có bậc $3$ (lẻ) $\\Rightarrow$ không có chu trình Euler.\n- (ii) $C_4$: mỗi đỉnh có bậc $2$ (chẵn) $\\Rightarrow$ có chu trình Euler.\n- (iii) $C_5$: mỗi đỉnh có bậc $2$ (chẵn) $\\Rightarrow$ có chu trình Euler.\n- (iv) $Q_5$: mỗi đỉnh có bậc $5$ (lẻ) $\\Rightarrow$ không có chu trình Euler.\nVậy các đồ thị có chu trình Euler là (ii) và (iii). Chọn C.",
    "source_image": "assets/exam_gallery/highres/De_09/Cau_010.webp"
  },
  {
    "id": "MAD101_DE09_011",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 9,
    "chapter_name": "Đề 09: MAD101_SU26_B5_FE_RE (50 câu)",
    "topic": "Recurrence Relations",
    "question": "Let $f$ be an increasing function that satisfies the recurrence relation\n$$f(n) = 8f(n/2) + 5n^2$$\nwhenever $n = 2^m$, where $m$ is a positive integer. According to the Master Theorem, what is the big-O estimate for the function $f$?\n\n(i) $O(n)$;\n(ii) $O(n^2)$;\n(iii) $O(n^3)$;\n(iv) $O(n^2 \\log n)$.",
    "question_vn": "Cho $f$ là một hàm tăng thỏa mãn hệ thức truy hồi (recurrence relation):\n$$f(n) = 8f(n/2) + 5n^2$$\nvới mọi $n = 2^m$, trong đó $m$ là số nguyên dương. Theo Định lý Thợ (Master Theorem), đánh giá Big-O cho hàm $f$ là gì?\n\n(i) $O(n)$;\n(ii) $O(n^2)$;\n(iii) $O(n^3)$;\n(iv) $O(n^2 \\log n)$.",
    "options": {
      "A": "(ii)",
      "B": "(iii)",
      "C": "(iv)",
      "D": "(i)"
    },
    "options_vn": {
      "A": "(ii)",
      "B": "(iii)",
      "C": "(iv)",
      "D": "(i)"
    },
    "correct": "B",
    "note": "Áp dụng Định lý Thợ (Master Theorem) dạng $f(n) = a f(n/b) + c n^d$:\nTa có $a = 8$, $b = 2$, $d = 2$.\nSo sánh $a$ và $b^d$: $a = 8 > 2^2 = 4 = b^d$.\nTheo trường hợp $a > b^d$, ta có:\n$$f(n) = O\\left(n^{\\log_b a}\\right) = O\\left(n^{\\log_2 8}\\right) = O(n^3)$$\nTương ứng với (iii). Chọn B.",
    "source_image": "assets/exam_gallery/highres/De_09/Cau_011.webp"
  },
  {
    "id": "MAD101_DE09_012",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 9,
    "chapter_name": "Đề 09: MAD101_SU26_B5_FE_RE (50 câu)",
    "topic": "Proofs & Rules of Inference",
    "question": "Recall some rules of inference:\n\n| Rule | Form |\n| :--- | :--- |\n| Modus ponens | $p \\land (p \\rightarrow q) \\rightarrow q$ |\n| Modus tollens | $\\neg q \\land (p \\rightarrow q) \\rightarrow \\neg p$ |\n| Hypothetical syllogism | $(p \\rightarrow q) \\land (q \\rightarrow r) \\rightarrow (p \\rightarrow r)$ |\n| Disjunctive syllogism | $[(p \\lor q) \\land \\neg p] \\rightarrow q$ |\n\nDetermine the rule used in the argument:\n*\"If I wake up early I will review the last lecture. If I review the last lecture I will have a good score on the test. I scored good on the test today. That means I woke up early.\"*",
    "question_vn": "Nhắc lại một số quy tắc suy diễn (rules of inference):\n\n| Quy tắc | Dạng |\n| :--- | :--- |\n| Modus ponens | $p \\land (p \\rightarrow q) \\rightarrow q$ |\n| Modus tollens | $\\neg q \\land (p \\rightarrow q) \\rightarrow \\neg p$ |\n| Tam đoạn luận giả định (Hypothetical syllogism) | $(p \\rightarrow q) \\land (q \\rightarrow r) \\rightarrow (p \\rightarrow r)$ |\n| Tam đoạn luận tuyển (Disjunctive syllogism) | $[(p \\lor q) \\land \\neg p] \\rightarrow q$ |\n\nHãy xác định quy tắc được dùng trong lập luận sau:\n*\"Nếu tôi dậy sớm tôi sẽ ôn lại bài giảng trước. Nếu tôi ôn lại bài giảng trước tôi sẽ đạt điểm tốt trong bài kiểm tra. Hôm nay tôi đã đạt điểm tốt trong bài kiểm tra. Điều đó có nghĩa là tôi đã dậy sớm.\"*",
    "options": {
      "A": "This argument is not valid",
      "B": "Hypothetical syllogism",
      "C": "Modus tollens",
      "D": "Disjunctive syllogism",
      "E": "Modus ponens"
    },
    "options_vn": {
      "A": "Lập luận này không hợp lệ",
      "B": "Tam đoạn luận giả định (Hypothetical syllogism)",
      "C": "Modus tollens",
      "D": "Tam đoạn luận tuyển (Disjunctive syllogism)",
      "E": "Modus ponens"
    },
    "correct": "A",
    "note": "Đặt các mệnh đề:\n- $p$: \"Tôi dậy sớm\"\n- $q$: \"Tôi ôn lại bài giảng trước\"\n- $r$: \"Tôi đạt điểm tốt trong bài kiểm tra\"\nCác tiền đề là $p \\rightarrow q$, $q \\rightarrow r$ (suy ra $p \\rightarrow r$), và $r$. Từ $p \\rightarrow r$ và $r$ mà kết luận $p$ là ngụy biện khẳng định kết luận (fallacy of affirming the conclusion), vì $[(p \\rightarrow r) \\land r] \\rightarrow p$ không phải là hằng đúng (khi $p$ sai, $q$ sai, $r$ đúng thì các tiền đề đều đúng nhưng kết luận $p$ sai). Do đó lập luận này không hợp lệ. Chọn A.",
    "source_image": "assets/exam_gallery/highres/De_09/Cau_012.webp"
  },
  {
    "id": "MAD101_DE09_013",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 9,
    "chapter_name": "Đề 09: MAD101_SU26_B5_FE_RE (50 câu)",
    "topic": "Number Theory / Modular Arithmetic",
    "question": "Find the sum $1111 + 1111$ in binary representation",
    "question_vn": "Tìm tổng $1111 + 1111$ trong biểu diễn nhị phân (binary representation)",
    "options": {
      "A": "11101",
      "B": "11110",
      "C": "11011",
      "D": "10110",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "11101",
      "B": "11110",
      "C": "11011",
      "D": "10110",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "B",
    "note": "Trong hệ nhị phân:\n- $1111_2 = 8 + 4 + 2 + 1 = 15_{10}$.\n- Tổng $15 + 15 = 30_{10}$.\n- Đổi $30_{10}$ sang nhị phân: $30 = 16 + 8 + 4 + 2 + 0 = 11110_2$ (hoặc cộng trực tiếp $1111_2 + 1111_2 = 2 \\times 1111_2 = 11110_2$). Chọn B.",
    "source_image": "assets/exam_gallery/highres/De_09/Cau_013.webp"
  },
  {
    "id": "MAD101_DE09_014",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 9,
    "chapter_name": "Đề 09: MAD101_SU26_B5_FE_RE (50 câu)",
    "topic": "Algorithms & Complexity",
    "question": "Given the algorithm\n```text\nprocedure la (a_1, a_2, ..., a_n integers)\nm := a_1\nt := 0\nfor i := 2 to n\n  if (a_i > m) then\n    m := a_i\n    t := t + 1\n```\nIf the input is the list $[1, 6, 2, 3, 7, 7, 4, 8, 8, 6]$, how many additions are used?",
    "question_vn": "Cho thuật toán:\n```text\nprocedure la (a_1, a_2, ..., a_n integers)\nm := a_1\nt := 0\nfor i := 2 to n\n  if (a_i > m) then\n    m := a_i\n    t := t + 1\n```\nNếu đầu vào là danh sách $[1, 6, 2, 3, 7, 7, 4, 8, 8, 6]$, có bao nhiêu phép cộng (additions) được thực hiện?",
    "options": {
      "A": "4",
      "B": "8",
      "C": "3",
      "D": "2",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "4",
      "B": "8",
      "C": "3",
      "D": "2",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "C",
    "note": "Trong thuật toán trên, phép cộng duy nhất được đếm là câu lệnh `t := t + 1` (tăng $t$ thêm $1$ mỗi khi tìm thấy phần tử lớn hơn hẳn giá trị lớn nhất hiện tại $m$).\nTheo dõi quá trình với danh sách $[1, 6, 2, 3, 7, 7, 4, 8, 8, 6]$:\n- Khởi tạo: $m = 1, t = 0$.\n- $i = 2$: $a_2 = 6 > 1 \\Rightarrow m = 6, t = 1$ (phép cộng 1).\n- $i = 3, 4$: $2, 3 \\le 6$ (không đổi).\n- $i = 5$: $a_5 = 7 > 6 \\Rightarrow m = 7, t = 2$ (phép cộng 2).\n- $i = 6, 7$: $7, 4 \\le 7$ (không đổi).\n- $i = 8$: $a_8 = 8 > 7 \\Rightarrow m = 8, t = 3$ (phép cộng 3).\n- $i = 9, 10$: $8, 6 \\le 8$ (không đổi).\nVậy có tổng cộng $3$ phép cộng được thực hiện. Chọn C.",
    "source_image": "assets/exam_gallery/highres/De_09/Cau_014.webp"
  },
  {
    "id": "MAD101_DE09_015",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 9,
    "chapter_name": "Đề 09: MAD101_SU26_B5_FE_RE (50 câu)",
    "topic": "Trees / MST (Prim, Kruskal) & Traversals",
    "question": "How many leaves does a full 6-ary tree with $66$ edges have?",
    "question_vn": "Một cây $6$-phân đầy đủ (full 6-ary tree) có $66$ cạnh thì có bao nhiêu lá (leaves)?",
    "options": {
      "A": "56",
      "B": "66",
      "C": "76",
      "D": "50",
      "E": "60"
    },
    "options_vn": {
      "A": "56",
      "B": "66",
      "C": "76",
      "D": "50",
      "E": "60"
    },
    "correct": "A",
    "note": "Một cây có $e = 66$ cạnh thì có tổng số đỉnh là:\n$$n = e + 1 = 66 + 1 = 67$$\nVới cây $m$-phân đầy đủ ($m = 6$) có $i$ đỉnh trong (internal vertices), ta có:\n$$n = m \\cdot i + 1 \\Rightarrow 67 = 6i + 1 \\Rightarrow i = 11$$\nSố lá (leaves) của cây là:\n$$l = n - i = 67 - 11 = 56$$\n(Hoặc dùng công thức $l = (m - 1)i + 1 = 5 \\times 11 + 1 = 56$). Chọn A.",
    "source_image": "assets/exam_gallery/highres/De_09/Cau_015.webp"
  },
  {
    "id": "MAD101_DE09_016",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 9,
    "chapter_name": "Đề 09: MAD101_SU26_B5_FE_RE (50 câu)",
    "topic": "Induction & Recursion",
    "question": "Given the recursive algorithm\n```text\nprocedure T(a: real number, n: nonnegative integer)\nif n = 0 then\n  return 1\nelse\n  return a*T(a, n-1)\n```\nFind output if $a = 2, n = 3$.",
    "question_vn": "Cho thuật toán đệ quy:\n```text\nprocedure T(a: real number, n: nonnegative integer)\nif n = 0 then\n  return 1\nelse\n  return a*T(a, n-1)\n```\nTìm kết quả đầu ra nếu $a = 2, n = 3$.",
    "options": {
      "A": "6",
      "B": "8",
      "C": "9",
      "D": "None of the other choices is correct",
      "E": "5"
    },
    "options_vn": {
      "A": "6",
      "B": "8",
      "C": "9",
      "D": "Không có lựa chọn nào khác đúng",
      "E": "5"
    },
    "correct": "B",
    "note": "Thuật toán đệ quy $T(a, n)$ tính lũy thừa $a^n$:\n- $T(2, 0) = 1$\n- $T(2, 1) = 2 \\times T(2, 0) = 2$\n- $T(2, 2) = 2 \\times T(2, 1) = 4$\n- $T(2, 3) = 2 \\times T(2, 2) = 8$\nVậy đầu ra là $8$. Chọn B.",
    "source_image": "assets/exam_gallery/highres/De_09/Cau_016.webp"
  },
  {
    "id": "MAD101_DE09_017",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 9,
    "chapter_name": "Đề 09: MAD101_SU26_B5_FE_RE (50 câu)",
    "topic": "Sets, Functions & Sequences / Matrices",
    "question": "Which of the following is a function?\n\n(i) $f : \\mathbb{N} \\rightarrow \\mathbb{N},\\; f(n) = \\sqrt{n}$\n(ii) $f : \\mathbb{N} \\rightarrow \\mathbb{R},\\; f(n) = \\sqrt{n}$\n(iii) $f : \\mathbb{R} \\rightarrow \\mathbb{N},\\; f(n) = \\sqrt{n}$",
    "question_vn": "Phát biểu nào sau đây là một hàm số (function)?\n\n(i) $f : \\mathbb{N} \\rightarrow \\mathbb{N},\\; f(n) = \\sqrt{n}$\n(ii) $f : \\mathbb{N} \\rightarrow \\mathbb{R},\\; f(n) = \\sqrt{n}$\n(iii) $f : \\mathbb{R} \\rightarrow \\mathbb{N},\\; f(n) = \\sqrt{n}$",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "None of the other choices is correct",
      "D": "(iii)"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "Không có lựa chọn nào khác đúng",
      "D": "(iii)"
    },
    "correct": "B",
    "note": "Để $f: A \\rightarrow B$ là một hàm số, mọi phần tử $n \\in A$ phải cho ra đúng một giá trị $f(n) \\in B$:\n- (i) Không phải hàm vì với $n = 2 \\in \\mathbb{N}$, $f(2) = \\sqrt{2} \\notin \\mathbb{N}$.\n- (ii) Là hàm vì với mọi $n \\in \\mathbb{N}$ ($n \\ge 0$), $\\sqrt{n}$ luôn xác định duy nhất và thuộc $\\mathbb{R}$.\n- (iii) Không phải hàm vì với $n = -1 \\in \\mathbb{R}$, $\\sqrt{-1}$ không phải số tự nhiên (và với $n = 2$, $\\sqrt{2} \\notin \\mathbb{N}$).\nVậy chỉ có (ii) là hàm số. Chọn B.",
    "source_image": "assets/exam_gallery/highres/De_09/Cau_017.webp"
  },
  {
    "id": "MAD101_DE09_018",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 9,
    "chapter_name": "Đề 09: MAD101_SU26_B5_FE_RE (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Find a proposition that is logically equivalent to\n$$(p \\rightarrow q) \\land (\\neg p \\rightarrow q)$$\n(i) $q$ &nbsp;&nbsp; (ii) $\\neg q$ &nbsp;&nbsp; (iii) $p$ &nbsp;&nbsp; (iv) $\\neg p$ &nbsp;&nbsp; (v) $T$",
    "question_vn": "Tìm mệnh đề tương đương logic (logically equivalent) với:\n$$(p \\rightarrow q) \\land (\\neg p \\rightarrow q)$$\n(i) $q$ &nbsp;&nbsp; (ii) $\\neg q$ &nbsp;&nbsp; (iii) $p$ &nbsp;&nbsp; (iv) $\\neg p$ &nbsp;&nbsp; (v) $T$",
    "options": {
      "A": "(i)",
      "B": "(iii)",
      "C": "(v)",
      "D": "(ii)",
      "E": "(iv)"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(iii)",
      "C": "(v)",
      "D": "(ii)",
      "E": "(iv)"
    },
    "correct": "A",
    "note": "Biến đổi tương đương logic:\n$$(p \\rightarrow q) \\land (\\neg p \\rightarrow q) \\equiv (\\neg p \\lor q) \\land (p \\lor q) \\equiv (\\neg p \\land p) \\lor q \\equiv F \\lor q \\equiv q$$\nVậy mệnh đề tương đương là $q$, tức là (i). Chọn A.",
    "source_image": "assets/exam_gallery/highres/De_09/Cau_018.webp"
  },
  {
    "id": "MAD101_DE09_019",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 9,
    "chapter_name": "Đề 09: MAD101_SU26_B5_FE_RE (50 câu)",
    "topic": "Sets, Functions & Sequences / Matrices",
    "question": "Which statements are correct for all real numbers $x$?\n\n(i) $\\lceil \\lfloor x \\rfloor \\rceil = \\lfloor x \\rfloor$\n(ii) $2\\lceil x \\rceil = \\lceil 2x \\rceil$",
    "question_vn": "Phát biểu nào sau đây đúng với mọi số thực $x$?\n\n(i) $\\lceil \\lfloor x \\rfloor \\rceil = \\lfloor x \\rfloor$\n(ii) $2\\lceil x \\rceil = \\lceil 2x \\rceil$",
    "options": {
      "A": "(i) and (ii)",
      "B": "None of the other choices is correct",
      "C": "(ii)",
      "D": "(i)"
    },
    "options_vn": {
      "A": "(i) và (ii)",
      "B": "Không có lựa chọn nào khác đúng",
      "C": "(ii)",
      "D": "(i)"
    },
    "correct": "D",
    "note": "Kiểm tra từng phát biểu với mọi $x \\in \\mathbb{R}$:\n- (i) Vì $\\lfloor x \\rfloor$ luôn là một số nguyên, và trần (ceiling) của một số nguyên bằng chính nó ($\\lceil k \\rceil = k$ với $k \\in \\mathbb{Z}$), nên $\\lceil \\lfloor x \\rfloor \\rceil = \\lfloor x \\rfloor$ luôn **đúng** với mọi $x \\in \\mathbb{R}$.\n- (ii) **Sai**. Phản ví dụ: chọn $x = 0.2$, ta có $2\\lceil 0.2 \\rceil = 2 \\times 1 = 2$, trong khi $\\lceil 2 \\times 0.2 \\rceil = \\lceil 0.4 \\rceil = 1 \\ne 2$.\nVậy chỉ có (i) đúng. Chọn D.",
    "source_image": "assets/exam_gallery/highres/De_09/Cau_019.webp"
  },
  {
    "id": "MAD101_DE09_020",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 9,
    "chapter_name": "Đề 09: MAD101_SU26_B5_FE_RE (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "Which statements are correct?",
    "question_vn": "Phát biểu nào sau đây là đúng?",
    "options": {
      "A": "For all n > 2 the graph Kn is bipartite",
      "B": "For all n > 2 the graph Cn is bipartite",
      "C": "For all n > 3 the graph Wn is bipartite",
      "D": "For all n > 3 the graph Qn is bipartite",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "Với mọi n > 2, đồ thị Kn là đồ thị hai phía (bipartite)",
      "B": "Với mọi n > 2, đồ thị Cn là đồ thị hai phía (bipartite)",
      "C": "Với mọi n > 3, đồ thị Wn là đồ thị hai phía (bipartite)",
      "D": "Với mọi n > 3, đồ thị Qn là đồ thị hai phía (bipartite)",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "D",
    "note": "Một đồ thị đơn là đồ thị hai phía (bipartite) khi và chỉ khi nó không chứa chu trình độ dài lẻ:\n- A sai: Với $n > 2$, đồ thị đầy đủ $K_n$ chứa tam giác $K_3$ (chu trình lẻ độ dài $3$).\n- B sai: Đồ thị vòng $C_n$ chỉ là hai phía khi $n$ chẵn; với $n = 3 > 2$, $C_3$ không phải hai phía.\n- C sai: Đồ thị bánh xe $W_n$ luôn chứa tam giác $C_3$ nối tâm với hai đỉnh kề trên vành ngoài.\n- D đúng: Đồ thị siêu lập phương $Q_n$ có các đỉnh là chuỗi nhị phân độ dài $n$; hai đỉnh kề nhau khi khác nhau đúng $1$ bit. Chia tập đỉnh thành hai tập (số bit $1$ chẵn và số bit $1$ lẻ) thì mọi cạnh chỉ nối giữa hai tập này, nên $Q_n$ luôn là đồ thị hai phía với mọi $n \\ge 1$ (do đó đúng với mọi $n > 3$). Chọn D.",
    "source_image": "assets/exam_gallery/highres/De_09/Cau_020.webp"
  },
  {
    "id": "MAD101_DE09_021",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 9,
    "chapter_name": "Đề 09: MAD101_SU26_B5_FE_RE (50 câu)",
    "topic": "Induction & Recursion",
    "question": "Suppose that $f(n)$ is defined recursively by:\n$f(0) = 1$,\n$f(n + 1) = 3f(n),\\; n = 0, 1, 2, \\dots$\n\nFind $f(1), f(2), f(3)$.",
    "question_vn": "Giả sử $f(n)$ được định nghĩa đệ quy bởi:\n$f(0) = 1$,\n$f(n + 1) = 3f(n),\\; n = 0, 1, 2, \\dots$\n\nTìm $f(1), f(2), f(3)$.",
    "options": {
      "A": "3, 3, 3",
      "B": "3, 9, 27",
      "C": "0, 1, 2",
      "D": "1, 3, 9"
    },
    "options_vn": {
      "A": "3, 3, 3",
      "B": "3, 9, 27",
      "C": "0, 1, 2",
      "D": "1, 3, 9"
    },
    "correct": "B",
    "note": "Tính lần lượt theo công thức đệ quy từ $f(0) = 1$:\n- $f(1) = 3f(0) = 3 \\times 1 = 3$\n- $f(2) = 3f(1) = 3 \\times 3 = 9$\n- $f(3) = 3f(2) = 3 \\times 9 = 27$\nVậy $f(1), f(2), f(3)$ lần lượt là $3, 9, 27$. Chọn B.",
    "source_image": "assets/exam_gallery/highres/De_09/Cau_021.webp"
  },
  {
    "id": "MAD101_DE09_022",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 9,
    "chapter_name": "Đề 09: MAD101_SU26_B5_FE_RE (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "Let $G$ be a simple graph. The complementary graph of $G$ is the simple graph $G'$ having the same set of vertices, and there is an edge connecting $u$ and $v$ in $G'$ if and only if there is no edge connecting $u$ and $v$ in $G$. If $G$ has $v$ vertices and $e$ edges, how many edges does $G'$ have?",
    "question_vn": "Cho $G$ là một đơn đồ thị (simple graph). Đồ thị bù (complementary graph) của $G$ là đơn đồ thị $G'$ có cùng tập đỉnh, và có cạnh nối $u$ và $v$ trong $G'$ khi và chỉ khi không có cạnh nối $u$ và $v$ trong $G$. Nếu $G$ có $v$ đỉnh và $e$ cạnh, hỏi $G'$ có bao nhiêu cạnh?",
    "options": {
      "A": "None of the other choices is correct",
      "B": "e",
      "C": "v(v-1)/2-e+1",
      "D": "v(v-1)/2-e",
      "E": "V"
    },
    "options_vn": {
      "A": "Không có lựa chọn nào khác đúng",
      "B": "e",
      "C": "v(v-1)/2-e+1",
      "D": "v(v-1)/2-e",
      "E": "V"
    },
    "correct": "D",
    "note": "Tổng số cạnh tối đa trong một đơn đồ thị có $v$ đỉnh (tức số cạnh của đồ thị đầy đủ $K_v$) là $\\binom{v}{2} = \\frac{v(v-1)}{2}$.\nVì mọi cặp đỉnh phân biệt $(u, v)$ hoặc có cạnh trong $G$, hoặc có cạnh trong đồ thị bù $G'$, nên số cạnh của $G'$ là:\n$$\\frac{v(v-1)}{2} - e$$\nChọn D.",
    "source_image": "assets/exam_gallery/highres/De_09/Cau_022.webp"
  },
  {
    "id": "MAD101_DE09_023",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 9,
    "chapter_name": "Đề 09: MAD101_SU26_B5_FE_RE (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Let $L(x, y)$ be the statement \"$x + y > 5$\".\nTranslate the statement into logical expression\n*\"For any $x$, there are $y$ and $y'$ such that $x + y > 5$ and $x + y' \\le 5$\"*\n\n(i) $\\forall x (\\exists y L(x, y) \\land \\exists y' (\\neg L(x, y')))$\n(ii) $\\forall x (\\exists y L(x, y) \\land \\exists y' (L(x, y')))$\n(iii) $\\forall x (\\exists y L(x, y) \\land \\forall y' (\\neg L(x, y')))$\n(iv) $\\forall x (\\exists y L(x, y) \\lor \\exists y' (\\neg L(x, y')))$",
    "question_vn": "Cho $L(x, y)$ là phát biểu \"$x + y > 5$\".\nHãy dịch phát biểu sau sang biểu thức logic:\n*\"Với mọi $x$, tồn tại $y$ và $y'$ sao cho $x + y > 5$ và $x + y' \\le 5$\"*\n\n(i) $\\forall x (\\exists y L(x, y) \\land \\exists y' (\\neg L(x, y')))$\n(ii) $\\forall x (\\exists y L(x, y) \\land \\exists y' (L(x, y')))$\n(iii) $\\forall x (\\exists y L(x, y) \\land \\forall y' (\\neg L(x, y')))$\n(iv) $\\forall x (\\exists y L(x, y) \\lor \\exists y' (\\neg L(x, y')))$",
    "options": {
      "A": "(i)",
      "B": "None of the other choices is correct",
      "C": "(ii)",
      "D": "(iii)",
      "E": "(iv)"
    },
    "options_vn": {
      "A": "(i)",
      "B": "Không có lựa chọn nào khác đúng",
      "C": "(ii)",
      "D": "(iii)",
      "E": "(iv)"
    },
    "correct": "A",
    "note": "Phân tích câu phát biểu:\n- \"For any $x$\" $\\rightarrow \\forall x$.\n- \"there are $y$ and $y'$ such that $x + y > 5$ and $x + y' \\le 5$\":\n  + \"$x + y > 5$\" là $L(x, y)$.\n  + \"$x + y' \\le 5$\" là phủ định của $x + y' > 5$, tức là $\\neg L(x, y')$.\n  + Vì $y$ và $y'$ đều có lượng từ tồn tại ($\\exists$) và kết hợp bằng từ \"and\" ($\\land$), ta thu được $\\forall x (\\exists y L(x, y) \\land \\exists y' (\\neg L(x, y')))$.\nĐây chính là biểu thức (i). Chọn A.",
    "source_image": "assets/exam_gallery/highres/De_09/Cau_023.webp"
  },
  {
    "id": "MAD101_DE09_024",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 9,
    "chapter_name": "Đề 09: MAD101_SU26_B5_FE_RE (50 câu)",
    "topic": "Sets, Functions & Sequences / Matrices",
    "question": "How many elements does the set $P(\\{a, a, b\\})$ have?",
    "question_vn": "Tập hợp $P(\\{a, a, b\\})$ có bao nhiêu phần tử?",
    "options": {
      "A": "4",
      "B": "2",
      "C": "8",
      "D": "3",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "4",
      "B": "2",
      "C": "8",
      "D": "3",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "A",
    "note": "Trong tập hợp không xét phần tử trùng lặp nên $\\{a, a, b\\} = \\{a, b\\}$ chỉ có $2$ phần tử.\nTập lũy thừa (power set) $P(\\{a, b\\})$ gồm tất cả các tập con của $\\{a, b\\}$, có số phần tử là:\n$$|P(\\{a, b\\})| = 2^2 = 4$$\n(cụ thể là $\\emptyset, \\{a\\}, \\{b\\}, \\{a, b\\}$). Chọn A.",
    "source_image": "assets/exam_gallery/highres/De_09/Cau_024.webp"
  },
  {
    "id": "MAD101_DE09_025",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 9,
    "chapter_name": "Đề 09: MAD101_SU26_B5_FE_RE (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Which statements is the negation of\n$$\\forall x \\exists y ((x > y) \\rightarrow (x^2 = y))?$$\n(i) $\\exists x \\forall y ((x > y) \\land (x^2 \\ne y))$\n(ii) $\\exists x \\forall y ((x \\le y) \\land (x^2 \\ne y))$\n(iii) $\\exists x \\forall y ((x \\le y) \\rightarrow (x^2 \\ne y))$",
    "question_vn": "Phát biểu nào sau đây là phủ định (negation) của\n$$\\forall x \\exists y ((x > y) \\rightarrow (x^2 = y))?$$\n(i) $\\exists x \\forall y ((x > y) \\land (x^2 \\ne y))$\n(ii) $\\exists x \\forall y ((x \\le y) \\land (x^2 \\ne y))$\n(iii) $\\exists x \\forall y ((x \\le y) \\rightarrow (x^2 \\ne y))$",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "None of the other choices is correct.",
      "D": "(iii)"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "Không có lựa chọn nào khác đúng.",
      "D": "(iii)"
    },
    "correct": "A",
    "note": "Phủ định lần lượt các lượng từ và phép kéo theo (áp dụng quy tắc $\\neg(P \\rightarrow Q) \\equiv P \\land \\neg Q$):\n$$\\neg [\\forall x \\exists y ((x > y) \\rightarrow (x^2 = y))] \\equiv \\exists x \\forall y \\neg ((x > y) \\rightarrow (x^2 = y))$$\n$$\\equiv \\exists x \\forall y ((x > y) \\land \\neg (x^2 = y)) \\equiv \\exists x \\forall y ((x > y) \\land (x^2 \\ne y))$$\nĐây là phát biểu (i). Chọn A.",
    "source_image": "assets/exam_gallery/highres/De_09/Cau_025.webp"
  },
  {
    "id": "MAD101_DE09_026",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 9,
    "chapter_name": "Đề 09: MAD101_SU26_B5_FE_RE (50 câu)",
    "topic": "Trees / Huffman & Prefix Codes",
    "question": "Which of the following codes are prefix codes?\n\n(i). $01, 11, 100, 1010, 110$\n(ii). $01, 11, 101, 1001, 0000$\n(iii). $010, 001, 111, 011$",
    "question_vn": "Những bộ mã nào sau đây là mã tiền tố (prefix codes)?\n\n(i). $01, 11, 100, 1010, 110$\n(ii). $01, 11, 101, 1001, 0000$\n(iii). $010, 001, 111, 011$",
    "options": {
      "A": "(i)",
      "B": "(iii)",
      "C": "(i) and (iii)",
      "D": "(ii) and (iii)",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(iii)",
      "C": "(i) và (iii)",
      "D": "(ii) và (iii)",
      "E": "Không có đáp án nào ở trên đúng"
    },
    "correct": "D",
    "note": "Một bộ mã là mã tiền tố (prefix code) nếu không có từ mã nào là tiền tố (phần đầu) của một từ mã khác trong bộ mã đó:\n- Xét (i): từ mã $11$ là tiền tố của từ mã $110$, nên (i) KHÔNG phải mã tiền tố.\n- Xét (ii): $01, 11, 101, 1001, 0000$. Kiểm tra từng cặp cho thấy không có từ mã nào là phần đầu của từ mã khác $\\Rightarrow$ (ii) là mã tiền tố.\n- Xét (iii): $010, 001, 111, 011$. Tất cả đều có độ dài $3$ và đôi một khác nhau nên không thể là tiền tố của nhau $\\Rightarrow$ (iii) là mã tiền tố.\nVậy đáp án đúng là D.",
    "source_image": "assets/exam_gallery/highres/De_09/Cau_026.webp"
  },
  {
    "id": "MAD101_DE09_027",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 9,
    "chapter_name": "Đề 09: MAD101_SU26_B5_FE_RE (50 câu)",
    "topic": "Induction & Recursion",
    "question": "Given the set $S \\subseteq \\mathbb{Z}$ defined recursively as follows:\n\nBasis step: $4, 6 \\in S$,\nRecursive step: If $m, n \\in S$ then $\\begin{cases} -m \\in S \\\\ m + n \\in S \\end{cases}$.\n\nFind $S$.\n\n(i) $S = \\{a \\in \\mathbb{Z} \\mid a \\text{ is divisible by } 2\\}$\n(ii) $S = \\{a \\in \\mathbb{Z} \\mid a \\text{ is divisible by } 3\\}$\n(iii) $S = \\{a \\in \\mathbb{Z} \\mid a \\text{ is divisible by } 4\\}$\n(iv) $S = \\{a \\in \\mathbb{Z} \\mid a \\text{ is divisible by } 6\\}$",
    "question_vn": "Cho tập hợp $S \\subseteq \\mathbb{Z}$ được định nghĩa đệ quy (recursively) như sau:\n\nBước cơ sở (Basis step): $4, 6 \\in S$,\nBước đệ quy (Recursive step): Nếu $m, n \\in S$ thì $\\begin{cases} -m \\in S \\\\ m + n \\in S \\end{cases}$.\n\nTìm $S$.\n\n(i) $S = \\{a \\in \\mathbb{Z} \\mid a \\text{ chia hết cho } 2\\}$\n(ii) $S = \\{a \\in \\mathbb{Z} \\mid a \\text{ chia hết cho } 3\\}$\n(iii) $S = \\{a \\in \\mathbb{Z} \\mid a \\text{ chia hết cho } 4\\}$\n(iv) $S = \\{a \\in \\mathbb{Z} \\mid a \\text{ chia hết cho } 6\\}$",
    "options": {
      "A": "None of the other choices is correct",
      "B": "(iv)",
      "C": "(ii)",
      "D": "(iii)",
      "E": "(i)"
    },
    "options_vn": {
      "A": "Không có đáp án nào ở trên đúng",
      "B": "(iv)",
      "C": "(ii)",
      "D": "(iii)",
      "E": "(i)"
    },
    "correct": "E",
    "note": "Vì $4$ và $6$ đều chia hết cho $2$, nên mọi số tạo ra từ $-m$ và $m + n$ đều chia hết cho $2$. Ngược lại, từ $4, 6 \\in S$ ta có $-4 \\in S$, suy ra $6 + (-4) = 2 \\in S$ và $-2 \\in S$. Bằng cách cộng lặp $2$ hoặc $-2$, ta thu được $0 = 2 + (-2) \\in S$ và mọi bội nguyên của $2$. Do đó $S$ là tập tất cả các số nguyên chia hết cho $\\gcd(4, 6) = 2$, tức là (i). Chọn E.",
    "source_image": "assets/exam_gallery/highres/De_09/Cau_027.webp"
  },
  {
    "id": "MAD101_DE09_028",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 9,
    "chapter_name": "Đề 09: MAD101_SU26_B5_FE_RE (50 câu)",
    "topic": "Algorithms & Complexity",
    "question": "Let $f(x) = x^2 \\log(x)$ and $g(x) = x \\log(x^4)$.\n\nChoose the correct statements:\n\n(i) $f(x) = O(g(x))$\n(ii) $g(x) = O(f(x))$",
    "question_vn": "Cho $f(x) = x^2 \\log(x)$ và $g(x) = x \\log(x^4)$.\n\nChọn các phát biểu đúng:\n\n(i) $f(x) = O(g(x))$\n(ii) $g(x) = O(f(x))$",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "None of the other choices is correct",
      "D": "Both (i) and (ii)"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "Không có đáp án nào ở trên đúng",
      "D": "Cả (i) và (ii)"
    },
    "correct": "B",
    "note": "Ta có $g(x) = x \\log(x^4) = 4x \\log(x)$. So sánh hai hàm khi $x \\to \\infty$:\n$$\\lim_{x \\to \\infty} \\frac{g(x)}{f(x)} = \\lim_{x \\to \\infty} \\frac{4x \\log(x)}{x^2 \\log(x)} = \\lim_{x \\to \\infty} \\frac{4}{x} = 0.$$\nSuy ra $g(x) = O(f(x))$ (với $x > 4$, $|g(x)| \\le 1 \\cdot |f(x)|$), còn $f(x) \\ne O(g(x))$ vì $\\frac{f(x)}{g(x)} = \\frac{x}{4} \\to \\infty$. Vậy chỉ có (ii) đúng. Chọn B.",
    "source_image": "assets/exam_gallery/highres/De_09/Cau_028.webp"
  },
  {
    "id": "MAD101_DE09_029",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 9,
    "chapter_name": "Đề 09: MAD101_SU26_B5_FE_RE (50 câu)",
    "topic": "Number Theory / Modular Arithmetic",
    "question": "Calculate $-112 \\operatorname{div} 19$ and $-112 \\bmod 19$",
    "question_vn": "Tính $-112 \\operatorname{div} 19$ và $-112 \\bmod 19$",
    "options": {
      "A": "-5 and -17",
      "B": "-6 and 2",
      "C": "6 and 2",
      "D": "5 and 17"
    },
    "options_vn": {
      "A": "-5 và -17",
      "B": "-6 và 2",
      "C": "6 và 2",
      "D": "5 và 17"
    },
    "correct": "B",
    "note": "Theo thuật toán chia (Division Algorithm), với $a = -112$ và $d = 19$, ta viết $a = qd + r$ sao cho $0 \\le r < d$:\n$$-112 = (-6) \\times 19 + 2 = -114 + 2, \\quad (0 \\le 2 < 19).$$\nVậy $-112 \\operatorname{div} 19 = -6$ và $-112 \\bmod 19 = 2$. Chọn B.",
    "source_image": "assets/exam_gallery/highres/De_09/Cau_029.webp"
  },
  {
    "id": "MAD101_DE09_030",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 9,
    "chapter_name": "Đề 09: MAD101_SU26_B5_FE_RE (50 câu)",
    "topic": "Trees / MST (Prim, Kruskal) & Traversals",
    "question": "What is the position of the letter $n$ when using the preorder traversal?",
    "question_vn": "Vị trí của chữ cái $n$ khi sử dụng phép duyệt tiền thứ tự (preorder traversal) là bao nhiêu?",
    "options": {
      "A": "6",
      "B": "10",
      "C": "None of the other choices is correct",
      "D": "7",
      "E": "8",
      "F": "11"
    },
    "options_vn": {
      "A": "6",
      "B": "10",
      "C": "Không có đáp án nào ở trên đúng",
      "D": "7",
      "E": "8",
      "F": "11"
    },
    "correct": "E",
    "note": "Duyệt cây theo thứ tự tiền tự (preorder: thăm gốc trước, sau đó duyệt các cây con từ trái sang phải):\n1. $a$ (gốc)\n2. $b$ (con trái của $a$)\n3. $d$ (con trái của $b$)\n4. $e$ (con phải của $b$)\n5. $i$ (con trái của $e$)\n6. $j$ (con phải của $e$)\n7. $m$ (con đầu tiên của $j$)\n8. $n$ (con thứ hai của $j$)\nVậy $n$ nằm ở vị trí thứ $8$ (đáp án E). Lưu ý: Ảnh gốc đánh dấu nhầm C, nhưng theo định nghĩa chuẩn thì đáp án chính xác là E.",
    "source_image": "assets/exam_gallery/highres/De_09/Cau_030.webp",
    "image": "assets/mad101_fe_diagrams/MAD101_DE09_030.webp"
  },
  {
    "id": "MAD101_DE09_031",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 9,
    "chapter_name": "Đề 09: MAD101_SU26_B5_FE_RE (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Find the negation of the proposition\n$$\\exists x (P(x) \\to Q(x))$$\n\n(i) $\\forall x (Q(x) \\to P(x))$\n(ii) $\\forall x (\\neg Q(x) \\to P(x))$\n(iii) $\\forall x (\\neg Q(x) \\land P(x))$\n(iv) $\\forall x (\\neg Q(x) \\land \\neg P(x))$",
    "question_vn": "Tìm phủ định (negation) của mệnh đề\n$$\\exists x (P(x) \\to Q(x))$$\n\n(i) $\\forall x (Q(x) \\to P(x))$\n(ii) $\\forall x (\\neg Q(x) \\to P(x))$\n(iii) $\\forall x (\\neg Q(x) \\land P(x))$\n(iv) $\\forall x (\\neg Q(x) \\land \\neg P(x))$",
    "options": {
      "A": "(iii)",
      "B": "(iv)",
      "C": "None of the other choices is correct",
      "D": "(ii)",
      "E": "(i)"
    },
    "options_vn": {
      "A": "(iii)",
      "B": "(iv)",
      "C": "Không có đáp án nào ở trên đúng",
      "D": "(ii)",
      "E": "(i)"
    },
    "correct": "A",
    "note": "Áp dụng luật De Morgan cho lượng từ và phép kéo theo:\n$$\\neg \\exists x (P(x) \\to Q(x)) \\equiv \\forall x \\, \\neg(P(x) \\to Q(x)) \\equiv \\forall x \\, \\neg(\\neg P(x) \\lor Q(x)) \\equiv \\forall x (P(x) \\land \\neg Q(x)) \\equiv \\forall x (\\neg Q(x) \\land P(x)).$$\nBiểu thức này trùng với (iii). Chọn A.",
    "source_image": "assets/exam_gallery/highres/De_09/Cau_031.webp"
  },
  {
    "id": "MAD101_DE09_032",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 9,
    "chapter_name": "Đề 09: MAD101_SU26_B5_FE_RE (50 câu)",
    "topic": "Number Theory / Modular Arithmetic",
    "question": "Which statements are true?\n\n(i) If $a \\equiv b \\pmod m$ then $2a - b \\equiv b \\pmod m$\n(ii) If $a \\equiv b \\pmod m$ and $c \\equiv d \\pmod m$ then $ac \\equiv bd \\pmod m$",
    "question_vn": "Những phát biểu nào sau đây là đúng?\n\n(i) Nếu $a \\equiv b \\pmod m$ thì $2a - b \\equiv b \\pmod m$\n(ii) Nếu $a \\equiv b \\pmod m$ và $c \\equiv d \\pmod m$ thì $ac \\equiv bd \\pmod m$",
    "options": {
      "A": "(i) and (ii)",
      "B": "(i)",
      "C": "(ii)",
      "D": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "(i) và (ii)",
      "B": "(i)",
      "C": "(ii)",
      "D": "Không có đáp án nào ở trên đúng"
    },
    "correct": "A",
    "note": "Cả hai phát biểu đều đúng về mặt toán học:\n- Với (i): $a \\equiv b \\pmod m \\Rightarrow m \\mid (a - b) \\Rightarrow m \\mid 2(a - b) = (2a - b) - b$, nên $2a - b \\equiv b \\pmod m$.\n- Với (ii): Đây là định lý cơ bản của số học đồng dư: nếu $a \\equiv b \\pmod m$ và $c \\equiv d \\pmod m$ thì $ac - bd = a(c - d) + d(a - b)$ chia hết cho $m$, do đó $ac \\equiv bd \\pmod m$.\nVậy cả (i) và (ii) đều đúng (đáp án A). Lưu ý: Ảnh gốc khoanh nhầm B.",
    "source_image": "assets/exam_gallery/highres/De_09/Cau_032.webp"
  },
  {
    "id": "MAD101_DE09_033",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 9,
    "chapter_name": "Đề 09: MAD101_SU26_B5_FE_RE (50 câu)",
    "topic": "Sets, Functions & Sequences / Matrices",
    "question": "Find a formula for the general term of the sequence\n$$1, 9, 1, 9, 1, 9, 1, 9, \\dots$$\n\n(i) $a_n = 5 + (-1)^n 4, \\quad \\forall n \\ge 1$\n(ii) $a_n = 1 + 8n, \\quad \\forall n \\ge 1$",
    "question_vn": "Tìm công thức số hạng tổng quát (general term) của dãy số\n$$1, 9, 1, 9, 1, 9, 1, 9, \\dots$$\n\n(i) $a_n = 5 + (-1)^n 4, \\quad \\forall n \\ge 1$\n(ii) $a_n = 1 + 8n, \\quad \\forall n \\ge 1$",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(i) and (ii)",
      "D": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(i) và (ii)",
      "D": "Không có đáp án nào ở trên đúng"
    },
    "correct": "A",
    "note": "Thử thay $n = 1, 2, 3, 4, \\dots$ vào từng công thức:\n- Với (i), $\\forall n \\ge 1$: $a_1 = 5 + (-1)^1 \\cdot 4 = 1$, $a_2 = 5 + (-1)^2 \\cdot 4 = 9$, $a_3 = 5 - 4 = 1$, $a_4 = 5 + 4 = 9, \\dots$ Tạo thành đúng dãy $1, 9, 1, 9, \\dots$\n- Với (ii): $a_1 = 9, a_2 = 17, \\dots$ không đúng.\nVậy chỉ có (i) đúng (đáp án A). Lưu ý: Ảnh gốc khoanh nhầm D.",
    "source_image": "assets/exam_gallery/highres/De_09/Cau_033.webp"
  },
  {
    "id": "MAD101_DE09_034",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 9,
    "chapter_name": "Đề 09: MAD101_SU26_B5_FE_RE (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "How many non-isomorphic simple graphs with 3 vertices?",
    "question_vn": "Có bao nhiêu đơn đồ thị không đẳng cấu (non-isomorphic simple graphs) có 3 đỉnh?",
    "options": {
      "A": "1",
      "B": "2",
      "C": "4",
      "D": "3",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "1",
      "B": "2",
      "C": "4",
      "D": "3",
      "E": "Không có đáp án nào ở trên đúng"
    },
    "correct": "C",
    "note": "Xét các đơn đồ thị có $3$ đỉnh phân loại theo số cạnh $e \\in \\{0, 1, 2, 3\\}$:\n- $e = 0$: đồ thị rỗng gồm $3$ đỉnh cô lập ($1$ đồ thị).\n- $e = 1$: $1$ cạnh nối $2$ đỉnh và $1$ đỉnh cô lập ($1$ đồ thị).\n- $e = 2$: đường đi $P_3$ dài $2$ ($1$ đồ thị).\n- $e = 3$: đồ thị đầy đủ $K_3$ ($1$ đồ thị).\nTổng cộng có $4$ đơn đồ thị không đẳng cấu (đáp án C). Lưu ý: Dòng đáp án tham khảo A trong ảnh là sai.",
    "source_image": "assets/exam_gallery/highres/De_09/Cau_034.webp"
  },
  {
    "id": "MAD101_DE09_035",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 9,
    "chapter_name": "Đề 09: MAD101_SU26_B5_FE_RE (50 câu)",
    "topic": "Trees / MST (Prim, Kruskal) & Traversals",
    "question": "How many internal vertices in a full 3-ary tree with 101 leaves?",
    "question_vn": "Có bao nhiêu đỉnh trong (internal vertices) trong một cây tam phân đầy đủ (full 3-ary tree) có 101 lá?",
    "options": {
      "A": "151",
      "B": "104",
      "C": "50",
      "D": "None of the other choices is correct",
      "E": "51"
    },
    "options_vn": {
      "A": "151",
      "B": "104",
      "C": "50",
      "D": "Không có đáp án nào ở trên đúng",
      "E": "51"
    },
    "correct": "C",
    "note": "Trong cây $m$-phân đầy đủ (full $m$-ary tree) có $i$ đỉnh trong và $l$ lá, ta có công thức $l = (m - 1)i + 1$.\nThay $m = 3$ và $l = 101$:\n$$101 = (3 - 1)i + 1 = 2i + 1 \\implies 2i = 100 \\implies i = 50.$$\nVậy có $50$ đỉnh trong. Chọn C.",
    "source_image": "assets/exam_gallery/highres/De_09/Cau_035.webp"
  },
  {
    "id": "MAD101_DE09_036",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 9,
    "chapter_name": "Đề 09: MAD101_SU26_B5_FE_RE (50 câu)",
    "topic": "Algorithms & Complexity",
    "question": "Given an algorithm\n\n```\nProcedure tt(a1, a2, ..., an: integers)\nLocation := 0;\nFor i := 1 to n do\n    if ai mod 2 = 0 then Location := i;\nPrint(Location);\n```\n\nFind output if input is the list $\\{1, 3, 2, 5, 2, 7, 6, 9\\}$.",
    "question_vn": "Cho thuật toán sau:\n\n```\nProcedure tt(a1, a2, ..., an: integers)\nLocation := 0;\nFor i := 1 to n do\n    if ai mod 2 = 0 then Location := i;\nPrint(Location);\n```\n\nTìm kết quả đầu ra nếu đầu vào là danh sách $\\{1, 3, 2, 5, 2, 7, 6, 9\\}$.",
    "options": {
      "A": "0",
      "B": "None of the other choices is correct",
      "C": "2",
      "D": "7",
      "E": "5",
      "F": "6"
    },
    "options_vn": {
      "A": "0",
      "B": "Không có đáp án nào ở trên đúng",
      "C": "2",
      "D": "7",
      "E": "5",
      "F": "6"
    },
    "correct": "D",
    "note": "Thuật toán duyệt từ $i = 1$ đến $n$ và cập nhật `Location := i` mỗi khi $a_i$ là số chẵn ($a_i \\bmod 2 = 0$), tức tìm vị trí cuối cùng của một số chẵn trong danh sách.\nVới danh sách $a_1=1, a_2=3, a_3=2, a_4=5, a_5=2, a_6=7, a_7=6, a_8=9$:\n- $i = 3$: $a_3 = 2$ chẵn $\\Rightarrow$ `Location = 3`\n- $i = 5$: $a_5 = 2$ chẵn $\\Rightarrow$ `Location = 5`\n- $i = 7$: $a_7 = 6$ chẵn $\\Rightarrow$ `Location = 7`\n- $i = 8$: $a_8 = 9$ lẻ $\\Rightarrow$ giữ nguyên `Location = 7`.\nKết quả in ra là $7$. Chọn D.",
    "source_image": "assets/exam_gallery/highres/De_09/Cau_036.webp"
  },
  {
    "id": "MAD101_DE09_037",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 9,
    "chapter_name": "Đề 09: MAD101_SU26_B5_FE_RE (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "How many cut vertices and cut edges in this graph?",
    "question_vn": "Có bao nhiêu đỉnh cắt (cut vertices) và cạnh cắt (cut edges / cầu) trong đồ thị này?",
    "options": {
      "A": "2 and 1",
      "B": "2 and 2",
      "C": "3 and 2",
      "D": "1 and 1",
      "E": "1 and 3"
    },
    "options_vn": {
      "A": "2 và 1",
      "B": "2 và 2",
      "C": "3 và 2",
      "D": "1 và 1",
      "E": "1 và 3"
    },
    "correct": "B",
    "note": "Đồ thị gồm $8$ đỉnh (đánh dấu bằng các chấm đỏ) và $8$ cạnh: một chu trình độ dài $6$ (đi qua đỉnh trên-trái, đỉnh trên-phải, dưới-phải, giữa-phải, giữa-giữa, dưới-giữa) cùng một nhánh đuôi gồm $2$ cạnh nối từ đỉnh trên-phải qua đỉnh giữa-trái xuống đỉnh dưới-trái.\n- **Cạnh cắt (cut edges)**: Các cạnh không thuộc chu trình nào chính là $2$ cạnh trên nhánh đuôi $\\Rightarrow$ có $2$ cạnh cắt.\n- **Đỉnh cắt (cut vertices)**: Xóa đỉnh trên-phải hoặc xóa đỉnh giữa-trái đều làm đồ thị mất tính liên thông (tách nhánh đuôi ra). Đỉnh bậc $1$ (dưới-trái) KHÔNG phải đỉnh cắt vì xóa nó thì $7$ đỉnh còn lại vẫn liên thông $\\Rightarrow$ có $2$ đỉnh cắt.\nVậy có $2$ đỉnh cắt và $2$ cạnh cắt (đáp án B). Lưu ý: Ảnh gốc khoanh nhầm C.",
    "source_image": "assets/exam_gallery/highres/De_09/Cau_037.webp",
    "image": "assets/mad101_fe_diagrams/MAD101_DE09_037.webp"
  },
  {
    "id": "MAD101_DE09_038",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 9,
    "chapter_name": "Đề 09: MAD101_SU26_B5_FE_RE (50 câu)",
    "topic": "Sets, Functions & Sequences / Matrices",
    "question": "Let $A, B$ be sets. Assume that\n$$A \\times B = \\emptyset$$\nChoose the best answer.\n\n(i) $A = \\emptyset$\n(ii) $(A = \\emptyset) \\land (B = \\emptyset)$\n(iii) $(A = \\emptyset) \\oplus (B = \\emptyset)$\n(iv) $(A = \\emptyset) \\lor (B = \\emptyset)$",
    "question_vn": "Cho $A, B$ là các tập hợp. Giả sử\n$$A \\times B = \\emptyset$$\nChọn đáp án đúng nhất.\n\n(i) $A = \\emptyset$\n(ii) $(A = \\emptyset) \\land (B = \\emptyset)$\n(iii) $(A = \\emptyset) \\oplus (B = \\emptyset)$\n(iv) $(A = \\emptyset) \\lor (B = \\emptyset)$",
    "options": {
      "A": "None of the other choices is correct",
      "B": "(i)",
      "C": "(ii)",
      "D": "(iii)",
      "E": "(iv)"
    },
    "options_vn": {
      "A": "Không có đáp án nào ở trên đúng",
      "B": "(i)",
      "C": "(ii)",
      "D": "(iii)",
      "E": "(iv)"
    },
    "correct": "E",
    "note": "Tích Descartes $A \\times B = \\{(a, b) \\mid a \\in A \\land b \\in B\\}$ bằng tập rỗng khi và chỉ khi không tồn tại cặp $(a, b)$ nào như vậy, tức là ít nhất một trong hai tập $A$ hoặc $B$ phải là tập rỗng: $(A = \\emptyset) \\lor (B = \\emptyset)$, tương ứng với (iv). Chọn E.",
    "source_image": "assets/exam_gallery/highres/De_09/Cau_038.webp"
  },
  {
    "id": "MAD101_DE09_039",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 9,
    "chapter_name": "Đề 09: MAD101_SU26_B5_FE_RE (50 câu)",
    "topic": "Counting / Combinatorics & Probability",
    "question": "How many positive integers not exceeding $999$ and divisible by neither $3$ nor $4$?",
    "question_vn": "Có bao nhiêu số nguyên dương không vượt quá $999$ và không chia hết cho $3$ lẫn $4$?",
    "options": {
      "A": "500",
      "B": "499",
      "C": "453",
      "D": "536",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "500",
      "B": "499",
      "C": "453",
      "D": "536",
      "E": "Không có đáp án nào ở trên đúng"
    },
    "correct": "A",
    "note": "Trong các số nguyên dương từ $1$ đến $999$ (tổng $999$ số):\n- Số lượng số chia hết cho $3$: $\\lfloor 999 / 3 \\rfloor = 333$.\n- Số lượng số chia hết cho $4$: $\\lfloor 999 / 4 \\rfloor = 249$.\n- Số lượng số chia hết cho cả $3$ và $4$ (tức chia hết cho $\\operatorname{lcm}(3,4)=12$): $\\lfloor 999 / 12 \\rfloor = 83$.\nTheo nguyên lý bù trừ, số lượng số chia hết cho $3$ hoặc $4$ là $333 + 249 - 83 = 499$.\nDo đó số lượng số không chia hết cho cả $3$ và $4$ là $999 - 499 = 500$. Chọn A.",
    "source_image": "assets/exam_gallery/highres/De_09/Cau_039.webp"
  },
  {
    "id": "MAD101_DE09_040",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 9,
    "chapter_name": "Đề 09: MAD101_SU26_B5_FE_RE (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "Are these two graphs isomorphic?",
    "question_vn": "Hai đồ thị này có đẳng cấu (isomorphic) với nhau không?",
    "options": {
      "A": "Yes",
      "B": "No"
    },
    "options_vn": {
      "A": "Có",
      "B": "Không"
    },
    "correct": "A",
    "note": "Cả hai đồ thị đều có $7$ đỉnh và $9$ cạnh, với dãy bậc $(3, 3, 3, 3, 2, 2, 2)$. Xét ánh xạ song ánh $f$ giữa hai tập đỉnh:\n$f(A)=7,\\ f(B)=4,\\ f(C)=3,\\ f(D)=6,\\ f(E)=5,\\ f(F)=2,\\ f(G)=1$.\nKiểm tra toàn bộ $9$ cạnh của đồ thị thứ nhất:\n$AB \\leftrightarrow 74$, $AC \\leftrightarrow 73$, $AD \\leftrightarrow 76$, $BE \\leftrightarrow 45$, $CF \\leftrightarrow 32$, $DE \\leftrightarrow 65$, $DG \\leftrightarrow 61$, $EG \\leftrightarrow 51$, $FG \\leftrightarrow 21$.\nTất cả đều khớp $1\\text{-}1$ với $9$ cạnh của đồ thị thứ hai, nên hai đồ thị đẳng cấu (đáp án A). Lưu ý: Ảnh gốc khoanh nhầm B.",
    "source_image": "assets/exam_gallery/highres/De_09/Cau_040.webp",
    "image": "assets/mad101_fe_diagrams/MAD101_DE09_040.webp"
  },
  {
    "id": "MAD101_DE09_041",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 9,
    "chapter_name": "Đề 09: MAD101_SU26_B5_FE_RE (50 câu)",
    "topic": "Number Theory / Modular Arithmetic",
    "question": "Find the greatest common divisor of $2^3 \\cdot 3^2 \\cdot 5 \\cdot 7$ and $2^4 \\cdot 5^2 \\cdot 11^3$",
    "question_vn": "Tìm ước chung lớn nhất (greatest common divisor) của $2^3 \\cdot 3^2 \\cdot 5 \\cdot 7$ và $2^4 \\cdot 5^2 \\cdot 11^3$",
    "options": {
      "A": "120",
      "B": "40",
      "C": "360",
      "D": "2310"
    },
    "options_vn": {
      "A": "120",
      "B": "40",
      "C": "360",
      "D": "2310"
    },
    "correct": "B",
    "note": "Phân tích ra thừa số nguyên tố:\n- $x = 2^3 \\cdot 3^2 \\cdot 5^1 \\cdot 7^1$\n- $y = 2^4 \\cdot 5^2 \\cdot 11^3$\nƯớc chung lớn nhất lấy các thừa số nguyên tố chung với số mũ nhỏ nhất:\n$$\\gcd(x, y) = 2^{\\min(3,4)} \\cdot 5^{\\min(1,2)} = 2^3 \\cdot 5^1 = 8 \\cdot 5 = 40.$$\nChọn B.",
    "source_image": "assets/exam_gallery/highres/De_09/Cau_041.webp"
  },
  {
    "id": "MAD101_DE09_042",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 9,
    "chapter_name": "Đề 09: MAD101_SU26_B5_FE_RE (50 câu)",
    "topic": "Sets, Functions & Sequences / Matrices",
    "question": "Let $A = \\{0, 2, 4, 6, 8, 10\\}$, $B = \\{1, 2, 3, 4, 5, 6\\}$ and $C = \\{1, 2, 3, 4, 5, 7, 8, 9\\}$.\n\nFind $(A \\cup B) \\cap C$.",
    "question_vn": "Cho $A = \\{0, 2, 4, 6, 8, 10\\}$, $B = \\{1, 2, 3, 4, 5, 6\\}$ và $C = \\{1, 2, 3, 4, 5, 7, 8, 9\\}$.\n\nTìm $(A \\cup B) \\cap C$.",
    "options": {
      "A": "{0, 1, 2, 3, 4, 5, 6}",
      "B": "{1, 2, 3, 4, 5, 8}",
      "C": "{1, 2, 3, 4, 5}",
      "D": "{1, 2, 3, 4, 5, 6, 8}"
    },
    "options_vn": {
      "A": "{0, 1, 2, 3, 4, 5, 6}",
      "B": "{1, 2, 3, 4, 5, 8}",
      "C": "{1, 2, 3, 4, 5}",
      "D": "{1, 2, 3, 4, 5, 6, 8}"
    },
    "correct": "B",
    "note": "Hợp của $A$ và $B$ là:\n$$A \\cup B = \\{0, 1, 2, 3, 4, 5, 6, 8, 10\\}.$$\nGiao với tập $C = \\{1, 2, 3, 4, 5, 7, 8, 9\\}$ gồm các phần tử xuất hiện ở cả hai tập:\n$$(A \\cup B) \\cap C = \\{1, 2, 3, 4, 5, 8\\}.$$\nLưu ý $6 \\notin C$ và $7, 9 \\notin A \\cup B$. Chọn B.",
    "source_image": "assets/exam_gallery/highres/De_09/Cau_042.webp"
  },
  {
    "id": "MAD101_DE09_043",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 9,
    "chapter_name": "Đề 09: MAD101_SU26_B5_FE_RE (50 câu)",
    "topic": "Number Theory / Modular Arithmetic",
    "question": "How many $0$s are there at the end of $24!$?",
    "question_vn": "Có bao nhiêu chữ số $0$ ở tận cùng của $24!$?",
    "options": {
      "A": "3",
      "B": "4",
      "C": "5",
      "D": "6",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "3",
      "B": "4",
      "C": "5",
      "D": "6",
      "E": "Không có đáp án nào ở trên đúng"
    },
    "correct": "B",
    "note": "Số chữ số $0$ tận cùng của $24!$ bằng số mũ của $10$ trong phân tích thừa số nguyên tố của $24!$, tức bằng số mũ của $5$ (vì số mũ của $2$ luôn lớn hơn):\n$$v_5(24!) = \\left\\lfloor \\frac{24}{5} \\right\\rfloor + \\left\\lfloor \\frac{24}{25} \\right\\rfloor = 4 + 0 = 4.$$\n(Các bội của $5$ từ $1$ đến $24$ là $5, 10, 15, 20$). Chọn B.",
    "source_image": "assets/exam_gallery/highres/De_09/Cau_043.webp"
  },
  {
    "id": "MAD101_DE09_044",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 9,
    "chapter_name": "Đề 09: MAD101_SU26_B5_FE_RE (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "Find all values of $m$ and $n$ such that the complete bi-partite graph $K_{m,n}$ have Hamilton circuits.",
    "question_vn": "Tìm tất cả các giá trị của $m$ và $n$ sao cho đồ thị hai phía đầy đủ (complete bipartite graph) $K_{m,n}$ có chu trình Hamilton (Hamilton circuits).",
    "options": {
      "A": "None of the other choices is correct",
      "B": "m=n and m ≥ 2",
      "C": "m=n and m ≥ 3",
      "D": "m>n and n≥ 2",
      "E": "m>n and n ≥ 3"
    },
    "options_vn": {
      "A": "Không có đáp án nào ở trên đúng",
      "B": "$m = n$ và $m \\ge 2$",
      "C": "$m = n$ và $m \\ge 3$",
      "D": "$m > n$ và $n \\ge 2$",
      "E": "$m > n$ và $n \\ge 3$"
    },
    "correct": "B",
    "note": "Trong đồ thị hai phía $K_{m,n}$, mọi chu trình phải đi luân phiên qua hai tập đỉnh nên số đỉnh đi qua ở hai phía phải bằng nhau. Để chu trình đi qua tất cả các đỉnh (chu trình Hamilton), bắt buộc $m = n$. Ngoài ra, đồ thị đơn có chu trình cần ít nhất $3$ đỉnh; với đồ thị hai phía độ dài chu trình nhỏ nhất là $4$, tương ứng $m = n = 2$ ($K_{2,2} \\cong C_4$ có chu trình Hamilton), còn $K_{1,1}$ chỉ có $2$ đỉnh nên không có chu trình đơn. Vậy điều kiện là $m = n$ và $m \\ge 2$. Chọn B.",
    "source_image": "assets/exam_gallery/highres/De_09/Cau_044.webp"
  },
  {
    "id": "MAD101_DE09_045",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 9,
    "chapter_name": "Đề 09: MAD101_SU26_B5_FE_RE (50 câu)",
    "topic": "Trees / MST (Prim, Kruskal) & Traversals",
    "question": "What is the total weight of a minimum spanning tree produced by the graph below?",
    "question_vn": "Tổng trọng số của cây khung nhỏ nhất (minimum spanning tree) thu được từ đồ thị bên dưới là bao nhiêu?",
    "options": {
      "A": "19",
      "B": "15",
      "C": "14",
      "D": "16",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "19",
      "B": "15",
      "C": "14",
      "D": "16",
      "E": "Không có đáp án nào ở trên đúng"
    },
    "correct": "D",
    "note": "Đồ thị có $6$ đỉnh $A, B, C, D, E, F$ nên cây khung nhỏ nhất gồm $5$ cạnh. Áp dụng thuật toán Kruskal (sắp xếp cạnh theo trọng số tăng dần và không tạo chu trình):\n1. Chọn $AB$ (trọng số $1$).\n2. Chọn $BE$ (trọng số $2$).\n3. Bỏ $AE$ (trọng số $3$) vì tạo chu trình $A-B-E$.\n4. Trong các cạnh trọng số $4$ ($AD, BD, DE, CE$): chọn $AD$ ($4$) để nối $D$, bỏ $BD, DE$ vì tạo chu trình, chọn $CE$ ($4$) để nối $C$.\n5. Chọn $CF$ (trọng số $5$) để nối $F$.\nTổng trọng số $= 1 + 2 + 4 + 4 + 5 = 16$. Chọn D.",
    "source_image": "assets/exam_gallery/highres/De_09/Cau_045.webp",
    "image": "assets/mad101_fe_diagrams/MAD101_DE09_045.webp"
  },
  {
    "id": "MAD101_DE09_046",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 9,
    "chapter_name": "Đề 09: MAD101_SU26_B5_FE_RE (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Choose a tuple of values of $p, q, r, s$ such that the proposition\n$$(p \\to q) \\land (r \\to s)$$\nis True.",
    "question_vn": "Chọn một bộ giá trị của $p, q, r, s$ sao cho mệnh đề\n$$(p \\to q) \\land (r \\to s)$$\nđúng (True).",
    "options": {
      "A": "p=s=F, q=r=T",
      "B": "None of the mentioned",
      "C": "p=q=r=T, s=F",
      "D": "p= q= r=s=F",
      "E": "p=s=T, q=r=F"
    },
    "options_vn": {
      "A": "p=s=F, q=r=T",
      "B": "Không có đáp án nào ở trên",
      "C": "p=q=r=T, s=F",
      "D": "p= q= r=s=F",
      "E": "p=s=T, q=r=F"
    },
    "correct": "D",
    "note": "Thử lần lượt từng phương án vào biểu thức $(p \\to q) \\land (r \\to s)$:\n- A ($p=F, q=T, r=T, s=F$): $(F \\to T) \\land (T \\to F) = T \\land F = F$.\n- C ($p=T, q=T, r=T, s=F$): $(T \\to T) \\land (T \\to F) = T \\land F = F$.\n- D ($p=F, q=F, r=F, s=F$): $(F \\to F) \\land (F \\to F) = T \\land T = T$.\n- E ($p=T, q=F, r=F, s=T$): $(T \\to F) \\land (F \\to T) = F \\land T = F$.\nVậy đáp án đúng là D. Lưu ý: Ảnh gốc khoanh nhầm A.",
    "source_image": "assets/exam_gallery/highres/De_09/Cau_046.webp"
  },
  {
    "id": "MAD101_DE09_047",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 9,
    "chapter_name": "Đề 09: MAD101_SU26_B5_FE_RE (50 câu)",
    "topic": "Algorithms & Complexity",
    "question": "There are $4$ coins among which there is a counterfeit coin that is either heavier or lighter than the others. With a balance scale, how many weighings are needed to determine the counterfeit coin? (No need to determine the weight of the counterfeit coin).",
    "question_vn": "Có $4$ đồng xu, trong đó có một đồng xu giả nặng hơn hoặc nhẹ hơn các đồng xu còn lại. Dùng cân đĩa hai bên, cần ít nhất bao nhiêu lần cân để xác định đồng xu giả? (Không cần xác định đồng xu giả nặng hơn hay nhẹ hơn).",
    "options": {
      "A": "None of the other choices is correct",
      "B": "2",
      "C": "1",
      "D": "3",
      "E": "4"
    },
    "options_vn": {
      "A": "Không có đáp án nào ở trên đúng",
      "B": "2",
      "C": "1",
      "D": "3",
      "E": "4"
    },
    "correct": "B",
    "note": "Một lần cân chỉ có $3$ kết quả ($<, =, >$), không thể phân biệt $4$ đồng xu nên cần ít nhất $2$ lần cân. Chiến lược $2$ lần cân với $4$ đồng xu $c_1, c_2, c_3, c_4$:\n- Lần 1: cân $c_1$ với $c_2$.\n  + Nếu bằng nhau: $c_1, c_2$ là xu thật, xu giả thuộc $\\{c_3, c_4\\}$. Lần 2 cân $c_3$ với $c_1$: nếu lệch thì $c_3$ giả, nếu bằng thì $c_4$ giả.\n  + Nếu lệch nhau: $c_3, c_4$ là xu thật, xu giả thuộc $\\{c_1, c_2\\}$. Lần 2 cân $c_1$ với $c_3$: nếu lệch thì $c_1$ giả, nếu bằng thì $c_2$ giả.\nVậy chỉ cần $2$ lần cân. Chọn B.",
    "source_image": "assets/exam_gallery/highres/De_09/Cau_047.webp"
  },
  {
    "id": "MAD101_DE09_048",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 9,
    "chapter_name": "Đề 09: MAD101_SU26_B5_FE_RE (50 câu)",
    "topic": "Sets, Functions & Sequences / Matrices",
    "question": "Let\n$$a_n = 2^n + 4(3^n) + n \\quad \\text{for } n = 0, 1, 2, \\dots$$\nFind $a_0$, $a_2$ and $a_4$.",
    "question_vn": "Cho\n$$a_n = 2^n + 4(3^n) + n \\quad \\text{với } n = 0, 1, 2, \\dots$$\nTìm $a_0$, $a_2$ và $a_4$.",
    "options": {
      "A": "5, 42, 430",
      "B": "5, 36, 430",
      "C": "5, 42, 344",
      "D": "None of the other choices is correct",
      "E": "5, 36, 344"
    },
    "options_vn": {
      "A": "5, 42, 430",
      "B": "5, 36, 430",
      "C": "5, 42, 344",
      "D": "Không có đáp án nào ở trên đúng",
      "E": "5, 36, 344"
    },
    "correct": "C",
    "note": "Thay lần lượt $n = 0, 2, 4$ vào công thức $a_n = 2^n + 4(3^n) + n$:\n- $a_0 = 2^0 + 4(3^0) + 0 = 1 + 4 + 0 = 5$.\n- $a_2 = 2^2 + 4(3^2) + 2 = 4 + 36 + 2 = 42$.\n- $a_4 = 2^4 + 4(3^4) + 4 = 16 + 4 \\cdot 81 + 4 = 16 + 324 + 4 = 344$.\nVậy kết quả là $5, 42, 344$ (đáp án C). Lưu ý: Ảnh gốc khoanh nhầm A.",
    "source_image": "assets/exam_gallery/highres/De_09/Cau_048.webp"
  },
  {
    "id": "MAD101_DE09_049",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 9,
    "chapter_name": "Đề 09: MAD101_SU26_B5_FE_RE (50 câu)",
    "topic": "Trees / MST (Prim, Kruskal) & Traversals",
    "question": "How many edges must be removed from the graph $K_5$ to produce a spanning tree?",
    "question_vn": "Phải xóa bao nhiêu cạnh khỏi đồ thị $K_5$ để thu được một cây khung (spanning tree)?",
    "options": {
      "A": "3",
      "B": "7",
      "C": "None of the other choices is correct",
      "D": "5",
      "E": "4",
      "F": "6"
    },
    "options_vn": {
      "A": "3",
      "B": "7",
      "C": "Không có đáp án nào ở trên đúng",
      "D": "5",
      "E": "4",
      "F": "6"
    },
    "correct": "F",
    "note": "Đồ thị đầy đủ $K_5$ có $5$ đỉnh và $\\binom{5}{2} = \\frac{5 \\times 4}{2} = 10$ cạnh. Một cây khung trên $5$ đỉnh luôn có đúng $5 - 1 = 4$ cạnh. Do đó số cạnh cần xóa là $10 - 4 = 6$. Chọn F.",
    "source_image": "assets/exam_gallery/highres/De_09/Cau_049.webp"
  },
  {
    "id": "MAD101_DE09_050",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 9,
    "chapter_name": "Đề 09: MAD101_SU26_B5_FE_RE (50 câu)",
    "topic": "Induction & Recursion",
    "question": "A formula for the sum of the first $n$ even positive integers is _____\n\n(i) $n(n+1)$\n(ii) $(n+1)^2$\n(iii) $(n-1)^2$\n(iv) $2n^2$",
    "question_vn": "Công thức tính tổng của $n$ số nguyên dương chẵn đầu tiên là _____\n\n(i) $n(n+1)$\n(ii) $(n+1)^2$\n(iii) $(n-1)^2$\n(iv) $2n^2$",
    "options": {
      "A": "(ii)",
      "B": "(iv)",
      "C": "(i)",
      "D": "(iii)"
    },
    "options_vn": {
      "A": "(ii)",
      "B": "(iv)",
      "C": "(i)",
      "D": "(iii)"
    },
    "correct": "C",
    "note": "Tổng của $n$ số nguyên dương chẵn đầu tiên là:\n$$2 + 4 + 6 + \\dots + 2n = 2(1 + 2 + \\dots + n) = 2 \\cdot \\frac{n(n+1)}{2} = n(n+1).$$\nVí dụ với $n = 2$: $2 + 4 = 6 = 2(2+1)$, khớp với (i) (còn (iv) cho $2 \\cdot 2^2 = 8 \\ne 6$). Vậy đáp án đúng là C. Lưu ý: Ảnh gốc khoanh nhầm B.",
    "source_image": "assets/exam_gallery/highres/De_09/Cau_050.webp"
  },
  {
    "id": "MAD101_DE10_001",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 10,
    "chapter_name": "Đề 10: MAD101_SU26_RE_289152 (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "How many rows appear in a truth table for the compound proposition\n$$(p \\land q \\land \\neg r) \\lor (\\neg p \\leftrightarrow s) \\lor (s \\rightarrow q) \\text{ ?}$$",
    "question_vn": "Có bao nhiêu hàng xuất hiện trong bảng chân trị (truth table) cho mệnh đề phức hợp\n$$(p \\land q \\land \\neg r) \\lor (\\neg p \\leftrightarrow s) \\lor (s \\rightarrow q) \\text{ ?}$$",
    "options": {
      "A": "4",
      "B": "8",
      "C": "16",
      "D": "32",
      "E": "64"
    },
    "options_vn": {
      "A": "4",
      "B": "8",
      "C": "16",
      "D": "32",
      "E": "64"
    },
    "correct": "C",
    "note": "Mệnh đề phức hợp chứa $4$ biến mệnh đề phân biệt là $p, q, r, s$. Với mỗi biến có $2$ giá trị chân lý ($T$ hoặc $F$), số hàng của bảng chân trị là $2^4 = 16$. Đáp án đúng là **C**.",
    "source_image": "assets/exam_gallery/highres/De_10/Cau_001.webp"
  },
  {
    "id": "MAD101_DE10_002",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 10,
    "chapter_name": "Đề 10: MAD101_SU26_RE_289152 (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Find a proposition with the given truth table\n\n| $p$ | $q$ | ? |\n| :---: | :---: | :---: |\n| T | T | T |\n| T | F | T |\n| F | T | T |\n| F | F | F |\n\n(i) $p \\rightarrow q$\n(ii) $q \\rightarrow p$\n(iii) $p \\rightarrow \\neg q$\n(iv) $\\neg p \\rightarrow q$",
    "question_vn": "Tìm mệnh đề có bảng chân trị (truth table) đã cho:\n\n| $p$ | $q$ | ? |\n| :---: | :---: | :---: |\n| T | T | T |\n| T | F | T |\n| F | T | T |\n| F | F | F |\n\n(i) $p \\rightarrow q$\n(ii) $q \\rightarrow p$\n(iii) $p \\rightarrow \\neg q$\n(iv) $\\neg p \\rightarrow q$",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "correct": "D",
    "note": "Bảng chân trị chỉ nhận giá trị $F$ khi cả $p = F$ và $q = F$, còn lại đều là $T$, đây chính là bảng chân trị của phép tuyển $p \\lor q$.\nTa có $\\neg p \\rightarrow q \\equiv \\neg(\\neg p) \\lor q \\equiv p \\lor q$.\nDo đó (iv) đúng. Đáp án đúng là **D**.",
    "source_image": "assets/exam_gallery/highres/De_10/Cau_002.webp"
  },
  {
    "id": "MAD101_DE10_003",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 10,
    "chapter_name": "Đề 10: MAD101_SU26_RE_289152 (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Find the negation of the following proposition\n\"Messi both scored and assisted yesterday.\"",
    "question_vn": "Tìm phủ định (negation) của mệnh đề sau:\n\"Hôm qua Messi vừa ghi bàn vừa kiến tạo.\"",
    "options": {
      "A": "Messi did not score or Messi did not assist yesterday.",
      "B": "Messi assisted but did not score yesterday.",
      "C": "Messi scored but did not assist yesterday.",
      "D": "Messi did not score and also did not assist yesterday."
    },
    "options_vn": {
      "A": "Hôm qua Messi không ghi bàn hoặc Messi không kiến tạo.",
      "B": "Hôm qua Messi đã kiến tạo nhưng không ghi bàn.",
      "C": "Hôm qua Messi đã ghi bàn nhưng không kiến tạo.",
      "D": "Hôm qua Messi không ghi bàn và cũng không kiến tạo."
    },
    "correct": "A",
    "note": "Đặt $p$: \"Hôm qua Messi ghi bàn\", $q$: \"Hôm qua Messi kiến tạo\". Mệnh đề ban đầu là $p \\land q$.\nTheo luật De Morgan, phủ định của $p \\land q$ là $\\neg(p \\land q) \\equiv \\neg p \\lor \\neg q$, tức là \"Hôm qua Messi không ghi bàn hoặc Messi không kiến tạo\". Đáp án đúng là **A**.",
    "source_image": "assets/exam_gallery/highres/De_10/Cau_003.webp"
  },
  {
    "id": "MAD101_DE10_004",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 10,
    "chapter_name": "Đề 10: MAD101_SU26_RE_289152 (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Assume that the domain of $x$ consists of all integer numbers.\nWhich proposition is true?\n\n(i) $\\forall x(x > 2x)$\n(ii) $\\forall x(x > -x)$\n(iii) $\\forall x(x^2 \\ge x)$\n(iv) $\\forall x(x^2 \\ge 2x)$",
    "question_vn": "Giả sử miền giá trị (domain) của $x$ gồm tất cả các số nguyên. Mệnh đề nào sau đây là đúng?\n\n(i) $\\forall x(x > 2x)$\n(ii) $\\forall x(x > -x)$\n(iii) $\\forall x(x^2 \\ge x)$\n(iv) $\\forall x(x^2 \\ge 2x)$",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "correct": "C",
    "note": "Kiểm tra từng mệnh đề với $x \\in \\mathbb{Z}$:\n- (i) Sai với $x = 1$ vì $1 > 2$ là sai.\n- (ii) Sai với $x = 0$ vì $0 > 0$ là sai.\n- (iii) Ta có $x^2 - x = x(x - 1)$. Vì $x$ và $x - 1$ là hai số nguyên liên tiếp nên tích $x(x - 1) \\ge 0$ với mọi $x \\in \\mathbb{Z}$ (không có số nguyên nào nằm giữa $0$ và $1$). Do đó $x^2 \\ge x$ đúng với mọi số nguyên $x$.\n- (iv) Sai với $x = 1$ vì $1^2 \\ge 2$ là sai.\nĐáp án đúng là **C**.",
    "source_image": "assets/exam_gallery/highres/De_10/Cau_004.webp"
  },
  {
    "id": "MAD101_DE10_005",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 10,
    "chapter_name": "Đề 10: MAD101_SU26_RE_289152 (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Let $P(x)$ be the statement \"$x$ passed Discrete Mathematics\",\n$Q(x)$ be the statement \"$x$ passed Calculus\".\nTranslate the sentence into a logical expression\n\"Some student has not passed Discrete Mathematics and Calculus\".\n\n(i) $\\exists x(\\neg P(x) \\land \\neg Q(x))$\n(ii) $\\exists x(\\neg P(x) \\lor \\neg Q(x))$\n(iii) $\\forall x(\\neg P(x) \\land \\neg Q(x))$\n(iv) $\\forall x(\\neg P(x) \\lor \\neg Q(x))$",
    "question_vn": "Cho $P(x)$ là vị từ \"$x$ đã qua môn Toán rời rạc\" và $Q(x)$ là vị từ \"$x$ đã qua môn Giải tích\".\nHãy dịch câu sau sang biểu thức logic:\n\"Có một sinh viên nào đó chưa qua môn Toán rời rạc và Giải tích\".\n\n(i) $\\exists x(\\neg P(x) \\land \\neg Q(x))$\n(ii) $\\exists x(\\neg P(x) \\lor \\neg Q(x))$\n(iii) $\\forall x(\\neg P(x) \\land \\neg Q(x))$\n(iv) $\\forall x(\\neg P(x) \\lor \\neg Q(x))$",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "A",
    "note": "Cụm từ \"Some student\" tương ứng với lượng từ tồn tại $\\exists x$.\nCâu \"has not passed Discrete Mathematics and Calculus\" được hiểu là sinh viên $x$ đó không qua môn Toán rời rạc ($\\neg P(x)$) và không qua môn Giải tích ($\\neg Q(x)$), kết hợp lại thành $\\exists x(\\neg P(x) \\land \\neg Q(x))$, tức là (i). Đáp án đúng là **A**.",
    "source_image": "assets/exam_gallery/highres/De_10/Cau_005.webp"
  },
  {
    "id": "MAD101_DE10_006",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 10,
    "chapter_name": "Đề 10: MAD101_SU26_RE_289152 (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Let $L(x,y) =$ \"student $x$ is good at subject $y$\"\n$F(x,y) =$ \"$x$ and $y$ are friends\".\nWhat is logical expression of the sentence\n\"No student has a friend who is good at every subject\"?\n\n(i) $\\neg \\forall x \\exists y (F(x,y) \\land \\forall z L(y,z))$\n(ii) $\\neg \\exists x \\exists y (F(x,y) \\land \\forall z L(y,z))$\n(iii) $\\neg \\exists x \\forall y (F(x,y) \\land \\forall z L(y,z))$",
    "question_vn": "Cho $L(x,y) =$ \"sinh viên $x$ giỏi môn học $y$\" và $F(x,y) =$ \"$x$ và $y$ là bạn bè\".\nBiểu thức logic của câu \"Không có sinh viên nào có một người bạn giỏi tất cả các môn học\" là gì?\n\n(i) $\\neg \\forall x \\exists y (F(x,y) \\land \\forall z L(y,z))$\n(ii) $\\neg \\exists x \\exists y (F(x,y) \\land \\forall z L(y,z))$\n(iii) $\\neg \\exists x \\forall y (F(x,y) \\land \\forall z L(y,z))$",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "Không có lựa chọn nào khác đúng"
    },
    "correct": "B",
    "note": "Câu \"Có một sinh viên $x$ có một người bạn $y$ giỏi mọi môn học $z$\" được biểu diễn bởi $\\exists x \\exists y (F(x,y) \\land \\forall z L(y,z))$.\nDo đó phủ định \"Không có sinh viên nào có một người bạn giỏi tất cả các môn học\" là $\\neg \\exists x \\exists y (F(x,y) \\land \\forall z L(y,z))$, tương ứng với (ii). Đáp án đúng là **B**.",
    "source_image": "assets/exam_gallery/highres/De_10/Cau_006.webp"
  },
  {
    "id": "MAD101_DE10_007",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 10,
    "chapter_name": "Đề 10: MAD101_SU26_RE_289152 (50 câu)",
    "topic": "Logic / Propositional & Predicate Logic",
    "question": "Find the negation of\n$$\\exists x \\forall y (P(x,y) \\leftrightarrow \\neg Q(x,y))$$\n\n(i) $\\forall x \\exists y (P(x,y) \\leftrightarrow \\neg Q(x,y))$\n(ii) $\\exists x \\forall y (P(x,y) \\oplus \\neg Q(x,y))$\n(iii) $\\forall x \\exists y (P(x,y) \\oplus \\neg Q(x,y))$\n(iv) $\\exists x \\forall y (P(x,y) \\leftrightarrow Q(x,y))$",
    "question_vn": "Tìm phủ định (negation) của biểu thức:\n$$\\exists x \\forall y (P(x,y) \\leftrightarrow \\neg Q(x,y))$$\n\n(i) $\\forall x \\exists y (P(x,y) \\leftrightarrow \\neg Q(x,y))$\n(ii) $\\exists x \\forall y (P(x,y) \\oplus \\neg Q(x,y))$\n(iii) $\\forall x \\exists y (P(x,y) \\oplus \\neg Q(x,y))$\n(iv) $\\exists x \\forall y (P(x,y) \\leftrightarrow Q(x,y))$",
    "options": {
      "A": "(iii)",
      "B": "(i)",
      "C": "(ii)",
      "D": "(iv)",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "(iii)",
      "B": "(i)",
      "C": "(ii)",
      "D": "(iv)",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "A",
    "note": "Áp dụng quy tắc phủ định lượng từ và tương đương $\\neg(A \\leftrightarrow B) \\equiv A \\oplus B$:\n$$\\neg [\\exists x \\forall y (P(x,y) \\leftrightarrow \\neg Q(x,y))] \\equiv \\forall x \\exists y \\neg (P(x,y) \\leftrightarrow \\neg Q(x,y)) \\equiv \\forall x \\exists y (P(x,y) \\oplus \\neg Q(x,y))$$\nBiểu thức này chính là (iii). Đáp án đúng là **A**.",
    "source_image": "assets/exam_gallery/highres/De_10/Cau_007.webp"
  },
  {
    "id": "MAD101_DE10_008",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 10,
    "chapter_name": "Đề 10: MAD101_SU26_RE_289152 (50 câu)",
    "topic": "Proofs & Rules of Inference",
    "question": "Which statement(s) in the following is NOT a rule of inference?\n\n(i) If you know $P$ and $P \\rightarrow Q$, you may write down $Q$.\n(ii) If you know $\\neg Q$ and $P \\rightarrow Q$, you may write down $P$.\n(iii) If you know $(P \\lor Q)$ and $\\neg P$, you may write down $Q$.\n(iv) If you know $P$ and $Q$, you may write down $P \\land Q$.",
    "question_vn": "Phát biểu nào sau đây KHÔNG phải là một quy tắc suy diễn (rule of inference)?\n\n(i) Nếu biết $P$ và $P \\rightarrow Q$, ta có thể suy ra $Q$.\n(ii) Nếu biết $\\neg Q$ và $P \\rightarrow Q$, ta có thể suy ra $P$.\n(iii) Nếu biết $(P \\lor Q)$ và $\\neg P$, ta có thể suy ra $Q$.\n(iv) Nếu biết $P$ và $Q$, ta có thể suy ra $P \\land Q$.",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "B",
    "note": "Kiểm tra từng quy tắc:\n- (i) Là quy tắc khẳng định (Modus Ponens): hợp lệ.\n- (ii) Từ $\\neg Q$ và $P \\rightarrow Q$, theo quy tắc phủ định (Modus Tollens) ta chỉ suy ra được $\\neg P$, KHÔNG thể suy ra $P$. Do đó (ii) sai.\n- (iii) Là quy tắc tam đoạn luận rời (Disjunctive Syllogism): hợp lệ.\n- (iv) Là quy tắc hội (Conjunction): hợp lệ.\nĐáp án đúng là **B**.",
    "source_image": "assets/exam_gallery/highres/De_10/Cau_008.webp"
  },
  {
    "id": "MAD101_DE10_009",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 10,
    "chapter_name": "Đề 10: MAD101_SU26_RE_289152 (50 câu)",
    "topic": "Sets, Functions & Sequences / Matrices",
    "question": "Let $A = \\{1, 2, 3\\}$; $B = \\{1, 2\\}$. What is $A \\times B$?\n\n(i) $\\{(1,1), (1,2), (2,1), (2,2), (3,1), (3,2)\\}$\n(ii) $\\{(1,1), (3,2), (2,1), (2,2), (3,1), (3,2)\\}$\n(iii) $\\{(1,1), (1,3), (2,1), (2,2), (3,1), (3,2)\\}$\n(iv) $\\{(1,1), (3,2), (2,1), (2,2), (3,1), (1,3)\\}$",
    "question_vn": "Cho $A = \\{1, 2, 3\\}$; $B = \\{1, 2\\}$. Tích Đề-các (Cartesian product) $A \\times B$ là gì?\n\n(i) $\\{(1,1), (1,2), (2,1), (2,2), (3,1), (3,2)\\}$\n(ii) $\\{(1,1), (3,2), (2,1), (2,2), (3,1), (3,2)\\}$\n(iii) $\\{(1,1), (1,3), (2,1), (2,2), (3,1), (3,2)\\}$\n(iv) $\\{(1,1), (3,2), (2,1), (2,2), (3,1), (1,3)\\}$",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "correct": "A",
    "note": "Tích Đề-các $A \\times B = \\{(a, b) \\mid a \\in A, b \\in B\\}$.\nVới $A = \\{1, 2, 3\\}$ và $B = \\{1, 2\\}$, ta có $3 \\times 2 = 6$ cặp có thứ tự:\n$$\\{(1,1), (1,2), (2,1), (2,2), (3,1), (3,2)\\}$$\nTương ứng với (i). Đáp án đúng là **A**.",
    "source_image": "assets/exam_gallery/highres/De_10/Cau_009.webp"
  },
  {
    "id": "MAD101_DE10_010",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 10,
    "chapter_name": "Đề 10: MAD101_SU26_RE_289152 (50 câu)",
    "topic": "Sets, Functions & Sequences / Matrices",
    "question": "Let $U=\\{0, 1, 2, 3, 4, 5, 6, 7, 8, 9\\}$. Let $A, B$ be subsets of $U$. The bit string representation of $A$ is $1010101010$, and the bit string representation of $B$ is $0101010101$. Find the set $A - B$.",
    "question_vn": "Cho tập vũ trụ $U=\\{0, 1, 2, 3, 4, 5, 6, 7, 8, 9\\}$ và $A, B$ là các tập con của $U$. Biểu diễn chuỗi bit (bit string representation) của $A$ là $1010101010$, và của $B$ là $0101010101$. Tìm tập hợp $A - B$.",
    "options": {
      "A": "$\\{0, 1, 2, 3, 4, 5, 6, 7, 8, 9\\}$",
      "B": "$\\{0, 2, 4, 6, 8\\}$",
      "C": "$\\{1, 3, 5, 7, 9\\}$",
      "D": "The empty set",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "$\\{0, 1, 2, 3, 4, 5, 6, 7, 8, 9\\}$",
      "B": "$\\{0, 2, 4, 6, 8\\}$",
      "C": "$\\{1, 3, 5, 7, 9\\}$",
      "D": "Tập rỗng",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "B",
    "note": "Theo thứ tự phần tử của $U = \\{0, 1, 2, 3, 4, 5, 6, 7, 8, 9\\}$:\n- Chuỗi bit của $A$ là $1010101010 \\Rightarrow A = \\{0, 2, 4, 6, 8\\}$.\n- Chuỗi bit của $B$ là $0101010101 \\Rightarrow B = \\{1, 3, 5, 7, 9\\}$.\nVì $A$ và $B$ rời nhau ($A \\cap B = \\emptyset$) nên $A - B = A = \\{0, 2, 4, 6, 8\\}$. Đáp án đúng là **B**.",
    "source_image": "assets/exam_gallery/highres/De_10/Cau_010.webp"
  },
  {
    "id": "MAD101_DE10_011",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 10,
    "chapter_name": "Đề 10: MAD101_SU26_RE_289152 (50 câu)",
    "topic": "Sets, Functions & Sequences / Matrices",
    "question": "Which statement is true for all sets $A$ and $B$?\n\n(i) $A \\setminus (A \\cap B) = A \\setminus B$\n(ii) $A \\setminus (A \\cup B) = A \\setminus B$",
    "question_vn": "Phát biểu nào sau đây đúng với mọi tập hợp $A$ và $B$?\n\n(i) $A \\setminus (A \\cap B) = A \\setminus B$\n(ii) $A \\setminus (A \\cup B) = A \\setminus B$",
    "options": {
      "A": "Only (i)",
      "B": "Only (ii)",
      "C": "Both (i) and (ii)",
      "D": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "Chỉ (i)",
      "B": "Chỉ (ii)",
      "C": "Cả (i) và (ii)",
      "D": "Không có lựa chọn nào khác đúng"
    },
    "correct": "A",
    "note": "- Với (i): $A \\setminus (A \\cap B) = A \\cap (A \\cap B)^c = A \\cap (A^c \\cup B^c) = (A \\cap A^c) \\cup (A \\cap B^c) = \\emptyset \\cup (A \\setminus B) = A \\setminus B$. Do đó (i) đúng.\n- Với (ii): Vì $A \\subseteq A \\cup B$ nên $A \\setminus (A \\cup B) = \\emptyset$, nói chung khác $A \\setminus B$ (ví dụ $A = \\{1\\}, B = \\emptyset$). Do đó (ii) sai.\nĐáp án đúng là **A**.",
    "source_image": "assets/exam_gallery/highres/De_10/Cau_011.webp"
  },
  {
    "id": "MAD101_DE10_012",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 10,
    "chapter_name": "Đề 10: MAD101_SU26_RE_289152 (50 câu)",
    "topic": "Sets, Functions & Sequences / Matrices",
    "question": "Which rules are functions?\n\n(i) $f: \\mathbb{Z} \\rightarrow \\mathbb{R}, \\quad f(x) = 1/(x^2 - 5)$\n(ii) $f: \\mathbb{Z} \\rightarrow \\mathbb{Z}, \\quad f(x) = 1/(x^2 - 5)$\n(iii) $f: \\mathbb{Z} \\rightarrow \\mathbb{Z}, \\quad f(x) = 1/(x^2 - 4)$\n(iv) $f: \\mathbb{Z} \\rightarrow \\mathbb{R}, \\quad f(x) = 1/(x^2 - 4)$",
    "question_vn": "Quy tắc nào sau đây là hàm số (function)?\n\n(i) $f: \\mathbb{Z} \\rightarrow \\mathbb{R}, \\quad f(x) = 1/(x^2 - 5)$\n(ii) $f: \\mathbb{Z} \\rightarrow \\mathbb{Z}, \\quad f(x) = 1/(x^2 - 5)$\n(iii) $f: \\mathbb{Z} \\rightarrow \\mathbb{Z}, \\quad f(x) = 1/(x^2 - 4)$\n(iv) $f: \\mathbb{Z} \\rightarrow \\mathbb{R}, \\quad f(x) = 1/(x^2 - 4)$",
    "options": {
      "A": "(ii)",
      "B": "(iv)",
      "C": "(i)",
      "D": "(iii)"
    },
    "options_vn": {
      "A": "(ii)",
      "B": "(iv)",
      "C": "(i)",
      "D": "(iii)"
    },
    "correct": "C",
    "note": "Một quy tắc $f: A \\to B$ là hàm số nếu nó xác định với mọi $x \\in A$ và cho giá trị duy nhất thuộc $B$:\n- (i) Với mọi $x \\in \\mathbb{Z}$, $x^2 \\neq 5$ nên $1/(x^2 - 5)$ luôn xác định và thuộc $\\mathbb{R}$. Đây là hàm số.\n- (ii) Không thuộc $\\mathbb{Z}$ (ví dụ $f(0) = -1/5 \\notin \\mathbb{Z}$).\n- (iii) và (iv) Không xác định tại $x = \\pm 2 \\in \\mathbb{Z}$.\nĐáp án đúng là **C**.",
    "source_image": "assets/exam_gallery/highres/De_10/Cau_012.webp"
  },
  {
    "id": "MAD101_DE10_013",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 10,
    "chapter_name": "Đề 10: MAD101_SU26_RE_289152 (50 câu)",
    "topic": "Sets, Functions & Sequences / Matrices",
    "question": "Which of the following rules is a function from $\\mathbb{N}$ to $\\mathbb{N}$?\n\n(i) $f(n) = n - 1$\n(ii) $f(n) = \\frac{n^2 - 1}{n - 1}$\n(iii) $f(n) = 2n + 1$\n(iv) $f(n) = \\pm n$",
    "question_vn": "Quy tắc nào sau đây là một hàm số (function) từ $\\mathbb{N}$ vào $\\mathbb{N}$?\n\n(i) $f(n) = n - 1$\n(ii) $f(n) = \\frac{n^2 - 1}{n - 1}$\n(iii) $f(n) = 2n + 1$\n(iv) $f(n) = \\pm n$",
    "options": {
      "A": "(iii)",
      "B": "(i)",
      "C": "(ii)",
      "D": "(iv)"
    },
    "options_vn": {
      "A": "(iii)",
      "B": "(i)",
      "C": "(ii)",
      "D": "(iv)"
    },
    "correct": "A",
    "note": "Kiểm tra từng quy tắc từ $\\mathbb{N}$ vào $\\mathbb{N}$:\n- (i) Tại $n = 0$, $f(0) = -1 \\notin \\mathbb{N}$ (hoặc nếu $\\mathbb{N} = \\{1, 2, \\dots\\}$ thì $f(1) = 0 \\notin \\mathbb{N}$).\n- (ii) Không xác định tại $n = 1 \\in \\mathbb{N}$ vì mẫu số bằng $0$.\n- (iii) Với mọi $n \\in \\mathbb{N}$, $2n + 1$ xác định duy nhất và thuộc $\\mathbb{N}$. Đây là hàm số hợp lệ.\n- (iv) Với $n \\neq 0$, cho tới hai giá trị $+n$ và $-n$, không phải hàm số.\nĐáp án đúng là **A**.",
    "source_image": "assets/exam_gallery/highres/De_10/Cau_013.webp"
  },
  {
    "id": "MAD101_DE10_014",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 10,
    "chapter_name": "Đề 10: MAD101_SU26_RE_289152 (50 câu)",
    "topic": "Sets, Functions & Sequences / Matrices",
    "question": "Find the sum\n$$\\sum_{i=0}^{2} \\sum_{j=1}^{3} (2i + j)$$",
    "question_vn": "Tính tổng\n$$\\sum_{i=0}^{2} \\sum_{j=1}^{3} (2i + j)$$",
    "options": {
      "A": "40",
      "B": "32",
      "C": "24",
      "D": "36",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "40",
      "B": "32",
      "C": "24",
      "D": "36",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "D",
    "note": "Tính tổng theo từng giá trị của $i$:\n- Với $i = 0$: $(0+1) + (0+2) + (0+3) = 6$.\n- Với $i = 1$: $(2+1) + (2+2) + (2+3) = 3 + 4 + 5 = 12$.\n- Với $i = 2$: $(4+1) + (4+2) + (4+3) = 5 + 6 + 7 = 18$.\nTổng cộng: $6 + 12 + 18 = 36$. Đáp án đúng là **D**.",
    "source_image": "assets/exam_gallery/highres/De_10/Cau_014.webp"
  },
  {
    "id": "MAD101_DE10_015",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 10,
    "chapter_name": "Đề 10: MAD101_SU26_RE_289152 (50 câu)",
    "topic": "Algorithms & Complexity",
    "question": "Given the algorithm\n\n```text\nProcedure tt(a_1, a_2, ..., a_n integers)\n  i := 1\n  while (i <= n) and (a_i != a_{i+1}) do\n    i := i + 1\n  if i > n then print(0)\n  else print(i)\n```\n\nIf the input is the list $\\{1, 3, 5, 5, 4, 4, 4, 6, 9\\}$, what is the output?",
    "question_vn": "Cho thuật toán sau:\n\n```text\nProcedure tt(a_1, a_2, ..., a_n integers)\n  i := 1\n  while (i <= n) and (a_i != a_{i+1}) do\n    i := i + 1\n  if i > n then print(0)\n  else print(i)\n```\n\nNếu đầu vào là danh sách $\\{1, 3, 5, 5, 4, 4, 4, 6, 9\\}$, kết quả xuất ra là gì?",
    "options": {
      "A": "3",
      "B": "5",
      "C": "4",
      "D": "1",
      "E": "0",
      "F": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "3",
      "B": "5",
      "C": "4",
      "D": "1",
      "E": "0",
      "F": "Không có lựa chọn nào khác đúng"
    },
    "correct": "A",
    "note": "Đặt $a_1 = 1, a_2 = 3, a_3 = 5, a_4 = 5, \\dots$ ($n = 9$):\n- Khởi tạo $i := 1$: $a_1 = 1 \\neq a_2 = 3 \\Rightarrow i := 2$.\n- Với $i = 2$: $a_2 = 3 \\neq a_3 = 5 \\Rightarrow i := 3$.\n- Với $i = 3$: $a_3 = 5 = a_4 = 5$, điều kiện vòng lặp sai nên dừng.\nVì $i = 3 \\le 9$, thuật toán thực hiện nhánh `else print(i)` và in ra $3$. Đáp án đúng là **A**.",
    "source_image": "assets/exam_gallery/highres/De_10/Cau_015.webp"
  },
  {
    "id": "MAD101_DE10_016",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 10,
    "chapter_name": "Đề 10: MAD101_SU26_RE_289152 (50 câu)",
    "topic": "Algorithms & Complexity",
    "question": "Given the Binary search algorithm:\n\n```text\nProcedure Binarysearch(a_1 < a_2 < ... < a_n, x: integer)\n  i := 1\n  j := n\n  while (i < j)\n    m := floor((i + j) / 2)\n    if x > a_m then i := m + 1\n    else j := m\n  if x = a_i then location := i\n  else location := 0\n```\n\nIf input $= 2, 4, 5, 7, 8, 9, 10, 13$ and $x = 8$, after the second time of dividing into sublists, the sublist to be considered is \\_\\_\\_",
    "question_vn": "Cho thuật toán tìm kiếm nhị phân (Binary search):\n\n```text\nProcedure Binarysearch(a_1 < a_2 < ... < a_n, x: integer)\n  i := 1\n  j := n\n  while (i < j)\n    m := floor((i + j) / 2)\n    if x > a_m then i := m + 1\n    else j := m\n  if x = a_i then location := i\n  else location := 0\n```\n\nNếu đầu vào là $2, 4, 5, 7, 8, 9, 10, 13$ và $x = 8$, sau lần chia danh sách con thứ hai, danh sách con cần xét tiếp theo là \\_\\_\\_",
    "options": {
      "A": "8, 9",
      "B": "8, 9, 10",
      "C": "5, 7, 8",
      "D": "7, 8"
    },
    "options_vn": {
      "A": "8, 9",
      "B": "8, 9, 10",
      "C": "5, 7, 8",
      "D": "7, 8"
    },
    "correct": "A",
    "note": "Danh sách gồm $n = 8$ phần tử: $a_1=2, a_2=4, a_3=5, a_4=7, a_5=8, a_6=9, a_7=10, a_8=13$. Khởi tạo $i = 1, j = 8$.\n- Lần chia thứ 1: $m = \\lfloor (1 + 8)/2 \\rfloor = 4$, $a_4 = 7$. Vì $x = 8 > 7$ nên $i := 4 + 1 = 5$, giữ $j = 8$. Danh sách con là $a_5..a_8 = (8, 9, 10, 13)$.\n- Lần chia thứ 2: $m = \\lfloor (5 + 8)/2 \\rfloor = 6$, $a_6 = 9$. Vì $x = 8 \\le 9$ nên $j := m = 6$, giữ $i = 5$. Danh sách con tiếp theo là $a_5..a_6 = (8, 9)$.\nĐáp án đúng là **A**.",
    "source_image": "assets/exam_gallery/highres/De_10/Cau_016.webp"
  },
  {
    "id": "MAD101_DE10_017",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 10,
    "chapter_name": "Đề 10: MAD101_SU26_RE_289152 (50 câu)",
    "topic": "Algorithms & Complexity",
    "question": "Suppose that $f(n)$ is $O(\\log n)$, $g(n)$ is $O(1)$ and $h(n)$ is $O(n)$.\nFind the best big-$O$ estimate of\n$$f(n)^{g(n)} + \\frac{h(n)}{g(n)}$$\n\n(i) $O(\\log n)$\n(ii) $O(n)$\n(iii) $O(n \\log n)$\n(iv) $O(n^2)$\n(v) $O(n^2 \\log n)$",
    "question_vn": "Giả sử $f(n)$ là $O(\\log n)$, $g(n)$ là $O(1)$ và $h(n)$ là $O(n)$.\nTìm đánh giá big-$O$ tốt nhất cho\n$$f(n)^{g(n)} + \\frac{h(n)}{g(n)}$$\n\n(i) $O(\\log n)$\n(ii) $O(n)$\n(iii) $O(n \\log n)$\n(iv) $O(n^2)$\n(v) $O(n^2 \\log n)$",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)",
      "E": "(v)"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)",
      "E": "(v)"
    },
    "correct": "B",
    "note": "Vì $g(n)$ là $O(1)$ (bị chặn bởi hằng số $C > 0$), nên:\n- $f(n)^{g(n)} = O((\\log n)^C)$, hàm này tăng chậm hơn bất kỳ đa thức bậc dương nào của $n$, do đó $O((\\log n)^C) \\subseteq O(n)$.\n- $\\frac{h(n)}{g(n)}$ có bậc tăng là $O(n)$.\nVậy tổng $f(n)^{g(n)} + \\frac{h(n)}{g(n)}$ có đánh giá big-$O$ tốt nhất là $O(n)$, tương ứng với (ii). Đáp án đúng là **B**.",
    "source_image": "assets/exam_gallery/highres/De_10/Cau_017.webp"
  },
  {
    "id": "MAD101_DE10_018",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 10,
    "chapter_name": "Đề 10: MAD101_SU26_RE_289152 (50 câu)",
    "topic": "Algorithms & Complexity",
    "question": "What is the time complexity of the following algorithm segment, given that the running times of Instructions A, B and C are $O(n)$, $O(\\log n)$ and $O(n \\log n)$, respectively?\n\n```text\nInstruction A\nif n < 10 then\n  Instruction B\nelse\n  Instruction C\nend\n```\n\n(i) $O(\\log n)$\n(ii) $O(n)$\n(iii) $O(n \\log n)$\n(iv) $O(n^2)$",
    "question_vn": "Độ phức tạp thời gian (time complexity) của đoạn thuật toán sau là gì, biết thời gian chạy của các lệnh A, B và C lần lượt là $O(n)$, $O(\\log n)$ và $O(n \\log n)$?\n\n```text\nInstruction A\nif n < 10 then\n  Instruction B\nelse\n  Instruction C\nend\n```\n\n(i) $O(\\log n)$\n(ii) $O(n)$\n(iii) $O(n \\log n)$\n(iv) $O(n^2)$",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "correct": "C",
    "note": "Khi xét độ phức tạp tiệm cận với $n$ đủ lớn ($n \\ge 10$), chương trình thực thi `Instruction A` với thời gian $O(n)$ và nhánh `else` (`Instruction C`) với thời gian $O(n \\log n)$.\nTổng độ phức tạp thời gian là $O(n) + O(n \\log n) = O(\\max(n, n \\log n)) = O(n \\log n)$, tương ứng với (iii). Đáp án đúng là **C**.",
    "source_image": "assets/exam_gallery/highres/De_10/Cau_018.webp"
  },
  {
    "id": "MAD101_DE10_019",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 10,
    "chapter_name": "Đề 10: MAD101_SU26_RE_289152 (50 câu)",
    "topic": "Number Theory / Modular Arithmetic",
    "question": "Find the quotient $q$ and remainder $r$ when $-98$ is divided by $5$.",
    "question_vn": "Tìm thương (quotient) $q$ và số dư (remainder) $r$ khi chia $-98$ cho $5$.",
    "options": {
      "A": "$q = -20, r = 2$",
      "B": "$q = -19, r = -3$",
      "C": "$q = -20, r = -2$",
      "D": "$q = -19, r = 3$",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "$q = -20, r = 2$",
      "B": "$q = -19, r = -3$",
      "C": "$q = -20, r = -2$",
      "D": "$q = -19, r = 3$",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "A",
    "note": "Theo thuật toán chia (Division Algorithm), khi chia $a = -98$ cho $d = 5$, ta viết $a = d q + r$ với $0 \\le r < 5$:\n$$-98 = 5 \\cdot (-20) + 2$$\nVì $0 \\le 2 < 5$ nên thương là $q = -20$ và số dư là $r = 2$. Đáp án đúng là **A**.",
    "source_image": "assets/exam_gallery/highres/De_10/Cau_019.webp"
  },
  {
    "id": "MAD101_DE10_020",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 10,
    "chapter_name": "Đề 10: MAD101_SU26_RE_289152 (50 câu)",
    "topic": "Number Theory / Modular Arithmetic",
    "question": "Consider an encryption scheme using the function $f(p) = 7p + 3 \\bmod 26$.\nEncrypt the message \"LN\"",
    "question_vn": "Xét một sơ đồ mã hóa sử dụng hàm $f(p) = 7p + 3 \\bmod 26$.\nHãy mã hóa thông điệp \"LN\".",
    "options": {
      "A": "AX",
      "B": "ZW",
      "C": "CX",
      "D": "CQ",
      "E": "ZG"
    },
    "options_vn": {
      "A": "AX",
      "B": "ZW",
      "C": "CX",
      "D": "CQ",
      "E": "ZG"
    },
    "correct": "D",
    "note": "Đánh số bảng chữ cái từ $A = 0, B = 1, \\dots, Z = 25$:\n- Chữ cái `L` có $p = 11$: $f(11) = (7 \\cdot 11 + 3) \\bmod 26 = 80 \\bmod 26 = 2$ (vì $80 = 3 \\cdot 26 + 2$), tương ứng với chữ cái `C`.\n- Chữ cái `N` có $p = 13$: $f(13) = (7 \\cdot 13 + 3) \\bmod 26 = 94 \\bmod 26 = 16$ (vì $94 = 3 \\cdot 26 + 16$), tương ứng với chữ cái `Q`.\nDo đó thông điệp mã hóa là `CQ`. Đáp án đúng là **D**.",
    "source_image": "assets/exam_gallery/highres/De_10/Cau_020.webp"
  },
  {
    "id": "MAD101_DE10_021",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 10,
    "chapter_name": "Đề 10: MAD101_SU26_RE_289152 (50 câu)",
    "topic": "Number Theory / Modular Arithmetic",
    "question": "Find the exponent of $2$ in the prime factorization of $20!$.",
    "question_vn": "Tìm số mũ (exponent) của $2$ trong phân tích thừa số nguyên tố của $20!$.",
    "options": {
      "A": "18",
      "B": "20",
      "C": "16",
      "D": "17",
      "E": "22"
    },
    "options_vn": {
      "A": "18",
      "B": "20",
      "C": "16",
      "D": "17",
      "E": "22"
    },
    "correct": "A",
    "note": "Áp dụng công thức Legendre, số mũ của thừa số nguyên tố $p = 2$ trong $20!$ là:\n$$v_2(20!) = \\left\\lfloor \\frac{20}{2} \\right\\rfloor + \\left\\lfloor \\frac{20}{4} \\right\\rfloor + \\left\\lfloor \\frac{20}{8} \\right\\rfloor + \\left\\lfloor \\frac{20}{16} \\right\\rfloor = 10 + 5 + 2 + 1 = 18$$\nĐáp án đúng là **A**.",
    "source_image": "assets/exam_gallery/highres/De_10/Cau_021.webp"
  },
  {
    "id": "MAD101_DE10_022",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 10,
    "chapter_name": "Đề 10: MAD101_SU26_RE_289152 (50 câu)",
    "topic": "Number Theory / Modular Arithmetic",
    "question": "For two positive integers $a$ and $b$, we say that $a$ is relatively prime to $b$ if $\\gcd(a, b) = 1$.\nHow many positive integers that are less than $15$ and relatively prime to $15$?",
    "question_vn": "Với hai số nguyên dương $a$ và $b$, ta nói $a$ nguyên tố cùng nhau (relatively prime) với $b$ nếu $\\gcd(a, b) = 1$.\nCó bao nhiêu số nguyên dương nhỏ hơn $15$ và nguyên tố cùng nhau với $15$?",
    "options": {
      "A": "6",
      "B": "8",
      "C": "12",
      "D": "10",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "6",
      "B": "8",
      "C": "12",
      "D": "10",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "B",
    "note": "Số lượng các số nguyên dương nhỏ hơn $15$ và nguyên tố cùng nhau với $15$ chính là giá trị hàm phi Euler $\\varphi(15)$.\nVì $15 = 3 \\cdot 5$ nên:\n$$\\varphi(15) = (3 - 1)(5 - 1) = 2 \\cdot 4 = 8$$\n(Cụ thể gồm các số: $1, 2, 4, 7, 8, 11, 13, 14$). Đáp án đúng là **B**.",
    "source_image": "assets/exam_gallery/highres/De_10/Cau_022.webp"
  },
  {
    "id": "MAD101_DE10_023",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 10,
    "chapter_name": "Đề 10: MAD101_SU26_RE_289152 (50 câu)",
    "topic": "Number Theory / Modular Arithmetic",
    "question": "To compute $9^{14} \\bmod 21$ using the modular exponentiation algorithm, the remainders CHOSEN for the last calculation are \\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_",
    "question_vn": "Để tính $9^{14} \\bmod 21$ bằng thuật toán lũy thừa theo modulo (modular exponentiation algorithm), các số dư ĐƯỢC CHỌN cho phép tính cuối cùng là \\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_",
    "options": {
      "A": "9, 18",
      "B": "9, 18, 9",
      "C": "9, 18, 9, 18",
      "D": "18, 9, 18",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "9, 18",
      "B": "9, 18, 9",
      "C": "9, 18, 9, 18",
      "D": "18, 9, 18",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "D",
    "note": "Biểu diễn số mũ $14$ dưới dạng nhị phân: $14 = (1110)_2 = 0 \\cdot 2^0 + 1 \\cdot 2^1 + 1 \\cdot 2^2 + 1 \\cdot 2^3$.\nTính các lũy thừa bình phương liên tiếp theo $\\bmod 21$ (từ bit thấp đến bit cao):\n- $9^1 \\bmod 21 = 9$ (bit $a_0 = 0 \\Rightarrow$ không chọn)\n- $9^2 \\bmod 21 = 81 \\bmod 21 = 18$ (bit $a_1 = 1 \\Rightarrow$ chọn $18$)\n- $9^4 \\bmod 21 = 18^2 \\bmod 21 = 324 \\bmod 21 = 9$ (bit $a_2 = 1 \\Rightarrow$ chọn $9$)\n- $9^8 \\bmod 21 = 9^2 \\bmod 21 = 81 \\bmod 21 = 18$ (bit $a_3 = 1 \\Rightarrow$ chọn $18$)\nVậy các số dư được chọn là $18, 9, 18$. Đáp án đúng là **D**.",
    "source_image": "assets/exam_gallery/highres/De_10/Cau_023.webp"
  },
  {
    "id": "MAD101_DE10_024",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 10,
    "chapter_name": "Đề 10: MAD101_SU26_RE_289152 (50 câu)",
    "topic": "Number Theory / Modular Arithmetic",
    "question": "Convert $11101$ in binary representation to base $16$ representation.",
    "question_vn": "Chuyển đổi số $11101$ ở hệ nhị phân (binary) sang biểu diễn hệ cơ số $16$ (hexadecimal).",
    "options": {
      "A": "1D",
      "B": "E1",
      "C": "1E",
      "D": "D1"
    },
    "options_vn": {
      "A": "1D",
      "B": "E1",
      "C": "1E",
      "D": "D1"
    },
    "correct": "A",
    "note": "Nhóm từng cụm $4$ bit từ phải sang trái (thêm $0$ vào đầu nếu thiếu):\n$$11101_2 = 0001\\,1101_2$$\n- $0001_2 = 1_{16}$\n- $1101_2 = 8 + 4 + 1 = 13_{10} = \\text{D}_{16}$\nVậy kết quả là $\\text{1D}_{16}$. Đáp án đúng là **A**.",
    "source_image": "assets/exam_gallery/highres/De_10/Cau_024.webp"
  },
  {
    "id": "MAD101_DE10_025",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 10,
    "chapter_name": "Đề 10: MAD101_SU26_RE_289152 (50 câu)",
    "topic": "Induction & Recursion",
    "question": "Let $P(n)$ be the statement that\n$$1^2 + 3^2 + 5^2 + \\dots + (2n + 1)^2 = \\frac{(n + 1)(2n + 1)(2n + 3)}{3}$$\nfor the nonnegative integer $n$.\nFor a proof by mathematical induction, assume that $P(k)$ is true for some integer $k \\ge 0$. What do you need to prove in the inductive step?\n\n(i) $1^2 + 3^2 + 5^2 + \\dots + (2k + 1)^2 = \\frac{(k + 1)(2k + 1)(2k + 3)}{3}$\n(ii) $1^2 + 3^2 + 5^2 + \\dots + (2k - 1)^2 = \\frac{k(2k - 1)(2n + 1)}{3}$\n(iii) $1^2 + 3^2 + 5^2 + \\dots + (2k + 3)^2 = \\frac{(k + 2)(2k + 3)(2k + 5)}{3}$",
    "question_vn": "Cho $P(n)$ là phát biểu\n$$1^2 + 3^2 + 5^2 + \\dots + (2n + 1)^2 = \\frac{(n + 1)(2n + 1)(2n + 3)}{3}$$\nvới số nguyên không âm $n$.\nĐể chứng minh bằng quy nạp toán học (mathematical induction), giả sử $P(k)$ đúng với một số nguyên $k \\ge 0$ nào đó. Bạn cần chứng minh điều gì trong bước quy nạp (inductive step)?\n\n(i) $1^2 + 3^2 + 5^2 + \\dots + (2k + 1)^2 = \\frac{(k + 1)(2k + 1)(2k + 3)}{3}$\n(ii) $1^2 + 3^2 + 5^2 + \\dots + (2k - 1)^2 = \\frac{k(2k - 1)(2n + 1)}{3}$\n(iii) $1^2 + 3^2 + 5^2 + \\dots + (2k + 3)^2 = \\frac{(k + 2)(2k + 3)(2k + 5)}{3}$",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "Không có lựa chọn nào khác đúng"
    },
    "correct": "C",
    "note": "Trong bước quy nạp, từ giả thiết quy nạp $P(k)$ đúng, ta cần chứng minh $P(k + 1)$ cũng đúng.\nThay $n = k + 1$ vào $P(n)$, số hạng cuối bên vế trái là $(2(k+1)+1)^2 = (2k+3)^2$, còn vế phải trở thành:\n$$\\frac{((k+1)+1)(2(k+1)+1)(2(k+1)+3)}{3} = \\frac{(k+2)(2k+3)(2k+5)}{3}$$\nBiểu thức này chính là (iii). Đáp án đúng là **C**.",
    "source_image": "assets/exam_gallery/highres/De_10/Cau_025.webp"
  },
  {
    "id": "MAD101_DE10_026",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 10,
    "chapter_name": "Đề 10: MAD101_SU26_RE_289152 (50 câu)",
    "topic": "Induction & Recursion",
    "question": "Find a recursive definition for the sequence $\\{a_n = 1 + (-1)^n\\}$, $n = 0, 1, 2, \\dots$\n\n(i) $a_0 = 0, a_1 = 2, a_n = a_{n-2}$ for $n > 1$\n(ii) $a_0 = 2, a_1 = 0, a_n = a_{n-2}$ for $n > 1$\n(iii) $a_0 = 2, a_n = a_{n-1} - 2$ for $n > 0$",
    "question_vn": "Tìm định nghĩa đệ quy (recursive definition) cho dãy số $\\{a_n = 1 + (-1)^n\\}$, $n = 0, 1, 2, \\dots$\n\n(i) $a_0 = 0, a_1 = 2, a_n = a_{n-2}$ với $n > 1$\n(ii) $a_0 = 2, a_1 = 0, a_n = a_{n-2}$ với $n > 1$\n(iii) $a_0 = 2, a_n = a_{n-1} - 2$ với $n > 0$",
    "options": {
      "A": "(iii)",
      "B": "(i)",
      "C": "(ii)",
      "D": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "(iii)",
      "B": "(i)",
      "C": "(ii)",
      "D": "Không có lựa chọn nào khác đúng"
    },
    "correct": "C",
    "note": "Ta tính các số hạng đầu của dãy $a_n = 1 + (-1)^n$:\n- $a_0 = 1 + (-1)^0 = 2$\n- $a_1 = 1 + (-1)^1 = 0$\n- $a_2 = 1 + (-1)^2 = 2 = a_0$\n- $a_3 = 1 + (-1)^3 = 0 = a_1$\n\nDo $(-1)^n = (-1)^{n-2}$, ta có $a_n = a_{n-2}$ với mọi $n > 1$, cùng điều kiện đầu $a_0 = 2, a_1 = 0$. Đây chính là định nghĩa (ii). Chọn C.",
    "source_image": "assets/exam_gallery/highres/De_10/Cau_026.webp"
  },
  {
    "id": "MAD101_DE10_027",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 10,
    "chapter_name": "Đề 10: MAD101_SU26_RE_289152 (50 câu)",
    "topic": "Induction & Recursion",
    "question": "Given the function $f$ defined recursively as follows:\n$$f(n) = 1 + f(n - 1)f(n - 2) - 2f(n - 1), \\quad n = 3, 4, \\dots$$\nwith $f(1) = 1$, $f(2) = -1$. Find $f(5)$.",
    "question_vn": "Cho hàm $f$ được định nghĩa đệ quy như sau:\n$$f(n) = 1 + f(n - 1)f(n - 2) - 2f(n - 1), \\quad n = 3, 4, \\dots$$\nvới $f(1) = 1$, $f(2) = -1$. Tìm $f(5)$.",
    "options": {
      "A": "2",
      "B": "1",
      "C": "-1",
      "D": "None of the other choices is correct",
      "E": "5"
    },
    "options_vn": {
      "A": "2",
      "B": "1",
      "C": "-1",
      "D": "Không có lựa chọn nào khác đúng",
      "E": "5"
    },
    "correct": "B",
    "note": "Áp dụng công thức truy hồi lần lượt từ $n = 3$ đến $n = 5$:\n- $f(3) = 1 + f(2)f(1) - 2f(2) = 1 + (-1)(1) - 2(-1) = 1 - 1 + 2 = 2$\n- $f(4) = 1 + f(3)f(2) - 2f(3) = 1 + (2)(-1) - 2(2) = 1 - 2 - 4 = -5$\n- $f(5) = 1 + f(4)f(3) - 2f(4) = 1 + (-5)(2) - 2(-5) = 1 - 10 + 10 = 1$\n\nVậy $f(5) = 1$. Chọn B.",
    "source_image": "assets/exam_gallery/highres/De_10/Cau_027.webp"
  },
  {
    "id": "MAD101_DE10_028",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 10,
    "chapter_name": "Đề 10: MAD101_SU26_RE_289152 (50 câu)",
    "topic": "Induction & Recursion",
    "question": "When applying the recursive algorithm for computing $\\gcd(4, 14)$, how many times is the function $\\gcd$ called?\n\n```text\nprocedure gcd(a, b: nonnegative integers with a < b)\nif a = 0 then gcd(a, b) := b;\nelse gcd(a, b) := gcd(b mod a, a);\n```",
    "question_vn": "Khi áp dụng thuật toán đệ quy (recursive algorithm) để tính $\\gcd(4, 14)$, hàm $\\gcd$ được gọi bao nhiêu lần?\n\n```text\nprocedure gcd(a, b: nonnegative integers with a < b)\nif a = 0 then gcd(a, b) := b;\nelse gcd(a, b) := gcd(b mod a, a);\n```",
    "options": {
      "A": "3",
      "B": "2",
      "C": "4",
      "D": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "3",
      "B": "2",
      "C": "4",
      "D": "Không có lựa chọn nào khác đúng"
    },
    "correct": "A",
    "note": "Theo dõi các lần gọi hàm $\\gcd$:\n1. Lần gọi 1: $\\gcd(4, 14)$. Vì $a = 4 \\neq 0$, gọi $\\gcd(14 \\bmod 4, 4) = \\gcd(2, 4)$.\n2. Lần gọi 2: $\\gcd(2, 4)$. Vì $a = 2 \\neq 0$, gọi $\\gcd(4 \\bmod 2, 2) = \\gcd(0, 2)$.\n3. Lần gọi 3: $\\gcd(0, 2)$. Vì $a = 0$, trả về $2$ và dừng.\n\nTổng cộng hàm $\\gcd$ được gọi $3$ lần. Chọn A.",
    "source_image": "assets/exam_gallery/highres/De_10/Cau_028.webp"
  },
  {
    "id": "MAD101_DE10_029",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 10,
    "chapter_name": "Đề 10: MAD101_SU26_RE_289152 (50 câu)",
    "topic": "Induction & Recursion",
    "question": "Find the output of the recursive algorithm if input $n = 5$.\n\n```text\nprocedure TT(n: integer);\nIf n=1 then f(1):= - 1\nelse f(n):=f(n-1)*n;\n```",
    "question_vn": "Tìm đầu ra (output) của thuật toán đệ quy (recursive algorithm) với đầu vào $n = 5$.\n\n```text\nprocedure TT(n: integer);\nIf n=1 then f(1):= - 1\nelse f(n):=f(n-1)*n;\n```",
    "options": {
      "A": "-120",
      "B": "-240",
      "C": "0",
      "D": "120",
      "E": "240"
    },
    "options_vn": {
      "A": "-120",
      "B": "-240",
      "C": "0",
      "D": "120",
      "E": "240"
    },
    "correct": "A",
    "note": "Tính các giá trị của $f(n)$:\n- $f(1) = -1$\n- $f(2) = f(1) \\cdot 2 = -2$\n- $f(3) = f(2) \\cdot 3 = -6$\n- $f(4) = f(3) \\cdot 4 = -24$\n- $f(5) = f(4) \\cdot 5 = -120$\n\n(Tổng quát $f(n) = -n!$). Vậy với $n = 5$, kết quả là $-120$. Chọn A.",
    "source_image": "assets/exam_gallery/highres/De_10/Cau_029.webp"
  },
  {
    "id": "MAD101_DE10_030",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 10,
    "chapter_name": "Đề 10: MAD101_SU26_RE_289152 (50 câu)",
    "topic": "Counting / Combinatorics & Probability",
    "question": "Consider the functions $f: \\{1, 2, 3, 4\\} \\to \\{1, 2, 3, 4, 5, 6, 7, 8\\}$. How many one-to-one functions that are **increasing**?",
    "question_vn": "Xét các hàm số $f: \\{1, 2, 3, 4\\} \\to \\{1, 2, 3, 4, 5, 6, 7, 8\\}$. Có bao nhiêu hàm đơn ánh (one-to-one function) và **tăng ngặt** (increasing)?",
    "options": {
      "A": "70",
      "B": "85",
      "C": "60",
      "D": "90",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "70",
      "B": "85",
      "C": "60",
      "D": "90",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "A",
    "note": "Một hàm đơn ánh và tăng (tức $f(1) < f(2) < f(3) < f(4)$) được xác định duy nhất bằng cách chọn $4$ giá trị phân biệt từ tập đích $\\{1, 2, \\dots, 8\\}$, rồi gán theo thứ tự tăng dần cho $f(1), f(2), f(3), f(4)$.\nSố hàm thỏa mãn là tổ hợp chập $4$ của $8$:\n$$C(8, 4) = \\binom{8}{4} = \\frac{8 \\cdot 7 \\cdot 6 \\cdot 5}{4!} = 70$$\nChọn A.",
    "source_image": "assets/exam_gallery/highres/De_10/Cau_030.webp"
  },
  {
    "id": "MAD101_DE10_031",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 10,
    "chapter_name": "Đề 10: MAD101_SU26_RE_289152 (50 câu)",
    "topic": "Counting / Combinatorics & Probability",
    "question": "Find the number of positive integers that do not exceed 2016 and are divisible by 7 or 9.",
    "question_vn": "Tìm số lượng các số nguyên dương không vượt quá 2016 và chia hết cho 7 hoặc 9.",
    "options": {
      "A": "512",
      "B": "288",
      "C": "224",
      "D": "480",
      "E": "64",
      "F": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "512",
      "B": "288",
      "C": "224",
      "D": "480",
      "E": "64",
      "F": "Không có lựa chọn nào khác đúng"
    },
    "correct": "D",
    "note": "Áp dụng nguyên lý bù trừ (Inclusion-Exclusion Principle) cho các số nguyên dương từ $1$ đến $2016$:\n- Số bội của $7$: $\\lfloor 2016 / 7 \\rfloor = 288$\n- Số bội của $9$: $\\lfloor 2016 / 9 \\rfloor = 224$\n- Vì $\\gcd(7, 9) = 1$, số bội chung của $7$ và $9$ (tức bội của $63$): $\\lfloor 2016 / 63 \\rfloor = 32$\n\nSố lượng số chia hết cho $7$ hoặc $9$ là:\n$$288 + 224 - 32 = 480$$\nChọn D.",
    "source_image": "assets/exam_gallery/highres/De_10/Cau_031.webp"
  },
  {
    "id": "MAD101_DE10_032",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 10,
    "chapter_name": "Đề 10: MAD101_SU26_RE_289152 (50 câu)",
    "topic": "Recurrence Relations",
    "question": "A young pair of rabbits (one of each sex) is placed on an island. A pair of rabbits does not breed until they are 2 month old. After they are 2 month old they will produce 2 pairs of rabbits each month. Find the number of pairs of rabbits after 5 months.",
    "question_vn": "Một cặp thỏ non (một đực, một cái) được thả lên một hòn đảo. Một cặp thỏ không sinh sản cho đến khi đủ 2 tháng tuổi. Sau khi đủ 2 tháng tuổi, mỗi tháng chúng sinh ra 2 cặp thỏ con. Tìm số cặp thỏ sau 5 tháng.",
    "options": {
      "A": "11",
      "B": "13",
      "C": "21",
      "D": "20"
    },
    "options_vn": {
      "A": "11",
      "B": "13",
      "C": "21",
      "D": "20"
    },
    "correct": "C",
    "note": "Gọi $a_n$ là số cặp thỏ sau $n$ tháng ($n \\ge 0$):\n- Tại $n = 0$ (ban đầu): $a_0 = 1$ cặp.\n- Sau $1$ tháng ($n = 1$): cặp ban đầu mới $1$ tháng tuổi nên chưa sinh sản, $a_1 = 1$.\n- Từ tháng $n \\ge 2$: mọi cặp thỏ đã tồn tại từ tháng $n - 2$ (tức $a_{n-2}$ cặp) đều đã đủ $\\ge 2$ tháng tuổi và mỗi cặp sinh thêm $2$ cặp mới, nên ta có hệ thức truy hồi:\n$$a_n = a_{n-1} + 2a_{n-2}$$\nTính lần lượt:\n- $a_2 = a_1 + 2a_0 = 1 + 2(1) = 3$\n- $a_3 = a_2 + 2a_1 = 3 + 2(1) = 5$\n- $a_4 = a_3 + 2a_2 = 5 + 2(3) = 11$\n- $a_5 = a_4 + 2a_3 = 11 + 2(5) = 21$\n\nVậy sau $5$ tháng có $21$ cặp thỏ. Chọn C.",
    "source_image": "assets/exam_gallery/highres/De_10/Cau_032.webp"
  },
  {
    "id": "MAD101_DE10_033",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 10,
    "chapter_name": "Đề 10: MAD101_SU26_RE_289152 (50 câu)",
    "topic": "Recurrence Relations",
    "question": "Find $f(2)$ if $f(8) = 14$ and $f(n) = 3f(n/2) - n - 2$.",
    "question_vn": "Tìm $f(2)$ biết $f(8) = 14$ và $f(n) = 3f(n/2) - n - 2$.",
    "options": {
      "A": "8",
      "B": "14",
      "C": "14/3",
      "D": "22/9",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "8",
      "B": "14",
      "C": "14/3",
      "D": "22/9",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "C",
    "note": "Thay $n = 8$ và $n = 4$ vào hệ thức truy hồi:\n- Với $n = 8$: $f(8) = 3f(4) - 8 - 2 \\implies 14 = 3f(4) - 10 \\implies 3f(4) = 24 \\implies f(4) = 8$.\n- Với $n = 4$: $f(4) = 3f(2) - 4 - 2 \\implies 8 = 3f(2) - 6 \\implies 3f(2) = 14 \\implies f(2) = \\frac{14}{3}$.\n\nChọn C.",
    "source_image": "assets/exam_gallery/highres/De_10/Cau_033.webp"
  },
  {
    "id": "MAD101_DE10_034",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 10,
    "chapter_name": "Đề 10: MAD101_SU26_RE_289152 (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "Let $n > 2$. Which of the following graphs has the most number of edges?",
    "question_vn": "Cho $n > 2$. Đồ thị nào sau đây có nhiều cạnh nhất?",
    "options": {
      "A": "$K_{n,n}$",
      "B": "$C_n$",
      "C": "$K_n$",
      "D": "$Q_n$",
      "E": "$W_n$",
      "F": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "$K_{n,n}$",
      "B": "$C_n$",
      "C": "$K_n$",
      "D": "$Q_n$",
      "E": "$W_n$",
      "F": "Không có lựa chọn nào khác đúng"
    },
    "correct": "D",
    "note": "Số cạnh của các đồ thị với $n > 2$ ($n \\ge 3$):\n- $K_{n,n}$ (đồ thị hai phía đầy đủ): $n^2$ cạnh\n- $C_n$ (đồ thị chu trình): $n$ cạnh\n- $K_n$ (đồ thị đầy đủ): $\\frac{n(n-1)}{2}$ cạnh\n- $Q_n$ (đồ thị siêu lập phương - hypercube): $n \\cdot 2^{n-1}$ cạnh\n- $W_n$ (đồ thị bánh xe - wheel): $2n$ cạnh\n\nVì với mọi $n \\ge 3$, ta luôn có $2^{n-1} > n$ (chẳng hạn tại $n=3$: $2^2 = 4 > 3$, và $2^{n-1}$ tăng theo hàm mũ), suy ra $n \\cdot 2^{n-1} > n^2 > \\max\\left(\\frac{n(n-1)}{2}, 2n, n\\right)$.\nDo đó $Q_n$ luôn có số cạnh lớn nhất. Chọn D.",
    "source_image": "assets/exam_gallery/highres/De_10/Cau_034.webp"
  },
  {
    "id": "MAD101_DE10_035",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 10,
    "chapter_name": "Đề 10: MAD101_SU26_RE_289152 (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "Let $G$ be a graph with 12 vertices such that two of the vertices are of degree 3 and the remaining vertices are of degree 4. How many edges does $G$ have?",
    "question_vn": "Cho $G$ là một đồ thị có 12 đỉnh, trong đó có 2 đỉnh bậc 3 và các đỉnh còn lại đều có bậc 4. Hỏi $G$ có bao nhiêu cạnh?",
    "options": {
      "A": "20",
      "B": "21",
      "C": "22",
      "D": "23",
      "E": "None of the other choices"
    },
    "options_vn": {
      "A": "20",
      "B": "21",
      "C": "22",
      "D": "23",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "D",
    "note": "Trong $12$ đỉnh có $2$ đỉnh bậc $3$ và $10$ đỉnh bậc $4$.\nTheo Định lý bắt tay (Handshaking Theorem):\n$$2|E| = \\sum_{v \\in V} \\deg(v) = 2 \\cdot 3 + 10 \\cdot 4 = 6 + 40 = 46$$\nSuy ra số cạnh là $|E| = \\frac{46}{2} = 23$. Chọn D.",
    "source_image": "assets/exam_gallery/highres/De_10/Cau_035.webp"
  },
  {
    "id": "MAD101_DE10_036",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 10,
    "chapter_name": "Đề 10: MAD101_SU26_RE_289152 (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "Are these two graphs isomorphic? (See picture)",
    "question_vn": "Hai đồ thị sau có đẳng cấu (isomorphic) với nhau không? (Xem hình)",
    "options": {
      "A": "They are not isomorphic",
      "B": "They are isomorphic because they have the same number of edges",
      "C": "They are isomorphic because they have the same number of vertices of degree 3",
      "D": "They are isomorphic because they have the same number of circuits of length 3"
    },
    "options_vn": {
      "A": "Chúng không đẳng cấu với nhau",
      "B": "Chúng đẳng cấu vì có cùng số cạnh",
      "C": "Chúng đẳng cấu vì có cùng số đỉnh bậc 3",
      "D": "Chúng đẳng cấu vì có cùng số chu trình độ dài 3"
    },
    "correct": "A",
    "note": "Cả hai đồ thị đều có $7$ đỉnh ($6$ đỉnh ngoài và $1$ đỉnh ở tâm). Tuy nhiên:\n- Đồ thị bên trái có $6 + 4 = 10$ cạnh (đỉnh ở tâm có bậc $4$).\n- Đồ thị bên phải có $6 + 5 = 11$ cạnh (đỉnh ở tâm có bậc $5$).\n\nVì hai đồ thị không có cùng số cạnh (cũng như khác dãy bậc), nên chúng không đẳng cấu. Chọn A.",
    "source_image": "assets/exam_gallery/highres/De_10/Cau_036.webp",
    "image": "assets/mad101_fe_diagrams/MAD101_DE10_036.webp"
  },
  {
    "id": "MAD101_DE10_037",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 10,
    "chapter_name": "Đề 10: MAD101_SU26_RE_289152 (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "Let $G$ be an undirected graph and $A$ be the adjacency matrix of $G$. Choose the correct statement among the following:",
    "question_vn": "Cho $G$ là một đồ thị vô hướng (undirected graph) và $A$ là ma trận kề (adjacency matrix) của $G$. Chọn phát biểu đúng trong các phát biểu sau:",
    "options": {
      "A": "The entries on the main diagonal of A are all equal to 0.",
      "B": "The entries of the matrix A can only take the values 0 or 1.",
      "C": "If A has a non-zero entry on the main diagonal, then G has at least one multiple edge.",
      "D": "If G has no loops, then the entries on the main diagonal of A are all equal to 0."
    },
    "options_vn": {
      "A": "Các phần tử trên đường chéo chính của A đều bằng 0.",
      "B": "Các phần tử của ma trận A chỉ có thể nhận giá trị 0 hoặc 1.",
      "C": "Nếu A có một phần tử khác 0 trên đường chéo chính, thì G có ít nhất một cạnh bội.",
      "D": "Nếu G không có khuyên (loop), thì các phần tử trên đường chéo chính của A đều bằng 0."
    },
    "correct": "D",
    "note": "Xét từng phát biểu cho đồ thị vô hướng tổng quát $G$ (có thể là đa đồ thị hoặc giả đồ thị):\n- A sai vì nếu $G$ có khuyên (loop) tại đỉnh $i$, phần tử $A_{ii}$ sẽ khác $0$.\n- B sai vì nếu $G$ có cạnh bội (multiple edges), phần tử $A_{ij}$ có thể lớn hơn $1$.\n- C sai vì phần tử khác $0$ trên đường chéo chính $A_{ii}$ thể hiện đỉnh $i$ có khuyên (loop), không phải cạnh bội.\n- D đúng: khi $G$ không có khuyên, không có cạnh nối một đỉnh với chính nó nên $A_{ii} = 0$ với mọi $i$.\n\nChọn D.",
    "source_image": "assets/exam_gallery/highres/De_10/Cau_037.webp"
  },
  {
    "id": "MAD101_DE10_038",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 10,
    "chapter_name": "Đề 10: MAD101_SU26_RE_289152 (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "Let $u, v$ be two vertices on one side of the bipartite graph $K_{2,2}$. How many paths of length 4 from $u$ to $v$?",
    "question_vn": "Cho $u, v$ là hai đỉnh nằm cùng một phía của đồ thị hai phía đầy đủ (bipartite graph) $K_{2,2}$. Có bao nhiêu đường đi (path) độ dài 4 từ $u$ đến $v$?",
    "options": {
      "A": "8",
      "B": "2",
      "C": "0",
      "D": "4",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "8",
      "B": "2",
      "C": "0",
      "D": "4",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "A",
    "note": "Gọi hai tập đỉnh của $K_{2,2}$ là $V_1 = \\{u, v\\}$ và $V_2 = \\{x, y\\}$. Trong $K_{2,2}$, mọi đỉnh ở $V_1$ đều kề với cả $x$ và $y$, và không kề với đỉnh trong $V_1$.\nMột đường đi (walk/path theo định nghĩa trong giáo trình Rosen) độ dài $4$ từ $u$ đến $v$ có dạng $u \\to p_1 \\to p_2 \\to p_3 \\to v$:\n- $p_1 \\in \\{x, y\\}$: có $2$ cách chọn.\n- $p_2 \\in \\{u, v\\}$: có $2$ cách chọn.\n- $p_3 \\in \\{x, y\\}$: có $2$ cách chọn.\n- Bước cuối $p_3 \\to v$: có $1$ cách (vì cả $x$ và $y$ đều kề $v$).\n\nVậy số đường đi độ dài $4$ từ $u$ đến $v$ là $2 \\cdot 2 \\cdot 2 = 8$ (cũng chính là phần tử $(u, v)$ của ma trận kề $A^4$). Chọn A.",
    "source_image": "assets/exam_gallery/highres/De_10/Cau_038.webp"
  },
  {
    "id": "MAD101_DE10_039",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 10,
    "chapter_name": "Đề 10: MAD101_SU26_RE_289152 (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "How many cut vertices does this graph have?",
    "question_vn": "Đồ thị này có bao nhiêu đỉnh cắt (cut vertices / articulation points)?",
    "options": {
      "A": "1",
      "B": "2",
      "C": "3",
      "D": "4"
    },
    "options_vn": {
      "A": "1",
      "B": "2",
      "C": "3",
      "D": "4"
    },
    "correct": "C",
    "note": "Một đỉnh cắt (cut vertex) là đỉnh mà khi xóa nó cùng các cạnh liên thuộc sẽ làm tăng số thành phần liên thông của đồ thị $G$:\n- Xóa $c$: tách tam giác $\\{a, b\\}$ khỏi phần $\\{d, e, f, g\\}$ $\\implies c$ là đỉnh cắt.\n- Xóa $f$: đỉnh $g$ bị cô lập khỏi phần còn lại $\\implies f$ là đỉnh cắt.\n- Xóa $d$: đỉnh $e$ bị cô lập khỏi phần còn lại $\\implies d$ là đỉnh cắt.\n- Các đỉnh $a, b, e, g$ khi xóa đi đồ thị vẫn liên thông.\n\nVậy đồ thị có $3$ đỉnh cắt là $c, d, f$. Chọn C.",
    "source_image": "assets/exam_gallery/highres/De_10/Cau_039.webp",
    "image": "assets/mad101_fe_diagrams/MAD101_DE10_039.webp"
  },
  {
    "id": "MAD101_DE10_040",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 10,
    "chapter_name": "Đề 10: MAD101_SU26_RE_289152 (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "Let $S$ be the set of all graphs with degree sequence $[2, 2, 2, 3, 1, 0]$. Which of the following is TRUE:\n\n(i) $\\exists G \\in S : G$ has an Euler circuit\n(ii) $\\exists G \\in S : G$ has a Hamilton path\n(iii) $\\forall G \\in S : G$ has no Euler paths",
    "question_vn": "Gọi $S$ là tập hợp tất cả các đồ thị có dãy bậc (degree sequence) $[2, 2, 2, 3, 1, 0]$. Phát biểu nào sau đây ĐÚNG:\n\n(i) $\\exists G \\in S : G$ có chu trình Euler (Euler circuit)\n(ii) $\\exists G \\in S : G$ có đường đi Hamilton (Hamilton path)\n(iii) $\\forall G \\in S : G$ không có đường đi Euler (Euler path)",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "None of the other choices"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "Không có lựa chọn nào khác đúng"
    },
    "correct": "D",
    "note": "Xét từng phát biểu với dãy bậc $[2, 2, 2, 3, 1, 0]$:\n- (i) Sai: mọi $G \\in S$ đều có $2$ đỉnh bậc lẻ ($3$ và $1$), nên không thể có chu trình Euler (vốn đòi hỏi mọi đỉnh đều có bậc chẵn).\n- (ii) Sai: mọi $G \\in S$ đều có một đỉnh cô lập bậc $0$, nên không thể tồn tại đường đi Hamilton đi qua tất cả $6$ đỉnh.\n- (iii) Sai: ta có thể dựng một đồ thị $G \\in S$ gồm $1$ đỉnh cô lập bậc $0$ và một thành phần liên thông $5$ đỉnh có dãy bậc $[3, 2, 2, 2, 1]$ (chẳng hạn chu trình $4$ đỉnh nối thêm $1$ đỉnh treo). Thành phần chứa toàn bộ các cạnh này liên thông và có đúng $2$ đỉnh bậc lẻ nên $G$ có đường đi Euler (đi qua tất cả các cạnh của $G$).\n\nVậy không có phát biểu nào đúng. Chọn D.",
    "source_image": "assets/exam_gallery/highres/De_10/Cau_040.webp"
  },
  {
    "id": "MAD101_DE10_041",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 10,
    "chapter_name": "Đề 10: MAD101_SU26_RE_289152 (50 câu)",
    "topic": "Graphs / Euler, Hamilton & Isomorphism",
    "question": "Does the given graph have an Euler path, and if so, what can be said about its starting and ending vertices?",
    "question_vn": "Đồ thị đã cho có đường đi Euler (Euler path) hay không, và nếu có thì đỉnh đầu và đỉnh cuối của nó là những đỉnh nào?",
    "options": {
      "A": "The graph has an Euler path starting at vertex c and ending at vertex f, or vice versa.",
      "B": "The graph has no Euler path.",
      "C": "The graph has an Euler path starting at vertex a and ending at vertex b.",
      "D": "The graph has an Euler path starting at vertex f and ending at vertex d."
    },
    "options_vn": {
      "A": "Đồ thị có đường đi Euler bắt đầu tại đỉnh c và kết thúc tại đỉnh f, hoặc ngược lại.",
      "B": "Đồ thị không có đường đi Euler.",
      "C": "Đồ thị có đường đi Euler bắt đầu tại đỉnh a và kết thúc tại đỉnh b.",
      "D": "Đồ thị có đường đi Euler bắt đầu tại đỉnh f và kết thúc tại đỉnh d."
    },
    "correct": "A",
    "note": "Đếm bậc của tất cả các đỉnh trong đồ thị liên thông đã cho:\n- $\\deg(a) = 4$ (chẵn)\n- $\\deg(b) = 4$ (chẵn)\n- $\\deg(c) = 3$ (lẻ)\n- $\\deg(d) = 4$ (chẵn)\n- $\\deg(e) = 4$ (chẵn)\n- $\\deg(f) = 3$ (lẻ)\n\nVì đồ thị liên thông và có đúng hai đỉnh bậc lẻ là $c$ và $f$, nên đồ thị có đường đi Euler bắt đầu tại $c$ và kết thúc tại $f$ (hoặc ngược lại). Chọn A.",
    "source_image": "assets/exam_gallery/highres/De_10/Cau_041.webp",
    "image": "assets/mad101_fe_diagrams/MAD101_DE10_041.webp"
  },
  {
    "id": "MAD101_DE10_042",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 10,
    "chapter_name": "Đề 10: MAD101_SU26_RE_289152 (50 câu)",
    "topic": "Graphs / Shortest Path (Dijkstra)",
    "question": "Find the length of the shortest path from G to M. (See picture)",
    "question_vn": "Tìm độ dài đường đi ngắn nhất (shortest path) từ đỉnh G đến đỉnh M. (Xem hình)",
    "options": {
      "A": "6",
      "B": "8",
      "C": "7",
      "D": "9",
      "E": "5"
    },
    "options_vn": {
      "A": "6",
      "B": "8",
      "C": "7",
      "D": "9",
      "E": "5"
    },
    "correct": "A",
    "note": "Áp dụng thuật toán Dijkstra từ đỉnh $G$:\n- $d(G) = 0$\n- Từ $G$: $d(H) = 1$, $d(K) = 4$.\n- Chọn $H$ ($1$): cập nhật $d(K) = \\min(4, 1 + 1) = 2$ (qua $G \\to H \\to K$), $d(I) = 1 + 8 = 9$.\n- Chọn $K$ ($2$): cập nhật $d(I) = \\min(9, 2 + 1) = 3$ (qua $G \\to H \\to K \\to I$), $d(J) = 2 + 5 = 7$, $d(L) = 2 + 3 = 5$.\n- Chọn $I$ ($3$): cập nhật $d(J) = \\min(7, 3 + 2) = 5$, $d(M) = 3 + 3 = 6$ (qua $G \\to H \\to K \\to I \\to M$).\n- Các đỉnh còn lại $L$ ($5$) và $J$ ($5$) cho $d(M) = \\min(6, 5 + 2) = 6$ và $\\min(6, 5 + 3) = 6$.\n\nVậy độ dài đường đi ngắn nhất từ $G$ đến $M$ là $6$. Chọn A.",
    "source_image": "assets/exam_gallery/highres/De_10/Cau_042.webp",
    "image": "assets/mad101_fe_diagrams/MAD101_DE10_042.webp"
  },
  {
    "id": "MAD101_DE10_043",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 10,
    "chapter_name": "Đề 10: MAD101_SU26_RE_289152 (50 câu)",
    "topic": "Trees / MST (Prim, Kruskal) & Traversals",
    "question": "How many leaves in this tree?",
    "question_vn": "Cây này có bao nhiêu lá (leaves)?",
    "options": {
      "A": "9",
      "B": "8",
      "C": "10",
      "D": "13",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "9",
      "B": "8",
      "C": "10",
      "D": "13",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "A",
    "note": "Trong cây có gốc tại $a$, các đỉnh trong (internal vertices) có ít nhất một con là $a, b, c, e$ ($4$ đỉnh).\nCác đỉnh lá (leaves, không có con) là: $d, h, g, f, l, m, i, n, k$.\nTổng cộng có $9$ lá (trong tổng số $13$ đỉnh). Chọn A.",
    "source_image": "assets/exam_gallery/highres/De_10/Cau_043.webp",
    "image": "assets/mad101_fe_diagrams/MAD101_DE10_043.webp"
  },
  {
    "id": "MAD101_DE10_044",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 10,
    "chapter_name": "Đề 10: MAD101_SU26_RE_289152 (50 câu)",
    "topic": "Trees / MST (Prim, Kruskal) & Traversals",
    "question": "Find the maximum number of internal vertices of a full 3-ary tree of height 3.",
    "question_vn": "Tìm số đỉnh trong (internal vertices) tối đa của một cây 3-phân đầy đủ (full 3-ary tree) có chiều cao (height) bằng 3.",
    "options": {
      "A": "13",
      "B": "17",
      "C": "19",
      "D": "21"
    },
    "options_vn": {
      "A": "13",
      "B": "17",
      "C": "19",
      "D": "21"
    },
    "correct": "A",
    "note": "Một cây $3$-phân đầy đủ có chiều cao $h = 3$ đạt số đỉnh trong tối đa khi mọi đỉnh ở các mức $0, 1, 2$ đều là đỉnh trong có đúng $3$ con (tất cả các lá nằm ở mức $3$).\nSố đỉnh ở mỗi mức đỉnh trong là:\n- Mức $0$: $3^0 = 1$\n- Mức $1$: $3^1 = 3$\n- Mức $2$: $3^2 = 9$\n\nTổng số đỉnh trong tối đa là $1 + 3 + 9 = 13$. Chọn A.",
    "source_image": "assets/exam_gallery/highres/De_10/Cau_044.webp"
  },
  {
    "id": "MAD101_DE10_045",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 10,
    "chapter_name": "Đề 10: MAD101_SU26_RE_289152 (50 câu)",
    "topic": "Trees / Huffman & Prefix Codes",
    "question": "Use Huffman coding to encode these symbols with given frequencies\n\nA: 0.3   B: 0.15   C: 0.25   D: 0.2   E: 0.1\n\nWhat is the average number of bits required to encode a character?",
    "question_vn": "Sử dụng mã hóa Huffman (Huffman coding) để mã hóa các ký tự với tần suất cho trước:\n\nA: 0.3   B: 0.15   C: 0.25   D: 0.2   E: 0.1\n\nSố bit trung bình cần thiết để mã hóa một ký tự là bao nhiêu?",
    "options": {
      "A": "2.25",
      "B": "3.05",
      "C": "2.75",
      "D": "3.15"
    },
    "options_vn": {
      "A": "2.25",
      "B": "3.05",
      "C": "2.75",
      "D": "3.15"
    },
    "correct": "A",
    "note": "Xây dựng cây Huffman theo thứ tự gộp hai nút có trọng số nhỏ nhất:\n1. Gộp $E(0.1)$ và $B(0.15)$ $\\to (EB: 0.25)$.\n2. Còn $D(0.2), C(0.25), (EB: 0.25), A(0.3)$ $\\to$ gộp $D(0.2)$ và $C(0.25)$ $\\to (DC: 0.45)$.\n3. Gộp $(EB: 0.25)$ và $A(0.3)$ $\\to (EBA: 0.55)$.\n4. Gộp $(DC: 0.45)$ và $(EBA: 0.55)$ $\\to \\text{Root}(1.0)$.\n\nĐộ dài mã của từng ký tự: $A, C, D$ dài $2$ bit; $B, E$ dài $3$ bit.\nSố bit trung bình là:\n$$0.3(2) + 0.15(3) + 0.25(2) + 0.2(2) + 0.1(3) = 0.6 + 0.45 + 0.5 + 0.4 + 0.3 = 2.25$$\nChọn A.",
    "source_image": "assets/exam_gallery/highres/De_10/Cau_045.webp"
  },
  {
    "id": "MAD101_DE10_046",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 10,
    "chapter_name": "Đề 10: MAD101_SU26_RE_289152 (50 câu)",
    "topic": "Trees / Huffman & Prefix Codes",
    "question": "Given the message 'weekend'. Find the length of the bit string when encoding this message by a Huffman coding.",
    "question_vn": "Cho thông điệp `'weekend'`. Tìm độ dài chuỗi bit khi mã hóa thông điệp này bằng mã hóa Huffman (Huffman coding).",
    "options": {
      "A": "15",
      "B": "16",
      "C": "14",
      "D": "13",
      "E": "12"
    },
    "options_vn": {
      "A": "15",
      "B": "16",
      "C": "14",
      "D": "13",
      "E": "12"
    },
    "correct": "A",
    "note": "Thống kê tần suất xuất hiện của các ký tự trong `'weekend'` ($7$ ký tự):\n- `e`: $3$\n- `w`: $1$, `k`: $1$, `n`: $1$, `d`: $1$\n\nXây dựng cây Huffman:\n1. Gộp `w`(1) + `k`(1) $\\to$ $(wk: 2)$.\n2. Gộp `n`(1) + `d`(1) $\\to$ $(nd: 2)$.\n3. Gộp $(wk: 2) + (nd: 2) \\to (wknd: 4)$.\n4. Gộp `e`(3) + $(wknd: 4) \\to \\text{Root}(7)$.\n\nKhi đó `e` có độ dài $1$ bit, còn $4$ ký tự `w, k, n, d` mỗi ký tự có độ dài $3$ bit.\nTổng độ dài chuỗi bit là:\n$$3 \\cdot 1 + 4 \\cdot 3 = 15\\text{ bit}$$\nChọn A.",
    "source_image": "assets/exam_gallery/highres/De_10/Cau_046.webp"
  },
  {
    "id": "MAD101_DE10_047",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 10,
    "chapter_name": "Đề 10: MAD101_SU26_RE_289152 (50 câu)",
    "topic": "Trees / MST (Prim, Kruskal) & Traversals",
    "question": "Find the postfix notation of the expression `x+((x*y+x)/y)`",
    "question_vn": "Tìm ký pháp hậu tố (postfix notation) của biểu thức `x+((x*y+x)/y)`",
    "options": {
      "A": "x x y * x + y / +",
      "B": "x x y * + x y / +",
      "C": "None of the other choices is correct",
      "D": "+ + x * x y / x y"
    },
    "options_vn": {
      "A": "x x y * x + y / +",
      "B": "x x y * + x y / +",
      "C": "Không có lựa chọn nào khác đúng",
      "D": "+ + x * x y / x y"
    },
    "correct": "A",
    "note": "Chuyển đổi biểu thức trung tố `x + ((x * y + x) / y)` sang dạng hậu tố (Reverse Polish Notation) từ trong ra ngoài:\n1. `x * y` $\\to$ `x y *`\n2. `x * y + x` $\\to$ `x y * x +`\n3. `(x * y + x) / y` $\\to$ `x y * x + y /`\n4. `x + ((x * y + x) / y)` $\\to$ `x x y * x + y / +`\n\nChọn A.",
    "source_image": "assets/exam_gallery/highres/De_10/Cau_047.webp"
  },
  {
    "id": "MAD101_DE10_048",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 10,
    "chapter_name": "Đề 10: MAD101_SU26_RE_289152 (50 câu)",
    "topic": "Trees / MST (Prim, Kruskal) & Traversals",
    "question": "What is the position of the letter $f$ when using the **inorder traversal**? (See picture)",
    "question_vn": "Vị trí của chữ cái $f$ là thứ mấy khi sử dụng phép duyệt trung thứ tự (**inorder traversal**)? (Xem hình)",
    "options": {
      "A": "10",
      "B": "9",
      "C": "11",
      "D": "7",
      "E": "8",
      "F": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "10",
      "B": "9",
      "C": "11",
      "D": "7",
      "E": "8",
      "F": "Không có lựa chọn nào khác đúng"
    },
    "correct": "A",
    "note": "Theo quy tắc duyệt trung thứ tự (inorder traversal) cho cây có thứ tự (giáo trình Rosen): duyệt cây con đầu tiên, rồi thăm gốc, sau đó duyệt lần lượt các cây con còn lại từ trái sang phải:\n1. Cây con bên trái của $a$ (gốc $b$) gồm $8$ đỉnh: `d, b, i, e, m, j, n, o`.\n2. Thăm gốc $a$ (vị trí thứ $9$).\n3. Chuyển sang cây con thứ hai của $a$ (gốc $c$): con đầu tiên của $c$ là lá $f$, nên $f$ được thăm tiếp theo ở vị trí thứ $10$.\n\nVậy vị trí của $f$ là $10$. Chọn A.",
    "source_image": "assets/exam_gallery/highres/De_10/Cau_048.webp",
    "image": "assets/mad101_fe_diagrams/MAD101_DE10_048.webp"
  },
  {
    "id": "MAD101_DE10_049",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 10,
    "chapter_name": "Đề 10: MAD101_SU26_RE_289152 (50 câu)",
    "topic": "Trees / MST (Prim, Kruskal) & Traversals",
    "question": "How many different spanning trees does the graph $K_{2,2}$ have?",
    "question_vn": "Đồ thị $K_{2,2}$ có bao nhiêu cây khung (spanning trees) khác nhau?",
    "options": {
      "A": "2",
      "B": "3",
      "C": "4",
      "D": "5",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "2",
      "B": "3",
      "C": "4",
      "D": "5",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "C",
    "note": "Đồ thị $K_{2,2}$ đẳng cấu với chu trình $C_4$ gồm $4$ đỉnh và $4$ cạnh.\nMỗi cây khung của $K_{2,2}$ cần có $4 - 1 = 3$ cạnh và không chứa chu trình, tức là thu được bằng cách bỏ đi đúng $1$ trong $4$ cạnh của chu trình $C_4$.\nDo đó có $\\binom{4}{1} = 4$ cây khung khác nhau. Chọn C.",
    "source_image": "assets/exam_gallery/highres/De_10/Cau_049.webp"
  },
  {
    "id": "MAD101_DE10_050",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101)",
    "chapter": 10,
    "chapter_name": "Đề 10: MAD101_SU26_RE_289152 (50 câu)",
    "topic": "Trees / MST (Prim, Kruskal) & Traversals",
    "question": "Using Kruskal's algorithm to find a minimal spanning tree. What is the list of edges chosen?",
    "question_vn": "Sử dụng thuật toán Kruskal (Kruskal's algorithm) để tìm cây khung nhỏ nhất (minimal spanning tree). Danh sách các cạnh được chọn là gì?",
    "options": {
      "A": "CE, BC, AB, BD, DZ",
      "B": "CE, DZ, AB, BC, BD",
      "C": "CE, BC, AB, DZ, BD",
      "D": "CE, DZ, AB, BC, BE",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "CE, BC, AB, BD, DZ",
      "B": "CE, DZ, AB, BC, BD",
      "C": "CE, BC, AB, DZ, BD",
      "D": "CE, DZ, AB, BC, BE",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "B",
    "note": "Đồ thị có $6$ đỉnh nên cây khung nhỏ nhất gồm $5$ cạnh. Sắp xếp các cạnh theo trọng số tăng dần và xét theo thuật toán Kruskal:\n1. Trọng số $1$: chọn `CE`, `DZ`.\n2. Trọng số $2$: chọn `AB`, `BC` (không tạo chu trình).\n3. Trọng số $3$: xét `BE` (tạo chu trình `B-C-E-B` nên loại) và chọn `BD` (nối hai thành phần $\\{A,B,C,E\\}$ và $\\{D,Z\\}$).\n\nDanh sách $5$ cạnh được chọn theo thứ tự là `CE, DZ, AB, BC, BD`. Chọn B.",
    "source_image": "assets/exam_gallery/highres/De_10/Cau_050.webp",
    "image": "assets/mad101_fe_diagrams/MAD101_DE10_050.webp"
  }
];
if (typeof window !== 'undefined') window.MAD101_FE_QUESTIONS = MAD101_FE_QUESTIONS;
