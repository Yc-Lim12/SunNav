// ---- DIRECTORY (Staff & Academic) ----
export const DEPT_TR = {
  "Sunway Diploma Studies (SDS)": { ms: "Pengajian Diploma Sunway (SDS)", zh: "双威大学文凭课程部 (SDS)" },
  "A Level": { ms: "A Level", zh: "A水准课程部" },
  "AUSMAT": { ms: "AUSMAT", zh: "澳洲大学预科课程部 (AUSMAT)" },
  "Canadian International Matriculation": { ms: "Matrikulasi Antarabangsa Kanada", zh: "加拿大国际预科课程部" },
  "Centre for English Language Studies (CELS)": { ms: "Pusat Pengajian Bahasa Inggeris (CELS)", zh: "英语语言研究中心 (CELS)" },
  "Faculty of Arts and Social Sciences (FASS)": { ms: "Fakulti Seni dan Sains Sosial (FASS)", zh: "文学与社会科学院 (FASS)" },
  "Faculty of Engineering and Technology (FET)": { ms: "Fakulti Kejuruteraan dan Teknologi (FET)", zh: "工程与科技学院 (FET)" },
  "Faculty of Medical and Life Sciences (FMLS)": { ms: "Fakulti Perubatan dan Sains Kehidupan (FMLS)", zh: "医学与生命科学院 (FMLS)" },
  "Jeffrey Cheah Institute on Sustainable Development (JSC)": { ms: "Institut Jeffrey Cheah Pembangunan Lestari (JSC)", zh: "杰弗里·郑可持续发展研究院 (JSC)" },
  "MOHE General Studies": { ms: "Pengajian Am KPT", zh: "高教部通识课程部" },
  "MUFY": { ms: "MUFY (Asasi Universiti Monash)", zh: "莫纳什大学预科课程部 (MUFY)" },
  "Sunway Business School (SBS)": { ms: "Sekolah Perniagaan Sunway (SBS)", zh: "双威商学院 (SBS)" },
  "Sunway Le Cordon Bleu": { ms: "Sunway Le Cordon Bleu", zh: "双威乐科德蓝厨艺学院" },
  "Student Life": { ms: "Kehidupan Pelajar", zh: "学生生活处" },
  "Library": { ms: "Perpustakaan", zh: "图书馆" },
  "International Office": { ms: "Pejabat Antarabangsa", zh: "国际事务处" },
  "Health & Safety": { ms: "Kesihatan & Keselamatan", zh: "健康与安全部" },
  "Sunway House": { ms: "Sunway House", zh: "双威宿舍 (Sunway House)" },
  "Directorate": { ms: "Pejabat Pengarah Eksekutif", zh: "董事处" },
  "Branding & Corporate Communications": { ms: "Penjenamaan & Komunikasi Korporat", zh: "品牌与企业传讯部" },
  "Facilities Services": { ms: "Perkhidmatan Kemudahan", zh: "设施服务部" },
  "Financial Services": { ms: "Perkhidmatan Kewangan", zh: "财务服务部" },
  "IT Services (ITs)": { ms: "Perkhidmatan IT", zh: "资讯科技服务部" },
};

export function trDept(name, lang) { const e = DEPT_TR[name]; return (e && e[lang]) || name; }

export const ROLE_TR = {
  "Lecturer": { ms: "Pensyarah", zh: "讲师" },
  "Senior Lecturer": { ms: "Pensyarah Kanan", zh: "高级讲师" },
  "Principal Lecturer": { ms: "Pensyarah Utama", zh: "首席讲师" },
  "Associate Principal Lecturer": { ms: "Pensyarah Utama Bersekutu", zh: "副首席讲师" },
  "Associate Professor": { ms: "Profesor Madya", zh: "副教授" },
  "Associate Professor and Head": { ms: "Profesor Madya dan Ketua", zh: "副教授兼主管" },
  "Professor": { ms: "Profesor", zh: "教授" },
  "Head": { ms: "Ketua", zh: "主管" },
  "Director": { ms: "Pengarah", zh: "总监" },
  "Deputy Director of Programme": { ms: "Timbalan Pengarah Program", zh: "课程副主任" },
  "Manager": { ms: "Pengurus", zh: "经理" },
  "Senior Manager": { ms: "Pengurus Kanan", zh: "高级经理" },
  "Assistant Manager": { ms: "Penolong Pengurus", zh: "助理经理" },
  "Assistant Head": { ms: "Penolong Ketua", zh: "副主管" },
  "Executive": { ms: "Eksekutif", zh: "执行员" },
  "Senior Executive": { ms: "Eksekutif Kanan", zh: "高级执行员" },
  "Officer": { ms: "Pegawai", zh: "主任" },
  "Senior Officer": { ms: "Pegawai Kanan", zh: "高级主任" },
  "Librarian": { ms: "Pustakawan", zh: "图书馆员" },
  "Chief Librarian": { ms: "Ketua Pustakawan", zh: "首席图书馆员" },
  "Counsellor": { ms: "Kaunselor", zh: "辅导员" },
  "Clinical Psychologist": { ms: "Ahli Psikologi Klinikal", zh: "临床心理学家" },
  "Senior Clinical Psychologist": { ms: "Ahli Psikologi Klinikal Kanan", zh: "高级临床心理学家" },
  "Clinical Coordinator": { ms: "Penyelaras Klinikal", zh: "临床协调员" },
  "Teaching Fellow and Acting Director": { ms: "Felo Pengajaran dan Pemangku Pengarah", zh: "教学研究员兼代理主任" },
  "Principal Teaching Fellow": { ms: "Felo Pengajaran Utama", zh: "首席教学研究员" },
  "Team Lead": { ms: "Ketua Pasukan", zh: "团队主管" },
  "Lead IT Engineer": { ms: "Jurutera IT Utama", zh: "首席IT工程师" },
  "Senior Software Engineer": { ms: "Jurutera Perisian Kanan", zh: "高级软件工程师" },
  "Manager of Graduate Studies": { ms: "Pengurus Pengajian Siswazah", zh: "研究生事务经理" },
  "Senior General Manager": { ms: "Pengurus Besar Kanan", zh: "高级总经理" },
  "Pastry Chef Instructor": { ms: "Pengajar Chef Pastri", zh: "西点主厨导师" },
};

export function trRole(role, lang) {
  if (lang === "en" || !role) return role;
  const dashIdx = role.search(/\s[\u2013-]\s/);
  const head = (dashIdx >= 0 ? role.slice(0, dashIdx) : role).trim();
  const tail = dashIdx >= 0 ? role.slice(dashIdx) : "";
  const tr = ROLE_TR[head];
  return tr ? (tr[lang] || head) + tail : role;
}

export const CAT_LABEL = { academic: "Academic Schools & Faculties", student: "Student & Campus Services", corporate: "Corporate & Operations" };

export const CAT_TR = {
  academic: { ms: "Sekolah & Fakulti Akademik", zh: "学术学院与系所" },
  student: { ms: "Perkhidmatan Pelajar & Kampus", zh: "学生与校园服务部门" },
  corporate: { ms: "Korporat & Operasi", zh: "企业与运营部门" },
};

export function trCat(key, lang) { return (CAT_TR[key] && CAT_TR[key][lang]) || CAT_LABEL[key]; }
