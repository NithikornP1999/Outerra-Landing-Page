/* =========================================================================
   OUTERRA TRAVEL — SITE SETTINGS & BACKUP CONTENT

   Trips and departure dates normally come from your Google Sheet
   (see googleSheet below and google-sheet/README.md). The "trips" list in
   this file is only a backup, used until the sheet is connected or if the
   sheet can't be reached.
   ========================================================================= */

window.OUTERRA = {
  /* ---- Contact details ------------------------------------------------ */
  contact: {
    instagramHandle: "@outerra.travel",
    instagramUrl: "https://www.instagram.com/outerra.travel/",
    lineId: "",       // LINE OA ID, e.g. "@outerra" — leave "" until ready; LINE buttons stay hidden
    lineUrl: "",      // LINE add-friend link, e.g. "https://line.me/R/ti/p/@outerra"
    phone: "089-169-9384",
    email: "outerratravel@gmail.com",
    tatLicence: "11/13898"
  },

  /* ---- Google Sheet (trips & dates) -------------------------------------
     Paste the two "Publish to web → CSV" links from your Google Sheet here.
     While these are "", the site uses the backup trips further down.     */
  googleSheet: {
    tripsCsv: "",
    departuresCsv: ""
  },

  /* ---- Inquiry form -----------------------------------------------------
     Paste a form endpoint (e.g. Formspree "https://formspree.io/f/xxxx")
     to receive inquiries by email. While "", nothing is actually sent.    */
  formEndpoint: "",

  /* ---- Travel styles (icons in assets/icons) -------------------------- */
  styles: [
    { id: "hiking",     icon: "hiking_tourist.png",      en: "Hiking & trekking",  th: "เดินป่า & เทรกกิ้ง" },
    { id: "history",    icon: "history_enthusiast.png",  en: "History & culture",  th: "ประวัติศาสตร์ & วัฒนธรรม" },
    { id: "photo",      icon: "photo_enthusiast.png",    en: "Photography",        th: "สายถ่ายภาพ" },
    { id: "shopping",   icon: "shopping_enthusiast.png", en: "City & food",        th: "เมือง & อาหาร" },
    { id: "backpacker", icon: "backpacker_tourist.png",  en: "Adventure",          th: "สายผจญภัย" },
    { id: "comfort",    icon: "luggage_tourist.png",     en: "Easy & comfortable", th: "สบาย ๆ ไม่เหนื่อย" }
  ],

  /* ---- Trips --------------------------------------------------------------
     Open programs (Jordan, Saudi Arabia, Oman) follow the final PDFs.
     price        = price per person, min. 4 travellers
     priceRegular = regular price, shown crossed out
     priceGroup8  = price per person for 8+ travellers
     pdf          = Google Drive link to the full program (download)
     tbc: true    = details not announced yet (everything shows "TBC")      */
  trips: [
    {
      /* [Final] Outerra_Jordan.pdf — full itinerary in js/programs/jordan.js */
      id: "jordan", days: 7, nights: 6,
      price: 67900, priceRegular: 79900, priceGroup8: 65900,
      flightsIncluded: false, minGroup: 4, page: "jordan.html",
      pdf: "https://drive.google.com/file/d/1vHELTlZbmt1kW0MEWzgoowUzqWZZ7RC-/view",
      img: "assets/img/petra-800.jpg",
      styles: ["history", "photo", "hiking", "backpacker"],
      country: { en: "Jordan", th: "จอร์แดน" },
      name:    { en: "Jordan: Where Iconic Culture Meets Natural Diversity", th: "จอร์แดน: เมื่อวัฒนธรรมระดับตำนาน พบกับธรรมชาติที่หลากหลาย" },
      departures: [
        { start: "2027-02-13", end: "2027-02-20", group: "A" },
        { start: "2027-02-20", end: "2027-02-27", group: "B", img: "assets/img/stock/jordan-wadirum.jpg" }
      ]
    },
    {
      /* [Final] Outerra_Saudi Arabia.pdf — full itinerary in js/programs/saudi.js */
      id: "saudi", days: 8, nights: 7,
      price: 99900, priceRegular: 119900, priceGroup8: 89990,
      flightsIncluded: false, minGroup: 4, page: "saudi-arabia.html",
      pdf: "https://drive.google.com/file/d/15IOWeqsZOBRFAplslF9jOPyFGZ8a48aA/view",
      img: "assets/img/stock/saudi-hegra.jpg",
      styles: ["history", "photo", "comfort", "shopping"],
      country: { en: "Saudi Arabia", th: "ซาอุดิอาระเบีย" },
      name:    { en: "Saudi Arabia: Where Tradition Meets Modernity", th: "ซาอุดิอาระเบีย: เมื่อความศักดิ์สิทธิ์ พบกับความทันสมัย" },
      departures: [
        { start: "2027-03-13", end: "2027-03-21", group: "A" },
        { start: "2027-03-20", end: "2027-03-28", group: "B", img: "assets/img/stock/saudi-elephant-day.jpg" }
      ]
    },
    {
      /* [Final] Outerra_Oman.pdf — full itinerary in js/programs/oman.js */
      id: "oman", days: 8, nights: 7,
      price: 59900, priceRegular: 69900, priceGroup8: 54900,
      flightsIncluded: false, minGroup: 4, page: "oman.html",
      pdf: "https://drive.google.com/file/d/13zKqjiwdLkzA9Nl09Q5hDOKNG7cIdG76/view",
      img: "assets/img/oman-800.jpg",
      styles: ["history", "photo", "comfort", "shopping"],
      country: { en: "Oman", th: "โอมาน" },
      name:    { en: "Oman: Hidden Gem of the Middle East", th: "โอมาน: อัญมณีที่ซ่อนอยู่แห่งตะวันออกกลาง" },
      departures: [
        { start: "2027-01-16", end: "2027-01-23", group: "A", seats: 0, img: "assets/img/stock/oman-bimmah.jpg" },
        { start: "2027-02-13", end: "2027-02-21", group: "B", seats: 0, img: "assets/img/stock/oman-wahiba.jpg" },
        { start: "2027-05-01", end: "2027-05-08", group: "C", img: "assets/img/stock/oman-jebelshams.jpg" }
      ]
    },

    /* ---- Coming later: no details yet, everything shows "TBC" ---------- */
    { id: "tajikistan", tbc: true, img: "assets/img/stock/tajikistan.jpg", styles: [], departures: [],
      country: { en: "Tajikistan", th: "ทาจิกิสถาน" }, name: { en: "Tajikistan", th: "ทาจิกิสถาน" } },
    { id: "spain", tbc: true, img: "assets/img/stock/spain.jpg", styles: [], departures: [],
      country: { en: "Spain", th: "สเปน" }, name: { en: "Spain", th: "สเปน" } },
    { id: "romania", tbc: true, img: "assets/img/stock/romania.jpg", styles: [], departures: [],
      country: { en: "Romania", th: "โรมาเนีย" }, name: { en: "Romania", th: "โรมาเนีย" } },
    { id: "caucasus", tbc: true, img: "assets/img/stock/caucasus.jpg", styles: [], departures: [],
      country: { en: "Georgia & Armenia", th: "จอร์เจีย & อาร์เมเนีย" }, name: { en: "Georgia & Armenia", th: "จอร์เจีย & อาร์เมเนีย" } },
    { id: "greece", tbc: true, img: "assets/img/stock/greece.jpg", styles: [], departures: [],
      country: { en: "Greece & Albania", th: "กรีซ & แอลเบเนีย" }, name: { en: "Greece & Albania", th: "กรีซ & แอลเบเนีย" } }
  ],

  /* ---- Testimonials (PLACEHOLDER) ------------------------------------- */
  testimonials: [
    { name: "Ploy S.", trip: { en: "Jordan, 2025", th: "จอร์แดน, 2568" },
      quote: { en: "Everything was taken care of, from visas to the last dinner. Our tour leader made Petra feel like a story we were part of.",
               th: "ทุกอย่างถูกดูแลตั้งแต่วีซ่าจนถึงมื้อสุดท้าย หัวหน้าทัวร์เล่าเรื่องเปตราจนเหมือนเราได้อยู่ในประวัติศาสตร์" } },
    { name: "Thanakorn W.", trip: { en: "Georgia, 2025", th: "จอร์เจีย, 2568" },
      quote: { en: "Small group, great pace and hikes I never would have found on my own. The view of Kazbek was unreal.",
               th: "กรุ๊ปเล็ก จังหวะกำลังดี ได้เดินเส้นทางที่ไปเองคงไม่เจอ วิวยอดเขาคาซเบกสวยเกินจริง" } },
    { name: "Natcha & Ben", trip: { en: "Oman, 2024", th: "โอมาน, 2567" },
      quote: { en: "The team answered every little question before we booked. We would travel with Outerra again.",
               th: "ทีมงานตอบทุกคำถามละเอียดมากก่อนจอง จะเดินทางกับ Outerra อีกแน่นอน" } }
  ],

  /* ---- Partners (PLACEHOLDER — add logo files to assets/partners) ----- */
  partners: ["Partner 1", "Partner 2", "Partner 3", "Partner 4", "Partner 5", "Partner 6"]
};
