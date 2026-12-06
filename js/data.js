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

  /* ---- BACKUP trips (same columns as the Google Sheet) -----------------
     Dates, prices and seats are PLACEHOLDERS for 2027.                    */
  trips: [
    {
      id: "italy", days: 10, nights: 8, price: 149000,
      img: "assets/img/stock/italy.jpg",
      styles: ["hiking", "photo", "shopping"],
      country: { en: "Italy", th: "อิตาลี" },
      region:  { en: "Cinque Terre · Tuscany", th: "ชิงเควเตร์เร · ทัสคานี" },
      name:    { en: "Italy: Cinque Terre & Tuscany", th: "อิตาลี: ชิงเควเตร์เร & ทัสคานี" },
      blurb:   { en: "Cliff-path walks between five sea villages, then Tuscan hill towns, vineyards and Florence.", th: "เดินเส้นทางริมผาเชื่อม 5 หมู่บ้านริมทะเล ต่อด้วยเมืองบนเนินเขา ไร่องุ่นทัสคานี และฟลอเรนซ์" },
      departures: [ { start: "2027-04-22", seats: 12 }, { start: "2027-05-20", seats: 3 }, { start: "2027-09-16", seats: 14 }, { start: "2027-10-07", seats: 10 } ]
    },
    {
      id: "spain", days: 10, nights: 7, price: 139000,
      img: "assets/img/stock/spain.jpg",
      styles: ["hiking", "photo"],
      country: { en: "Northern Spain", th: "สเปนตอนเหนือ" },
      region:  { en: "Picos de Europa · Asturias", th: "ปิโกส เด ยูโรปา · อัสตูเรียส" },
      name:    { en: "Northern Spain: Picos de Europa", th: "สเปนตอนเหนือ: เทือกเขาปิโกส เด ยูโรปา" },
      blurb:   { en: "Limestone peaks, the Cares Gorge trail and cider houses in green Asturias.", th: "ยอดเขาหินปูน เส้นทางหุบเขาคาเรส และร้านไซเดอร์ในแคว้นอัสตูเรียสสีเขียว" },
      departures: [ { start: "2027-06-03", seats: 12 }, { start: "2027-09-09", seats: 14 } ]
    },
    {
      id: "romania", days: 9, nights: 6, price: 99900,
      img: "assets/img/stock/romania.jpg",
      styles: ["history", "photo", "comfort"],
      country: { en: "Romania", th: "โรมาเนีย" },
      region:  { en: "Transylvania · Carpathians", th: "ทรานซิลเวเนีย · เทือกเขาคาร์เพเทียน" },
      name:    { en: "Romania: Transylvania & the Carpathians", th: "โรมาเนีย: ทรานซิลเวเนีย & เทือกเขาคาร์เพเทียน" },
      blurb:   { en: "Fairy-tale castles, painted monasteries and medieval Saxon towns at an easy pace.", th: "ปราสาทในเทพนิยาย อารามภาพวาด และเมืองยุคกลางของชาวแซกซอน เที่ยวแบบสบาย ๆ" },
      departures: [ { start: "2027-05-13", seats: 14 }, { start: "2027-08-19", seats: 12 }, { start: "2027-10-14", seats: 15 } ]
    },
    {
      /* Final program — from Outerra_Oman.pdf. Full itinerary in js/programs/oman.js */
      id: "oman", days: 8, nights: 7, price: 59000,
      flightsIncluded: false, minGroup: 4, page: "oman.html",
      img: "assets/img/oman-800.jpg",
      styles: ["history", "photo", "comfort", "shopping"],
      country: { en: "Oman", th: "โอมาน" },
      name:    { en: "Oman: Hidden Gem of the Middle East", th: "โอมาน: อัญมณีที่ซ่อนอยู่แห่งตะวันออกกลาง" },
      departures: [
        { start: "2027-01-16", end: "2027-01-23", group: "A" },
        { start: "2027-02-13", end: "2027-02-20", group: "B", seats: 0 },
        { start: "2027-03-20", end: "2027-03-27", group: "C" }
      ]
    },
    {
      id: "caucasus", days: 11, nights: 8, price: 119000,
      img: "assets/img/stock/caucasus.jpg",
      styles: ["history", "hiking", "shopping"],
      country: { en: "Georgia – Armenia", th: "จอร์เจีย – อาร์เมเนีย" },
      region:  { en: "Tbilisi · Kazbegi · Yerevan", th: "ทบิลิซี · คาซเบกี · เยเรวาน" },
      name:    { en: "Georgia & Armenia: Across the Caucasus", th: "จอร์เจีย & อาร์เมเนีย: ข้ามเทือกเขาคอเคซัส" },
      blurb:   { en: "Mountain churches under Kazbek, Tbilisi's old town and Armenia's ancient monasteries.", th: "โบสถ์บนภูเขาใต้ยอดคาซเบก เมืองเก่าทบิลิซี และอารามโบราณของอาร์เมเนีย" },
      departures: [ { start: "2027-05-27", seats: 10 }, { start: "2027-07-08", seats: 13 }, { start: "2027-09-23", seats: 12 } ]
    },
    {
      id: "india", days: 10, nights: 8, price: 69900,
      img: "assets/img/stock/india.jpg",
      styles: ["hiking", "backpacker", "photo"],
      country: { en: "India", th: "อินเดีย" },
      region:  { en: "Uttarakhand · Himalaya", th: "อุตตราขัณฑ์ · หิมาลัย" },
      name:    { en: "India: Valley of Flowers Trek", th: "อินเดีย: เทรกหุบเขาดอกไม้ (Valley of Flowers)" },
      blurb:   { en: "A Himalayan valley carpeted in wildflowers, plus the high lake of Hemkund Sahib.", th: "หุบเขาหิมาลัยที่ปกคลุมด้วยดอกไม้ป่า และทะเลสาบบนที่สูงเฮมกุนด์ ซาฮิบ" },
      departures: [ { start: "2027-07-15", seats: 12 }, { start: "2027-08-05", seats: 4 } ]
    },
    {
      id: "greece", days: 11, nights: 9, price: 139000,
      img: "assets/img/stock/greece.jpg",
      styles: ["hiking", "history", "photo"],
      country: { en: "Greece – Albania", th: "กรีซ – แอลเบเนีย" },
      region:  { en: "Mt Olympus · Albanian Riviera", th: "ภูเขาโอลิมปัส · ริเวียร่าแอลเบเนีย" },
      name:    { en: "Greece & Albania: Mt Olympus to the Riviera", th: "กรีซ & แอลเบเนีย: จากภูเขาโอลิมปัสสู่ริเวียร่า" },
      blurb:   { en: "Climb towards the home of the gods, then Ottoman towns and Ionian beaches in Albania.", th: "เดินขึ้นสู่บ้านของเหล่าทวยเทพ แล้วต่อด้วยเมืองยุคออตโตมันและชายหาดทะเลไอโอเนียนในแอลเบเนีย" },
      departures: [ { start: "2027-06-17", seats: 12 }, { start: "2027-09-30", seats: 13 } ]
    },
    {
      id: "jordan", days: 8, nights: 5, price: 79900,
      img: "assets/img/petra-800.jpg",
      styles: ["history", "backpacker", "photo"],
      country: { en: "Jordan", th: "จอร์แดน" },
      region:  { en: "Petra · Wadi Rum", th: "เปตรา · วาดิรัม" },
      name:    { en: "Jordan: Petra, Wadi Rum & the Dead Sea", th: "จอร์แดน: เปตรา วาดิรัม & ทะเลเดดซี" },
      blurb:   { en: "Walk the Siq to the Treasury, sleep under Wadi Rum stars and float in the Dead Sea.", th: "เดินผ่านช่องเขาซิคสู่วิหารคลัง นอนชมดาวที่วาดิรัม และลอยตัวในทะเลเดดซี" },
      departures: [ { start: "2027-03-11", seats: 10 }, { start: "2027-04-08", seats: 0 }, { start: "2027-10-21", seats: 14 }, { start: "2027-11-11", seats: 15 } ]
    },
    {
      id: "tajikistan", days: 12, nights: 10, price: 159000,
      img: "assets/img/stock/tajikistan.jpg",
      styles: ["backpacker", "hiking", "photo"],
      country: { en: "Tajikistan", th: "ทาจิกิสถาน" },
      region:  { en: "Fann Mountains · Pamir Highway", th: "เทือกเขาฟาน · ทางหลวงปามีร์" },
      name:    { en: "Tajikistan: Fann Mountains & the Pamir Highway", th: "ทาจิกิสถาน: เทือกเขาฟาน & ทางหลวงปามีร์" },
      blurb:   { en: "Turquoise lakes, homestays with Pamiri families and one of the world's highest roads.", th: "ทะเลสาบสีเทอร์คอยซ์ พักโฮมสเตย์กับครอบครัวชาวปามีร์ และถนนที่สูงที่สุดสายหนึ่งของโลก" },
      departures: [ { start: "2027-07-01", seats: 10 }, { start: "2027-08-26", seats: 11 } ]
    }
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
