// ---- FACILITY DETAILS ----
export const FACILITY_DESC = {
  1: {
    en: "Sunway's Starbucks outlet — a popular spot to grab a coffee, light bites or meet friends between classes. Gets busy during peak hours.",
    ms: "Cawangan Starbucks Sunway — tempat popular untuk menikmati kopi, snek ringan atau bertemu rakan antara kelas. Sesak pada waktu sibuk.",
    zh: "双威校区的星巴克门店——课间喝咖啡、吃点心或与朋友见面的热门去处。高峰时段较为拥挤。",
  },
  2: {
    en: "A cosy cafe with a relaxed vibe, great for casual chats, group work over a meal, or a mid-day coffee break.",
    ms: "Kafe selesa dengan suasana santai, sesuai untuk berbual, kerja kumpulan sambil makan, atau rehat minum kopi tengah hari.",
    zh: "氛围轻松的咖啡馆，适合闲聊、边吃饭边小组讨论，或来一杯午间咖啡放松一下。",
  },
  3: {
    en: "The main student cafeteria offering a wide range of local and international meals at affordable prices. Expect long queues during lunch hours.",
    ms: "Kafeteria utama pelajar yang menawarkan pelbagai hidangan tempatan dan antarabangsa pada harga berpatutan. Jangkakan barisan panjang waktu makan tengah hari.",
    zh: "学生主餐厅，提供丰富的本地及国际美食，价格实惠。午餐时段排队人数较多。",
  },
  4: {
    en: "The campus bookstore and merchandise shop — pick up textbooks, stationery, and Sunway-branded souvenirs here.",
    ms: "Kedai buku dan barangan kampus — dapatkan buku teks, alat tulis, dan cenderahati berjenama Sunway di sini.",
    zh: "校园书店及商品店——在这里可以购买教科书、文具以及双威纪念品。",
  },
  5: {
    en: "The main university library spanning multiple floors, with study pods, group discussion rooms, and a huge collection of academic resources.",
    ms: "Perpustakaan utama universiti merangkumi beberapa tingkat, dengan pod belajar, bilik perbincangan kumpulan, dan koleksi sumber akademik yang besar.",
    zh: "学校主图书馆，共有多层楼，设有学习舱、小组讨论室，并拥有丰富的学术资源。",
  },
  6: {
    en: "A bookable group discussion room on Library Level 3, equipped with a screen and whiteboard — ideal for project meetings.",
    ms: "Bilik perbincangan kumpulan yang boleh ditempah di Perpustakaan Tingkat 3, dilengkapi skrin dan papan putih — sesuai untuk mesyuarat projek.",
    zh: "图书馆三楼可预订的小组讨论室，配备屏幕和白板，适合小组项目讨论。",
  },
  7: {
    en: "The campus health centre provides basic medical consultations, first aid, and health advice for students and staff.",
    ms: "Pusat kesihatan kampus menyediakan konsultasi perubatan asas, pertolongan cemas, dan nasihat kesihatan untuk pelajar dan staf.",
    zh: "校园健康中心为学生和职员提供基本医疗咨询、急救及健康建议。",
  },
  8: {
    en: "A confidential counselling service offering emotional support and guidance for students facing personal or academic challenges.",
    ms: "Perkhidmatan kaunseling sulit yang menawarkan sokongan emosi dan bimbingan untuk pelajar yang berhadapan dengan cabaran peribadi atau akademik.",
    zh: "保密的心理辅导服务，为面临个人或学业困扰的学生提供情感支持与指导。",
  },
  9: {
    en: "Handles student enrolment, academic records, timetabling and official documentation. Visit here for transcripts and admin matters.",
    ms: "Mengendalikan pendaftaran pelajar, rekod akademik, jadual waktu dan dokumentasi rasmi. Datang ke sini untuk transkrip dan urusan pentadbiran.",
    zh: "负责学生注册、学业记录、课程表及官方文件事务。成绩单及行政事宜可到此办理。",
  },
  10: {
    en: "Handles tuition fee payments, scholarships, and financial enquiries. Closed for the day — check operating hours before visiting.",
    ms: "Mengendalikan pembayaran yuran pengajian, biasiswa, dan pertanyaan kewangan. Tutup untuk hari ini — semak waktu operasi sebelum melawat.",
    zh: "负责学费缴付、奖学金及财务咨询事务。今日已关闭——请在前往前查看营业时间。",
  },
};

export function trFacilityDesc(id, lang) {
  const e = FACILITY_DESC[id];
  return (e && (e[lang] || e.en)) || "";
}
