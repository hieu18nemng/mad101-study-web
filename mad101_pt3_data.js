/**
 * KHO DỮ LIỆU ĐỀ THI MAD101 - PT3 (131 CÂU HỎI CHUẨN)
 * - Đề 01 (SU 2025): 14 câu (MAD101_PT3_001 -> MAD101_PT3_014)
 * - Đề 02 (FA 2024): 117 câu (MAD101_PT3_015 -> MAD101_PT3_131)
 * Tích hợp song ngữ Anh-Việt, KaTeX & lời giải chi tiết từng bước
 */

var MAD101_PT3_QUESTIONS = [
  {
    "id": "MAD101_PT3_001",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 1,
    "chapter_name": "Đề 01: MAD101 - PT3 - SU 2025 (14 câu)",
    "topic": "Trees / Full Binary Trees",
    "question": "How many leaves in a full binary tree with $61$ vertices?",
    "question_vn": "Một cây nhị phân đầy đủ (full binary tree) có $61$ đỉnh thì có bao nhiêu lá (leaves)?",
    "options": {
      "A": "None of the other choices is correct",
      "B": "61",
      "C": "60",
      "D": "30",
      "E": "31"
    },
    "options_vn": {
      "A": "Không có lựa chọn nào khác đúng",
      "B": "61",
      "C": "60",
      "D": "30",
      "E": "31"
    },
    "correct": "E",
    "note": "Trong một cây $m$-phân đầy đủ (full $m$-ary tree) có $n$ đỉnh, số đỉnh trong là $i = \\frac{n - 1}{m}$ và số lá là $l = \\frac{(m - 1)n + 1}{m}$. Với cây nhị phân đầy đủ ($m = 2$) và $n = 61$:\n- Số đỉnh trong: $i = \\frac{61 - 1}{2} = 30$.\n- Số lá: $l = i + 1 = 30 + 1 = 31$ (hoặc $l = \\frac{61 + 1}{2} = 31$).\nDo đó chọn E."
  },
  {
    "id": "MAD101_PT3_002",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 1,
    "chapter_name": "Đề 01: MAD101 - PT3 - SU 2025 (14 câu)",
    "topic": "Graphs / Shortest Path (Dijkstra)",
    "question": "Apply the Dijkstra algorithm to find the shortest path from $A$ to $Z$. What are the first three vertices chosen?",
    "question_vn": "Áp dụng thuật toán Dijkstra để tìm đường đi ngắn nhất từ $A$ đến $Z$. Ba đỉnh đầu tiên được chọn là những đỉnh nào?",
    "options": {
      "A": "A, B, C",
      "B": "A, B, D",
      "C": "A, C, E",
      "D": "None of the other choices is correct",
      "E": "A, B, E"
    },
    "options_vn": {
      "A": "A, B, C",
      "B": "A, B, D",
      "C": "A, C, E",
      "D": "Không có lựa chọn nào khác đúng",
      "E": "A, B, E"
    },
    "correct": "E",
    "note": "Chạy thuật toán Dijkstra bắt đầu từ $A$:\n- Khởi tạo: $d(A) = 0$, các đỉnh còn lại bằng $\\infty$.\n- Bước 1: Chọn đỉnh $A$ ($d(A) = 0$). Cập nhật nhãn các đỉnh kề $A$: $d(B) = 2$, $d(C) = 9$.\n- Bước 2: Trong các đỉnh chưa chọn, nhỏ nhất là $B$ ($d(B) = 2$). Chọn $B$. Cập nhật qua $B$: $d(C) = \\min(9, 2 + 8) = 9$, $d(D) = 2 + 7 = 9$, $d(E) = 2 + 3 = 5$.\n- Bước 3: Trong $\\{C(9), D(9), E(5), Z(\\infty)\\}$, nhỏ nhất là $E$ ($d(E) = 5$). Chọn $E$.\nVậy 3 đỉnh đầu tiên được chọn theo thứ tự là $A, B, E$. Chọn E.",
    "image": "assets/mad101_pt3/MAD101_PT3_002.png"
  },
  {
    "id": "MAD101_PT3_003",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 1,
    "chapter_name": "Đề 01: MAD101 - PT3 - SU 2025 (14 câu)",
    "topic": "Trees / Tree Traversal (Preorder)",
    "question": "If using preorder traversal to visit the vertices of the given rooted tree, what is the position of vertex $d$?",
    "question_vn": "Nếu sử dụng phép duyệt tiền thứ tự (preorder traversal) để thăm các đỉnh của cây có gốc đã cho, đỉnh $d$ nằm ở vị trí thứ mấy?",
    "options": {
      "A": "4th",
      "B": "11th",
      "C": "13th",
      "D": "None of the choices is correct",
      "E": "7th"
    },
    "options_vn": {
      "A": "Thứ 4",
      "B": "Thứ 11",
      "C": "Thứ 13",
      "D": "Không có lựa chọn nào đúng",
      "E": "Thứ 7"
    },
    "correct": "C",
    "note": "Phép duyệt tiền thứ tự (Preorder: Gốc $\\to$ các cây con từ trái sang phải):\n1. $a$, 2. $b$, 3. $e$, 4. $k$, 5. $l$, 6. $m$, 7. $f$, 8. $g$, 9. $n$, 10. $r$, 11. $s$, 12. $c$, 13. $d$\n(Tiếp theo là $h, o, i, j, p, q$). Như vậy đỉnh $d$ ở vị trí thứ 13 (`13th`). Chọn C.",
    "image": "assets/mad101_pt3/MAD101_PT3_003.png"
  },
  {
    "id": "MAD101_PT3_004",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 1,
    "chapter_name": "Đề 01: MAD101 - PT3 - SU 2025 (14 câu)",
    "topic": "Graphs / Bipartite Graphs",
    "question": "Find all bipartite graphs in the list:\n$K_4, W_4, C_4, K_{3,4}$\n(i) $K_4, W_4$\n(ii) $W_4, C_4$\n(iii) $C_4, K_{3,4}$",
    "question_vn": "Tìm tất cả các đồ thị hai phía (bipartite graphs) trong danh sách:\n$K_4, W_4, C_4, K_{3,4}$\n(i) $K_4, W_4$\n(ii) $W_4, C_4$\n(iii) $C_4, K_{3,4}$",
    "options": {
      "A": "(ii)",
      "B": "(iii)",
      "C": "None of the other choices is correct",
      "D": "(i)"
    },
    "options_vn": {
      "A": "(ii)",
      "B": "(iii)",
      "C": "Không có lựa chọn nào khác đúng",
      "D": "(i)"
    },
    "correct": "B",
    "note": "Một đồ thị là đồ thị hai phía (bipartite graph) khi và chỉ khi nó không chứa chu trình độ dài lẻ:\n- $K_4$ có chu trình độ dài 3 (tam giác) $\\Rightarrow$ không hai phía.\n- $W_4$ (đồ thị bánh xe) có các tam giác nối đỉnh tâm với vòng ngoài $\\Rightarrow$ không hai phía.\n- $C_4$ là chu trình độ dài chẵn (4) $\\Rightarrow$ là đồ thị hai phía.\n- $K_{3,4}$ là đồ thị hai phía đầy đủ $\\Rightarrow$ là đồ thị hai phía.\nVậy các đồ thị hai phía là $C_4, K_{3,4}$, tương ứng (iii). Chọn B."
  },
  {
    "id": "MAD101_PT3_005",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 1,
    "chapter_name": "Đề 01: MAD101 - PT3 - SU 2025 (14 câu)",
    "topic": "Trees / Prefix Coding",
    "question": "To encode a message consisting of only the letters $\\{a, b, i, n, s, t\\}$, we want to use the following prefix coding scheme:\n$a: 10, b: 01, i: 001, n: 110, s: 1111, t:$ (to be determined)\nWhich of the following bit string could be used to encode the letter $t$?",
    "question_vn": "Để mã hóa một thông điệp chỉ gồm các chữ cái $\\{a, b, i, n, s, t\\}$, ta sử dụng lược đồ mã tiền tố (prefix coding) sau:\n$a: 10, b: 01, i: 001, n: 110, s: 1111, t:$ (cần xác định)\nChuỗi bit nào sau đây có thể dùng để mã hóa chữ cái $t$?",
    "options": {
      "A": "1",
      "B": "111",
      "C": "0001",
      "D": "None of the other choices is correct",
      "E": "100"
    },
    "options_vn": {
      "A": "1",
      "B": "111",
      "C": "0001",
      "D": "Không có lựa chọn nào khác đúng",
      "E": "100"
    },
    "correct": "C",
    "note": "Theo điều kiện mã tiền tố (prefix code), không có từ mã nào được là tiền tố của một từ mã khác:\n- `1` (A) là tiền tố của $a (10)$, $n (110)$, $s (1111)$ $\\Rightarrow$ loại.\n- `111` (B) là tiền tố của $s (1111)$ $\\Rightarrow$ loại.\n- `100` (E) nhận $a (10)$ làm tiền tố $\\Rightarrow$ loại.\n- `0001` (C) không là tiền tố của từ mã nào và cũng không chứa từ mã nào làm tiền tố $\\Rightarrow$ hợp lệ.\nVậy chọn C."
  },
  {
    "id": "MAD101_PT3_006",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 1,
    "chapter_name": "Đề 01: MAD101 - PT3 - SU 2025 (14 câu)",
    "topic": "Discrete Mathematics / Missing Source Image",
    "question": "[Missing diagram/question in original screenshot: @gdrive(image, 160QMKjURKRgspHXQVHCEEH8Fhpejx5)]",
    "question_vn": "[Ảnh câu hỏi bị lỗi hiển thị trên đề thi gốc: @gdrive(image, 160QMKjURKRgspHXQVHCEEH8Fhpejx5)]",
    "options": {
      "A": "5",
      "B": "2",
      "C": "4",
      "D": "3",
      "E": "6"
    },
    "options_vn": {
      "A": "5",
      "B": "2",
      "C": "4",
      "D": "3",
      "E": "6"
    },
    "correct": "A",
    "note": "Lưu ý: Trên ảnh chụp gốc (`Cau_007.png`), phần nội dung câu hỏi chỉ hiển thị mã lỗi tải ảnh `@gdrive(image, 160QMKjURKRgspHXQVHCEEH8Fhpejx5)` nên không có dữ kiện đề bài/hình vẽ để giải chính xác. Đáp án `A` chỉ mang tính giữ chỗ theo định dạng JSON, cần bổ sung ảnh gốc để xác định đáp án đúng.",
    "image": "assets/mad101_pt3/MAD101_PT3_006.png"
  },
  {
    "id": "MAD101_PT3_007",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 1,
    "chapter_name": "Đề 01: MAD101 - PT3 - SU 2025 (14 câu)",
    "topic": "Graphs / Euler & Hamilton Paths",
    "question": "Which of the following propositions is TRUE:\n(i) If $Q_1$ has a Hamilton path, then $K_6$ has an Euler path\n(ii) If $K_{5,2}$ has an Euler path, then $W_4$ has an Euler path",
    "question_vn": "Mệnh đề nào sau đây là ĐÚNG:\n(i) Nếu $Q_1$ có đường đi Hamilton (Hamilton path), thì $K_6$ có đường đi Euler (Euler path)\n(ii) Nếu $K_{5,2}$ có đường đi Euler, thì $W_4$ có đường đi Euler",
    "options": {
      "A": "None of the other choices",
      "B": "(i) only",
      "C": "Both (i) and (ii)",
      "D": "(ii) only"
    },
    "options_vn": {
      "A": "Không có lựa chọn nào khác",
      "B": "Chỉ (i)",
      "C": "Cả (i) và (ii)",
      "D": "Chỉ (ii)"
    },
    "correct": "A",
    "note": "Xét từng mệnh đề kéo theo ($P \\to Q$):\n- Mệnh đề (i): $Q_1$ là đồ thị siêu lập phương bậc 1 (gồm 2 đỉnh nối bởi 1 cạnh), nên $Q_1$ có đường đi Hamilton (Đúng). Tuy nhiên, $K_6$ có 6 đỉnh đều có bậc lẻ bằng 5 ($6 > 2$ đỉnh bậc lẻ), nên $K_6$ không có đường đi Euler (Sai). Suy ra Đúng $\\to$ Sai là Sai.\n- Mệnh đề (ii): $K_{5,2}$ có 5 đỉnh bậc 2 (chẵn) và 2 đỉnh bậc 5 (lẻ), tức là có đúng 2 đỉnh bậc lẻ và liên thông $\\Rightarrow$ $K_{5,2}$ có đường đi Euler (Đúng). Trong khi đó $W_4$ có 1 đỉnh tâm bậc 4 và 4 đỉnh vành ngoài bậc 3 (4 đỉnh bậc lẻ $> 2$) $\\Rightarrow$ $W_4$ không có đường đi Euler (Sai). Suy ra Đúng $\\to$ Sai là Sai.\nVì cả hai mệnh đề đều sai nên chọn A (None of the other choices)."
  },
  {
    "id": "MAD101_PT3_008",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 1,
    "chapter_name": "Đề 01: MAD101 - PT3 - SU 2025 (14 câu)",
    "topic": "Graphs / Degree Sequence",
    "question": "Given a simple graph with $5$ vertices. The degrees of $4$ vertices are $1, 3, 3, 4$. Which of the following numbers could be the degree of the fifth vertex?",
    "question_vn": "Cho một đơn đồ thị (simple graph) có $5$ đỉnh. Bậc của $4$ đỉnh lần lượt là $1, 3, 3, 4$. Số nào sau đây có thể là bậc của đỉnh thứ năm?",
    "options": {
      "A": "1 and 3",
      "B": "3",
      "C": "1",
      "D": "None of the other choices is correct",
      "E": "2",
      "F": "5"
    },
    "options_vn": {
      "A": "1 và 3",
      "B": "3",
      "C": "1",
      "D": "Không có lựa chọn nào khác đúng",
      "E": "2",
      "F": "5"
    },
    "correct": "B",
    "note": "Đồ thị đơn có $5$ đỉnh nên bậc tối đa của mỗi đỉnh là $4$. Gọi bậc đỉnh thứ năm là $d \\in \\{0, 1, 2, 3, 4\\}$.\nTheo định lý bắt tay (Handshaking Lemma), tổng bậc $1 + 3 + 3 + 4 + d = 11 + d$ phải chẵn $\\Rightarrow d$ lẻ $\\Rightarrow d \\in \\{1, 3\\}$.\nKiểm tra tính đồ thị được (graphicality) bằng thuật toán Havel-Hakimi:\n- Với $d = 1$: dãy bậc $(4, 3, 3, 1, 1) \\to (2, 2, 0, 0) \\to (1, -1, 0)$ (vô lý, vì 2 đỉnh còn lại không thể cùng có bậc 2 trong đơn đồ thị).\n- Với $d = 3$: dãy bậc $(4, 3, 3, 3, 1) \\to (2, 2, 2, 0) \\to (1, 1, 0) \\to (0, 0)$ (hợp lệ: đỉnh bậc 4 nối với cả 4 đỉnh còn lại, 3 đỉnh bậc 3 tạo thành một tam giác với nhau).\nVậy chỉ có $3$ là hợp lệ (bẫy là `1 and 3`). Chọn B."
  },
  {
    "id": "MAD101_PT3_009",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 1,
    "chapter_name": "Đề 01: MAD101 - PT3 - SU 2025 (14 câu)",
    "topic": "Graphs / Graph Isomorphism",
    "question": "How many non-isomorphic simple graphs with $5$ vertices and $3$ edges?",
    "question_vn": "Có bao nhiêu đơn đồ thị không đẳng cấu (non-isomorphic simple graphs) với $5$ đỉnh và $3$ cạnh?",
    "options": {
      "A": "1",
      "B": "2",
      "C": "None of the other choices is correct",
      "D": "4",
      "E": "3"
    },
    "options_vn": {
      "A": "1",
      "B": "2",
      "C": "Không có lựa chọn nào khác đúng",
      "D": "4",
      "E": "3"
    },
    "correct": "D",
    "note": "Liệt kê tất cả các đơn đồ thị không đẳng cấu có $5$ đỉnh và $3$ cạnh (tổng bậc bằng $6$):\n1. Hình sao $K_{1,3} \\cup K_1$: dãy bậc $(3, 1, 1, 1, 0)$.\n2. Tam giác $K_3 \\cup 2K_1$: dãy bậc $(2, 2, 2, 0, 0)$.\n3. Đường đi độ dài 3 cộng 1 đỉnh cô lập $P_4 \\cup K_1$: dãy bậc $(2, 2, 1, 1, 0)$.\n4. Đường đi độ dài 2 và 1 cạnh rời $P_3 \\cup P_2$: dãy bậc $(2, 1, 1, 1, 1)$.\n(Không thể có 3 cạnh rời $3K_2$ vì cần ít nhất 6 đỉnh).\nTổng cộng có $4$ đồ thị không đẳng cấu. Chọn D."
  },
  {
    "id": "MAD101_PT3_010",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 1,
    "chapter_name": "Đề 01: MAD101 - PT3 - SU 2025 (14 câu)",
    "topic": "Trees / Spanning Trees (DFS)",
    "question": "What is the height of the spanning tree obtained from the complete bipartite graph $K_{4,3}$ by depth-first search, starting at a vertex of degree $4$?",
    "question_vn": "Chiều cao (height) của cây khung (spanning tree) thu được từ đồ thị hai phía đầy đủ $K_{4,3}$ bằng thuật toán tìm kiếm theo chiều sâu (DFS), bắt đầu tại một đỉnh có bậc $4$, là bao nhiêu?",
    "options": {
      "A": "4",
      "B": "None of the other choices",
      "C": "5",
      "D": "6",
      "E": "3"
    },
    "options_vn": {
      "A": "4",
      "B": "Không có lựa chọn nào khác",
      "C": "5",
      "D": "6",
      "E": "3"
    },
    "correct": "C",
    "note": "Đồ thị $K_{4,3}$ gồm hai tập đỉnh $U = \\{u_1, u_2, u_3, u_4\\}$ (mỗi đỉnh bậc 3) và $V = \\{v_1, v_2, v_3\\}$ (mỗi đỉnh bậc 4).\nBắt đầu DFS tại một đỉnh bậc $4$, tức là $v_1 \\in V$ (mức 0):\n- Đường đi sâu liên tiếp luân phiên giữa $V$ và $U$: $v_1(0) \\to u_1(1) \\to v_2(2) \\to u_2(3) \\to v_3(4) \\to u_3(5)$.\n- Tại $u_3$, tất cả các đỉnh kề trong $V$ đều đã được thăm, nên DFS quay lui về $v_3$ (mức 4) và thăm đỉnh cuối cùng $u_4$ (mức 5).\nCây khung có đường đi dài nhất từ gốc đến lá gồm 5 cạnh nên chiều cao của cây là $5$. Chọn C."
  },
  {
    "id": "MAD101_PT3_011",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 1,
    "chapter_name": "Đề 01: MAD101 - PT3 - SU 2025 (14 câu)",
    "topic": "Trees / Huffman Coding",
    "question": "Use Huffman coding to encode these symbols with given frequencies:\n$A: 0.2, B: 0.1, C: 0.45, D: 0.15, E: 0.1$\nWhat is the average number of bits required to encode a character?",
    "question_vn": "Sử dụng mã hóa Huffman để mã hóa các ký tự với tần suất cho trước:\n$A: 0.2, B: 0.1, C: 0.45, D: 0.15, E: 0.1$\nSố bit trung bình cần thiết để mã hóa một ký tự là bao nhiêu?",
    "options": {
      "A": "2.20",
      "B": "2.05",
      "C": "2.25",
      "D": "2.10"
    },
    "options_vn": {
      "A": "2.20",
      "B": "2.05",
      "C": "2.25",
      "D": "2.10"
    },
    "correct": "D",
    "note": "Xây dựng cây Huffman từ các tần suất đã sắp xếp: $B(0.1), E(0.1), D(0.15), A(0.2), C(0.45)$:\n1. Gộp $B(0.1)$ và $E(0.1) \\to BE(0.2)$.\n2. Gộp hai nút nhỏ nhất tiếp theo là $D(0.15)$ và $A(0.2) \\to DA(0.35)$ (hoặc $D$ và $BE \\to 0.35$, độ dài trung bình đều không đổi).\n3. Gộp $BE(0.2)$ và $DA(0.35) \\to BEDA(0.55)$.\n4. Gộp $C(0.45)$ và $BEDA(0.55) \\to 1.0$.\nĐộ dài mã: $C$ có 1 bit; $A, B, D, E$ đều có 3 bit.\nSố bit trung bình: $1 \\cdot 0.45 + 3 \\cdot (0.2 + 0.1 + 0.15 + 0.1) = 0.45 + 3 \\cdot 0.55 = 0.45 + 1.65 = 2.10$.\nChọn D."
  },
  {
    "id": "MAD101_PT3_012",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 1,
    "chapter_name": "Đề 01: MAD101 - PT3 - SU 2025 (14 câu)",
    "topic": "Graphs / Minimum Spanning Tree (Prim)",
    "question": "Use Prim's algorithm to find the minimum spanning tree for the given weighted graph with the first edge $\\{A, C\\}$. Assume that the vertices are ordered alphabetically.",
    "question_vn": "Sử dụng thuật toán Prim để tìm cây khung nhỏ nhất (minimum spanning tree) cho đồ thị có trọng số đã cho với cạnh đầu tiên là $\\{A, C\\}$. Giả sử các đỉnh được sắp xếp theo thứ tự bảng chữ cái.",
    "options": {
      "A": "{A,C},{D,F},{B,E},{A,D},{A,B},{F,G}",
      "B": "{A,C},{A,B},{B,E},{A,D},{D,F},{F,G}",
      "C": "{A,C},{A,D},{A,B},{B,E},{D,F},{F,G}",
      "D": "{A,C},{A,B},{A,D},{B,E},{D,F},{F,G}"
    },
    "options_vn": {
      "A": "{A,C},{D,F},{B,E},{A,D},{A,B},{F,G}",
      "B": "{A,C},{A,B},{B,E},{A,D},{D,F},{F,G}",
      "C": "{A,C},{A,D},{A,B},{B,E},{D,F},{F,G}",
      "D": "{A,C},{A,B},{A,D},{B,E},{D,F},{F,G}"
    },
    "correct": "B",
    "note": "Áp dụng thuật toán Prim với cạnh đầu tiên $\\{A, C\\}$ (tập đỉnh cây $T = \\{A, C\\}$):\n1. Cạnh đầu tiên: $\\{A, C\\}$ (trọng số 1). $T = \\{A, C\\}$.\n2. Các cạnh nối $T$ ra ngoài có trọng số nhỏ nhất là 2: $\\{A, B\\}, \\{A, D\\}, \\{B, C\\}, \\{C, D\\}$. Theo thứ tự bảng chữ cái chọn $\\{A, B\\}$. $T = \\{A, B, C\\}$.\n3. Cạnh nhỏ nhất nối $T$ ra ngoài là $\\{B, E\\}$ (trọng số 1). $T = \\{A, B, C, E\\}$.\n4. Cạnh nhỏ nhất nối $T$ ra ngoài có trọng số 2: $\\{A, D\\}$ và $\\{C, D\\}$. Theo thứ tự chữ cái chọn $\\{A, D\\}$. $T = \\{A, B, C, D, E\\}$.\n5. Cạnh nhỏ nhất nối $T$ ra ngoài là $\\{D, F\\}$ (trọng số 1). $T = \\{A, B, C, D, E, F\\}$.\n6. Cạnh nhỏ nhất nối $T$ đến $G$ là $\\{F, G\\}$ (trọng số 2).\nThứ tự cạnh là `{A,C},{A,B},{B,E},{A,D},{D,F},{F,G}`. Chọn B.",
    "image": "assets/mad101_pt3/MAD101_PT3_012.png"
  },
  {
    "id": "MAD101_PT3_013",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 1,
    "chapter_name": "Đề 01: MAD101 - PT3 - SU 2025 (14 câu)",
    "topic": "Graphs / Strongly Connected Components",
    "question": "How many strongly connected components does this directed graph have?",
    "question_vn": "Đồ thị có hướng này có bao nhiêu thành phần liên thông mạnh (strongly connected components)?",
    "options": {
      "A": "4",
      "B": "1",
      "C": "2",
      "D": "3"
    },
    "options_vn": {
      "A": "4",
      "B": "1",
      "C": "2",
      "D": "3"
    },
    "correct": "D",
    "note": "Xét các cung có hướng của đồ thị $G$:\n- Giữa $a, e, d$: có các chu trình hai chiều $a \\leftrightarrow e$ và $e \\leftrightarrow d$, nên $a, d, e$ cùng đi đến được lẫn nhau và tạo thành 1 thành phần liên thông mạnh $\\{a, d, e\\}$.\n- Đỉnh $c$: có cung đi vào từ $d$ ($d \\to c$), và cung đi ra duy nhất $c \\to b$, nhưng từ $b$ không có cung nào đi ra, nên $c$ không thể quay về $d$ $\\Rightarrow \\{c\\}$ là một thành phần liên thông mạnh riêng.\n- Đỉnh $b$: chỉ có các cung đi vào ($a \\to b$, $c \\to b$) và không có cung đi ra $\\Rightarrow \\{b\\}$ là một thành phần liên thông mạnh riêng.\nVậy đồ thị có $3$ thành phần liên thông mạnh: $\\{a, d, e\\}, \\{c\\}, \\{b\\}$. Chọn D.",
    "image": "assets/mad101_pt3/MAD101_PT3_013.png"
  },
  {
    "id": "MAD101_PT3_014",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 1,
    "chapter_name": "Đề 01: MAD101 - PT3 - SU 2025 (14 câu)",
    "topic": "Graphs / Cut-Edges (Bridges)",
    "question": "How many cut-edges in this graph?",
    "question_vn": "Đồ thị này có bao nhiêu cạnh cầu (cut-edges / bridges)?",
    "options": {
      "A": "0",
      "B": "4",
      "C": "5",
      "D": "1",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "0",
      "B": "4",
      "C": "5",
      "D": "1",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "C",
    "note": "Một cạnh là cạnh cầu (cut-edge / bridge) khi và chỉ khi nó không nằm trên bất kỳ chu trình nào của đồ thị.\nĐồ thị đã cho có tổng cộng $8$ cạnh:\n- Có đúng $1$ tam giác (chu trình độ dài 3) ở phần giữa gồm $3$ cạnh (xóa bất kỳ 1 cạnh nào trong tam giác vẫn không làm mất tính liên thông).\n- $5$ cạnh còn lại (gồm 3 cạnh nối tiếp thành nhánh bên trái và 2 cạnh nối tiếp thành nhánh bên phải) đều không thuộc chu trình nào, nên xóa bất kỳ cạnh nào trong $5$ cạnh này đều làm tăng số thành phần liên thông.\nVậy có $5$ cạnh cầu. Chọn C.",
    "image": "assets/mad101_pt3/MAD101_PT3_014.png"
  },
  {
    "id": "MAD101_PT3_015",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Graph Theory / Degree Sequences",
    "question": "Given a simple graph with $5$ vertices. The degrees of $4$ vertices are $1, 3, 3, 4$. Which of the following numbers could be the degree of the fifth vertex?",
    "question_vn": "Cho một đơn đồ thị (simple graph) có $5$ đỉnh. Bậc của $4$ đỉnh là $1, 3, 3, 4$. Số nào sau đây có thể là bậc của đỉnh thứ năm?",
    "options": {
      "A": "$1$",
      "B": "$2$",
      "C": "None of the other choices is correct",
      "D": "$3$",
      "E": "$5$",
      "F": "$1$ and $3$"
    },
    "options_vn": {
      "A": "$1$",
      "B": "$2$",
      "C": "Không có lựa chọn nào khác đúng",
      "D": "$3$",
      "E": "$5$",
      "F": "$1$ và $3$"
    },
    "correct": "D",
    "note": "Gọi $d$ là bậc của đỉnh thứ năm ($0 \\le d \\le 4$ vì là đơn đồ thị $5$ đỉnh). Theo định lý bắt tay, tổng bậc $1 + 3 + 3 + 4 + d = 11 + d$ phải là số chẵn nên $d$ phải lẻ, suy ra $d \\in \\{1, 3\\}$.\n- Nếu $d = 1$: dãy bậc là $(4, 3, 3, 1, 1)$. Áp dụng thuật toán Havel-Hakimi: bỏ $4$ và giảm $1$ ở $4$ số còn lại được $(2, 2, 0, 0)$ — không hợp lệ vì hai đỉnh không thể nối nhau nhiều hơn $1$ cạnh trong đơn đồ thị.\n- Nếu $d = 3$: dãy bậc là $(4, 3, 3, 3, 1)$. Bỏ $4$ được $(2, 2, 2, 0)$, hợp lệ (gồm một $K_3$ và $1$ đỉnh cô lập).\nVậy $d = 3$ là giá trị duy nhất thỏa mãn. Chọn D."
  },
  {
    "id": "MAD101_PT3_016",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Graph Theory / Degree Sequences",
    "question": "Which of the following sequences can be the degree sequence of a simple undirected graph?\n(i) $3, 3, 3, 3, 3, 3$\n(ii) $2, 3, 3, 5, 3, 6$\n(iii) $0, 1, 1, 3, 4, 5$",
    "question_vn": "Dãy số nào sau đây có thể là dãy bậc (degree sequence) của một đơn đồ thị vô hướng (simple undirected graph)?\n(i) $3, 3, 3, 3, 3, 3$\n(ii) $2, 3, 3, 5, 3, 6$\n(iii) $0, 1, 1, 3, 4, 5$",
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
    "note": "Kiểm tra từng dãy ($6$ đỉnh nên bậc tối đa của đơn đồ thị là $5$):\n- (i) $3, 3, 3, 3, 3, 3$: tổng bậc $= 18$ (chẵn) và đồ thị lưỡng phân đầy đủ $K_{3,3}$ có đúng $6$ đỉnh đều bậc $3$. Hợp lệ.\n- (ii) $2, 3, 3, 5, 3, 6$: có đỉnh bậc $6 > 5$, không thể tồn tại trong đơn đồ thị $6$ đỉnh.\n- (iii) $0, 1, 1, 3, 4, 5$: có đỉnh bậc $5$ nên phải kề với cả $5$ đỉnh còn lại, mâu thuẫn với việc có đỉnh bậc $0$.\nVậy chỉ có (i) hợp lệ. Chọn D."
  },
  {
    "id": "MAD101_PT3_017",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Graph Theory / Handshaking Theorem",
    "question": "The number of edges in a graph with $7$ vertices, $2$ of degree $4$, $1$ of degree $2$ and $4$ of degree $1$, is _______",
    "question_vn": "Số cạnh của một đồ thị có $7$ đỉnh, trong đó có $2$ đỉnh bậc $4$, $1$ đỉnh bậc $2$ và $4$ đỉnh bậc $1$, là _______",
    "options": {
      "A": "$6$",
      "B": "$7$",
      "C": "$8$",
      "D": "$9$",
      "E": "None of the other choices"
    },
    "options_vn": {
      "A": "$6$",
      "B": "$7$",
      "C": "$8$",
      "D": "$9$",
      "E": "Không có lựa chọn nào khác"
    },
    "correct": "B",
    "note": "Theo định lý bắt tay (Handshaking Theorem), tổng bậc của tất cả các đỉnh bằng $2|E|$:\n$$\\sum_{v \\in V} \\deg(v) = 2 \\cdot 4 + 1 \\cdot 2 + 4 \\cdot 1 = 8 + 2 + 4 = 14$$\nSuy ra số cạnh $|E| = \\frac{14}{2} = 7$. Chọn B."
  },
  {
    "id": "MAD101_PT3_018",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Graph Theory / Complementary Graphs",
    "question": "Let $G$ be a simple graph. The complementary graph of $G$ is the graph $G'$ having the same set of vertices, and there is an edge connecting $u$ and $v$ in $G'$ if and only if there is no edge connecting $u$ and $v$ in $G$.\nIf $G$ has $10$ vertices and $20$ edges, how many edges does $G'$ have?",
    "question_vn": "Cho $G$ là một đơn đồ thị. Đồ thị bù (complementary graph) của $G$ là đồ thị $G'$ có cùng tập đỉnh, và có một cạnh nối $u$ và $v$ trong $G'$ khi và chỉ khi không có cạnh nối $u$ và $v$ trong $G$.\nNếu $G$ có $10$ đỉnh và $20$ cạnh thì $G'$ có bao nhiêu cạnh?",
    "options": {
      "A": "$25$",
      "B": "$20$",
      "C": "$70$",
      "D": "$45$",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "$25$",
      "B": "$20$",
      "C": "$70$",
      "D": "$45$",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "A",
    "note": "Đồ thị đầy đủ $K_{10}$ trên $10$ đỉnh có tổng cộng $\\binom{10}{2} = \\frac{10 \\cdot 9}{2} = 45$ cạnh.\nVì $G$ và $G'$ phân hoạch tập cạnh của $K_{10}$, số cạnh của $G'$ là:\n$$45 - 20 = 25$$\nChọn A."
  },
  {
    "id": "MAD101_PT3_019",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Graph Theory / Degree Sequences",
    "question": "Which of the following is the sequence of degrees of a simple graph?",
    "question_vn": "Dãy nào sau đây là dãy bậc của một đơn đồ thị (simple graph)?",
    "options": {
      "A": "$0, 2, 2, 2, 3$",
      "B": "$1, 2, 3, 3$",
      "C": "$2, 2, 3, 3, 3, 4$",
      "D": "$1, 1, 2, 4$",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "$0, 2, 2, 2, 3$",
      "B": "$1, 2, 3, 3$",
      "C": "$2, 2, 3, 3, 3, 4$",
      "D": "$1, 1, 2, 4$",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "E",
    "note": "Kiểm tra từng đáp án:\n- A: tổng bậc $= 0 + 2 + 2 + 2 + 3 = 9$ (số lẻ $\\rightarrow$ loại).\n- B: tổng bậc $= 1 + 2 + 3 + 3 = 9$ (số lẻ $\\rightarrow$ loại).\n- C: tổng bậc $= 2 + 2 + 3 + 3 + 3 + 4 = 17$ (số lẻ $\\rightarrow$ loại).\n- D: có $4$ đỉnh nên bậc tối đa của đơn đồ thị là $3$, nhưng có đỉnh bậc $4$ ($4 > 3 \\rightarrow$ loại).\nVậy không có dãy nào thỏa mãn. Chọn E."
  },
  {
    "id": "MAD101_PT3_020",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Graph Theory / Handshaking Theorem",
    "question": "Let $G$ be a simple graph whose vertices all have degree $3$. If $G$ has $30$ edges, how many vertices does $G$ have?",
    "question_vn": "Cho $G$ là một đơn đồ thị mà mọi đỉnh đều có bậc $3$. Nếu $G$ có $30$ cạnh thì $G$ có bao nhiêu đỉnh?",
    "options": {
      "A": "$20$",
      "B": "$10$",
      "C": "$80$",
      "D": "$40$",
      "E": "$60$"
    },
    "options_vn": {
      "A": "$20$",
      "B": "$10$",
      "C": "$80$",
      "D": "$40$",
      "E": "$60$"
    },
    "correct": "A",
    "note": "Gọi $v$ là số đỉnh của đồ thị $G$. Theo định lý bắt tay:\n$$3v = 2|E| = 2 \\cdot 30 = 60 \\implies v = 20$$\nChọn A."
  },
  {
    "id": "MAD101_PT3_021",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Graph Theory / Complementary Graphs",
    "question": "Let $G$ be a simple graph. The complementary graph of $G$ is the simple graph $G'$ having the same set of vertices, and there is an edge connecting $u$ and $v$ in $G'$ if and only if there is no edge connecting $u$ and $v$ in $G$.\nIf $G$ has $v$ vertices and $e$ edges, how many edges does $G'$ have?",
    "question_vn": "Cho $G$ là một đơn đồ thị. Đồ thị bù của $G$ là đơn đồ thị $G'$ có cùng tập đỉnh, và có một cạnh nối $u$ và $v$ trong $G'$ khi và chỉ khi không có cạnh nối $u$ và $v$ trong $G$.\nNếu $G$ có $v$ đỉnh và $e$ cạnh thì $G'$ có bao nhiêu cạnh?",
    "options": {
      "A": "None of the other choices is correct",
      "B": "$e$",
      "C": "$v(v-1)/2 - e + 1$",
      "D": "$v(v-1)/2 - e$",
      "E": "$v$"
    },
    "options_vn": {
      "A": "Không có lựa chọn nào khác đúng",
      "B": "$e$",
      "C": "$v(v-1)/2 - e + 1$",
      "D": "$v(v-1)/2 - e$",
      "E": "$v$"
    },
    "correct": "D",
    "note": "Đồ thị đầy đủ $K_v$ trên $v$ đỉnh có $\\frac{v(v-1)}{2}$ cạnh. Vì $G$ và $G'$ bù nhau nên tổng số cạnh của chúng bằng số cạnh của $K_v$. Do đó $G'$ có $v(v-1)/2 - e$ cạnh. Chọn D."
  },
  {
    "id": "MAD101_PT3_022",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Graph Theory / Bipartite Graphs",
    "question": "Let $n > 3$, $n$ is odd. Which of the following graphs is bipartite?",
    "question_vn": "Cho $n > 3$, $n$ là số lẻ. Đồ thị nào sau đây là đồ thị hai phía (bipartite graph)?",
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
    "note": "Một đồ thị là hai phía khi và chỉ khi nó không chứa chu trình độ dài lẻ:\n- $Q_n$ (đồ thị siêu lập phương $n$-chiều): luôn là đồ thị hai phía với mọi $n \\ge 1$ (chia các đỉnh xâu nhị phân theo tính chẵn/lẻ của số bit $1$; mọi cạnh đổi đúng $1$ bit nên luôn nối hai phía khác nhau).\n- $K_n$ ($n > 3$): chứa $K_3$ ($C_3$, chu trình lẻ) $\\rightarrow$ không hai phía.\n- $C_n$ ($n$ lẻ): chính là chu trình lẻ $\\rightarrow$ không hai phía.\n- $W_n$ ($n > 3$): chứa các tam giác $C_3$ nối với đỉnh tâm $\\rightarrow$ không hai phía.\nChọn A."
  },
  {
    "id": "MAD101_PT3_023",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Graph Theory / Handshaking Theorem",
    "question": "How many vertices are needed to construct a graph with $6$ edges in which every vertex is of degree $3$?",
    "question_vn": "Cần bao nhiêu đỉnh để dựng một đồ thị có $6$ cạnh mà mọi đỉnh đều có bậc $3$?",
    "options": {
      "A": "$3$",
      "B": "$4$",
      "C": "$5$",
      "D": "$6$",
      "E": "None of the other choices"
    },
    "options_vn": {
      "A": "$3$",
      "B": "$4$",
      "C": "$5$",
      "D": "$6$",
      "E": "Không có lựa chọn nào khác"
    },
    "correct": "B",
    "note": "Gọi $v$ là số đỉnh cần tìm. Theo định lý bắt tay:\n$$3v = 2|E| = 2 \\cdot 6 = 12 \\implies v = 4$$\n(Chính là đồ thị đầy đủ $K_4$ có $4$ đỉnh, $6$ cạnh và mọi đỉnh bậc $3$). Chọn B."
  },
  {
    "id": "MAD101_PT3_024",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Graph Theory / Graph Representation",
    "question": "What is the sum of the numbers in the second row of the adjacency matrix, in the order $a,b,c,d,e$, of the given graph?",
    "question_vn": "Tổng các số ở hàng thứ hai của ma trận kề (adjacency matrix), theo thứ tự đỉnh $a,b,c,d,e$, của đồ thị đã cho là bao nhiêu?",
    "options": {
      "A": "$1$",
      "B": "$3$",
      "C": "$2$",
      "D": "$4$"
    },
    "options_vn": {
      "A": "$1$",
      "B": "$3$",
      "C": "$2$",
      "D": "$4$"
    },
    "correct": "B",
    "note": "Theo thứ tự $a, b, c, d, e$, hàng thứ hai tương ứng với đỉnh $b$. Quan sát hình vẽ, đỉnh $b$ kề với $3$ đỉnh là $a$, $c$ và $d$. Do đó hàng thứ hai của ma trận kề là $[1, 0, 1, 1, 0]$, có tổng bằng $\\deg(b) = 3$. Chọn B.",
    "image": "assets/mad101_pt3/MAD101_PT3_024.png"
  },
  {
    "id": "MAD101_PT3_025",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Graph Theory / Graph Isomorphism",
    "question": "Are these two graphs isomorphic? If not, what is the reason?",
    "question_vn": "Hai đồ thị này có đẳng cấu (isomorphic) với nhau không? Nếu không thì lý do là gì?",
    "options": {
      "A": "Yes, they are isomorphic",
      "B": "No, they are not isomorphic because they do not have the same number of edges",
      "C": "No, they are not isomorphic because they do not have the same number of vertices of degree $4$",
      "D": "No, they are not isomorphic because they do not have the same number of simple circuits of length $3$",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "Có, chúng đẳng cấu với nhau",
      "B": "Không, chúng không đẳng cấu vì không có cùng số cạnh",
      "C": "Không, chúng không đẳng cấu vì không có cùng số đỉnh bậc $4$",
      "D": "Không, chúng không đẳng cấu vì không có cùng số chu trình đơn độ dài $3$",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "A",
    "note": "Xét cấu trúc cả hai đồ thị (đều có $5$ đỉnh và $8$ cạnh):\n- Đồ thị bên phải là đồ thị bánh xe $W_4$: gồm đỉnh tâm bậc $4$ kề với $4$ đỉnh còn lại tạo thành một chu trình $C_4$.\n- Đồ thị bên trái: đỉnh góc giữa bên trái có bậc $4$ (kề với cả $4$ đỉnh còn lại), và $4$ đỉnh còn lại tạo thành một chu trình độ dài $4$ (trên-trái $\\to$ trên-phải $\\to$ giữa-phải $\\to$ dưới-cùng $\\to$ trên-trái).\nNhư vậy cả hai đồ thị đều đẳng cấu với $W_4$, nên chúng đẳng cấu với nhau. Chọn A.",
    "image": "assets/mad101_pt3/MAD101_PT3_025.png"
  },
  {
    "id": "MAD101_PT3_026",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Graph Theory / Graph Representation",
    "question": "Fill in the blank:\nThe adjacent matrix of .... has ..... 1s\n(i) $W_n$, $2n$\n(ii) $Q_n$, $2^n$\n(iii) $K_n$, $n(n-1)$\n(iv) $C_n$, $n$",
    "question_vn": "Điền vào chỗ trống:\nMa trận kề (adjacency matrix) của .... có ..... số $1$\n(i) $W_n$, $2n$\n(ii) $Q_n$, $2^n$\n(iii) $K_n$, $n(n-1)$\n(iv) $C_n$, $n$",
    "options": {
      "A": "(iii)",
      "B": "(ii)",
      "C": "None of the other choices is correct",
      "D": "(iv)",
      "E": "(i)"
    },
    "options_vn": {
      "A": "(iii)",
      "B": "(ii)",
      "C": "Không có lựa chọn nào khác đúng",
      "D": "(iv)",
      "E": "(i)"
    },
    "correct": "A",
    "note": "Trong ma trận kề của một đơn đồ thị vô hướng, mỗi cạnh đóng góp $2$ số $1$, nên tổng số chữ số $1$ bằng $2|E|$:\n- (i) $W_n$ có $2n$ cạnh $\\implies 4n$ số $1$ (sai).\n- (ii) $Q_n$ có $n \\cdot 2^{n-1}$ cạnh $\\implies n \\cdot 2^n$ số $1$ (sai).\n- (iii) $K_n$ có $\\frac{n(n-1)}{2}$ cạnh $\\implies 2 \\cdot \\frac{n(n-1)}{2} = n(n-1)$ số $1$ (đúng).\n- (iv) $C_n$ có $n$ cạnh $\\implies 2n$ số $1$ (sai).\nChọn A."
  },
  {
    "id": "MAD101_PT3_027",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Graph Theory / Graph Representation",
    "question": "How many 0s are there in the adjacency matrix of the graph $K_{m,n}$?\n(i) $mn$\n(ii) $2mn$\n(iii) $m^2+n^2$\n(iv) $m^2+n^2+mn$",
    "question_vn": "Có bao nhiêu số $0$ trong ma trận kề (adjacency matrix) của đồ thị $K_{m,n}$?\n(i) $mn$\n(ii) $2mn$\n(iii) $m^2+n^2$\n(iv) $m^2+n^2+mn$",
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
    "note": "Đồ thị lưỡng phân đầy đủ $K_{m,n}$ có $m + n$ đỉnh và $mn$ cạnh:\n- Ma trận kề có kích thước $(m+n) \\times (m+n)$, tổng số phần tử là $(m+n)^2 = m^2 + 2mn + n^2$.\n- Mỗi cạnh cho $2$ số $1$ nên số chữ số $1$ là $2mn$.\n- Vậy số chữ số $0$ là $(m^2 + 2mn + n^2) - 2mn = m^2 + n^2$.\nChọn C."
  },
  {
    "id": "MAD101_PT3_028",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Graph Theory / Graph Representation",
    "question": "How many 1s are there in the incident matrix of the graph $K_3$?",
    "question_vn": "Có bao nhiêu số $1$ trong ma trận liên thuộc (incidence matrix) của đồ thị $K_3$?",
    "options": {
      "A": "$6$",
      "B": "$9$",
      "C": "$3$",
      "D": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "$6$",
      "B": "$9$",
      "C": "$3$",
      "D": "Không có lựa chọn nào khác đúng"
    },
    "correct": "A",
    "note": "Đồ thị $K_3$ có $3$ đỉnh và $3$ cạnh (không có khuyên). Trong ma trận liên thuộc (hàng là đỉnh, cột là cạnh), mỗi cạnh nối đúng $2$ đỉnh nên mỗi cột có đúng $2$ số $1$. Do đó tổng số chữ số $1$ là $3 \\cdot 2 = 6$ (cũng bằng tổng bậc các đỉnh $2 + 2 + 2 = 6$). Chọn A."
  },
  {
    "id": "MAD101_PT3_029",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Graph Theory / Graph Isomorphism",
    "question": "Are these two graphs isomorphic? If not, what is the reason?",
    "question_vn": "Hai đồ thị này có đẳng cấu (isomorphic) với nhau không? Nếu không thì lý do là gì?",
    "options": {
      "A": "No, they are not isomorphic because the edge connecting the two vertices of degree $3$ in the graph on the left is a cut edge, and the graph on the right does not have that property",
      "B": "No, they are not isomorphic because the graph on the left is not connected, and the graph on the right is connected",
      "C": "No, they are not isomorphic because they do not have the same number of simple circuits of length $3$",
      "D": "Yes, they are isomorphic",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "Không, chúng không đẳng cấu vì cạnh nối hai đỉnh bậc $3$ ở đồ thị bên trái là cạnh cắt (cầu), còn đồ thị bên phải không có tính chất đó",
      "B": "Không, chúng không đẳng cấu vì đồ thị bên trái không liên thông, còn đồ thị bên phải liên thông",
      "C": "Không, chúng không đẳng cấu vì không có cùng số chu trình đơn độ dài $3$",
      "D": "Có, chúng đẳng cấu với nhau",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "A",
    "note": "Cả hai đồ thị đều liên thông, có $8$ đỉnh, $9$ cạnh (gồm $6$ đỉnh bậc $2$, $2$ đỉnh bậc $3$), và đều không có chu trình độ dài $3$. Tuy nhiên:\n- Ở đồ thị bên trái, $8$ đỉnh tạo thành hai chu trình $C_4$ rời nhau nối với nhau bởi đúng một cạnh thẳng đứng ở phía trái (nối hai đỉnh bậc $3$). Nếu xóa cạnh này, đồ thị bị tách thành $2$ thành phần liên thông $\\rightarrow$ đó là cạnh cắt (cut edge / bridge).\n- Ở đồ thị bên phải, các cạnh còn lại ngoài cạnh nối hai đỉnh bậc $3$ ở góc trên-trái tạo thành một chu trình độ dài $8$ đi qua cả $8$ đỉnh, nên khi xóa cạnh nối hai đỉnh bậc $3$ thì đồ thị vẫn liên thông $\\rightarrow$ cạnh này không phải là cạnh cắt.\nVì tính chất cạnh cắt phải được bảo toàn qua phép đẳng cấu, hai đồ thị không đẳng cấu. Chọn A.",
    "image": "assets/mad101_pt3/MAD101_PT3_029.png"
  },
  {
    "id": "MAD101_PT3_030",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Graph Theory / Adjacency Matrix",
    "question": "How many 1s are there in the adjacency matrix of the following graph?",
    "question_vn": "Có bao nhiêu số 1 trong ma trận kề (adjacency matrix) của đồ thị sau đây?",
    "options": {
      "A": "5",
      "B": "8",
      "C": "10",
      "D": "16"
    },
    "options_vn": {
      "A": "5",
      "B": "8",
      "C": "10",
      "D": "16"
    },
    "correct": "D",
    "note": "Đồ thị đã cho là đơn đồ thị vô hướng có 5 đỉnh và 8 cạnh (gồm 5 cạnh biên ngoài của ngũ giác và 3 dây cung bên trong). Trong ma trận kề của đơn đồ thị vô hướng, mỗi cạnh $(u, v)$ đóng góp đúng 2 phần tử bằng $1$ tại vị trí $(u, v)$ và $(v, u)$. Vậy tổng số lượng số 1 trong ma trận kề là $2 \\times 8 = 16$. Đáp án đúng là D.",
    "image": "assets/mad101_pt3/MAD101_PT3_030.png"
  },
  {
    "id": "MAD101_PT3_031",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Graph Theory / Graph Isomorphism",
    "question": "Are these two graphs isomorphic? If not, what is the reason?",
    "question_vn": "Hai đồ thị này có đẳng cấu (isomorphic) với nhau không? Nếu không, lý do là gì?",
    "options": {
      "A": "No, they are not isomorphic because they do not have the same number of simple circuits of length 3",
      "B": "No, they are not isomorphic because they do not have the same number of edges",
      "C": "No, they are not isomorphic because they do not have the same number of vertices of degree 4",
      "D": "Yes, they are isomorphic",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "Không, chúng không đẳng cấu vì không có cùng số lượng chu trình đơn độ dài 3",
      "B": "Không, chúng không đẳng cấu vì không có cùng số cạnh",
      "C": "Không, chúng không đẳng cấu vì không có cùng số đỉnh bậc 4",
      "D": "Có, chúng đẳng cấu với nhau",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "A",
    "note": "Cả hai đồ thị đều có 8 đỉnh, 16 cạnh và mọi đỉnh đều có bậc 4 (loại B và C). Tuy nhiên:\n- Đồ thị bên trái có các cạnh nối đỉnh thứ $i$ với $i \\pm 1$ và $i \\pm 2 \\pmod 8$, tạo thành 8 tam giác (chu trình đơn độ dài 3).\n- Đồ thị bên phải là đồ thị hai phía đầy đủ $K_{4,4}$ (các đỉnh xen kẽ trên bát giác chỉ nối với các đỉnh khác tính chẵn lẻ), nên không chứa chu trình độ dài lẻ nào, tức là có 0 chu trình đơn độ dài 3.\nVì số chu trình đơn độ dài 3 khác nhau ($8 \\neq 0$), hai đồ thị không đẳng cấu. Đáp án đúng là A.",
    "image": "assets/mad101_pt3/MAD101_PT3_031.png"
  },
  {
    "id": "MAD101_PT3_032",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Graph Theory / Paths and Adjacency Matrix",
    "question": "Given an undirected multigraph with three vertices $A, B, C$ and the adjacency matrix (in that order of vertices)\n$$\\begin{bmatrix} 0 & 3 & 1 \\\\ 3 & 1 & 1 \\\\ 1 & 1 & 1 \\end{bmatrix}$$\nHow many paths of length 2 from $B$ to $C$?",
    "question_vn": "Cho một đa đồ thị vô hướng (undirected multigraph) gồm ba đỉnh $A, B, C$ và ma trận kề (theo đúng thứ tự các đỉnh đó):\n$$\\begin{bmatrix} 0 & 3 & 1 \\\\ 3 & 1 & 1 \\\\ 1 & 1 & 1 \\end{bmatrix}$$\nCó bao nhiêu đường đi (paths) có độ dài 2 từ $B$ đến $C$?",
    "options": {
      "A": "2",
      "B": "4",
      "C": "5",
      "D": "7",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "2",
      "B": "4",
      "C": "5",
      "D": "7",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "C",
    "note": "Theo định lý về số đường đi trong đồ thị (giáo trình Rosen), số đường đi độ dài $r$ từ đỉnh $i$ đến đỉnh $j$ bằng phần tử ở hàng $i$, cột $j$ của ma trận $\\mathbf{A}^r$. Với $r = 2$, đỉnh $B$ là hàng 2 và đỉnh $C$ là cột 3:\n$$(\\mathbf{A}^2)_{2,3} = \\sum_{k=1}^{3} A_{2,k} \\cdot A_{k,3} = 3 \\cdot 1 + 1 \\cdot 1 + 1 \\cdot 1 = 3 + 1 + 1 = 5.$$\nVậy có 5 đường đi độ dài 2 từ $B$ đến $C$. Đáp án đúng là C.",
    "image": "assets/mad101_pt3/MAD101_PT3_032.png"
  },
  {
    "id": "MAD101_PT3_033",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Graph Theory / Counting Paths",
    "question": "How many paths of length 3 from $a$ to $d$?",
    "question_vn": "Có bao nhiêu đường đi (paths) có độ dài 3 từ $a$ đến $d$?",
    "options": {
      "A": "5",
      "B": "7",
      "C": "8",
      "D": "None of the other choices is correct",
      "E": "6"
    },
    "options_vn": {
      "A": "5",
      "B": "7",
      "C": "8",
      "D": "Không có lựa chọn nào khác đúng",
      "E": "6"
    },
    "correct": "B",
    "note": "Xét đồ thị gồm 5 đỉnh $a, b, c, d, e$ với các cạnh: $ab, bc, cd, da, ae, be, de$ (lưu ý không có cạnh $ec$). Liệt kê tất cả các đường đi độ dài 3 từ $a$ đến $d$ (theo chuẩn ma trận kề $\\mathbf{A}^3$):\n1. $a - b - c - d$\n2. $a - b - e - d$\n3. $a - b - a - d$\n4. $a - e - a - d$\n5. $a - d - a - d$\n6. $a - d - e - d$\n7. $a - d - c - d$\nTổng cộng có đúng 7 đường đi độ dài 3 từ $a$ đến $d$. Đáp án đúng là B.",
    "image": "assets/mad101_pt3/MAD101_PT3_033.png"
  },
  {
    "id": "MAD101_PT3_034",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Graph Theory / Strongly Connected Components",
    "question": "How many vertices in the strongly connected component containing $A$?",
    "question_vn": "Có bao nhiêu đỉnh trong thành phần liên thông mạnh (strongly connected component) chứa đỉnh $A$?",
    "options": {
      "A": "6",
      "B": "5",
      "C": "4",
      "D": "3",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "6",
      "B": "5",
      "C": "4",
      "D": "3",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "A",
    "note": "Ký hiệu 6 đỉnh gồm $A$ (giữa), $T$ (trên cùng), $UL$ (trên-trái), $UR$ (trên-phải), $BL$ (dưới-trái), $BR$ (dưới-phải). Quan sát chiều mũi tên:\n- Vòng ngoài: $BL \\to UL \\to T \\to UR \\to BR$ và $BL \\to BR$, cùng với $BR \\to T$ và $T \\to BL$.\n- Liên kết với $A$: $A \\to BL$, $A \\to UR$, và $UL \\to A$, $BR \\to A$.\nTa thấy tồn tại chu trình có hướng đi qua tất cả các đỉnh: $A \\to BL \\to UL \\to T \\to UR \\to BR \\to A$. Do đó cả 6 đỉnh đều liên thông mạnh với nhau, nên thành phần liên thông mạnh chứa $A$ có 6 đỉnh. Đáp án đúng là A.",
    "image": "assets/mad101_pt3/MAD101_PT3_034.png"
  },
  {
    "id": "MAD101_PT3_035",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Graph Theory / Strongly Connected Components",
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
    "note": "Gọi 6 đỉnh theo lưới $2 \\times 3$ là: hàng trên $A$ (trái), $TM$ (giữa), $TR$ (phải); hàng dưới $BL$ (trái), $BM$ (giữa), $BR$ (phải).\n- Bộ 3 đỉnh ${A, BM, BL}$ tạo thành một chu trình có hướng: $A \\to BM \\to BL \\to A$, nên chúng liên thông mạnh với nhau.\n- Các cung đi ra khỏi ${A, BM, BL}$ sang ${TM, TR, BR}$ gồm $A \\to TM$, $BM \\to TM$, $BM \\to BR$, nhưng không có bất kỳ cung nào đi ngược lại từ ${TM, TR, BR}$ về ${A, BM, BL}$ (vì mọi cung từ $BR$ chỉ tới $TM$ và $TR$; từ $TM$ chỉ tới $TR$; từ $TR$ không có cung ra).\nVậy thành phần liên thông mạnh chứa $A$ gồm đúng 3 đỉnh là $A, BM, BL$. Đáp án đúng là B.",
    "image": "assets/mad101_pt3/MAD101_PT3_035.png"
  },
  {
    "id": "MAD101_PT3_036",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Graph Theory / Cut Edges (Bridges)",
    "question": "How many cut-edges in this graph?",
    "question_vn": "Có bao nhiêu cạnh cắt (cut-edges / cầu) trong đồ thị này?",
    "options": {
      "A": "0",
      "B": "4",
      "C": "5",
      "D": "1",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "0",
      "B": "4",
      "C": "5",
      "D": "1",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "C",
    "note": "Một cạnh là cạnh cắt (cầu) khi và chỉ khi nó không thuộc bất kỳ chu trình đơn nào. Quan sát đồ thị:\n- Ở giữa có đúng 1 tam giác (chu trình độ dài 3), nên 3 cạnh của tam giác này không phải cạnh cắt.\n- Nhánh bên trái nối vào tam giác là một đường đi gồm 3 cạnh liên tiếp (không nằm trong chu trình nào) $\\Rightarrow$ 3 cạnh cắt.\n- Nhánh bên phải nối từ đỉnh trên-phải của tam giác ra ngoài là một đường đi gồm 2 cạnh liên tiếp (không nằm trong chu trình nào) $\\Rightarrow$ 2 cạnh cắt.\nTổng số cạnh cắt là $3 + 2 = 5$. Đáp án đúng là C.",
    "image": "assets/mad101_pt3/MAD101_PT3_036.png"
  },
  {
    "id": "MAD101_PT3_037",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Graph Theory / Bipartite Graphs and Paths",
    "question": "Let $u, v$ be two vertices on different sides of the bipartite graph $K_{2,2}$. How many paths of length 3 from $u$ to $v$?",
    "question_vn": "Cho $u, v$ là hai đỉnh thuộc hai phía khác nhau của đồ thị hai phía đầy đủ $K_{2,2}$. Có bao nhiêu đường đi (paths) độ dài 3 từ $u$ đến $v$?",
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
    "note": "Gọi hai tập đỉnh của $K_{2,2}$ là ${u, u'}$ và ${v, v'}$. Đường đi độ dài 3 từ $u$ đến $v$ (theo nghĩa hành trình/walk ứng với $(\\mathbf{A}^3)_{u,v}$ trong giáo trình Rosen) đi theo dạng $u \\to x \\to y \\to v$:\n- Bước 1: từ $u$ sang $x \\in {v, v'}$ có 2 cách chọn.\n- Bước 2: từ $x$ quay lại $y \\in {u, u'}$ có 2 cách chọn.\n- Bước 3: từ $y$ sang $v$ có 1 cách chọn (vì cả $u$ và $u'$ đều kề $v$).\nTổng số đường đi độ dài 3 từ $u$ đến $v$ là $2 \\cdot 2 \\cdot 1 = 4$. Đáp án đúng là A.",
    "image": "assets/mad101_pt3/MAD101_PT3_037.png"
  },
  {
    "id": "MAD101_PT3_038",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Graph Theory / Cut Vertices and Cut Edges",
    "question": "How many cut vertices and cut edges in this graph?",
    "question_vn": "Có bao nhiêu đỉnh cắt (cut vertices) và cạnh cắt (cut edges) trong đồ thị này?",
    "options": {
      "A": "2 and 2",
      "B": "1 and 1",
      "C": "2 and 1",
      "D": "3 and 2",
      "E": "1 and 3"
    },
    "options_vn": {
      "A": "2 và 2",
      "B": "1 và 1",
      "C": "2 và 1",
      "D": "3 và 2",
      "E": "1 và 3"
    },
    "correct": "A",
    "note": "Đồ thị có 8 đỉnh: gọi 2 đỉnh hàng trên là $v_1$ (trái), $v_2$ (phải); 3 đỉnh hàng giữa là $v_3, v_4, v_5$; 3 đỉnh hàng dưới là $v_6, v_7, v_8$.\n- 6 đỉnh ${v_1, v_2, v_8, v_5, v_4, v_7}$ tạo thành một chu trình đơn độ dài 6: $v_1 - v_2 - v_8 - v_5 - v_4 - v_7 - v_1$ (các đường cắt chéo không có đỉnh giao nhau). Vì vậy không cạnh nào trong chu trình này là cạnh cắt.\n- Nhánh treo gắn vào $v_2$ gồm đường đi $v_2 - v_3 - v_6$.\nKhi đó:\n- Đỉnh cắt có 2 đỉnh: $v_2$ (xóa $v_2$ làm tách ${v_3, v_6}$) và $v_3$ (xóa $v_3$ làm cô lập $v_6$).\n- Cạnh cắt có 2 cạnh: $(v_2, v_3)$ và $(v_3, v_6)$.\nVậy có 2 đỉnh cắt và 2 cạnh cắt. Đáp án đúng là A.",
    "image": "assets/mad101_pt3/MAD101_PT3_038.png"
  },
  {
    "id": "MAD101_PT3_039",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Graph Theory / Cut Edges (Bridges)",
    "question": "Find the TOTAL number of cut-edges in the two graphs.",
    "question_vn": "Tìm TỔNG số cạnh cắt (cut-edges) trong hai đồ thị sau.",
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
      "F": "Không có lựa chọn nào khác đúng"
    },
    "correct": "A",
    "note": "- Đồ thị $X$ là hình ngôi sao 5 cánh với 5 đỉnh ở 5 đầu nhọn (các giao điểm bên trong không có đỉnh), tương đương chu trình đơn $C_5$. Mọi cạnh của $C_5$ đều nằm trên chu trình nên có 0 cạnh cắt.\n- Đồ thị $Y$ gồm 5 đỉnh tạo thành 2 tam giác chung nhau 1 đỉnh ở giữa (hình đồng hồ cát). Tuy đỉnh ở giữa là đỉnh cắt, nhưng mọi cạnh của $Y$ đều thuộc một trong hai tam giác nên không có cạnh nào là cạnh cắt (0 cạnh cắt).\nTổng số cạnh cắt của cả hai đồ thị là $0 + 0 = 0$. Đáp án đúng là A.",
    "image": "assets/mad101_pt3/MAD101_PT3_039.png"
  },
  {
    "id": "MAD101_PT3_040",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Graph Theory / Bipartite Graphs and Paths",
    "question": "Let $u, v$ be two vertices of the graph $K_{2,2}$, one on each side. How many paths of length 4 between $u$ and $v$?",
    "question_vn": "Cho $u, v$ là hai đỉnh của đồ thị $K_{2,2}$, mỗi đỉnh nằm ở một phía. Có bao nhiêu đường đi (paths) độ dài 4 giữa $u$ và $v$?",
    "options": {
      "A": "0",
      "B": "2",
      "C": "4",
      "D": "8",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "0",
      "B": "2",
      "C": "4",
      "D": "8",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "A",
    "note": "Vì $K_{2,2}$ là đồ thị hai phía (bipartite graph), mọi cạnh đều nối một đỉnh từ phía này sang phía kia. Do $u$ và $v$ nằm ở hai phía khác nhau, bất kỳ đường đi nào từ $u$ đến $v$ đều phải có độ dài là một số lẻ. Vì 4 là số chẵn nên không tồn tại đường đi độ dài 4 nào giữa $u$ và $v$ (số đường đi là 0). Đáp án đúng là A.",
    "image": "assets/mad101_pt3/MAD101_PT3_040.png"
  },
  {
    "id": "MAD101_PT3_041",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Graph Theory / Strongly Connected Components",
    "question": "How many strongly connected components are there in this graph?",
    "question_vn": "Có bao nhiêu thành phần liên thông mạnh (strongly connected components) trong đồ thị này?",
    "options": {
      "A": "5",
      "B": "4",
      "C": "3",
      "D": "2",
      "E": "1"
    },
    "options_vn": {
      "A": "5",
      "B": "4",
      "C": "3",
      "D": "2",
      "E": "1"
    },
    "correct": "A",
    "note": "Đồ thị có hướng gồm 12 đỉnh: 8 đỉnh vòng ngoài và 4 đỉnh vòng trong.\n- 8 đỉnh vòng ngoài tạo thành một chu trình có hướng theo chiều kim đồng hồ, nên tất cả 8 đỉnh này hợp thành 1 thành phần liên thông mạnh.\n- Tất cả các cung nối giữa vòng ngoài và vòng trong đều hướng TỪ ngoài VÀO trong (không có cung nào đi từ trong ra ngoài).\n- Giữa 4 đỉnh bên trong chỉ có đúng 2 cung chéo đi một chiều (không tạo thành chu trình nào bên trong). Do đó mỗi đỉnh bên trong là một thành phần liên thông mạnh riêng lẻ gồm 1 đỉnh (4 thành phần).\nTổng số thành phần liên thông mạnh là $1 + 4 = 5$. Đáp án đúng là A.",
    "image": "assets/mad101_pt3/MAD101_PT3_041.png"
  },
  {
    "id": "MAD101_PT3_042",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Graph Theory / Euler Paths and Circuits",
    "question": "Given a simple graph $G$ with the adjacency matrix\n$$\\begin{bmatrix} 0 & 1 & 0 & 0 & 1 \\\\ 1 & 0 & 1 & 0 & 1 \\\\ 0 & 1 & 0 & 1 & 0 \\\\ 0 & 0 & 1 & 0 & 1 \\\\ 1 & 1 & 0 & 1 & 0 \\end{bmatrix}$$\nChoose the correct statement.",
    "question_vn": "Cho đơn đồ thị $G$ có ma trận kề như hình.\nHãy chọn phát biểu đúng.",
    "options": {
      "A": "None of the other choices is correct",
      "B": "$G$ does not have Euler paths",
      "C": "$G$ has Euler paths but no Euler circuits",
      "D": "$G$ has Euler circuits"
    },
    "options_vn": {
      "A": "Không có lựa chọn nào khác đúng",
      "B": "$G$ không có đường đi Euler",
      "C": "$G$ có đường đi Euler nhưng không có chu trình Euler",
      "D": "$G$ có chu trình Euler"
    },
    "correct": "C",
    "note": "Tính bậc của 5 đỉnh bằng cách cộng các phần tử trên từng hàng của ma trận kề:\n- $\\deg(v_1) = 2$\n- $\\deg(v_2) = 3$ (lẻ)\n- $\\deg(v_3) = 2$\n- $\\deg(v_4) = 2$\n- $\\deg(v_5) = 3$ (lẻ)\nĐồ thị $G$ liên thông (có chu trình $v_1 - v_2 - v_3 - v_4 - v_5 - v_1$) và có đúng 2 đỉnh bậc lẻ là $v_2, v_5$. Theo định lý Euler, $G$ có đường đi Euler (Euler path) nhưng không có chu trình Euler (Euler circuit). Đáp án đúng là C.",
    "image": "assets/mad101_pt3/MAD101_PT3_042.png"
  },
  {
    "id": "MAD101_PT3_043",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Graph Theory / Hamilton Circuits",
    "question": "Find all values of $m$ and $n$ such that the complete bi-partite graph $K_{m,n}$ have Hamilton circuits.",
    "question_vn": "Tìm tất cả các giá trị của $m$ và $n$ sao cho đồ thị hai phía đầy đủ $K_{m,n}$ có chu trình Hamilton (Hamilton circuits).",
    "options": {
      "A": "None of the other choices is correct",
      "B": "$m = n$ and $m \\ge 2$",
      "C": "$m = n$ and $m \\ge 3$",
      "D": "$m > n$ and $n \\ge 2$",
      "E": "$m > n$ and $n \\ge 3$"
    },
    "options_vn": {
      "A": "Không có lựa chọn nào khác đúng",
      "B": "$m = n$ và $m \\ge 2$",
      "C": "$m = n$ và $m \\ge 3$",
      "D": "$m > n$ và $n \\ge 2$",
      "E": "$m > n$ và $n \\ge 3$"
    },
    "correct": "B",
    "note": "Trong đồ thị hai phía đầy đủ $K_{m,n}$, mọi chu trình phải đi luân phiên giữa hai tập đỉnh có kích thước $m$ và $n$. Để có chu trình Hamilton (đi qua mỗi đỉnh đúng 1 lần rồi quay về điểm xuất phát):\n- Số đỉnh ở hai phía phải bằng nhau: $m = n$.\n- Số đỉnh tối thiểu của một chu trình đơn trong đơn đồ thị là 3, nên $2m \\ge 3 \\Rightarrow m \\ge 2$ (vì $K_{1,1}$ chỉ có 2 đỉnh và 1 cạnh nên không tạo được chu trình đơn).\nVới mọi $m = n \\ge 2$, đồ thị $K_{m,m}$ luôn có chu trình Hamilton $u_1 - v_1 - u_2 - v_2 - \\dots - u_m - v_m - u_1$. Đáp án đúng là B."
  },
  {
    "id": "MAD101_PT3_044",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Graph Theory / Euler Circuits",
    "question": "Which graph has NO Euler circuits?\n(i) $W_4$   (ii) $Q_4$   (iii) $C_4$   (iv) $K_5$",
    "question_vn": "Đồ thị nào KHÔNG có chu trình Euler (Euler circuits)?\n(i) $W_4$   (ii) $Q_4$   (iii) $C_4$   (iv) $K_5$",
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
    "note": "Một đa đồ thị liên thông có chu trình Euler khi và chỉ khi mọi đỉnh đều có bậc chẵn. Kiểm tra bậc của các đồ thị:\n- (i) $W_4$ (đồ thị bánh xe 5 đỉnh): 4 đỉnh vành ngoài có bậc $3$ (lẻ), đỉnh tâm có bậc $4$ $\\Rightarrow$ KHÔNG có chu trình Euler.\n- (ii) $Q_4$ (đồ thị siêu lập phương 4 chiều): liên thông và mọi đỉnh đều có bậc $4$ (chẵn) $\\Rightarrow$ có chu trình Euler.\n- (iii) $C_4$ (đồ thị chu trình 4 đỉnh): liên thông và mọi đỉnh đều có bậc $2$ (chẵn) $\\Rightarrow$ có chu trình Euler.\n- (iv) $K_5$ (đồ thị đầy đủ 5 đỉnh): liên thông và mọi đỉnh đều có bậc $4$ (chẵn) $\\Rightarrow$ có chu trình Euler.\nVậy đồ thị không có chu trình Euler là (i) $W_4$. Đáp án đúng là A.",
    "image": "assets/mad101_pt3/MAD101_PT3_044.png"
  },
  {
    "id": "MAD101_PT3_045",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Euler Paths and Circuits",
    "question": "Choose the correct statement.",
    "question_vn": "Chọn phát biểu đúng.",
    "options": {
      "A": "The graph does not have Euler paths",
      "B": "The graph has Euler circuits",
      "C": "The graph has Euler paths",
      "D": "The graph has Euler paths but not Euler circuits"
    },
    "options_vn": {
      "A": "Đồ thị không có đường đi Euler",
      "B": "Đồ thị có chu trình Euler",
      "C": "Đồ thị có đường đi Euler",
      "D": "Đồ thị có đường đi Euler nhưng không có chu trình Euler"
    },
    "correct": "A",
    "note": "Đếm bậc của tất cả $13$ đỉnh trong đồ thị (gồm hình vuông ngoài, hình vuông giữa, hình thoi trong và đỉnh tâm): có đúng $4$ đỉnh bậc lẻ (bậc $3$) là đỉnh góc trên-phải của hình vuông ngoài, hai đỉnh bên phải (trên-phải và dưới-phải) của hình vuông giữa, và đỉnh bên trái của hình thoi trong; $9$ đỉnh còn lại đều có bậc $2$. Theo định lý Euler, một đa đồ thị liên thông có đường đi Euler (Euler path) khi và chỉ khi có đúng $0$ hoặc $2$ đỉnh bậc lẻ. Vì có $4$ đỉnh bậc lẻ nên đồ thị không có đường đi Euler và cũng không có chu trình Euler. Chọn A.",
    "image": "assets/mad101_pt3/MAD101_PT3_045.png"
  },
  {
    "id": "MAD101_PT3_046",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Euler Paths and Circuits",
    "question": "Let $S$ be the set of all graphs with degree sequence $[2, 2, 2, 2, 2, 2]$.\nWhich of the following is TRUE:\n(i) $\\exists G \\in S : G$ has an Euler circuit\n(ii) $\\exists G \\in S : G$ has an Euler path, but no Euler circuits\n(iii) $\\forall G \\in S : G$ has no Euler paths",
    "question_vn": "Gọi $S$ là tập hợp tất cả các đồ thị có dãy bậc (degree sequence) là $[2, 2, 2, 2, 2, 2]$.\nMệnh đề nào sau đây ĐÚNG:\n(i) $\\exists G \\in S : G$ có một chu trình Euler (Euler circuit)\n(ii) $\\exists G \\in S : G$ có một đường đi Euler (Euler path), nhưng không có chu trình Euler\n(iii) $\\forall G \\in S : G$ không có đường đi Euler",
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
      "D": "Không có lựa chọn nào đúng"
    },
    "correct": "A",
    "note": "Xét đồ thị vòng $C_6$ gồm $6$ đỉnh đều có bậc $2$ và liên thông: vì mọi đỉnh đều có bậc chẵn nên $C_6 \\in S$ có chu trình Euler, suy ra (i) ĐÚNG và (iii) SAI. Hơn nữa, với mọi $G \\in S$, tất cả các đỉnh đều có bậc chẵn ($2$): nếu $G$ liên thông (như $C_6$) thì $G$ có chu trình Euler; nếu $G$ không liên thông (như $C_3 \\cup C_3$) thì $G$ không có đường đi Euler. Do đó không tồn tại $G \\in S$ nào có đường đi Euler mà lại không có chu trình Euler, nên (ii) SAI. Chọn A."
  },
  {
    "id": "MAD101_PT3_047",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Directed Euler Paths and Circuits",
    "question": "Let $S$ be the set of all directed graphs with the sequence of (out-degree, in-degree):\n$[(2, 2), (2, 2), (2, 1), (2, 3)]$.\nWhich of the following is TRUE:\n(i) $\\forall G \\in S : G$ has no Euler paths\n(ii) $\\exists G \\in S : G$ has an Euler circuit\n(iii) $\\exists G \\in S : G$ has an Euler path, but no Euler circuits",
    "question_vn": "Gọi $S$ là tập hợp tất cả các đồ thị có hướng (directed graphs) có dãy (bậc ra, bậc vào) là:\n$[(2, 2), (2, 2), (2, 1), (2, 3)]$.\nMệnh đề nào sau đây ĐÚNG:\n(i) $\\forall G \\in S : G$ không có đường đi Euler\n(ii) $\\exists G \\in S : G$ có một chu trình Euler\n(iii) $\\exists G \\in S : G$ có một đường đi Euler, nhưng không có chu trình Euler",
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
      "D": "Không có lựa chọn nào đúng"
    },
    "correct": "C",
    "note": "Đồ thị có hướng liên thông yếu có chu trình Euler khi và chỉ khi mọi đỉnh đều có $\\deg^+(v) = \\deg^-(v)$. Ở đây có đỉnh $(2, 1)$ và $(2, 3)$ nên mọi $G \\in S$ đều không có chu trình Euler ((ii) SAI). Mặt khác, điều kiện để có đường đi Euler (không phải chu trình) là liên thông yếu, có đúng một đỉnh thỏa $\\deg^+ - \\deg^- = 1$ (đỉnh $(2, 1)$), một đỉnh thỏa $\\deg^- - \\deg^+ = 1$ (đỉnh $(2, 3)$), các đỉnh còn lại có $\\deg^+ = \\deg^-$ (hai đỉnh $(2, 2)$). Ta dựng được đơn đồ thị có hướng $G \\in S$ trên $v_1(2,2), v_2(2,2), v_3(2,1), v_4(2,3)$ với các cung $v_1 \\to v_4, v_1 \\to v_2, v_2 \\to v_4, v_2 \\to v_3, v_3 \\to v_4, v_3 \\to v_1, v_4 \\to v_1, v_4 \\to v_2$, có đường đi Euler $v_3 \\to v_1 \\to v_4 \\to v_1 \\to v_2 \\to v_3 \\to v_4 \\to v_2 \\to v_4$. Vậy (iii) ĐÚNG và (i) SAI. Chọn C."
  },
  {
    "id": "MAD101_PT3_048",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Euler and Hamilton Paths",
    "question": "Which of the following propositions is TRUE:\n(i) If $K_{1,2}$ has a Hamilton path, then $K_2$ has an Hamilton circuit\n(ii) If $W_4$ has a Hamilton path, then $K_{4,3}$ has an Euler path\n(iii) If $K_{4,5}$ has an Euler path, then $Q_3$ has a Hamilton circuit",
    "question_vn": "Mệnh đề nào sau đây ĐÚNG:\n(i) Nếu $K_{1,2}$ có đường đi Hamilton, thì $K_2$ có chu trình Hamilton\n(ii) Nếu $W_4$ có đường đi Hamilton, thì $K_{4,3}$ có đường đi Euler\n(iii) Nếu $K_{4,5}$ có đường đi Euler, thì $Q_3$ có chu trình Hamilton",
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
      "D": "Không có lựa chọn nào đúng"
    },
    "correct": "C",
    "note": "Kiểm tra từng mệnh đề kéo theo $p \\to q$:\n- (i): $K_{1,2}$ (đồ thị đường đi $3$ đỉnh) có đường đi Hamilton ($T$), nhưng $K_2$ chỉ có $2$ đỉnh nên không có chu trình đơn độ dài $\\ge 3$, tức không có chu trình Hamilton ($F$). Do đó $T \\to F$ là SAI.\n- (ii): $W_4$ có chu trình Hamilton nên có đường đi Hamilton ($T$), nhưng $K_{4,3}$ có $4$ đỉnh bậc $3$ (bậc lẻ) và $3$ đỉnh bậc $4$ nên có tới $4$ đỉnh bậc lẻ, không có đường đi Euler ($F$). Do đó $T \\to F$ là SAI.\n- (iii): $K_{4,5}$ có $4$ đỉnh bậc $5$ (bậc lẻ) và $5$ đỉnh bậc $4$, nên không có đường đi Euler (giả thiết $p$ là SAI). Kết luận $Q_3$ (lập phương $3$ chiều) có chu trình Hamilton là ĐÚNG. Vì vậy $F \\to T$ là ĐÚNG. Chọn C."
  },
  {
    "id": "MAD101_PT3_049",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Hamilton Circuits",
    "question": "For what values of $n$ does the graph $Q_n$ have Hamilton circuits?",
    "question_vn": "Với những giá trị nào của $n$ thì đồ thị $Q_n$ có chu trình Hamilton?",
    "options": {
      "A": "$n$ is even",
      "B": "$n$ is odd",
      "C": "no values of $n$",
      "D": "$n > 1$",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "$n$ chẵn",
      "B": "$n$ lẻ",
      "C": "không có giá trị nào của $n$",
      "D": "$n > 1$",
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "D",
    "note": "Đồ thị siêu lập phương $Q_n$ (với $n$ nguyên dương) có $2^n$ đỉnh. Khi $n = 1$, $Q_1 = K_2$ chỉ có $2$ đỉnh và $1$ cạnh nên không có chu trình Hamilton. Với mọi $n \\ge 2$ (tức $n > 1$), $Q_n$ luôn có chu trình Hamilton (có thể chứng minh bằng quy nạp hoặc dùng mã Gray). Chọn D."
  },
  {
    "id": "MAD101_PT3_050",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Euler Paths and Circuits",
    "question": "Choose an Euler circuit of the graph",
    "question_vn": "Chọn một chu trình Euler (Euler circuit) của đồ thị",
    "options": {
      "A": "The graph has no Euler circuits",
      "B": "$d - e - f - b - e - i - j - f - c - a - d - h - g - c - a - d$",
      "C": "$a - d - e - b - f - e - d - c - f - j - i - e - d - h - g - c - a$",
      "D": "$a - d - e - b - f - j - i - e - f - c - d - h - g - c - a$",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "Đồ thị không có chu trình Euler",
      "B": "$d - e - f - b - e - i - j - f - c - a - d - h - g - c - a - d$",
      "C": "$a - d - e - b - f - e - d - c - f - j - i - e - d - h - g - c - a$",
      "D": "$a - d - e - b - f - j - i - e - f - c - d - h - g - c - a$",
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "D",
    "note": "Đồ thị liên thông có $10$ đỉnh và $14$ cạnh, tất cả các đỉnh đều có bậc chẵn ($\\deg(c)=\\deg(d)=\\deg(e)=\\deg(f)=4$, các đỉnh $a, b, g, h, i, j$ có bậc $2$), nên chắc chắn có chu trình Euler gồm $14$ cạnh ($15$ đỉnh trong dãy). Kiểm tra các đáp án:\n- B lặp lại cạnh $c - a$ (và dài $15$ cạnh).\n- C lặp lại cạnh $e - d$ (và dài $16$ cạnh).\n- D đi qua đúng $14$ cạnh phân biệt và quay về $a$: $a-d, d-e, e-b, b-f, f-j, j-i, i-e, e-f, f-c, c-d, d-h, h-g, g-c, c-a$. Chọn D.",
    "image": "assets/mad101_pt3/MAD101_PT3_050.png"
  },
  {
    "id": "MAD101_PT3_051",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Hamilton Paths and Circuits",
    "question": "Choose the correct statement about the graph.",
    "question_vn": "Chọn phát biểu đúng về đồ thị.",
    "options": {
      "A": "It has a Hamilton circuit",
      "B": "It has does not have Hamilton paths",
      "C": "It has a Hamilton path but does not have Hamilton circuits",
      "D": "None of the choices is correct"
    },
    "options_vn": {
      "A": "Đồ thị có chu trình Hamilton",
      "B": "Đồ thị không có đường đi Hamilton",
      "C": "Đồ thị có đường đi Hamilton nhưng không có chu trình Hamilton",
      "D": "Không có lựa chọn nào đúng"
    },
    "correct": "C",
    "note": "Đồ thị gồm hai tam giác nối với nhau bởi đúng một cầu (cut-edge / bridge). Vì tồn tại cầu nên không thể có chu trình Hamilton (mọi chu trình đơn đi qua cầu sẽ không thể quay lại mà không đi lặp cạnh). Tuy nhiên, đồ thị có đường đi Hamilton: xuất phát từ một đỉnh bậc $2$ của tam giác trái, đi qua đỉnh bậc $2$ còn lại, qua đỉnh nối cầu sang tam giác phải rồi đi qua nốt hai đỉnh của tam giác phải. Chọn C.",
    "image": "assets/mad101_pt3/MAD101_PT3_051.png"
  },
  {
    "id": "MAD101_PT3_052",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Shortest Path",
    "question": "What is the shortest path between $G$ and $A$?",
    "question_vn": "Đường đi ngắn nhất giữa $G$ và $A$ là đường nào?",
    "options": {
      "A": "$G-D-B-A$",
      "B": "$G-F-C-A$",
      "C": "$G-E-A$",
      "D": "$G-B-A$"
    },
    "options_vn": {
      "A": "$G-D-B-A$",
      "B": "$G-F-C-A$",
      "C": "$G-E-A$",
      "D": "$G-B-A$"
    },
    "correct": "B",
    "note": "Tính độ dài các đường đi từ $G$ đến $A$:\n- $G-F-C-A$: $7 + 5 + 8 = 20$.\n- $G-D-B-A$: $8 + 7 + 8 = 23$.\n- $G-F-E-B-A$: $7 + 3 + 5 + 8 = 23$.\n- $G-F-E-C-A$: $7 + 3 + 6 + 8 = 24$.\n- $G-E-A$ và $G-B-A$ không phải đường đi hợp lệ vì không có cạnh trực tiếp $E-A$ hay $G-B$.\nVậy đường đi ngắn nhất là $G-F-C-A$ với độ dài $20$. Chọn B.",
    "image": "assets/mad101_pt3/MAD101_PT3_052.png"
  },
  {
    "id": "MAD101_PT3_053",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Dijkstra's Algorithm",
    "question": "Apply the Dijkstra algorithm to find the shortest path from $A$ to $Z$. How many vertices are NOT chosen?",
    "question_vn": "Áp dụng thuật toán Dijkstra để tìm đường đi ngắn nhất từ $A$ đến $Z$. Có bao nhiêu đỉnh KHÔNG được chọn?",
    "options": {
      "A": "1",
      "B": "2",
      "C": "3",
      "D": "4",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "1",
      "B": "2",
      "C": "3",
      "D": "4",
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "A",
    "note": "Chạy thuật toán Dijkstra từ $A$ đến $Z$ (dừng ngay khi chọn được $Z$):\n1. Chọn $A(0)$, cập nhật: $B=2, C=7$.\n2. Chọn $B(2)$, cập nhật: $C=7, D=9, E=5$.\n3. Chọn $E(5)$, cập nhật: $C=7, D=9, Z=8$.\n4. Chọn $C(7)$.\n5. So sánh $Z(8)$ và $D(9)$ $\\to$ chọn $Z(8)$ và kết thúc thuật toán.\nCác đỉnh đã chọn là $\\{A, B, E, C, Z\\}$ ($5$ đỉnh). Chỉ có duy nhất $1$ đỉnh không được chọn là $D$. Chọn A.",
    "image": "assets/mad101_pt3/MAD101_PT3_053.png"
  },
  {
    "id": "MAD101_PT3_054",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Dijkstra's Algorithm",
    "question": "Apply the Dijkstra algorithm to find the shortest path from $A$ to $Z$. What are the first 4 vertices chosen?",
    "question_vn": "Áp dụng thuật toán Dijkstra để tìm đường đi ngắn nhất từ $A$ đến $Z$. Bốn đỉnh đầu tiên được chọn là gì?",
    "options": {
      "A": "$a, d, b, c$",
      "B": "$a, d, e, z$",
      "C": "$a, b, d, c$",
      "D": "$a, b, c, z$",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "$a, d, b, c$",
      "B": "$a, d, e, z$",
      "C": "$a, b, d, c$",
      "D": "$a, b, c, z$",
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "C",
    "note": "Chạy thuật toán Dijkstra từ $a$ đến $z$:\n1. Chọn $a(0)$, cập nhật: $b=3, d=5$.\n2. Chọn $b(3)$, cập nhật: $d = \\min(5, 3+1) = 4$, $c = 3+6 = 9$.\n3. Chọn $d(4)$, cập nhật: $c = \\min(9, 4+1) = 5$, $e = 4+2 = 6$.\n4. So sánh $c(5)$ và $e(6)$ $\\to$ chọn $c(5)$.\nVậy $4$ đỉnh đầu tiên được chọn lần lượt là $a, b, d, c$. Chọn C.",
    "image": "assets/mad101_pt3/MAD101_PT3_054.png"
  },
  {
    "id": "MAD101_PT3_055",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Dijkstra's Algorithm",
    "question": "Find the first 3 vertices when using Dijkstra's algorithm to find the shortest path from $A$ to $Z$.",
    "question_vn": "Tìm $3$ đỉnh đầu tiên khi sử dụng thuật toán Dijkstra để tìm đường đi ngắn nhất từ $A$ đến $Z$.",
    "options": {
      "A": "$A-B-E$",
      "B": "$A-B-C$",
      "C": "$A-B-D$",
      "D": "$A-B-Z$",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "$A-B-E$",
      "B": "$A-B-C$",
      "C": "$A-B-D$",
      "D": "$A-B-Z$",
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "A",
    "note": "Chạy thuật toán Dijkstra từ $A$ đến $Z$:\n1. Chọn $A(0)$, cập nhật: $B=2, C=9$.\n2. Chọn $B(2)$, cập nhật: $C=9, D=2+7=9, E=2+3=5$.\n3. Trong các đỉnh chưa chọn ($E=5, C=9, D=9$), nhỏ nhất là $E(5)$ $\\to$ chọn $E$.\nVậy $3$ đỉnh đầu tiên được chọn là $A-B-E$. Chọn A.",
    "image": "assets/mad101_pt3/MAD101_PT3_055.png"
  },
  {
    "id": "MAD101_PT3_056",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Dijkstra's Algorithm",
    "question": "What is the fourth vertex chosen when using Dijkstra's algorithm to find the shortest path from $A$ to $D$ in this weighted graph?",
    "question_vn": "Đỉnh thứ tư được chọn là đỉnh nào khi sử dụng thuật toán Dijkstra để tìm đường đi ngắn nhất từ $A$ đến $D$ trong đồ thị có trọng số này?",
    "options": {
      "A": "The vertex C",
      "B": "The vertex E",
      "C": "The vertex F",
      "D": "The vertex D"
    },
    "options_vn": {
      "A": "Đỉnh C",
      "B": "Đỉnh E",
      "C": "Đỉnh F",
      "D": "Đỉnh D"
    },
    "correct": "B",
    "note": "Chạy thuật toán Dijkstra từ $A$ đến $D$:\n1. Đỉnh thứ $1$: chọn $A(0)$, cập nhật: $B=7, F=9, E=14$.\n2. Đỉnh thứ $2$: chọn $B(7)$, cập nhật: $F=9, C=7+15=22$.\n3. Đỉnh thứ $3$: chọn $F(9)$, cập nhật: $E = \\min(14, 9+2) = 11$, $C = \\min(22, 9+6) = 15$.\n4. Đỉnh thứ $4$: so sánh $E(11)$ và $C(15)$ $\\to$ chọn đỉnh $E$.\nVậy đỉnh thứ tư được chọn là đỉnh $E$. Chọn B.",
    "image": "assets/mad101_pt3/MAD101_PT3_056.png"
  },
  {
    "id": "MAD101_PT3_057",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Dijkstra's Algorithm",
    "question": "Apply the Dijkstra algorithm to find the shortest path from $a$ to $f$. What are the first 3 vertices chosen?",
    "question_vn": "Áp dụng thuật toán Dijkstra để tìm đường đi ngắn nhất từ $a$ đến $f$. Ba đỉnh đầu tiên được chọn là gì?",
    "options": {
      "A": "$a, b, d$",
      "B": "$a, d, g$",
      "C": "$a, b, c$",
      "D": "$a, d, b$",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "$a, b, d$",
      "B": "$a, d, g$",
      "C": "$a, b, c$",
      "D": "$a, d, b$",
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "D",
    "note": "Chạy thuật toán Dijkstra từ $a$ đến $f$:\n1. Chọn $a(0)$, cập nhật: $d=2, b=4, c=10$.\n2. Nhỏ nhất là $d(2)$ $\\to$ chọn $d$, cập nhật: $b=\\min(4, 2+8)=4$, $g=2+3=5$, $e=2+7=9$.\n3. Trong các đỉnh chưa chọn ($b=4, g=5, e=9, c=10$), nhỏ nhất là $b(4)$ $\\to$ chọn $b$.\nVậy $3$ đỉnh đầu tiên được chọn là $a, d, b$. Chọn D.",
    "image": "assets/mad101_pt3/MAD101_PT3_057.png"
  },
  {
    "id": "MAD101_PT3_058",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Dijkstra's Algorithm",
    "question": "Apply the Dijkstra algorithm to find the shortest path from $A$ to $Z$. What is the next vertice chosen after $E$?",
    "question_vn": "Áp dụng thuật toán Dijkstra để tìm đường đi ngắn nhất từ $A$ đến $Z$. Đỉnh tiếp theo được chọn sau $E$ là đỉnh nào?",
    "options": {
      "A": "$D$",
      "B": "$C$",
      "C": "$Z$",
      "D": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "$D$",
      "B": "$C$",
      "C": "$Z$",
      "D": "Không có lựa chọn nào đúng"
    },
    "correct": "A",
    "note": "Chạy thuật toán Dijkstra từ $A$ đến $Z$:\n1. Chọn $A(0)$, cập nhật: $B=2, C=9$.\n2. Chọn $B(2)$, cập nhật: $C=9, D=2+5=7, E=2+3=5$.\n3. Chọn $E(5)$, cập nhật: $C=\\min(9, 5+3)=8$, $D=\\min(7, 5+4)=7$, $Z=5+3=8$.\n4. Sau khi chọn $E$, các đỉnh chưa chọn có nhãn $D=7, C=8, Z=8$. Nhỏ nhất là $D(7)$ $\\to$ đỉnh tiếp theo được chọn là $D$. Chọn A.",
    "image": "assets/mad101_pt3/MAD101_PT3_058.png"
  },
  {
    "id": "MAD101_PT3_059",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Dijkstra's Algorithm",
    "question": "Apply the Dijkstra algorithm to find the shortest path from $A$ to $Z$. What are the first 4 vertices chosen?",
    "question_vn": "Áp dụng thuật toán Dijkstra để tìm đường đi ngắn nhất từ $A$ đến $Z$. Bốn đỉnh đầu tiên được chọn là gì?",
    "options": {
      "A": "$A-B-C-E$",
      "B": "$A-B-E-Z$",
      "C": "$A-B-D-Z$",
      "D": "$A-B-C-D$",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "$A-B-C-E$",
      "B": "$A-B-E-Z$",
      "C": "$A-B-D-Z$",
      "D": "$A-B-C-D$",
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "A",
    "note": "Chạy thuật toán Dijkstra từ $A$ đến $Z$:\n1. Chọn $A(0)$, cập nhật: $B=2, C=3$.\n2. Chọn $B(2)$, cập nhật: $C=\\min(3, 2+3)=3$, $E=2+3=5$, $D=2+4=6$.\n3. So sánh $C(3), E(5), D(6)$ $\\to$ chọn $C(3)$, cập nhật: $E=\\min(5, 3+3)=5$.\n4. So sánh $E(5), D(6)$ $\\to$ chọn $E(5)$.\nVậy $4$ đỉnh đầu tiên được chọn là $A-B-C-E$. Chọn A.",
    "image": "assets/mad101_pt3/MAD101_PT3_059.png"
  },
  {
    "id": "MAD101_PT3_060",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Shortest Path Algorithm",
    "question": "Find the length of the shortest path from $G$ to $M$. (See picture)",
    "question_vn": "Tìm độ dài đường đi ngắn nhất (shortest path) từ $G$ đến $M$. (Xem hình)",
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
    "note": "Áp dụng thuật toán Dijkstra từ đỉnh xuất phát $G$: $d(G) = 0$. Các bước chọn đỉnh có nhãn nhỏ nhất: chọn $H$ ($d(H)=1$), chọn $K$ qua $G \\to H \\to K$ ($d(K) = 1 + 1 = 2 < 4$), chọn $I$ qua $G \\to H \\to K \\to I$ ($d(I) = 2 + 1 = 3$), sau đó cập nhật $d(M) = d(I) + w(I, M) = 3 + 3 = 6$. Kiểm tra các đường khác như $G \\to H \\to K \\to L \\to M$ có độ dài $1 + 1 + 3 + 2 = 7$. Vậy độ dài đường đi ngắn nhất là $6$.",
    "image": "assets/mad101_pt3/MAD101_PT3_060.png"
  },
  {
    "id": "MAD101_PT3_061",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Shortest Path Algorithm (Dijkstra)",
    "question": "Apply the Dijkstra algorithm to find the shortest path from $A$ to $Z$. What are the first three vertices chosen?",
    "question_vn": "Áp dụng thuật toán Dijkstra để tìm đường đi ngắn nhất từ $A$ đến $Z$. Ba đỉnh đầu tiên được chọn là gì?",
    "options": {
      "A": "A, B, E",
      "B": "A, B, C",
      "C": "A, C, E",
      "D": "A, B, D",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "A, B, E",
      "B": "A, B, C",
      "C": "A, C, E",
      "D": "A, B, D",
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "A",
    "note": "Khởi tạo thuật toán Dijkstra từ $A$: $d(A) = 0$, các đỉnh còn lại bằng $\\infty$. Bước 1: chọn $A$ ($0$), cập nhật $d(B) = 2$, $d(C) = 9$. Bước 2: trong các đỉnh chưa xét, $B$ nhỏ nhất nên chọn $B$ ($2$); cập nhật $d(C) = \\min(9, 2 + 8) = 9$, $d(D) = 2 + 7 = 9$, $d(E) = 2 + 3 = 5$. Bước 3: trong $\\{C:9, D:9, E:5\\}$, $E$ nhỏ nhất nên chọn $E$ ($5$). Do đó ba đỉnh đầu tiên được chọn lần lượt là $A, B, E$.",
    "image": "assets/mad101_pt3/MAD101_PT3_061.png"
  },
  {
    "id": "MAD101_PT3_062",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Trees & Graph Isomorphism",
    "question": "How many non-isomorphic trees of $4$ vertices?",
    "question_vn": "Có bao nhiêu cây không đẳng cấu (non-isomorphic trees) có $4$ đỉnh?",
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
    "note": "Một cây có $4$ đỉnh sẽ có $3$ cạnh và tổng bậc bằng $6$, mỗi đỉnh có bậc $\\ge 1$. Hai dãy bậc hợp lệ duy nhất tương ứng với $2$ cây không đẳng cấu (non-isomorphic trees): (1) đồ thị đường đi $P_4$ có dãy bậc $(2, 2, 1, 1)$, và (2) đồ thị sao $K_{1,3}$ có dãy bậc $(3, 1, 1, 1)$. Vậy có đúng $2$ cây không đẳng cấu."
  },
  {
    "id": "MAD101_PT3_063",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Full m-ary Trees",
    "question": "How many leaves does a full $6$-ary tree with $66$ edges have?",
    "question_vn": "Một cây $6$-phân đầy đủ (full $6$-ary tree) có $66$ cạnh thì có bao nhiêu lá (leaves)?",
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
    "note": "Một cây có $e = 66$ cạnh thì số đỉnh là $n = e + 1 = 67$. Trong cây $m$-phân đầy đủ (full $m$-ary tree) với $m = 6$ và $i$ đỉnh trong (internal vertices), ta có $n = m \\cdot i + 1 \\implies 67 = 6i + 1 \\implies i = 11$. Số lá của cây là $l = n - i = 67 - 11 = 56$ (hoặc $l = (m - 1)i + 1 = 5 \\cdot 11 + 1 = 56$)."
  },
  {
    "id": "MAD101_PT3_064",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Definition of Trees",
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
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "E",
    "note": "Một cây (tree) là đơn đồ thị vô hướng liên thông và không có chu trình. Xét từng hình: (i) có một chu trình tam giác ở góc dưới bên phải nên không phải cây; (ii) không liên thông (gồm $2$ thành phần liên thông, có một cạnh rời ở góc dưới bên phải) nên là rừng chứ không phải cây; (iii) có cạnh song song (tạo chu trình độ dài $2$) ở hai đỉnh trên cùng nên không phải đơn đồ thị và có chu trình. Vì vậy không đồ thị nào là cây, đáp án đúng là E.",
    "image": "assets/mad101_pt3/MAD101_PT3_064.png"
  },
  {
    "id": "MAD101_PT3_065",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Rooted Trees Terminology",
    "question": "How many ancestors of the vertex $e$?",
    "question_vn": "Đỉnh $e$ có bao nhiêu tổ tiên (ancestors)?",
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
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "A",
    "note": "Theo định nghĩa chuẩn trong Toán rời rạc (Rosen), tổ tiên (ancestors) của một đỉnh khác gốc là các đỉnh nằm trên đường đi từ gốc đến đỉnh đó, không tính chính đỉnh đang xét. Đường đi từ gốc $a$ đến đỉnh $e$ là $a - b - e$, do đó các tổ tiên của $e$ là $a$ và $b$. Vậy có $2$ tổ tiên.",
    "image": "assets/mad101_pt3/MAD101_PT3_065.png"
  },
  {
    "id": "MAD101_PT3_066",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Full Binary Trees",
    "question": "How many leaves in a full binary tree with $61$ vertices?",
    "question_vn": "Có bao nhiêu lá trong một cây nhị phân đầy đủ (full binary tree) có $61$ đỉnh?",
    "options": {
      "A": "None of the other choices is correct",
      "B": "31",
      "C": "61",
      "D": "30",
      "E": "60"
    },
    "options_vn": {
      "A": "Không có lựa chọn nào đúng",
      "B": "31",
      "C": "61",
      "D": "30",
      "E": "60"
    },
    "correct": "B",
    "note": "Trong cây nhị phân đầy đủ (full binary tree, $m = 2$) có tổng cộng $n = 61$ đỉnh, số đỉnh trong $i$ thỏa mãn $n = 2i + 1 \\implies 61 = 2i + 1 \\implies i = 30$. Do đó số lá là $l = n - i = 61 - 30 = 31$ (hoặc $l = \\frac{n+1}{2} = 31$)."
  },
  {
    "id": "MAD101_PT3_067",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Full m-ary Trees",
    "question": "Which rooted trees are full $3$-ary? (See picture)",
    "question_vn": "Những cây có gốc (rooted trees) nào sau đây là cây $3$-phân đầy đủ (full $3$-ary)? (Xem hình)",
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
    "note": "Một cây có gốc là cây $3$-phân đầy đủ (full $3$-ary tree) nếu mọi đỉnh trong đều có đúng $3$ con. Trong (i): đỉnh $A$ chỉ có $1$ con ($B$) và $E$ chỉ có $2$ con ($F, G$) nên không phải. Trong (ii): gốc (màu hồng) có $3$ con (màu xanh dương) và mỗi đỉnh trong màu xanh dương đều có đúng $3$ con lá (màu xanh lá), thỏa mãn. Trong (iii): các đỉnh trong như $e, g, d, i$ chỉ có $2$ con và $h$ chỉ có $1$ con nên không phải. Vậy chỉ có (ii) đúng.",
    "image": "assets/mad101_pt3/MAD101_PT3_067.png"
  },
  {
    "id": "MAD101_PT3_068",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Properties of Binary Trees",
    "question": "Find the maximum number of vertices in a binary tree of height $5$.",
    "question_vn": "Tìm số đỉnh tối đa trong một cây nhị phân (binary tree) có chiều cao $5$.",
    "options": {
      "A": "63",
      "B": "65",
      "C": "76",
      "D": "83"
    },
    "options_vn": {
      "A": "63",
      "B": "65",
      "C": "76",
      "D": "83"
    },
    "correct": "A",
    "note": "Theo quy ước gốc ở mức $0$, một cây nhị phân có chiều cao $h = 5$ gồm tối đa các đỉnh từ mức $0$ đến mức $5$. Số đỉnh tối đa ở mức $k$ là $2^k$, nên tổng số đỉnh tối đa của cây là $\\sum_{k=0}^{5} 2^k = 2^{5+1} - 1 = 2^6 - 1 = 63$."
  },
  {
    "id": "MAD101_PT3_069",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Rooted Trees Terminology",
    "question": "How many ancestors of the vertex $k$?",
    "question_vn": "Đỉnh $k$ có bao nhiêu tổ tiên (ancestors)?",
    "options": {
      "A": "3",
      "B": "4",
      "C": "1",
      "D": "0",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "3",
      "B": "4",
      "C": "1",
      "D": "0",
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "A",
    "note": "Đường đi từ gốc $a$ đến đỉnh $k$ là $a - b - e - k$. Không tính chính đỉnh $k$, các tổ tiên (ancestors) của $k$ là $a$, $b$ và $e$. Vậy đỉnh $k$ có $3$ tổ tiên.",
    "image": "assets/mad101_pt3/MAD101_PT3_069.png"
  },
  {
    "id": "MAD101_PT3_070",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Balanced Full Binary Trees",
    "question": "Find the least number of leaves of a balanced full binary tree of height $10$.",
    "question_vn": "Tìm số lá ít nhất của một cây nhị phân đầy đủ cân bằng (balanced full binary tree) có chiều cao $10$.",
    "options": {
      "A": "513",
      "B": "234",
      "C": "549",
      "D": "365",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "513",
      "B": "234",
      "C": "549",
      "D": "365",
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "A",
    "note": "Một cây $m$-phân chiều cao $h = 10$ là cân bằng (balanced) khi mọi lá chỉ nằm ở mức $h = 10$ hoặc $h - 1 = 9$. Do đó mọi đỉnh từ mức $0$ đến mức $8$ đều phải là đỉnh trong; vì là cây nhị phân đầy đủ nên mức $9$ có đầy đủ $2^9 = 512$ đỉnh. Để chiều cao đạt $10$, ít nhất $1$ đỉnh ở mức $9$ phải là đỉnh trong sinh ra $2$ lá ở mức $10$, còn $512 - 1 = 511$ đỉnh còn lại ở mức $9$ đều là lá. Vậy số lá ít nhất là $511 + 2 = 513$ (theo công thức $2^{h-1} + 1 = 2^9 + 1 = 513$)."
  },
  {
    "id": "MAD101_PT3_071",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Rooted Trees Terminology",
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
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "A",
    "note": "Lá (leaves) là các đỉnh không có con. Trong cây đã cho có tổng cộng $13$ đỉnh, trong đó $4$ đỉnh trong là $a, b, c, e$, còn lại $9$ lá là $d, h, g, i, n, k, f, l, m$. Vậy cây có $9$ lá.",
    "image": "assets/mad101_pt3/MAD101_PT3_071.png"
  },
  {
    "id": "MAD101_PT3_072",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Huffman Coding",
    "question": "Given the message 'weekend'. Encoding this message by a Huffman coding. How many bits are used to encode the letter 'e'?",
    "question_vn": "Cho thông điệp 'weekend'. Mã hóa thông điệp này bằng mã Huffman (Huffman coding). Cần bao nhiêu bit để mã hóa ký tự 'e'?",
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
    "correct": "A",
    "note": "Tần suất xuất hiện của các ký tự trong chuỗi 'weekend' là: $e: 3$, $w: 1$, $k: 1$, $n: 1$, $d: 1$. Xây dựng cây Huffman: ghép $2$ ký tự tần suất $1$ thành nút trọng số $2$; ghép $2$ ký tự tần suất $1$ còn lại thành nút trọng số $2$; tiếp theo ghép hai nút trọng số $2$ thành nút trọng số $4$; cuối cùng ghép nút $e$ ($3$) với nút trọng số $4$ ở gốc ($7$). Như vậy $e$ nằm ngay ở mức $1$ dưới gốc nên độ dài mã của 'e' là $1$ bit."
  },
  {
    "id": "MAD101_PT3_073",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Prefix Codes & Decoding",
    "question": "Decode the message $110111010$ encoded by the scheme $f: 10$, $p: 110$, $t: 1110$.",
    "question_vn": "Giải mã thông điệp $110111010$ được mã hóa theo bảng mã $f: 10$, $p: 110$, $t: 1110$.",
    "options": {
      "A": "ptf",
      "B": "fpt",
      "C": "tpf",
      "D": "pft",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "ptf",
      "B": "fpt",
      "C": "tpf",
      "D": "pft",
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "A",
    "note": "Do bảng mã là mã tiền tố (prefix code), ta tách dãy bit từ trái sang phải một cách duy nhất: $110 \\to p$, tiếp theo $1110 \\to t$, cuối cùng $10 \\to f$. Chuỗi giải mã được là 'ptf'."
  },
  {
    "id": "MAD101_PT3_074",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Prefix Codes & Decoding",
    "question": "Give the coding scheme $a: 001$; $b: 0001$; $e: 11$; $r: 0000$; $s: 0100$; $t: 011$; $x: 0101$. Find the word represented by $011110101011$.",
    "question_vn": "Cho bảng mã $a: 001$; $b: 0001$; $e: 11$; $r: 0000$; $s: 0100$; $t: 011$; $x: 0101$. Tìm từ được biểu diễn bởi dãy bit $011110101011$.",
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
    "note": "Tách dãy bit $011110101011$ từ trái sang phải theo mã tiền tố đã cho: $011 \\to t$, $11 \\to e$, $0101 \\to x$, $011 \\to t$. Vậy từ giải mã được là 'text'."
  },
  {
    "id": "MAD101_PT3_075",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Trees / Huffman Coding",
    "question": "Encode the message \"KYAYKY\" using Huffman coding, what is the length of the encoded message?",
    "question_vn": "Mã hóa thông điệp \"KYAYKY\" bằng mã hóa Huffman (Huffman coding), độ dài của thông điệp sau khi mã hóa là bao nhiêu?",
    "options": {
      "A": "15",
      "B": "12",
      "C": "9",
      "D": "6",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "15",
      "B": "12",
      "C": "9",
      "D": "6",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "C",
    "note": "Thống kê tần suất xuất hiện của các ký tự trong thông điệp \"KYAYKY\" (độ dài $6$):\\n- $A$: $1$ lần\\n- $K$: $2$ lần\\n- $Y$: $3$ lần\\n\\nXây dựng cây Huffman:\\n1. Ghép hai ký tự có tần suất nhỏ nhất là $A(1)$ và $K(2)$ tạo thành nút $(AK)$ có trọng số $1 + 2 = 3$.\\n2. Ghép nút $(AK)(3)$ với $Y(3)$ tạo thành nút gốc có trọng số $6$.\\n\\nĐộ dài mã bit tối ưu: $Y$ dài $1$ bit; $A$ và $K$ mỗi ký tự dài $2$ bit.\\nTổng độ dài thông điệp mã hóa là: $3 \\cdot 1 + 2 \\cdot 2 + 1 \\cdot 2 = 3 + 4 + 2 = 9$ bit. Vậy chọn C."
  },
  {
    "id": "MAD101_PT3_076",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Trees / Binary Search Trees",
    "question": "Draw a binary search tree for the sentence 'The quick brown fox jumps over the lazy dog'. How many comparisons are needed to locate the word 'lazy'?",
    "question_vn": "Vẽ cây tìm kiếm nhị phân (binary search tree) cho câu 'The quick brown fox jumps over the lazy dog'. Cần bao nhiêu phép so sánh để tìm thấy từ 'lazy'?",
    "options": {
      "A": "7",
      "B": "6",
      "C": "8",
      "D": "5",
      "E": "4"
    },
    "options_vn": {
      "A": "7",
      "B": "6",
      "C": "8",
      "D": "5",
      "E": "4"
    },
    "correct": "A",
    "note": "Chèn lần lượt các từ của câu vào cây tìm kiếm nhị phân (BST) theo thứ tự từ điển:\\n1. `the` làm gốc (root).\\n2. `quick` < `the` $\\rightarrow$ con trái của `the`.\\n3. `brown` < `quick` $\\rightarrow$ con trái của `quick`.\\n4. `fox` > `brown` $\\rightarrow$ con phải của `brown`.\\n5. `jumps` > `fox` $\\rightarrow$ con phải của `fox`.\\n6. `over` > `jumps` $\\rightarrow$ con phải của `jumps`.\\n7. `the` (đã có ở gốc); `lazy` < `over` $\\rightarrow$ con trái của `over`.\\n\\nĐường đi tìm từ `lazy` từ gốc qua $7$ nút: `the` $\\rightarrow$ `quick` $\\rightarrow$ `brown` $\\rightarrow$ `fox` $\\rightarrow$ `jumps` $\\rightarrow$ `over` $\\rightarrow$ `lazy`. (Dù xét phân biệt hoa thường theo ASCII thì `The` vẫn là gốc và đường đi qua $7$ nút giống hệt: `The` $\\rightarrow$ `quick` $\\rightarrow$ `brown` $\\rightarrow$ `fox` $\\rightarrow$ `jumps` $\\rightarrow$ `over` $\\rightarrow$ `lazy`).\\nMỗi nút trên đường đi cần $1$ phép so sánh nên tổng cộng cần $7$ phép so sánh. Chọn A."
  },
  {
    "id": "MAD101_PT3_077",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Trees / Prefix Codes",
    "question": "Which of these codes is prefix code?",
    "question_vn": "Bộ mã nào sau đây là mã tiền tố (prefix code)?",
    "options": {
      "A": "a: 101; b: 110; c: 10; d: 11",
      "B": "a: 101; b: 100; c: 10; d: 11",
      "C": "a: 101; b: 100; c: 110; d: 11",
      "D": "a: 101; b: 100; c: 11; d: 111",
      "E": "a: 101; b: 100; c: 01; d: 111"
    },
    "options_vn": {
      "A": "a: 101; b: 110; c: 10; d: 11",
      "B": "a: 101; b: 100; c: 10; d: 11",
      "C": "a: 101; b: 100; c: 110; d: 11",
      "D": "a: 101; b: 100; c: 11; d: 111",
      "E": "a: 101; b: 100; c: 01; d: 111"
    },
    "correct": "E",
    "note": "Một bộ mã là mã tiền tố (prefix code) nếu không có từ mã nào là tiền tố (phần đầu) của một từ mã khác:\\n- A sai vì `10` ($c$) là tiền tố của `101` ($a$) và `11` ($d$) là tiền tố của `110` ($b$).\\n- B sai vì `10` ($c$) là tiền tố của `101` ($a$) và `100` ($b$).\\n- C sai vì `11` ($d$) là tiền tố của `110` ($c$).\\n- D sai vì `11` ($c$) là tiền tố của `111` ($d$).\\n- E: `{101, 100, 01, 111}` không có từ mã nào là tiền tố của từ mã khác. Chọn E."
  },
  {
    "id": "MAD101_PT3_078",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Trees / Huffman Coding",
    "question": "Use Huffman coding to encode these symbols with given frequencies:\n$A: 0.2 \\quad B: 0.1 \\quad C: 0.45 \\quad D: 0.15 \\quad E: 0.1$\nWhat is the average number of bits required to encode a character?",
    "question_vn": "Sử dụng mã hóa Huffman (Huffman coding) để mã hóa các ký hiệu với tần suất cho trước:\n$A: 0.2 \\quad B: 0.1 \\quad C: 0.45 \\quad D: 0.15 \\quad E: 0.1$\nSố bit trung bình cần thiết để mã hóa một ký tự là bao nhiêu?",
    "options": {
      "A": "2.20",
      "B": "2.25",
      "C": "2.10",
      "D": "2.05"
    },
    "options_vn": {
      "A": "2.20",
      "B": "2.25",
      "C": "2.10",
      "D": "2.05"
    },
    "correct": "C",
    "note": "Sắp xếp các tần suất tăng dần: $B(0.1), E(0.1), D(0.15), A(0.2), C(0.45)$.\\nCác bước xây dựng cây Huffman:\\n1. Ghép $B(0.1)$ và $E(0.1) \\rightarrow (BE)(0.2)$. Danh sách còn: $D(0.15), A(0.2), (BE)(0.2), C(0.45)$.\\n2. Ghép $D(0.15)$ và $A(0.2) \\rightarrow (DA)(0.35)$. Còn: $(BE)(0.2), (DA)(0.35), C(0.45)$.\\n3. Ghép $(BE)(0.2)$ và $(DA)(0.35) \\rightarrow (BEDA)(0.55)$.\\n4. Ghép $C(0.45)$ và $(BEDA)(0.55) \\rightarrow$ gốc $(1.00)$.\\n\\nĐộ dài mã bit thu được: $C: 1$ bit; $A, B, D, E$: mỗi ký tự $3$ bit.\\nSố bit trung bình: $0.45 \\cdot 1 + (0.2 + 0.1 + 0.15 + 0.1) \\cdot 3 = 0.45 + 0.55 \\cdot 3 = 0.45 + 1.65 = 2.10$. (Nếu bước 2 ghép $D(0.15)$ với $(BE)(0.2)$ vẫn cho kết quả $2.10$). Chọn C."
  },
  {
    "id": "MAD101_PT3_079",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Trees / Huffman Coding",
    "question": "What is the average number of bits used to encode a letter when using Huffman coding to encode a message consisting of only the letters $a, b, c, e, n$ with the corresponding frequencies $0.1, 0.4, 0.2, 0.2, 0.1$?",
    "question_vn": "Số bit trung bình dùng để mã hóa một chữ cái là bao nhiêu khi sử dụng mã hóa Huffman (Huffman coding) cho một thông điệp chỉ gồm các chữ cái $a, b, c, e, n$ với tần suất tương ứng là $0.1, 0.4, 0.2, 0.2, 0.1$?",
    "options": {
      "A": "5",
      "B": "2.2",
      "C": "None of the other choices is correct",
      "D": "1.6",
      "E": "2.6"
    },
    "options_vn": {
      "A": "5",
      "B": "2.2",
      "C": "Không có lựa chọn nào khác đúng",
      "D": "1.6",
      "E": "2.6"
    },
    "correct": "B",
    "note": "Sắp xếp các tần suất tăng dần: $a(0.1), n(0.1), c(0.2), e(0.2), b(0.4)$.\\nXây dựng cây Huffman:\\n1. Ghép $a(0.1)$ và $n(0.1) \\rightarrow (an)(0.2)$. Còn: $c(0.2), e(0.2), (an)(0.2), b(0.4)$.\\n2. Ghép $c(0.2)$ và $e(0.2) \\rightarrow (ce)(0.4)$. Còn: $(an)(0.2), b(0.4), (ce)(0.4)$.\\n3. Ghép $(an)(0.2)$ và $b(0.4) \\rightarrow (anb)(0.6)$.\\n4. Ghép $(ce)(0.4)$ và $(anb)(0.6) \\rightarrow$ gốc $(1.0)$.\\n\\nĐộ dài mã bit: $b, c, e$ dài $2$ bit; $a, n$ dài $3$ bit.\\nSố bit trung bình: $(0.4 + 0.2 + 0.2) \\cdot 2 + (0.1 + 0.1) \\cdot 3 = 1.6 + 0.6 = 2.2$. (Mọi cách phá vỡ đồng hạng hợp lệ đều cho kết quả tối ưu là $2.2$). Chọn B."
  },
  {
    "id": "MAD101_PT3_080",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Trees / Binary Search Trees",
    "question": "How many comparisons are needed to search for the word \"hoa\" in the binary search tree for the sentence \"Canh le trang diem mot vai bong hoa\"?",
    "question_vn": "Cần bao nhiêu phép so sánh để tìm từ \"hoa\" trong cây tìm kiếm nhị phân (binary search tree) được tạo từ câu \"Canh le trang diem mot vai bong hoa\"?",
    "options": {
      "A": "2",
      "B": "6",
      "C": "8",
      "D": "None of the other choices is correct",
      "E": "4"
    },
    "options_vn": {
      "A": "2",
      "B": "6",
      "C": "8",
      "D": "Không có lựa chọn nào khác đúng",
      "E": "4"
    },
    "correct": "E",
    "note": "Chèn lần lượt các từ theo thứ tự từ điển (kể cả phân biệt hay không phân biệt chữ hoa/thường):\\n1. `Canh` làm gốc.\\n2. `le` > `Canh` $\\rightarrow$ con phải của `Canh`.\\n3. `trang` > `le` $\\rightarrow$ con phải của `le`.\\n4. `diem` < `le` (và > `Canh`) $\\rightarrow$ con trái của `le`.\\n5. `mot` < `trang` (và > `le`) $\\rightarrow$ con trái của `trang`.\\n6. `vai` > `trang` $\\rightarrow$ con phải của `trang`.\\n7. `bong` (con trái của `Canh` nếu không phân biệt hoa thường, hoặc con trái của `diem` nếu theo ASCII).\\n8. `hoa` > `Canh`, < `le`, > `diem` $\\rightarrow$ con phải của `diem`.\\n\\nĐường đi tìm `hoa` từ gốc: `Canh` $\\rightarrow$ `le` $\\rightarrow$ `diem` $\\rightarrow$ `hoa`, đi qua $4$ nút nên cần $4$ phép so sánh. Chọn E."
  },
  {
    "id": "MAD101_PT3_081",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Trees / Binary Search Trees",
    "question": "How many comparisons are used to locate or add the word \"pear\" in the binary search tree for the list banana, peach, apple, pear, coconut, mango, papaya?",
    "question_vn": "Cần dùng bao nhiêu phép so sánh để tìm hoặc thêm từ \"pear\" vào cây tìm kiếm nhị phân (binary search tree) cho danh sách: banana, peach, apple, pear, coconut, mango, papaya?",
    "options": {
      "A": "4",
      "B": "2",
      "C": "None of the other choices is correct",
      "D": "3",
      "E": "5"
    },
    "options_vn": {
      "A": "4",
      "B": "2",
      "C": "Không có lựa chọn nào khác đúng",
      "D": "3",
      "E": "5"
    },
    "correct": "D",
    "note": "Chèn lần lượt các từ theo thứ tự từ điển:\\n1. `banana` làm gốc.\\n2. `peach` > `banana` $\\rightarrow$ con phải của `banana`.\\n3. `apple` < `banana` $\\rightarrow$ con trái của `banana`.\\n4. `pear` > `banana` và `pear` > `peach` $\\rightarrow$ con phải của `peach`.\\n(Các từ `coconut`, `mango`, `papaya` đều nằm ở cây con trái của `peach` nên không ảnh hưởng đường đi tới `pear`).\\n\\nĐể tìm từ `pear` từ gốc, ta thực hiện $3$ phép so sánh tại các nút: `banana` $\\rightarrow$ `peach` $\\rightarrow$ `pear`. Chọn D."
  },
  {
    "id": "MAD101_PT3_082",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Trees / Prefix & Postfix Notation",
    "question": "Find the value of the prefix notation $+\\ \\uparrow\\ -\\ 3\\ 1\\ 2\\ \\ast\\ 3\\ +\\ 1\\ 5$",
    "question_vn": "Tìm giá trị của biểu thức tiền tố (prefix notation): $+\\ \\uparrow\\ -\\ 3\\ 1\\ 2\\ \\ast\\ 3\\ +\\ 1\\ 5$",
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
    "note": "Tính giá trị biểu thức tiền tố $+\\ \\uparrow\\ -\\ 3\\ 1\\ 2\\ \\ast\\ 3\\ +\\ 1\\ 5$ từ phải sang trái:\\n- $+\\ 1\\ 5 = 1 + 5 = 6$\\n- $\\ast\\ 3\\ (+\\ 1\\ 5) = 3 \\cdot 6 = 18$\\n- $-\\ 3\\ 1 = 3 - 1 = 2$\\n- $\\uparrow\\ (-\\ 3\\ 1)\\ 2 = 2^2 = 4$\\n- $+\\ 4\\ 18 = 4 + 18 = 22$\\n\\nBiểu thức trung tố tương ứng là $(3 - 1)^2 + 3 \\cdot (1 + 5) = 4 + 18 = 22$. Chọn D.",
    "image": "assets/mad101_pt3/MAD101_PT3_082.png"
  },
  {
    "id": "MAD101_PT3_083",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Trees / Tree Traversal",
    "question": "If using preorder traversal to visit the vertices of the given rooted tree, what is the position of vertex $d$?",
    "question_vn": "Nếu sử dụng phép duyệt tiền thứ tự (preorder traversal) để thăm các đỉnh của cây có gốc đã cho, đỉnh $d$ nằm ở vị trí thứ mấy?",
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
    "note": "Phép duyệt tiền thứ tự (preorder: thăm gốc trước, sau đó duyệt các cây con từ trái sang phải):\\n1. $a$\\n2. $b$\\n3. $e$\\n4. $k$\\n5. $l$\\n6. $m$\\n7. $f$\\n8. $g$\\n9. $n$\\n10. $r$\\n11. $s$\\n12. $c$\\n13. $d$\\n\\n(Các đỉnh còn lại sau $d$ là $h, o, i, j, p, q$). Như vậy đỉnh $d$ ở vị trí thứ $13$ (`13th`). Chọn D.",
    "image": "assets/mad101_pt3/MAD101_PT3_083.png"
  },
  {
    "id": "MAD101_PT3_084",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Trees / Prefix & Postfix Notation",
    "question": "Find the postfix notation for the expression $(x - y)^2 + x(y + 5)$:\n(i) $x\\ y\\ -\\ 2\\ \\uparrow\\ x\\ y\\ 5\\ +\\ \\ast\\ +$\n(ii) $+\\ \\uparrow\\ -\\ x\\ y\\ 2\\ \\ast\\ x\\ +\\ 5\\ y$\n(iii) $x\\ -\\ y\\ \\uparrow\\ 2\\ +\\ x\\ \\ast\\ y\\ +\\ 5$\n(iv) $+\\ \\uparrow\\ -\\ x\\ y\\ 2\\ \\ast\\ x\\ +\\ y\\ 5$",
    "question_vn": "Tìm dạng biểu thức hậu tố (postfix notation) cho biểu thức $(x - y)^2 + x(y + 5)$:\n(i) $x\\ y\\ -\\ 2\\ \\uparrow\\ x\\ y\\ 5\\ +\\ \\ast\\ +$\n(ii) $+\\ \\uparrow\\ -\\ x\\ y\\ 2\\ \\ast\\ x\\ +\\ 5\\ y$\n(iii) $x\\ -\\ y\\ \\uparrow\\ 2\\ +\\ x\\ \\ast\\ y\\ +\\ 5$\n(iv) $+\\ \\uparrow\\ -\\ x\\ y\\ 2\\ \\ast\\ x\\ +\\ y\\ 5$",
    "options": {
      "A": "None of the other choices is correct",
      "B": "(i)",
      "C": "(ii)",
      "D": "(iii)",
      "E": "(iv)"
    },
    "options_vn": {
      "A": "Không có lựa chọn nào khác đúng",
      "B": "(i)",
      "C": "(ii)",
      "D": "(iii)",
      "E": "(iv)"
    },
    "correct": "B",
    "note": "Chuyển biểu thức trung tố $(x - y)^2 + x \\cdot (y + 5)$ sang hậu tố (postfix):\\n- $x - y \\rightarrow x\\ y\\ -$\\n- $(x - y)^2 \\rightarrow x\\ y\\ -\\ 2\\ \\uparrow$\\n- $y + 5 \\rightarrow y\\ 5\\ +$\\n- $x \\cdot (y + 5) \\rightarrow x\\ y\\ 5\\ +\\ \\ast$\\n- Cộng hai vế: $x\\ y\\ -\\ 2\\ \\uparrow\\ x\\ y\\ 5\\ +\\ \\ast\\ +$\\n\\nKết quả khớp với (i) (lưu ý (iv) là dạng tiền tố). Vậy chọn B.",
    "image": "assets/mad101_pt3/MAD101_PT3_084.png"
  },
  {
    "id": "MAD101_PT3_085",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Trees / Prefix & Postfix Notation",
    "question": "What is the value of the following postfix expression? $3\\ 2\\ \\ast\\ 2\\ \\uparrow\\ 5\\ 3\\ -\\ 8\\ 4\\ /\\ \\ast\\ -$",
    "question_vn": "Giá trị của biểu thức hậu tố (postfix expression) sau đây là bao nhiêu? $3\\ 2\\ \\ast\\ 2\\ \\uparrow\\ 5\\ 3\\ -\\ 8\\ 4\\ /\\ \\ast\\ -$",
    "options": {
      "A": "18",
      "B": "32",
      "C": "22",
      "D": "16",
      "E": "None of the choices is correct"
    },
    "options_vn": {
      "A": "18",
      "B": "32",
      "C": "22",
      "D": "16",
      "E": "Không có lựa chọn nào đúng"
    },
    "correct": "B",
    "note": "Tính giá trị biểu thức hậu tố từ trái sang phải bằng ngăn xếp (stack):\\n1. $3\\ 2\\ \\ast \\rightarrow 3 \\cdot 2 = 6$\\n2. $6\\ 2\\ \\uparrow \\rightarrow 6^2 = 36$\\n3. $5\\ 3\\ - \\rightarrow 5 - 3 = 2$\\n4. $8\\ 4\\ / \\rightarrow 8 / 4 = 2$\\n5. $2\\ 2\\ \\ast \\rightarrow 2 \\cdot 2 = 4$\\n6. $36\\ 4\\ - \\rightarrow 36 - 4 = 32$\\n\\nGiá trị biểu thức là $32$. Chọn B.",
    "image": "assets/mad101_pt3/MAD101_PT3_085.png"
  },
  {
    "id": "MAD101_PT3_086",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Trees / Prefix & Postfix Notation",
    "question": "Find the value of the prefix notation $\\ast\\ +\\ 1\\ +\\ 3\\ \\uparrow\\ 3\\ +\\ 1\\ 1\\ 6$",
    "question_vn": "Tìm giá trị của biểu thức tiền tố (prefix notation): $\\ast\\ +\\ 1\\ +\\ 3\\ \\uparrow\\ 3\\ +\\ 1\\ 1\\ 6$",
    "options": {
      "A": "48",
      "B": "180",
      "C": "78",
      "D": "396",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "48",
      "B": "180",
      "C": "78",
      "D": "396",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "C",
    "note": "Tính giá trị biểu thức tiền tố $\\ast\\ +\\ 1\\ +\\ 3\\ \\uparrow\\ 3\\ +\\ 1\\ 1\\ 6$ từ phải sang trái:\\n- $+\\ 1\\ 1 = 1 + 1 = 2$\\n- $\\uparrow\\ 3\\ 2 = 3^2 = 9$\\n- $+\\ 3\\ 9 = 3 + 9 = 12$\\n- $+\\ 1\\ 12 = 1 + 12 = 13$\\n- $\\ast\\ 13\\ 6 = 13 \\cdot 6 = 78$\\n\\nBiểu thức trung tố tương ứng là $(1 + (3 + 3^{1+1})) \\cdot 6 = 13 \\cdot 6 = 78$. Chọn C.",
    "image": "assets/mad101_pt3/MAD101_PT3_086.png"
  },
  {
    "id": "MAD101_PT3_087",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Trees / Prefix & Postfix Notation",
    "question": "Compute the value of the postfix notation $3\\ 1\\ -\\ 2\\ \\uparrow\\ 3\\ 1\\ 5\\ +\\ \\ast\\ +$",
    "question_vn": "Tính giá trị của biểu thức hậu tố (postfix notation): $3\\ 1\\ -\\ 2\\ \\uparrow\\ 3\\ 1\\ 5\\ +\\ \\ast\\ +$",
    "options": {
      "A": "12",
      "B": "-6",
      "C": "34",
      "D": "22",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "12",
      "B": "-6",
      "C": "34",
      "D": "22",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "D",
    "note": "Tính giá trị biểu thức hậu tố từ trái sang phải:\\n1. $3\\ 1\\ - \\rightarrow 3 - 1 = 2$\\n2. $2\\ 2\\ \\uparrow \\rightarrow 2^2 = 4$\\n3. $1\\ 5\\ + \\rightarrow 1 + 5 = 6$\\n4. $3\\ 6\\ \\ast \\rightarrow 3 \\cdot 6 = 18$\\n5. $4\\ 18\\ + \\rightarrow 4 + 18 = 22$\\n\\nGiá trị của biểu thức là $22$. Chọn D.",
    "image": "assets/mad101_pt3/MAD101_PT3_087.png"
  },
  {
    "id": "MAD101_PT3_088",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Trees / Prefix & Postfix Notation",
    "question": "Find the prefix notation for the expression $a/b + (c - d) \\ast e$",
    "question_vn": "Tìm dạng tiền tố (prefix notation) cho biểu thức $a/b + (c - d) \\ast e$",
    "options": {
      "A": "$/\\ a\\ b\\ +\\ c\\ d\\ -\\ e\\ \\ast$",
      "B": "None of the other choices is correct",
      "C": "$+\\ /\\ a\\ b\\ \\ast\\ -\\ c\\ d\\ e$",
      "D": "$a\\ b\\ /\\ c\\ d\\ -\\ e\\ \\ast\\ +$"
    },
    "options_vn": {
      "A": "$/\\ a\\ b\\ +\\ c\\ d\\ -\\ e\\ \\ast$",
      "B": "Không có lựa chọn nào khác đúng",
      "C": "$+\\ /\\ a\\ b\\ \\ast\\ -\\ c\\ d\\ e$",
      "D": "$a\\ b\\ /\\ c\\ d\\ -\\ e\\ \\ast\\ +$"
    },
    "correct": "C",
    "note": "Chuyển biểu thức trung tố $a/b + (c - d) \\cdot e$ sang tiền tố (prefix):\\n- $a/b \\rightarrow /\\ a\\ b$\\n- $c - d \\rightarrow -\\ c\\ d$\\n- $(c - d) \\cdot e \\rightarrow \\ast\\ -\\ c\\ d\\ e$\\n- Cộng hai cụm: $+\\ /\\ a\\ b\\ \\ast\\ -\\ c\\ d\\ e$\\n\\n(Lưu ý D là dạng hậu tố). Chọn C."
  },
  {
    "id": "MAD101_PT3_089",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Trees / Prefix & Postfix Notation",
    "question": "Given the prefix notation $-\\ \\ast\\ 2\\ -\\ x\\ a\\ +\\ 4\\ y$. Find the corresponding infix notation",
    "question_vn": "Cho biểu thức tiền tố (prefix notation) $-\\ \\ast\\ 2\\ -\\ x\\ a\\ +\\ 4\\ y$. Tìm biểu thức trung tố (infix notation) tương ứng",
    "options": {
      "A": "$2 \\ast x - a - 4 + y$",
      "B": "$2 - x \\ast a + 4 - y$",
      "C": "None of the other choices is correct",
      "D": "$2 - x \\ast a - 4 + y$"
    },
    "options_vn": {
      "A": "$2 \\ast x - a - 4 + y$",
      "B": "$2 - x \\ast a + 4 - y$",
      "C": "Không có lựa chọn nào khác đúng",
      "D": "$2 - x \\ast a - 4 + y$"
    },
    "correct": "C",
    "note": "Chuyển biểu thức tiền tố $-\\ \\ast\\ 2\\ -\\ x\\ a\\ +\\ 4\\ y$ sang trung tố từ phải sang trái:\\n- $+\\ 4\\ y \\rightarrow (4 + y)$\\n- $-\\ x\\ a \\rightarrow (x - a)$\\n- $\\ast\\ 2\\ (x - a) \\rightarrow 2 \\cdot (x - a)$\\n- $-\\ (2 \\cdot (x - a))\\ (4 + y) \\rightarrow 2 \\cdot (x - a) - (4 + y) = 2x - 2a - 4 - y$\\n\\nCác đáp án A, B, D đều thiếu dấu ngoặc nên có giá trị sai (ví dụ A là $2x - a - 4 + y$). Do đó đáp án đúng là C."
  },
  {
    "id": "MAD101_PT3_090",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Trees / Expression Trees & Prefix Notation",
    "question": "Find the value of the prefix expression:\n$+ - \\uparrow 3\\ 2 \\uparrow 2\\ 3 / 6 - 4\\ 2$",
    "question_vn": "Tìm giá trị của biểu thức tiền tố (prefix expression):\n$+ - \\uparrow 3\\ 2 \\uparrow 2\\ 3 / 6 - 4\\ 2$",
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
    "note": "Đọc và tính biểu thức tiền tố (ký pháp Ba Lan) từ phải sang trái (hoặc phân tích thành các biểu thức con):\n1. $-\\ 4\\ 2 = 4 - 2 = 2$.\n2. $/\\ 6\\ (-\\ 4\\ 2) = 6 / 2 = 3$.\n3. $\\uparrow\\ 2\\ 3 = 2^3 = 8$.\n4. $\\uparrow\\ 3\\ 2 = 3^2 = 9$.\n5. $-\\ (\\uparrow\\ 3\\ 2)\\ (\\uparrow\\ 2\\ 3) = 9 - 8 = 1$.\n6. $+\\ 1\\ 3 = 4$.\nVậy giá trị của biểu thức là $4$. Chọn A."
  },
  {
    "id": "MAD101_PT3_091",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Trees / Expression Trees & Postfix Notation",
    "question": "Find the value of the postfix expression:\n$3\\ 2 \\uparrow 6 + 5\\ 4 - - 3\\ 2\\ 1 + + -$",
    "question_vn": "Tìm giá trị của biểu thức hậu tố (postfix expression):\n$3\\ 2 \\uparrow 6 + 5\\ 4 - - 3\\ 2\\ 1 + + -$",
    "options": {
      "A": "8",
      "B": "12",
      "C": "7",
      "D": "23",
      "E": "16"
    },
    "options_vn": {
      "A": "8",
      "B": "12",
      "C": "7",
      "D": "23",
      "E": "16"
    },
    "correct": "A",
    "note": "Đánh giá biểu thức hậu tố từ trái sang phải bằng ngăn xếp (stack):\n1. $3\\ 2 \\uparrow = 3^2 = 9$.\n2. $9\\ 6 + = 9 + 6 = 15$.\n3. $5\\ 4 - = 5 - 4 = 1$.\n4. $15\\ 1 - = 15 - 1 = 14$.\n5. $2\\ 1 + = 2 + 1 = 3$.\n6. $3\\ 3 + = 3 + 3 = 6$.\n7. $14\\ 6 - = 14 - 6 = 8$.\nVậy giá trị của biểu thức là $8$. Chọn A."
  },
  {
    "id": "MAD101_PT3_092",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Spanning Trees / Edge Counting",
    "question": "How many edges must be removed from the graph $Q_3$ to produce a spanning tree?",
    "question_vn": "Cần loại bỏ bao nhiêu cạnh khỏi đồ thị $Q_3$ để thu được một cây khung (spanning tree)?",
    "options": {
      "A": "3",
      "B": "4",
      "C": "5",
      "D": "6",
      "E": "7",
      "F": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "3",
      "B": "4",
      "C": "5",
      "D": "6",
      "E": "7",
      "F": "Các đáp án khác đều sai"
    },
    "correct": "C",
    "note": "Đồ thị siêu lập phương $Q_3$ có:\n- Số đỉnh: $n = 2^3 = 8$.\n- Mỗi đỉnh có bậc $3$, nên số cạnh là $m = \\frac{8 \\cdot 3}{2} = 12$.\nMột cây khung trên $n = 8$ đỉnh có đúng $n - 1 = 7$ cạnh.\nDo đó số cạnh cần loại bỏ là $12 - 7 = 5$ cạnh. Chọn C."
  },
  {
    "id": "MAD101_PT3_093",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Spanning Trees / DFS Tree Height",
    "question": "What is the height of the spanning tree obtained from the complete bipartite graph $K_{4,3}$ by depth-first search, starting at a vertex of degree 4?",
    "question_vn": "Chiều cao của cây khung (spanning tree) thu được từ đồ thị hai phía đầy đủ (complete bipartite graph) $K_{4,3}$ bằng thuật toán tìm kiếm theo chiều sâu (depth-first search), bắt đầu từ một đỉnh có bậc 4, là bao nhiêu?",
    "options": {
      "A": "3",
      "B": "4",
      "C": "5",
      "D": "6",
      "E": "None of the other choices"
    },
    "options_vn": {
      "A": "3",
      "B": "4",
      "C": "5",
      "D": "6",
      "E": "Các đáp án khác đều sai"
    },
    "correct": "C",
    "note": "Đồ thị $K_{4,3}$ gồm tập đỉnh $U$ có $4$ đỉnh (mỗi đỉnh bậc $3$) và tập $V$ có $3$ đỉnh (mỗi đỉnh bậc $4$).\nBắt đầu DFS từ $v_1 \\in V$ (đỉnh bậc $4$, mức $0$), đường đi sẽ luân phiên qua hai phía:\n$v_1 \\text{ (mức 0)} \\to u_1 \\text{ (mức 1)} \\to v_2 \\text{ (mức 2)} \\to u_2 \\text{ (mức 3)} \\to v_3 \\text{ (mức 4)} \\to u_3 \\text{ (mức 5)}$.\nTại $u_3$, cả $3$ đỉnh thuộc $V$ đều đã được thăm nên thuật toán quay lui về $v_3$ và thăm nốt $u_4 \\in U$ (mức $5$).\nChiều cao của cây khung là mức lớn nhất, tức $5$. Chọn C."
  },
  {
    "id": "MAD101_PT3_094",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Spanning Trees / Counting Spanning Trees",
    "question": "How many different spanning trees does the graph $C_n$ have?",
    "question_vn": "Đồ thị chu trình $C_n$ có bao nhiêu cây khung (spanning tree) khác nhau?",
    "options": {
      "A": "$1$",
      "B": "$n - 1$",
      "C": "$n$",
      "D": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "$1$",
      "B": "$n - 1$",
      "C": "$n$",
      "D": "Các đáp án khác đều sai"
    },
    "correct": "C",
    "note": "Đồ thị chu trình $C_n$ ($n \\ge 3$) có $n$ đỉnh và $n$ cạnh.\nĐể tạo thành một cây khung (có $n - 1$ cạnh và liên thông), ta chỉ cần xóa đi đúng $1$ cạnh bất kỳ trong $n$ cạnh của chu trình.\nCó $\\binom{n}{1} = n$ cách chọn cạnh để xóa, nên $C_n$ có đúng $n$ cây khung khác nhau. Chọn C."
  },
  {
    "id": "MAD101_PT3_095",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Spanning Trees / Depth-First Search (DFS)",
    "question": "Using depth-first search to produce a spanning tree for the given simple graph, and assume that the vertices are ordered alphabetically. Choose the vertex A as the root of this spanning tree. What is the spanning tree that we obtain?",
    "question_vn": "Sử dụng thuật toán tìm kiếm theo chiều sâu (depth-first search) để tạo cây khung cho đơn đồ thị đã cho, giả sử các đỉnh được sắp xếp theo thứ tự bảng chữ cái. Chọn đỉnh A làm gốc của cây khung. Cây khung thu được là hình nào?",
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
      "E": "Các đáp án khác đều sai"
    },
    "correct": "A",
    "note": "Theo đồ thị đã cho, các cạnh gồm: $AB, AC, BD, BE, CE, DE, DZ, EZ$.\nThực hiện DFS từ gốc $A$ theo thứ tự bảng chữ cái:\n1. Từ $A$ (kề $B, C$), chọn $B$ $\\to$ cạnh $AB$.\n2. Từ $B$ (kề chưa thăm $D, E$), chọn $D$ $\\to$ cạnh $BD$.\n3. Từ $D$ (kề chưa thăm $E, Z$), chọn $E$ $\\to$ cạnh $DE$.\n4. Từ $E$ (kề chưa thăm $C, Z$), chọn $C$ $\\to$ cạnh $EC$.\n5. $C$ hết đỉnh kề chưa thăm, quay lui về $E$ và chọn $Z$ $\\to$ cạnh $EZ$.\nCây khung thu được gồm các cạnh $AB, BD, DE, EC, EZ$, tương ứng với hình (i). Chọn A.",
    "image": "assets/mad101_pt3/MAD101_PT3_095.png"
  },
  {
    "id": "MAD101_PT3_096",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Spanning Trees / Breadth-First Search (BFS)",
    "question": "If we do breath-first search to build a spanning tree starting from 'g', what are the last 3 edges we will add to the tree?\n\nWe suppose that at each stage, if we have many choices, we will visit the vertices in the reverse alphabet order (for example, we will visit 'b' before 'a' if there are two choices 'a' and 'b').",
    "question_vn": "Nếu thực hiện tìm kiếm theo chiều rộng (breadth-first search) để xây dựng cây khung bắt đầu từ đỉnh 'g', 3 cạnh cuối cùng được thêm vào cây là những cạnh nào?\n\nGiả sử ở mỗi bước, nếu có nhiều lựa chọn, ta sẽ thăm các đỉnh theo thứ tự ngược bảng chữ cái (ví dụ, thăm 'b' trước 'a' nếu có hai lựa chọn 'a' và 'b').",
    "options": {
      "A": "af, bc, de",
      "B": "de, cd, bf",
      "C": "af, bc, df",
      "D": "cd, bc, de",
      "E": "cd, bc, af",
      "F": "cd, bc, de"
    },
    "options_vn": {
      "A": "af, bc, de",
      "B": "de, cd, bf",
      "C": "af, bc, df",
      "D": "cd, bc, de",
      "E": "cd, bc, af",
      "F": "cd, bc, de"
    },
    "correct": "B",
    "note": "Dựa vào hình vẽ, đỉnh $g$ kề với $a, d$; $d$ kề với $c, e, f, g$; $a$ kề với $c, e, f, g$; $f$ kề với $a, b, d$.\nThực hiện BFS từ $g$ (ưu tiên thứ tự ngược bảng chữ cái):\n1. Hàng đợi $[g]$: lấy $g$, thăm $d$ rồi $a$ $\\to$ thêm cạnh $gd, ga$. Hàng đợi $[d, a]$.\n2. Lấy $d$: các đỉnh kề chưa thăm theo thứ tự ngược là $f, e, c$ $\\to$ thêm cạnh $df, de, cd$. Hàng đợi $[a, f, e, c]$.\n3. Lấy $a$: tất cả đỉnh kề ($f, e, c, g$) đều đã thăm.\n4. Lấy $f$: đỉnh kề chưa thăm duy nhất là $b$ $\\to$ thêm cạnh $bf$.\nVậy 6 cạnh được thêm theo thứ tự là: $gd, ga, df, de, cd, bf$.\n3 cạnh cuối cùng được thêm vào là $de, cd, bf$. Chọn B.",
    "image": "assets/mad101_pt3/MAD101_PT3_096.png"
  },
  {
    "id": "MAD101_PT3_097",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Spanning Trees / Star Graph",
    "question": "Find a spanning tree for $K_{1,6}$.",
    "question_vn": "Tìm một cây khung (spanning tree) cho đồ thị $K_{1,6}$.",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "None of the other choices is correct",
      "D": "(iii)"
    },
    "options_vn": {
      "A": "(i)",
      "B": "(ii)",
      "C": "Các đáp án khác đều sai",
      "D": "(iii)"
    },
    "correct": "D",
    "note": "Đồ thị hai phía đầy đủ $K_{1,6}$ là một đồ thị hình sao (star graph) có $7$ đỉnh: $1$ đỉnh trung tâm có bậc $6$ nối với $6$ đỉnh lá có bậc $1$.\nVì $K_{1,6}$ bản thân đã là một cây nên cây khung duy nhất của nó chính là $K_{1,6}$.\nTrong các hình vẽ: (i) là đường đi $P_7$, (ii) có đỉnh bậc tối đa bằng $3$, chỉ có (iii) gồm $1$ đỉnh gốc nối tới $6$ lá tương ứng với $K_{1,6}$. Chọn D.",
    "image": "assets/mad101_pt3/MAD101_PT3_097.png"
  },
  {
    "id": "MAD101_PT3_098",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Spanning Trees / Edge Counting",
    "question": "How many edges must be removed from the graph to get a spanning tree?",
    "question_vn": "Cần loại bỏ bao nhiêu cạnh khỏi đồ thị đã cho để thu được một cây khung (spanning tree)?",
    "options": {
      "A": "1",
      "B": "2",
      "C": "3",
      "D": "4",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "1",
      "B": "2",
      "C": "3",
      "D": "4",
      "E": "Các đáp án khác đều sai"
    },
    "correct": "B",
    "note": "Đếm trên hình vẽ:\n- Số đỉnh: $n = 6$ ($A, B, C, D, E, F$).\n- Số cạnh: $m = 7$ ($AB, AC, AD, BC, BE, DE, DF$).\nĐồ thị liên thông, nên mọi cây khung trên $6$ đỉnh đều có $n - 1 = 5$ cạnh.\nSố cạnh cần loại bỏ là $7 - 5 = 2$ cạnh. Chọn B.",
    "image": "assets/mad101_pt3/MAD101_PT3_098.png"
  },
  {
    "id": "MAD101_PT3_099",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Spanning Trees / Graph Isomorphism",
    "question": "How many non-isomorphic spanning trees does the following graph have?",
    "question_vn": "Đồ thị sau đây có bao nhiêu cây khung không đẳng cấu (non-isomorphic spanning trees)?",
    "options": {
      "A": "2",
      "B": "3",
      "C": "4",
      "D": "6",
      "E": "7",
      "F": "8"
    },
    "options_vn": {
      "A": "2",
      "B": "3",
      "C": "4",
      "D": "6",
      "E": "7",
      "F": "8"
    },
    "correct": "B",
    "note": "Đồ thị gồm hai chu trình $C_4$ ($a-b-d-c-a$ và $e-f-g-h-e$) nối với nhau qua cầu $d-e$ (tổng cộng $8$ đỉnh, $9$ cạnh).\nĐể tạo cây khung, cầu $d-e$ bắt buộc phải được giữ lại, và ta phải xóa đúng $1$ cạnh ở chu trình trái và $1$ cạnh ở chu trình phải.\n- Ở mỗi chu trình $C_4$, sau khi xóa $1$ cạnh sẽ tạo thành đường đi $4$ đỉnh gắn vào đầu cầu ($d$ hoặc $e$): hoặc đầu cầu là đầu mút của đường đi (bậc $2$ trong cây, nếu xóa cạnh kề đầu cầu), hoặc đầu cầu nằm ở giữa đường đi (bậc $3$ trong cây, nếu xóa cạnh không kề đầu cầu).\nKết hợp hai phía ta thu được đúng $3$ cây khung không đẳng cấu dựa theo số đỉnh bậc $3$ (hoặc số lá):\n1. Cả $d$ và $e$ đều là đầu mút $\\to$ đường đi $P_8$ ($2$ lá).\n2. Một đầu bậc $3$, một đầu là đầu mút $\\to$ cây có $1$ đỉnh bậc $3$ ($3$ lá).\n3. Cả $d$ và $e$ đều có bậc $3$ $\\to$ cây có $2$ đỉnh bậc $3$ kề nhau ($4$ lá).\nChọn B.",
    "image": "assets/mad101_pt3/MAD101_PT3_099.png"
  },
  {
    "id": "MAD101_PT3_100",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Graph Traversal / Depth-First Search (DFS)",
    "question": "Given a graph $G$ as shown below.\n\nWhat is the order of vertices traversed by Depth First Search algorithm from the vertex $a$?\n\nAssume that at each step, if there are more than one choice then the vertex is chosen in the alphabetical order.",
    "question_vn": "Cho đồ thị $G$ như hình dưới đây.\n\nThứ tự các đỉnh được duyệt bởi thuật toán Tìm kiếm theo chiều sâu (Depth First Search) bắt đầu từ đỉnh $a$ là gì?\n\nGiả sử ở mỗi bước, nếu có nhiều hơn một lựa chọn thì đỉnh được chọn theo thứ tự bảng chữ cái.",
    "options": {
      "A": "a, b, c, e, g, h, d, f",
      "B": "a, b, c, e, f, d, g, h",
      "C": "a, b, c, d, e, f, g, h",
      "D": "a, b, c, d, e, g, f, h"
    },
    "options_vn": {
      "A": "a, b, c, e, g, h, d, f",
      "B": "a, b, c, e, f, d, g, h",
      "C": "a, b, c, d, e, f, g, h",
      "D": "a, b, c, d, e, g, f, h"
    },
    "correct": "B",
    "note": "Thực hiện DFS từ đỉnh $a$ (ưu tiên thứ tự bảng chữ cái):\n- $a$ (kề $b, d$) $\\to$ chọn $b$.\n- $b$ (kề chưa thăm $c$) $\\to$ chọn $c$.\n- $c$ (kề chưa thăm $e$) $\\to$ chọn $e$.\n- $e$ (kề chưa thăm $f, g$) $\\to$ chọn $f$.\n- $f$ (kề chưa thăm $d$) $\\to$ chọn $d$.\n- $d$ (kề chưa thăm $g$) $\\to$ chọn $g$.\n- $g$ (kề chưa thăm $h$) $\\to$ chọn $h$.\nThứ tự duyệt là: $a, b, c, e, f, d, g, h$. Chọn B.",
    "image": "assets/mad101_pt3/MAD101_PT3_100.png"
  },
  {
    "id": "MAD101_PT3_101",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Spanning Trees / DFS Tree Height",
    "question": "What is the height of spanning tree obtained from $W_{100}$ by the Depth-first search, starting at the vertex of degree 100?",
    "question_vn": "Chiều cao của cây khung thu được từ đồ thị bánh xe $W_{100}$ bằng thuật toán tìm kiếm theo chiều sâu (Depth-first search), bắt đầu từ đỉnh có bậc 100, là bao nhiêu?",
    "options": {
      "A": "99",
      "B": "100",
      "C": "1",
      "D": "2",
      "E": "0",
      "F": "None of the choices is correct"
    },
    "options_vn": {
      "A": "99",
      "B": "100",
      "C": "1",
      "D": "2",
      "E": "0",
      "F": "Các đáp án khác đều sai"
    },
    "correct": "B",
    "note": "Đồ thị bánh xe $W_{100}$ có $101$ đỉnh: $1$ đỉnh tâm $c$ (bậc $100$) nối với tất cả $100$ đỉnh trên chu trình $C_{100}$.\nKhi bắt đầu DFS từ đỉnh tâm $c$ (mức $0$), bước đầu tiên đi tới một đỉnh $v_1$ trên chu trình (mức $1$). Từ $v_1$, thuật toán tiếp tục đi dọc theo chu trình $v_1 \\to v_2 \\to \\dots \\to v_{100}$ qua tất cả $100$ đỉnh trên vành bánh xe mà không quay lui.\nCây khung thu được là một đường đi dài $100$ cạnh, nên chiều cao của nó là $100$. Chọn B."
  },
  {
    "id": "MAD101_PT3_102",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Minimum Spanning Trees / Prim's Algorithm",
    "question": "Use Prim's algorithm to find the minimum spanning tree for the given weighted graph with the first edges $\\{A, C\\}$. Assume that the vertices are ordered alphabetically.",
    "question_vn": "Sử dụng thuật toán Prim (Prim's algorithm) để tìm cây khung nhỏ nhất (minimum spanning tree) cho đồ thị có trọng số đã cho với cạnh đầu tiên là $\\{A, C\\}$. Giả sử các đỉnh được sắp xếp theo thứ tự bảng chữ cái.",
    "options": {
      "A": "{A,C},{A,B},{B,E},{A,D},{D,F},{F,G}",
      "B": "{A,C},{D,F},{B,E},{A,D},{A,B},{F,G}",
      "C": "{A,C},{A,B},{A,D},{B,E},{D,F},{F,G}",
      "D": "{A,C},{A,D},{A,B},{B,E},{D,F},{F,G}"
    },
    "options_vn": {
      "A": "{A,C},{A,B},{B,E},{A,D},{D,F},{F,G}",
      "B": "{A,C},{D,F},{B,E},{A,D},{A,B},{F,G}",
      "C": "{A,C},{A,B},{A,D},{B,E},{D,F},{F,G}",
      "D": "{A,C},{A,D},{A,B},{B,E},{D,F},{F,G}"
    },
    "correct": "A",
    "note": "Theo thuật toán Prim bắt đầu từ cạnh $\\{A, C\\}$ ($T = \\{A, C\\}$):\n1. Cạnh đầu tiên: $\\{A, C\\}$ (trọng số $1$).\n2. Các cạnh nối ra ngoài có trọng số nhỏ nhất là $2$: $\\{A, B\\}, \\{A, D\\}, \\{B, C\\}, \\{C, D\\}$. Theo thứ tự bảng chữ cái, chọn $\\{A, B\\}$ $\\to T = \\{A, B, C\\}$.\n3. Cạnh nối ra ngoài nhẹ nhất là $\\{B, E\\}$ (trọng số $1$) $\\to T = \\{A, B, C, E\\}$.\n4. Cạnh nối ra ngoài nhẹ nhất có trọng số $2$: $\\{A, D\\}$ và $\\{C, D\\}$. Theo thứ tự bảng chữ cái, chọn $\\{A, D\\}$ $\\to T = \\{A, B, C, D, E\\}$.\n5. Cạnh nối ra ngoài nhẹ nhất là $\\{D, F\\}$ (trọng số $1$) $\\to T = \\{A, B, C, D, E, F\\}$.\n6. Cạnh cuối cùng nối tới $G$ nhẹ nhất là $\\{F, G\\}$ (trọng số $2$).\nThứ tự các cạnh được chọn là: {A,C},{A,B},{B,E},{A,D},{D,F},{F,G}. Chọn A.",
    "image": "assets/mad101_pt3/MAD101_PT3_102.png"
  },
  {
    "id": "MAD101_PT3_103",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Minimum Spanning Trees / Prim's Algorithm",
    "question": "Using Prim's algorithm to find a minimal spanning tree. What is the list of edges chosen?",
    "question_vn": "Sử dụng thuật toán Prim (Prim's algorithm) để tìm cây khung nhỏ nhất (minimal spanning tree). Danh sách các cạnh được chọn theo thứ tự là gì?",
    "options": {
      "A": "CE, BC, AB, EZ, DZ",
      "B": "AB, BC, CE, BD, DZ",
      "C": "CE, BC, AB, BD, DZ",
      "D": "CE, BC, AB, DZ, EZ",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "CE, BC, AB, EZ, DZ",
      "B": "AB, BC, CE, BD, DZ",
      "C": "CE, BC, AB, BD, DZ",
      "D": "CE, BC, AB, DZ, EZ",
      "E": "Các đáp án khác đều sai"
    },
    "correct": "A",
    "note": "Theo thuật toán Prim (bắt đầu từ cạnh có trọng số nhỏ nhất trong đồ thị):\n1. Cạnh nhỏ nhất duy nhất có trọng số $1$ là $CE$ ($T = \\{C, E\\}$).\n2. Các cạnh nối ra ngoài từ $\\{C, E\\}$: $BC(2), BE(3), EZ(3), DE(4), AC(6)$ $\\to$ chọn $BC$ ($T = \\{B, C, E\\}$).\n3. Các cạnh nối ra ngoài từ $\\{B, C, E\\}$: $AB(2), EZ(3), BD(4), DE(4), AC(6)$ $\\to$ chọn $AB$ ($T = \\{A, B, C, E\\}$).\n4. Các cạnh nối ra ngoài từ $\\{A, B, C, E\\}$: $EZ(3), BD(4), DE(4)$ $\\to$ chọn $EZ$ ($T = \\{A, B, C, E, Z\\}$).\n5. Cạnh nối tới $D$ nhỏ nhất là $DZ(2)$.\nDanh sách các cạnh được chọn theo thứ tự là: CE, BC, AB, EZ, DZ (tổng trọng số $1 + 2 + 2 + 3 + 2 = 10$). Chọn A.",
    "image": "assets/mad101_pt3/MAD101_PT3_103.png"
  },
  {
    "id": "MAD101_PT3_104",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Minimum Spanning Trees / Total Weight",
    "question": "What is the total weight of the minimum spanning tree produced by the graph below?",
    "question_vn": "Tổng trọng số của cây khung nhỏ nhất (minimum spanning tree) tạo từ đồ thị dưới đây là bao nhiêu?",
    "options": {
      "A": "20",
      "B": "None of the other choices is correct",
      "C": "23",
      "D": "18",
      "E": "17"
    },
    "options_vn": {
      "A": "20",
      "B": "Các đáp án khác đều sai",
      "C": "23",
      "D": "18",
      "E": "17"
    },
    "correct": "A",
    "note": "Đồ thị gồm $10$ đỉnh ($a$ đến $j$), nên cây khung nhỏ nhất có $9$ cạnh.\nÁp dụng thuật toán Kruskal (chọn các cạnh theo trọng số tăng dần mà không tạo chu trình):\n- Trọng số $1$: $bf(1), cd(1)$ ($2$ cạnh).\n- Trọng số $2$: $ab(2), cg(2), fj(2)$ ($3$ cạnh).\n- Trọng số $3$: $ae(3), bc(3)$ (hoặc $fg(3)$), $gh(3), ij(3)$ ($4$ cạnh, đều không tạo chu trình).\nĐã đủ $9$ cạnh nối thông cả $10$ đỉnh.\nTổng trọng số $= 1 + 1 + 2 + 2 + 2 + 3 + 3 + 3 + 3 = 20$. Chọn A.",
    "image": "assets/mad101_pt3/MAD101_PT3_104.png"
  },
  {
    "id": "MAD101_PT3_105",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Minimum Spanning Tree (Kruskal)",
    "question": "If using Kruskal's algorithm to find a minimum spanning tree $T$ from the weighted graph below, which edge is added to $T$ in the last step?",
    "question_vn": "Khi áp dụng thuật toán Kruskal để tìm cây khung nhỏ nhất (minimum spanning tree) $T$ cho đồ thị có trọng số bên dưới, cạnh nào được thêm vào $T$ ở bước cuối cùng?",
    "options": {
      "A": "AD",
      "B": "EF",
      "C": "EC",
      "D": "BD",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "AD",
      "B": "EF",
      "C": "EC",
      "D": "BD",
      "E": "Không có phương án nào khác đúng"
    },
    "correct": "B",
    "note": "Sắp xếp các cạnh theo trọng số tăng dần: $AB(1), BE(1), DE(1), CF(2), AD(3), EF(4), BD(5), CE(5), BC(6)$.\n- Bước 1–3: Chọn $AB(1), BE(1), DE(1)$ (không tạo chu trình).\n- Bước 4: Chọn $CF(2)$.\n- Cạnh $AD(3)$ bị loại vì tạo chu trình $A-B-E-D-A$.\n- Bước 5 (cuối cùng): Chọn $EF(4)$ để nối 2 thành phần ${A,B,D,E}$ và ${C,F}$, đủ $6 - 1 = 5$ cạnh.\nVậy cạnh cuối cùng được thêm là $EF$ (chọn B).",
    "image": "assets/mad101_pt3/MAD101_PT3_105.png"
  },
  {
    "id": "MAD101_PT3_106",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Minimum Spanning Tree",
    "question": "Find the total weight of a minimum spanning tree in the given undirected weighted graph.",
    "question_vn": "Tìm tổng trọng số của một cây khung nhỏ nhất (minimum spanning tree) trong đồ thị vô hướng có trọng số đã cho.",
    "options": {
      "A": "28",
      "B": "30",
      "C": "27",
      "D": "29",
      "E": "31"
    },
    "options_vn": {
      "A": "28",
      "B": "30",
      "C": "27",
      "D": "29",
      "E": "31"
    },
    "correct": "A",
    "note": "Đồ thị có $8$ đỉnh ($a, b, c, d, e, f, g, h$) nên cây khung nhỏ nhất gồm $7$ cạnh. Dùng thuật toán Kruskal chọn theo trọng số tăng dần:\n1. $ce(1)$\n2. $ad(2)$\n3. $ch(3)$\n4. $hf(4)$\n5. $dc(5)$\n6. $ab(6)$\n7. $gf(7)$\nTổng trọng số: $1 + 2 + 3 + 4 + 5 + 6 + 7 = 28$ (chọn A).",
    "image": "assets/mad101_pt3/MAD101_PT3_106.png"
  },
  {
    "id": "MAD101_PT3_107",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Minimum Spanning Tree",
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
      "E": "Không có phương án nào khác đúng"
    },
    "correct": "D",
    "note": "Đồ thị có $6$ đỉnh ($A, B, C, D, E, Z$) nên cây khung nhỏ nhất cần $5$ cạnh.\nCác cạnh trọng số nhỏ nhất được chọn theo Kruskal:\n1. $AB(2)$\n2. $BC(2)$\n3. $DZ(2)$\n4. $BD(3)$\n5. $BE(3)$ (hoặc $EZ(3)$)\nTổng trọng số: $2 + 2 + 2 + 3 + 3 = 12$ (chọn D).",
    "image": "assets/mad101_pt3/MAD101_PT3_107.png"
  },
  {
    "id": "MAD101_PT3_108",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Minimum Spanning Tree",
    "question": "What is the weight of a minimum spanning tree of the given graph?",
    "question_vn": "Trọng số của cây khung nhỏ nhất (minimum spanning tree) của đồ thị đã cho là bao nhiêu?",
    "options": {
      "A": "15",
      "B": "16",
      "C": "17",
      "D": "14"
    },
    "options_vn": {
      "A": "15",
      "B": "16",
      "C": "17",
      "D": "14"
    },
    "correct": "A",
    "note": "Đồ thị có $9$ đỉnh ($A..I$) nên cây khung gồm $8$ cạnh:\n- Nhóm cạnh trọng số $1$: $AF(1), GI(1), BC(1)$.\n- Nhóm cạnh trọng số $2$: $AG(2), CH(2), HD(2)$ (bỏ $FI(2)$ vì tạo chu trình $A-F-I-G-A$).\n- Nhóm cạnh trọng số $3$: $BG(3)$ (nối hai cụm lại với nhau) và $IE(3)$ (nối đỉnh $E$, bỏ $GH(3)$ vì tạo chu trình).\nTổng trọng số: $1 + 1 + 1 + 2 + 2 + 2 + 3 + 3 = 15$ (chọn A).",
    "image": "assets/mad101_pt3/MAD101_PT3_108.png"
  },
  {
    "id": "MAD101_PT3_109",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Minimum Spanning Tree (Prim)",
    "question": "Using Prim's algorithm to find a minimum spanning tree on the given graph, what are the seventh and eighth edges added? Edges are written with endpoints in alphabetical order (e.g., `ad`), and ties at each stage are broken in reverse dictionary order (e.g., `de` before `bc` and `az`).",
    "question_vn": "Áp dụng thuật toán Prim để tìm cây khung nhỏ nhất trên đồ thị đã cho, cạnh thứ bảy và cạnh thứ tám được thêm vào là những cạnh nào? Quy ước viết tên cạnh theo thứ tự bảng chữ cái (ví dụ `ad`), và nếu cùng trọng số thì chọn theo thứ tự từ điển ngược (ví dụ chọn `de` trước `bc` và `az`).",
    "options": {
      "A": "bd, ad",
      "B": "ad, hi",
      "C": "ad, cf",
      "D": "bd, cf",
      "E": "gh, ab",
      "F": "gh, be"
    },
    "options_vn": {
      "A": "bd, ad",
      "B": "ad, hi",
      "C": "ad, cf",
      "D": "bd, cf",
      "E": "gh, ab",
      "F": "gh, be"
    },
    "correct": "A",
    "note": "Áp dụng thuật toán Prim (bắt đầu từ cạnh nhỏ nhất `ef(1)` và phá vỡ hòa theo thứ tự từ điển ngược):\n1. `ef` (1) -> tập đỉnh ${e, f}$\n2. Giữa `eh(3)` và `cf(3)` cùng trọng số $3$, chọn `eh` vì `eh` đứng sau `cf` trong từ điển.\n3. `hi` (2)\n4. `cf` (3)\n5. Giữa `gh(4)` và `bc(4)`, chọn `gh` (trọng số $4$, đứng sau `bc`).\n6. `bc` (4)\n7. `bd` (3)\n8. `ad` (2)\nVậy cạnh thứ 7 và thứ 8 là `bd, ad` (chọn A).",
    "image": "assets/mad101_pt3/MAD101_PT3_109.png"
  },
  {
    "id": "MAD101_PT3_110",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Minimum Spanning Tree (Kruskal)",
    "question": "Consider the given weighted graph. Which one of the following is NOT a valid sequence of edges added to the minimum spanning tree using Kruskal's algorithm?",
    "question_vn": "Xét đồ thị có trọng số đã cho. Phương án nào sau đây KHÔNG phải là dãy cạnh hợp lệ được thêm vào cây khung nhỏ nhất bằng thuật toán Kruskal?",
    "options": {
      "A": "(C,E),(C,G),(A,B),(A,D),(F,E),(D,G)",
      "B": "(A,B),(A,D),(G,C),(C,E),(D,G),(C,F)",
      "C": "(C,G),(A,D),(A,B),(C,E),(B,G),(C,F)",
      "D": "(A,B),(A,D),(G,C),(C,E),(D,E),(C,F)"
    },
    "options_vn": {
      "A": "(C,E),(C,G),(A,B),(A,D),(F,E),(D,G)",
      "B": "(A,B),(A,D),(G,C),(C,E),(D,G),(C,F)",
      "C": "(C,G),(A,D),(A,B),(C,E),(B,G),(C,F)",
      "D": "(A,B),(A,D),(G,C),(C,E),(D,E),(C,F)"
    },
    "correct": "D",
    "note": "Đồ thị có $4$ cạnh trọng số $1$ là $(A,B), (A,D), (C,G), (C,E)$ và chúng không tạo chu trình nên Kruskal bắt buộc chọn cả $4$ cạnh này trước. Hai cạnh cuối phải có trọng số $2$ (như $(D,G), (B,G), (C,F), (E,F)$), cho tổng trọng số MST bằng $8$.\nỞ phương án D, cạnh thứ 5 lại là $(D,E)$ có trọng số $3$ trong khi $(C,F)$ có trọng số $2$ chưa được xét tới, làm tổng trọng số tăng lên $9$ và vi phạm thứ tự tăng dần của Kruskal (chọn D).",
    "image": "assets/mad101_pt3/MAD101_PT3_110.png"
  },
  {
    "id": "MAD101_PT3_111",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Minimum Spanning Tree (Prim)",
    "question": "Using Prim's algorithm to find a minimal spanning tree of the given graph, what is the list of edges chosen?",
    "question_vn": "Sử dụng thuật toán Prim để tìm cây khung nhỏ nhất của đồ thị đã cho, danh sách các cạnh được chọn theo thứ tự là gì?",
    "options": {
      "A": "CE, BC, AB, BD, DZ",
      "B": "AB, BC, CE, BD, DZ",
      "C": "CE, AB, BC, DZ, BD",
      "D": "CE, AB, BC, BD, DZ",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "CE, BC, AB, BD, DZ",
      "B": "AB, BC, CE, BD, DZ",
      "C": "CE, AB, BC, DZ, BD",
      "D": "CE, AB, BC, BD, DZ",
      "E": "Không có phương án nào khác đúng"
    },
    "correct": "A",
    "note": "Theo thuật toán Prim chuẩn (bắt đầu từ cạnh có trọng số nhỏ nhất $CE = 1$):\n1. Chọn $CE(1)$ -> tập đỉnh ${C, E}$.\n2. Cạnh nhỏ nhất kề với ${C, E}$ là $BC(2)$ -> tập đỉnh ${B, C, E}$.\n3. Cạnh nhỏ nhất kề tiếp theo là $AB(2)$ -> ${A, B, C, E}$.\n4. Từ ${A, B, C, E}$, chọn $BD(3)$ -> ${A, B, C, D, E}$.\n5. Cuối cùng chọn $DZ(2)$ -> đủ $6$ đỉnh.\nLưu ý phương án D là thứ tự của thuật toán Kruskal chứ không phải Prim (vì ở bước 2 cạnh $AB$ không kề với ${C, E}$). Vậy đáp án là A.",
    "image": "assets/mad101_pt3/MAD101_PT3_111.png"
  },
  {
    "id": "MAD101_PT3_112",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Bipartite Graphs",
    "question": "Which graph is bipartite?",
    "question_vn": "Đồ thị nào dưới đây là đồ thị hai phía (bipartite graph)?",
    "options": {
      "A": "Graph 2",
      "B": "None of the other choices is correct",
      "C": "Graph 1",
      "D": "Graph 3"
    },
    "options_vn": {
      "A": "Đồ thị 2 (Graph 2)",
      "B": "Không có phương án nào khác đúng",
      "C": "Đồ thị 1 (Graph 1)",
      "D": "Đồ thị 3 (Graph 3)"
    },
    "correct": "C",
    "note": "Một đồ thị là đồ thị hai phía khi và chỉ khi nó không chứa chu trình độ dài lẻ.\n- Graph 1 là $C_6$ (chu trình chẵn $6$ đỉnh) nên là đồ thị hai phía.\n- Graph 2 là hình vuông có đường chéo tạo thành 2 chu trình tam giác (độ dài $3$ - lẻ).\n- Graph 3 cũng chứa chu trình tam giác độ dài $3$.\nVậy chỉ Graph 1 là đồ thị hai phía (chọn C).",
    "image": "assets/mad101_pt3/MAD101_PT3_112.png"
  },
  {
    "id": "MAD101_PT3_113",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Bipartite Graphs",
    "question": "A complete bipartite graph with $15$ edges has how many vertices?",
    "question_vn": "Một đồ thị hai phía đầy đủ (complete bipartite graph) có $15$ cạnh thì có bao nhiêu đỉnh?",
    "options": {
      "A": "7 vertices",
      "B": "8 vertices",
      "C": "9 vertices",
      "D": "10 vertices",
      "E": "None of the other choices"
    },
    "options_vn": {
      "A": "7 đỉnh",
      "B": "8 đỉnh",
      "C": "9 đỉnh",
      "D": "10 đỉnh",
      "E": "Không có lựa chọn nào khác"
    },
    "correct": "B",
    "note": "Đồ thị hai phía đầy đủ $K_{m,n}$ có số đỉnh là $m + n$ và số cạnh là $m \\cdot n$.\nVới $m \\cdot n = 15$, các cặp số nguyên dương $(m, n)$ là $(1, 15)$ (cho $16$ đỉnh) và $(3, 5)$ (cho $3 + 5 = 8$ đỉnh).\nĐối chiếu các phương án, ta chọn $8$ vertices (ứng với $K_{3,5}$, đáp án B)."
  },
  {
    "id": "MAD101_PT3_114",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Handshaking Lemma",
    "question": "Let $G$ be a graph with $12$ vertices such that $2$ of the vertices are of degree $3$ and the remaining vertices are of degree $4$. How many edges does $G$ have?",
    "question_vn": "Cho đồ thị $G$ có $12$ đỉnh sao cho $2$ đỉnh có bậc bằng $3$ và các đỉnh còn lại có bậc bằng $4$. Hỏi $G$ có bao nhiêu cạnh?",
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
      "E": "Không có lựa chọn nào khác"
    },
    "correct": "D",
    "note": "Số đỉnh bậc $4$ là $12 - 2 = 10$ đỉnh.\nÁp dụng Bổ đề bắt tay (Handshaking Lemma):\n$2|E| = \\sum \\deg(v) = 2 \\cdot 3 + 10 \\cdot 4 = 6 + 40 = 46 \\Rightarrow |E| = \\frac{46}{2} = 23$ cạnh (chọn D)."
  },
  {
    "id": "MAD101_PT3_115",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Connectivity",
    "question": "How many connected components are in the given graph?",
    "question_vn": "Có bao nhiêu thành phần liên thông (connected components) trong đồ thị đã cho?",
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
      "F": "Không có phương án nào khác đúng"
    },
    "correct": "D",
    "note": "Quan sát kỹ các nút (đỉnh tròn) trong hình (lưu ý giao điểm cắt nhau của hai đường thẳng không có dấu chấm tròn không phải là đỉnh):\n- Thành phần 1: Hình vuông lớn bên ngoài được nối với hình vuông nhỏ bên trong qua cạnh ở góc trên bên phải (gồm $8$ đỉnh).\n- Thành phần 2: Hình thoi nghiêng gồm $4$ đỉnh nối với đỉnh đơn ở chính giữa (gồm $5$ đỉnh).\nHai thành phần này không có cạnh nối với nhau nên đồ thị có $2$ thành phần liên thông (chọn D).",
    "image": "assets/mad101_pt3/MAD101_PT3_115.png"
  },
  {
    "id": "MAD101_PT3_116",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Paths & Adjacency Matrix",
    "question": "How many paths of length $3$ between two different vertices in the graph $K_4$?",
    "question_vn": "Có bao nhiêu đường đi (walk/path theo quy ước ma trận kề) độ dài $3$ giữa hai đỉnh khác nhau trong đồ thị đầy đủ $K_4$?",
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
      "E": "Không có phương án nào khác đúng"
    },
    "correct": "D",
    "note": "Theo quy ước giáo trình Rosen (số đường đi độ dài $r$ bằng phần tử của lũy thừa ma trận kề $\\mathbf{A}^r$), trong $K_4$ mỗi cặp đỉnh phân biệt có thể đi theo dạng:\n- $u \\to x \\to y \\to v$ với $x, y$ là $2$ đỉnh còn lại ($2$ cách).\n- $u \\to v \\to u \\to v$ ($1$ cách).\n- $u \\to x \\to u \\to v$ với $x \\in \\{c_1, c_2\\}$ ($2$ cách).\n- $u \\to v \\to x \\to v$ với $x \\in \\{c_1, c_2\\}$ ($2$ cách).\nTổng cộng: $2 + 1 + 2 + 2 = 7$ đường đi (phần tử ngoài đường chéo của $\\mathbf{A}^3$ đều bằng $7$, chọn D)."
  },
  {
    "id": "MAD101_PT3_117",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Shortest Path (Dijkstra)",
    "question": "Find the length of the shortest path from $A$ to $F$ in the given graph.",
    "question_vn": "Tìm độ dài đường đi ngắn nhất từ $A$ đến $F$ trong đồ thị đã cho.",
    "options": {
      "A": "6",
      "B": "7",
      "C": "8",
      "D": "9",
      "E": "5"
    },
    "options_vn": {
      "A": "6",
      "B": "7",
      "C": "8",
      "D": "9",
      "E": "5"
    },
    "correct": "A",
    "note": "Áp dụng Dijkstra từ $A$:\n- Từ $A$: $E = 1$, $B = 2$.\n- Xét $E(1)$: $B$ giữ $2$, $C = 1 + 3 = 4$, $D = 1 + 5 = 6$.\n- Xét $B(2)$: $C$ giữ $\\min(4, 2 + 3) = 4$.\n- Xét $C(4)$: $F = 4 + 2 = 6$, $D$ giữ $6$.\n- Đường đi $A \\to E \\to D \\to F$ có độ dài $1 + 5 + 1 = 7$.\nVậy đường đi ngắn nhất là $A \\to E \\to C \\to F$ với tổng độ dài $1 + 3 + 2 = 6$ (chọn A).",
    "image": "assets/mad101_pt3/MAD101_PT3_117.png"
  },
  {
    "id": "MAD101_PT3_118",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Shortest Path (Dijkstra)",
    "question": "Find the length of the shortest path from $a$ to $z$ in the given graph.",
    "question_vn": "Tìm độ dài đường đi ngắn nhất từ $a$ đến $z$ trong đồ thị đã cho.",
    "options": {
      "A": "None of the other choices is correct",
      "B": "9",
      "C": "8",
      "D": "13",
      "E": "11"
    },
    "options_vn": {
      "A": "Không có phương án nào khác đúng",
      "B": "9",
      "C": "8",
      "D": "13",
      "E": "11"
    },
    "correct": "D",
    "note": "Áp dụng thuật toán Dijkstra từ $a$:\n- $d(a) = 0 \\Rightarrow b = 3, c = 7$.\n- Chọn $b(3)$: cập nhật $c = \\min(7, 3 + 2) = 5$, $d = 3 + 6 = 9$.\n- Chọn $c(5)$: cập nhật $d = \\min(9, 5 + 1) = 6$, $e = 5 + 6 = 11$.\n- Chọn $d(6)$: cập nhật $e = \\min(11, 6 + 2) = 8$, $z = 6 + 8 = 14$.\n- Chọn $e(8)$: cập nhật $z = \\min(14, 8 + 5) = 13$.\nVậy đường đi ngắn nhất là $a \\to b \\to c \\to d \\to e \\to z$ với độ dài $13$ (chọn D).",
    "image": "assets/mad101_pt3/MAD101_PT3_118.png"
  },
  {
    "id": "MAD101_PT3_119",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Shortest Path (Dijkstra)",
    "question": "How many shortest paths are there from $B$ to $G$ in the given graph?",
    "question_vn": "Có bao nhiêu đường đi ngắn nhất từ $B$ đến $G$ trong đồ thị đã cho?",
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
    "correct": "B",
    "note": "Xét các đường đi từ $B$ đến $G$:\n- $B \\to E \\to F \\to G$: $5 + 3 + 7 = 15$.\n- $B \\to D \\to G$: $7 + 8 = 15$.\n- $B \\to E \\to D \\to G$: $5 + 4 + 8 = 17$.\n- $B \\to C \\to F \\to G$: $6 + 5 + 7 = 18$.\n- $B \\to E \\to F \\to D \\to G$: $5 + 3 + 6 + 8 = 22$.\nCác đường khác đều lớn hơn $15$. Vậy độ dài ngắn nhất là $15$ và có đúng $2$ đường đi đạt độ dài này (chọn B).",
    "image": "assets/mad101_pt3/MAD101_PT3_119.png"
  },
  {
    "id": "MAD101_PT3_120",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Trees / m-ary Trees",
    "question": "Find the maximum number of internal vertices of a full 3-ary tree of height 3.",
    "question_vn": "Tìm số lượng đỉnh trong (internal vertices) tối đa của một cây tam phân đầy đủ (full 3-ary tree) có chiều cao $3$.",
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
    "note": "Trong cây $m$-phân đầy đủ (full $m$-ary tree) có chiều cao $h$, số đỉnh trong tối đa đạt được khi cây hoàn chỉnh (mọi lá đều ở mức $h$, tức các mức $0, 1, \\dots, h-1$ đều được lấp đầy bởi các đỉnh trong).\nVới $m = 3$ và $h = 3$, số đỉnh trong tối đa là:\n$$1 + 3^1 + 3^2 = 1 + 3 + 9 = 13.$$\nVậy đáp án đúng là A."
  },
  {
    "id": "MAD101_PT3_121",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Trees / Tree Recognition",
    "question": "Which graphs are trees?",
    "question_vn": "Những đồ thị nào sau đây là cây (tree)?",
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
    "note": "Một đồ thị vô hướng là cây khi và chỉ khi nó liên thông và không chứa chu trình (và là đơn đồ thị):\n- (i): Có $7$ đỉnh, $6$ cạnh, liên thông và không có chu trình $\\Rightarrow$ là cây.\n- (ii): Có cạnh song song (đa cạnh tạo thành chu trình độ dài $2$) ở cặp đỉnh trên cùng $\\Rightarrow$ không phải là cây.\n- (iii): Bị mất liên thông (gồm $2$ thành phần liên thông, có một cạnh rời gồm $2$ đỉnh ở góc dưới bên phải) $\\Rightarrow$ không phải là cây.\nVậy chỉ có (i) là cây. Đáp án đúng là A.",
    "image": "assets/mad101_pt3/MAD101_PT3_121.png"
  },
  {
    "id": "MAD101_PT3_122",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Trees / Rooted Tree Terminology",
    "question": "How many ancestors of the vertex $d$?",
    "question_vn": "Đỉnh $d$ có bao nhiêu tổ tiên (ancestors)?",
    "options": {
      "A": "1",
      "B": "0",
      "C": "2",
      "D": "3",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "1",
      "B": "0",
      "C": "2",
      "D": "3",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "A",
    "note": "Trong cây có gốc (rooted tree) với gốc là $a$, tổ tiên (ancestors) của một đỉnh $v$ khác gốc là các đỉnh nằm trên đường đi từ gốc $a$ đến $v$ (không tính chính $v$).\nQuan sát hình vẽ, đỉnh $d$ là con trực tiếp của gốc $a$, do đó tập tổ tiên của $d$ chỉ gồm duy nhất đỉnh $\\{a\\}$.\nVậy đỉnh $d$ có $1$ tổ tiên. Đáp án đúng là A.",
    "image": "assets/mad101_pt3/MAD101_PT3_122.png"
  },
  {
    "id": "MAD101_PT3_123",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Trees / Balanced m-ary Trees",
    "question": "Find the least number of leaves in a balanced full 4-ary tree of height 3.",
    "question_vn": "Tìm số lượng lá (leaves) ít nhất trong một cây $4$-phân đầy đủ cân bằng (balanced full 4-ary tree) có chiều cao $3$.",
    "options": {
      "A": "19",
      "B": "20",
      "C": "15",
      "D": "17",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "19",
      "B": "20",
      "C": "15",
      "D": "17",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "A",
    "note": "Một cây $m$-phân có chiều cao $h$ được gọi là cân bằng (balanced) nếu mọi lá đều nằm ở mức $h$ hoặc $h - 1$. Với $m = 4$ và $h = 3$, mọi lá chỉ có thể nằm ở mức $2$ hoặc mức $3$:\n- Toàn bộ các đỉnh ở mức $0$ ($1$ đỉnh) và mức $1$ ($4$ đỉnh) bắt buộc phải là đỉnh trong, tạo ra $4 \\times 4 = 16$ đỉnh ở mức $2$.\n- Vì cây có chiều cao $3$, phải có ít nhất $1$ đỉnh ở mức $2$ là đỉnh trong (có $4$ con ở mức $3$). Để số lá nhỏ nhất, ta chỉ chọn đúng $1$ đỉnh ở mức $2$ làm đỉnh trong; $15$ đỉnh còn lại ở mức $2$ đều là lá.\n- Khi đó, tổng số lá ít nhất là $15 + 4 = 19$ (hoặc theo công thức $l = (m - 1)i + 1 = 3 \\cdot (1 + 4 + 1) + 1 = 19$).\nVậy đáp án đúng là A."
  },
  {
    "id": "MAD101_PT3_124",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Trees / Prefix Codes",
    "question": "Given a prefix code represented by the binary tree. Decode the message `010111011`.",
    "question_vn": "Cho một mã tiền tố (prefix code) được biểu diễn bởi cây nhị phân. Hãy giải mã thông điệp `010111011`.",
    "options": {
      "A": "sure",
      "B": "fun",
      "C": "sun",
      "D": "fur",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "sure",
      "B": "fun",
      "C": "sun",
      "D": "fur",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "B",
    "note": "Từ cây nhị phân biểu diễn mã tiền tố, ta xác định mã của các ký tự:\n- `e`: `00`, `f`: `010`, `n`: `011`, `r`: `10`, `s`: `110`, `u`: `111`.\nGiải mã chuỗi `010111011` từ trái sang phải:\n- `010` $\\rightarrow$ `f`\n- `111` $\\rightarrow$ `u`\n- `011` $\\rightarrow$ `n`\nKết quả giải mã là `fun`. Đáp án đúng là B.",
    "image": "assets/mad101_pt3/MAD101_PT3_124.png"
  },
  {
    "id": "MAD101_PT3_125",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Trees / Prefix Codes",
    "question": "To encode a message consisting of only the letters $\\{a, b, i, n, s, t\\}$, we want to use the following prefix coding scheme\n$a$: `10`, $b$: `01`, $i$: `001`, $n$: `110`, $s$: `1111`, $t$: (to be determined)\nWhich of the following bit string could be used to encode the letter $t$?",
    "question_vn": "Để mã hóa một thông điệp chỉ gồm các chữ cái $\\{a, b, i, n, s, t\\}$, ta muốn dùng lược đồ mã hóa tiền tố (prefix coding scheme) sau:\n$a$: `10`, $b$: `01`, $i$: `001`, $n$: `110`, $s$: `1111`, $t$: (cần xác định)\nChuỗi bit nào sau đây có thể được dùng để mã hóa chữ cái $t$?",
    "options": {
      "A": "0001",
      "B": "111",
      "C": "100",
      "D": "None of the other choices is correct",
      "E": "1"
    },
    "options_vn": {
      "A": "0001",
      "B": "111",
      "C": "100",
      "D": "Không có lựa chọn nào khác đúng",
      "E": "1"
    },
    "correct": "A",
    "note": "Trong mã tiền tố (prefix code), không có từ mã nào được phép là tiền tố của một từ mã khác:\n- A (`0001`): Không bắt đầu bằng bất kỳ từ mã nào đã cho (`10`, `01`, `001`, `110`, `1111`) và cũng không là tiền tố của từ mã nào $\\Rightarrow$ Hợp lệ.\n- B (`111`): Là tiền tố của `s: 1111` $\\Rightarrow$ Loại.\n- C (`100`): Có tiền tố là `a: 10` $\\Rightarrow$ Loại.\n- E (`1`): Là tiền tố của `a: 10`, `n: 110`, `s: 1111` $\\Rightarrow$ Loại.\nVậy đáp án đúng là A."
  },
  {
    "id": "MAD101_PT3_126",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Trees / Huffman Coding",
    "question": "Find the length of the bit string obtained by using Huffman coding to encode the message \"AILILI\".",
    "question_vn": "Tìm độ dài của chuỗi bit thu được khi sử dụng mã hóa Huffman (Huffman coding) để mã hóa thông điệp \"AILILI\".",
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
      "D": "Không có lựa chọn nào khác đúng",
      "E": "15"
    },
    "correct": "C",
    "note": "Thống kê tần suất xuất hiện của các ký tự trong thông điệp `\"AILILI\"`:\n- `A`: $1$, `L`: $2$, `I`: $3$.\nXây dựng cây Huffman:\n1. Gộp hai ký tự có tần suất nhỏ nhất là `A` ($1$) và `L` ($2$) thành nút có trọng số $3$.\n2. Gộp nút vừa tạo ($3$) với `I` ($3$) thành gốc có trọng số $6$.\nKhi đó, độ dài từ mã của các ký tự là: `I` có độ dài $1$ bit; `A` và `L` mỗi ký tự có độ dài $2$ bit.\nTổng độ dài chuỗi bit mã hóa `\"AILILI\"` là:\n$$3 \\cdot 1 + 1 \\cdot 2 + 2 \\cdot 2 = 3 + 2 + 4 = 9.$$\nVậy đáp án đúng là C."
  },
  {
    "id": "MAD101_PT3_127",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Trees / Prefix Codes",
    "question": "To encode a message in which there are 9 distinct characters $\\{a, b, c, d, e, f, g, h, i\\}$, we want to use a coding scheme where the 8 characters $a, b, c, d, e, f, g, h$ are encoded as\n$a$: `000`, $b$: `111`, $c$: `010`, $d$: `011`, $e$: `100`, $f$: `101`, $g$: `110`, $h$: `001`\nFor this coding scheme to be a prefix code, which of the following strings can be used for the character \"i\"?",
    "question_vn": "Để mã hóa một thông điệp có $9$ ký tự phân biệt $\\{a, b, c, d, e, f, g, h, i\\}$, ta muốn dùng lược đồ mã hóa trong đó $8$ ký tự $a, b, c, d, e, f, g, h$ được mã hóa là:\n$a$: `000`, $b$: `111`, $c$: `010`, $d$: `011`, $e$: `100`, $f$: `101`, $g$: `110`, $h$: `001`\nĐể lược đồ này là một mã tiền tố (prefix code), chuỗi nào sau đây có thể dùng cho ký tự \"i\"?",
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
    "note": "Tám từ mã của $a, b, c, d, e, f, g, h$ đã sử dụng hết toàn bộ $2^3 = 8$ chuỗi nhị phân có độ dài $3$ (`000` đến `111`). Do đó cây nhị phân đầy đủ độ sâu $3$ đã kín tất cả các lá và không còn chỗ trống nào cho ký tự thứ $9$:\n- B (`0110001`) có tiền tố là `d: 011` $\\Rightarrow$ Không hợp lệ.\n- C (`1100010`) có tiền tố là `g: 110` $\\Rightarrow$ Không hợp lệ.\n- D (`11100011`) có tiền tố là `b: 111` $\\Rightarrow$ Không hợp lệ.\nThực tế không tồn tại chuỗi nhị phân nào có thể thêm vào mà vẫn giữ được tính chất mã tiền tố. Vậy đáp án đúng là A."
  },
  {
    "id": "MAD101_PT3_128",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Trees / Expression Trees & Polish Notation",
    "question": "Find the prefix notation of the expression\n$(x + x \\ast y) + (x / y)$",
    "question_vn": "Tìm ký pháp tiền tố (prefix notation) của biểu thức\n$(x + x \\ast y) + (x / y)$",
    "options": {
      "A": "$+ + x \\ast x y / x y$",
      "B": "$+ x / + \\ast x y x y$",
      "C": "$x x y \\ast x + y / +$",
      "D": "None of the other choices is correct",
      "E": "$x x y \\ast + x y / +$"
    },
    "options_vn": {
      "A": "$+ + x \\ast x y / x y$",
      "B": "$+ x / + \\ast x y x y$",
      "C": "$x x y \\ast x + y / +$",
      "D": "Không có lựa chọn nào khác đúng",
      "E": "$x x y \\ast + x y / +$"
    },
    "correct": "A",
    "note": "Ký pháp tiền tố (ký pháp Ba Lan, tương ứng duyệt tiền thứ tự trên cây biểu thức: Toán tử - Trái - Phải) của biểu thức $(x + x \\ast y) + (x / y)$ được biến đổi từng bước như sau:\n- Nhánh trái $x + (x \\ast y) \\rightarrow + x (\\ast x y) \\rightarrow + x \\ast x y$\n- Nhánh phải $x / y \\rightarrow / x y$\n- Kết hợp với phép $+$ ở ngoài cùng: $+ (+ x \\ast x y) (/ x y) = + + x \\ast x y / x y$.\n(Lưu ý: lựa chọn E là ký pháp hậu tố). Vậy đáp án đúng là A."
  },
  {
    "id": "MAD101_PT3_129",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Trees / Tree Traversal",
    "question": "Find the inorder traversal of the tree",
    "question_vn": "Tìm thứ tự duyệt trung thứ tự (inorder traversal) của cây",
    "options": {
      "A": "e - h - c - n - s - y - t - m - a",
      "B": "e - c - h - a - n - m - s - t - y",
      "C": "e - c - h - n - m - s - t - y - a",
      "D": "a - c - e - h - m - n - t - s - y",
      "E": "None of the other choices is correct"
    },
    "options_vn": {
      "A": "e - h - c - n - s - y - t - m - a",
      "B": "e - c - h - a - n - m - s - t - y",
      "C": "e - c - h - n - m - s - t - y - a",
      "D": "a - c - e - h - m - n - t - s - y",
      "E": "Không có lựa chọn nào khác đúng"
    },
    "correct": "B",
    "note": "Duyệt trung thứ tự (inorder traversal) thực hiện theo quy tắc Trái $\\rightarrow$ Gốc $\\rightarrow$ Phải:\n- Cây con trái của $a$ (gốc $c$): `e - c - h`\n- Gốc $a$: `a`\n- Cây con phải của $a$ (gốc $m$): cây con trái là `n`, gốc `m`, cây con phải (gốc $t$) là `s - t - y` $\\Rightarrow$ `n - m - s - t - y`\nGhép lại ta được thứ tự duyệt trung thứ tự là `e - c - h - a - n - m - s - t - y`.\nVậy đáp án đúng là B.",
    "image": "assets/mad101_pt3/MAD101_PT3_129.png"
  },
  {
    "id": "MAD101_PT3_130",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Spanning Trees / Breadth-First Search",
    "question": "What is the height of spanning tree obtained from $W_{100}$ by the Breadth-first search, starting at the vertex of degree 100?",
    "question_vn": "Chiều cao của cây khung (spanning tree) thu được từ đồ thị bánh xe $W_{100}$ bằng thuật toán tìm kiếm theo chiều rộng (Breadth-first search - BFS), bắt đầu tại đỉnh có bậc $100$, là bao nhiêu?",
    "options": {
      "A": "99",
      "B": "100",
      "C": "1",
      "D": "2",
      "E": "0",
      "F": "None of the choices is correct"
    },
    "options_vn": {
      "A": "99",
      "B": "100",
      "C": "1",
      "D": "2",
      "E": "0",
      "F": "Không có lựa chọn nào đúng"
    },
    "correct": "C",
    "note": "Đồ thị bánh xe $W_{100}$ gồm $1$ đỉnh tâm có bậc $100$ nối trực tiếp với tất cả $100$ đỉnh trên chu trình $C_{100}$.\nKhi chạy thuật toán BFS bắt đầu từ đỉnh tâm (bậc $100$):\n- Mức $0$: đỉnh tâm.\n- Mức $1$: ngay ở bước đầu tiên, cả $100$ đỉnh còn lại đều kề với đỉnh tâm nên đều được thăm ngay ở khoảng cách $1$.\nDo đó cây khung thu được có dạng hình sao $K_{1,100}$ với chiều cao bằng $1$.\nVậy đáp án đúng là C."
  },
  {
    "id": "MAD101_PT3_131",
    "course": "MAD101",
    "course_name": "Toán Rời Rạc (MAD101 - PT3)",
    "chapter": 2,
    "chapter_name": "Đề 02: MAD101 - PT3 - FA 2024 (117 câu)",
    "topic": "Spanning Trees / Properties",
    "question": "How many edges must be removed from a connected graph with 5 vertices and 8 edges to produce a spanning tree?",
    "question_vn": "Phải xóa bao nhiêu cạnh khỏi một đồ thị liên thông có $5$ đỉnh và $8$ cạnh để tạo thành một cây khung (spanning tree)?",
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
    "note": "Một cây khung của đồ thị liên thông có $n = 5$ đỉnh sẽ có đúng $n - 1 = 5 - 1 = 4$ cạnh.\nVì đồ thị ban đầu có $8$ cạnh, số cạnh cần xóa đi là:\n$$8 - 4 = 4.$$\nVậy đáp án đúng là B."
  }
];

if (typeof window !== 'undefined') {
  window.MAD101_PT3_QUESTIONS = MAD101_PT3_QUESTIONS;
}
