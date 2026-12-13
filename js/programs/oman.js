/* =========================================================================
   OUTERRA TRAVEL — OMAN PROGRAM 2027 (program page content)
   Source: [Final] Outerra_Oman.pdf. Dates and prices live in js/data.js.
   Every text is { en, th }. Edit freely; keep the structure.
   Each day can have photos: ["assets/img/...jpg"] (up to 3) and video: "<YouTube id>".
   ========================================================================= */
window.OUTERRA_PROGRAMS = window.OUTERRA_PROGRAMS || {};

window.OUTERRA_PROGRAMS.oman = {
  tripId: "oman",
  facts: [ { en: "Thai guide throughout", th: "ไกด์คนไทยตลอดทริป" } ],
  title:   { en: "Oman", th: "โอมาน" },
  kicker:  { en: "Hidden Gem of the Middle East", th: "Hidden Gem of the Middle East" },
  tagline: { en: "City, desert, mountains and sea in one journey.", th: "เมือง ทะเลทราย ภูเขา และทะเล รวมกันไว้ในทริปเดียว" },
  headings: {
    deps:     { en: "Three groups, <em>one open</em>", th: "3 กรุ๊ป <em>เหลือ 1 กรุ๊ป</em>" },
    depsLede: { en: "Groups A and B are full. Group C in May still has places.", th: "กรุ๊ป A และ B เต็มแล้ว กรุ๊ป C เดือนพฤษภาคมยังมีที่ว่าง" },
    route:    { en: "A loop through <em>Oman</em>", th: "เส้นทางรอบ<em>โอมาน</em>" },
    cta:      { en: "Reserve your place in <em>Oman</em>", th: "จองที่นั่งทริป<em>โอมาน</em>" }
  },
  flights: [
    { airline: { en: "Oman Air (nonstop)", th: "โอมาน แอร์ (Oman Air) บินตรง" },
      times: { en: "Out: BKK 9:00 → MCT 12:10 (6 h 10 min) · Back: MCT 22:00 → BKK 6:45 next day (5 h 45 min)",
               th: "ขาไป: BKK 9:00 → MCT 12:10 (6 ชม. 10 นาที) · ขากลับ: MCT 22:00 → BKK 6:45 วันถัดไป (5 ชม. 45 นาที)" } }
  ],
  privateNote: { en: "Private group? Choose your own dates and we will plan the trip around you.",
                 th: "Private Group สามารถระบุวันเดินทางได้เลย" },

  whyTitle: { en: "Why Oman?", th: "ทำไมไป...โอมาน?" },
  why: [
    { en: "Clean cities in soft white tones", th: "เมืองสะอาด สีขาวคุมโทน" },
    { en: "Safe, with warm people who love Thailand", th: "ปลอดภัย ผู้คนน่ารัก ชาวโอมานชอบประเทศไทย" },
    { en: "Oases and mountains in the same trip", th: "ได้ทั้งวิวโอเอซิส และภูเขา ในทริปเดียวกัน" },
    { en: "Home of world-class perfume", th: "แหล่งน้ำหอมระดับโลกอยู่ที่โอมาน" }
  ],

  highlights: [
    { img: "assets/img/stock/oman-mosque.jpg", name: { en: "Sultan Qaboos Grand Mosque", th: "มัสยิดใหญ่สุลต่านกาบูส" },
      text: { en: "Oman's largest mosque, under one of the world's largest chandeliers.", th: "มัสยิดที่ใหญ่ที่สุดในโอมาน และโคมไฟระย้าที่ใหญ่ที่สุดในโลก" } },
    { img: "assets/img/stock/oman-bimmah.jpg", name: { en: "Bimmah Sinkhole", th: "หลุมยุบบิมมาห์" },
      text: { en: "A limestone sinkhole of turquoise water, with time to swim.", th: "หลุมยุบหินปูนขนาดใหญ่ น้ำสีฟ้าเทอร์ควอยซ์ ลงเล่นน้ำได้" } },
    { img: "assets/img/stock/oman-wadishab.jpg", name: { en: "Wadi Shab", th: "วาดิ ชาบ" },
      text: { en: "An oasis in the canyon, with a hidden pool that leads into a cave.", th: "โอเอซิสกลางหุบเขา ที่มีทะเลสาบลับลอดเข้าไปในถ้ำ" } },
    { img: "assets/img/stock/oman-wahiba.jpg", name: { en: "Wahiba Sands", th: "ทะเลทรายวาฮิบา" },
      text: { en: "A night at a desert camp and the Bedouin way of life.", th: "จุดเริ่มต้นวิถีชีวิตเบดูอิน และแหล่งท่องเที่ยวผจญภัย" } },
    { img: "assets/img/stock/oman-nizwa.jpg", name: { en: "Nizwa Fort", th: "ป้อมนิซวา" },
      text: { en: "A 17th-century fort in Oman's oldest city and former capital.", th: "ป้อมปราการศตวรรษที่ 17 ในอดีตเมืองหลวงที่เก่าแก่ที่สุดของโอมาน" } },
    { img: "assets/img/stock/oman-jebelshams.jpg", name: { en: "Jebel Shams", th: "เจเบล ชามส์" },
      text: { en: "Oman's highest range, with the Balcony Walk along the canyon rim.", th: "เทือกเขาที่สูงที่สุดในโอมาน และเส้นทาง Balcony Walk ริมแคนยอน" } }
  ],

  activities: [
    { en: "Desert driving (dune bashing)", th: "ขับรถลุยทะเลทราย" },
    { en: "Camel riding", th: "ขี่อูฐ" },
    { en: "Canyon trail walk", th: "เดินเทรลบนแคนยอน" },
    { en: "Souqs, forts and museums", th: "เดินชมตลาด ปราสาท และพิพิธภัณฑ์" },
    { en: "Swimming in the wadi", th: "ว่ายน้ำในหุบเขา" }
  ],
  activitiesNote: { en: "Activities may be adjusted to suit conditions.", th: "สามารถปรับเปลี่ยนกิจกรรมได้ตามความเหมาะสม" },

  /* Route map: x/y are positions on the small map (0–100 wide, 0–80 tall) */
  seas: [ { text: "GULF OF OMAN", x: 66, y: 12 }, { text: "ARABIAN SEA", x: 76, y: 78 } ],
  route: [
    { code: "S", name: "Muscat", x: 44, y: 18, drive: null,
      text: { en: "The capital and heart of modern Oman.", th: "เมืองหลวง และศูนย์กลางความเจริญในโอมาน" } },
    { code: "1", name: "Sur", x: 82, y: 46, drive: { en: "2 hrs", th: "2 ชั่วโมง" },
      text: { en: "A seaside town famous for its wooden dhow boats.", th: "เมืองรองริมทะเลที่โด่งดังเรื่องการต่อเรือ" } },
    { code: "2", name: "Wahiba Sands", x: 70, y: 66, drive: { en: "2 hrs", th: "2 ชั่วโมง" },
      text: { en: "Desert life of the Bedouin.", th: "ทะเลทรายวิถีชีวิตแห่งชาวเบดูอินในโอมาน" } },
    { code: "3", name: "Nizwa", x: 34, y: 50, drive: { en: "1.5 hrs", th: "1.5 ชั่วโมง" },
      text: { en: "Old city and trading hub of ancient Oman.", th: "เมืองเก่า และศูนย์กลางการค้าในสมัยโบราณ" } },
    { code: "4", name: "Jebel Shams", x: 16, y: 40, drive: { en: "2 hrs", th: "2 ชั่วโมง" },
      text: { en: "A canyon range and Oman's highest peak.", th: "เทือกเขาลักษณะแคนยอน และอยู่สูงที่สุดในโอมาน" } },
    { code: "5", name: "Misfat Al Abriyeen", x: 22, y: 30, drive: { en: "1 hr", th: "1 ชั่วโมง" },
      text: { en: "An old mountain village that keeps its traditional way of life.", th: "หมู่บ้านโบราณที่คงวิถีชีวิตแบบดั้งเดิม" } },
    { code: "E", name: "Muscat", x: 44, y: 18, drive: { en: "2 hrs", th: "2 ชั่วโมง" },
      text: { en: "Back to the capital.", th: "กลับสู่เมืองหลวง" } }
  ],
  /* Map from the PDF (page 5). crop = [x, y, width, height] of the map inside the image */
  routeMap: { src: "assets/img/maps/oman-route.png", size: [1080, 675], crop: [330, 0, 750, 675], patch: [1028, 624, 34, 32, "rgb(233,238,240)"] },
  routeTotal: { en: "About 1,200 km in total", th: "ระยะทางทั้งหมดตลอดทริป 1,200 กิโลเมตร" },

  days: [
    { day: 1, photos: ["assets/img/oman-800.jpg", "assets/img/stock/oman-mosque.jpg"], place: { en: "Muscat", th: "มัสกัต" },
      items: [
        { time: "", en: "Airport pick-up, then lunch.", th: "รับรถจากสนามบิน และพาไปรับประทานอาหารกลางวัน" },
        { time: { en: "Afternoon", th: "บ่าย–เย็น" }, en: "The Mutrah quarter: Mutrah Fort, the city's old defence; Mutrah Souq, the oldest market on the Arabian Peninsula; and a walk along the Mutrah Corniche.", th: "ชมย่าน Mutrah: Mutrah Fort ป้อมปราการป้องกันเมือง, Mutrah Souq ตลาดที่เก่าแก่ที่สุดในคาบสมุทรอาหรับ และ Mutrah Corniche ทางเดินเลียบริมชายฝั่งทะเล" }
      ],
      stay: { en: "4-star hotel in Muscat or similar", th: "โรงแรมระดับ 4 ดาวในกรุงมัสกัต หรือเทียบเท่า" } },
    { day: 2, photos: ["assets/img/stock/oman-mosque.jpg", "assets/img/stock/oman-bimmah.jpg"], place: { en: "Muscat – Bimmah – Tiwi", th: "มัสกัต – บิมมาห์ – ตีวี" },
      items: [
        { time: { en: "Morning", th: "เช้า" }, en: "Sultan Qaboos Grand Mosque, the largest mosque in Oman, with one of the world's largest chandeliers.", th: "Sultan Qaboos Grand Mosque มัสยิดที่ใหญ่ที่สุดในประเทศโอมาน และ Chandelier โคมไฟที่ใหญ่ที่สุดในโลก" },
        { time: { en: "Afternoon", th: "บ่าย" }, en: "One hour to Bimmah Sinkhole, a huge limestone sinkhole of turquoise water. Swim, or let the little fish give you a spa.", th: "เดินทาง 1 ชม. ไปยัง Bimmah Sinkhole หลุมยุบหินปูนขนาดใหญ่ที่มีน้ำสีฟ้าเทอร์ควอยซ์ สามารถลงไปเล่นน้ำ แช่สปาปลาได้" }
      ],
      stay: { en: "Tiwi, an oasis town", th: "เมืองตีวี (Tiwi) เมืองแห่งโอเอซิสในโอมาน" } },
    { day: 3, photos: ["assets/img/stock/oman-wadishab.jpg", "assets/img/stock/oman-wahiba.jpg"], place: { en: "Wadi Shab – Sur – Wahiba Sands", th: "วาดิ ชาบ – ซูร์ – ทะเลทรายวาฮิบา" },
      items: [
        { time: "08:00", en: "Leave for Wadi Shab.", th: "ออกจากที่พักไป Wadi Shab" },
        { time: "12:30", en: "Check out and lunch.", th: "เช็คเอาท์ออกจากโรงแรม และรับประทานอาหารกลางวัน" },
        { time: "13:30", en: "40 minutes to Sur and the Dhow Factory, where Arab wooden boats are still built by hand.", th: "เดินทาง 40 นาที ไปยังเมือง Sur แวะชม Dhow Factory อู่ต่อเรือไม้โบราณของชาวอาหรับ" },
        { time: "15:00", en: "1.5 hours to Bidiyah, the last town before the desert.", th: "ออกจากเมือง Sur เดินทางต่อ 1.5 ชม. ไปยัง Bidiyah เมืองสุดท้ายก่อนเข้าทะเลทราย" },
        { time: "17:00", en: "Check in to the camp in the Wahiba Sands. Dinner at the camp is included.", th: "เช็คอินเข้าที่พักแคมป์กลางทะเลทรายวาฮิบา พร้อมอาหารเย็นที่แคมป์" }
      ],
      stay: { en: "Desert camp, Wahiba Sands", th: "แคมป์กลางทะเลทรายวาฮิบา" } },
    { day: 4, photos: ["assets/img/stock/oman-wahiba.jpg", "assets/img/stock/oman-nizwa.jpg"], place: { en: "Wahiba Sands – Nizwa", th: "ทะเลทรายวาฮิบา – นิซวา" },
      items: [
        { time: "08:00", en: "Breakfast at the camp.", th: "รับประทานอาหารเช้าที่แคมป์" },
        { time: "09:00", en: "Desert activities: a camel ride, then dune bashing in a 4WD and sandboarding.", th: "เริ่มกิจกรรมกลางทะเลทราย: ขี่อูฐ พร้อมถ่ายรูปกับอูฐ และดูนแบช (Dune Bashing) ขับรถลุยทะเลทรายพร้อม Sandboarding" },
        { time: "12:00", en: "Leave the camp for lunch.", th: "ออกจากที่พัก และรับประทานอาหารกลางวัน" },
        { time: "13:30", en: "About 2.5 hours to Nizwa.", th: "เดินทางต่อไปยัง Nizwa ใช้เวลาประมาณ 2.5 ชม." },
        { time: "17:00", en: "An evening walk in Nizwa Souq and, if it is open, the goat market.", th: "เดินเล่นยามเย็นใน Nizwa Souq และดูตลาดแพะ (หากเปิด)" },
        { time: "18:30", en: "Dinner.", th: "รับประทานอาหารเย็น" }
      ],
      stay: { en: "4-star hotel in Nizwa or similar", th: "โรงแรม 4 ดาวในเมือง Nizwa หรือเทียบเท่า" } },
    { day: 5, photos: ["assets/img/stock/oman-nizwa.jpg", "assets/img/stock/oman-jebelshams.jpg"], place: { en: "Nizwa – Jebel Shams", th: "นิซวา – เจเบล ชามส์" },
      items: [
        { time: "09:00", en: "Nizwa Fort, built in the 17th century to keep the peace between tribes.", th: "เที่ยว Nizwa Fort ป้อมปราการสมัยศตวรรษที่ 17 เพื่อป้องกันความขัดแย้งระหว่างชนเผ่า" },
        { time: "12:00", en: "Lunch in Nizwa.", th: "แวะพักรับประทานอาหารกลางวันที่เมือง Nizwa" },
        { time: "13:30", en: "Oman Across Ages Museum, opened in 2023, telling the story of Oman.", th: "แวะชมพิพิธภัณฑ์ Oman Across Ages Museum ที่สร้างขึ้นใหม่เมื่อปี 2023 เล่าเรื่องราวประวัติศาสตร์โอมาน" },
        { time: "15:30", en: "About 2 hours up to Jebel Shams, Oman's highest range.", th: "ออกเดินทางต่อไปยังที่พักแถว Jebel Shams เทือกเขาที่สูงที่สุดในโอมาน ใช้เวลาประมาณ 2 ชม." },
        { time: "18:00", en: "Dinner at the mountain hotel.", th: "รับประทานอาหารเย็น และพักที่โรงแรมบนเทือกเขา" }
      ],
      stay: { en: "Mountain hotel, Jebel Shams", th: "โรงแรมบนเทือกเขา Jebel Shams" } },
    { day: 6, photos: ["assets/img/stock/oman-jebelshams.jpg"], place: { en: "Jebel Shams – Misfat Al Abriyeen – Bahla", th: "เจเบล ชามส์ – มิสฟัต อัล อาบรียีน – บาห์ลา" },
      items: [
        { time: "08:00", en: "Breakfast.", th: "รับประทานอาหารเช้า" },
        { time: "09:00", en: "The Balcony Walk to the Jebel Shams canyon viewpoint: 6–7 km return, about 4 hours. If you want to keep walking, we prepare a packed lunch. If not, we go to lunch and then Old Al Hamra, a mud-brick village with an old museum inside.", th: "เริ่มเดินเทรล Balcony Walk ไปจุดชมวิว Canyon Jebel Shams ระยะทางไปกลับ 6–7 กิโลเมตร ใช้เวลาประมาณ 4 ชั่วโมง หากต้องการเดินต่อ พาไปเตรียมอาหารเที่ยงเพื่อนำไปกินระหว่างทาง หากไม่ต้องการเดินต่อ จะพาไปรับประทานอาหารกลางวัน และเปลี่ยนเส้นทางไปที่ Old Al Hamra ชุมชนเก่าแก่บ้านอิฐโคลนที่มีพิพิธภัณฑ์เก่าแก่ภายใน" },
        { time: "14:00", en: "On to Misfat Al Abriyeen, an oasis village of ancient water channels.", th: "ออกจาก Jebel Shams มุ่งหน้าต่อไปที่ Misfat Al Abriyeen เมืองแห่งโอเอซิสและแหล่งฝายน้ำโบราณในโอมาน" },
        { time: "17:00", en: "Dinner.", th: "รับประทานอาหารเย็น" }
      ],
      stay: { en: "Hotel in Bahla or nearby", th: "โรงแรมที่ Bahla หรือบริเวณใกล้เคียง" } },
    { day: 7, photos: ["assets/img/stock/oman-nizwa.jpg", "assets/img/stock/oman-mosque.jpg"], place: { en: "Jabreen – Muscat", th: "จาบรีน – มัสกัต" },
      items: [
        { time: "09:00", en: "Jabreen Castle, one of Oman's finest centres of Islamic learning.", th: "แวะชมปราสาทจาบรีน (Jabreen Castle) ศูนย์กลางการศึกษาอิสลามที่สมบูรณ์ที่สุดแห่งหนึ่งในประเทศโอมาน" },
        { time: "11:30", en: "Back to Muscat, with lunch on the way.", th: "เดินทางกลับไปยัง Muscat และรับประทานอาหารกลางวันระหว่างทาง" },
        { time: "14:00", en: "Check in to the hotel in Muscat.", th: "ถึงเมือง Muscat เข้าเช็คอินที่พัก" },
        { time: "15:00", en: "Al Ameen Mosque, a landmark of contemporary Islamic design.", th: "แวะมัสยิดอัล อามีน (Al Ameen) แลนด์มาร์คศิลปะอิสลามร่วมสมัยใจกลางกรุงมัสกัต" },
        { time: "17:30", en: "Free time at Mall of Oman.", th: "แวะห้างสรรพสินค้า Mall of Oman เที่ยวตามอัธยาศัย" },
        { time: "19:00", en: "Dinner.", th: "รับประทานอาหารเย็น" }
      ],
      stay: { en: "Hotel in Muscat", th: "โรงแรมในกรุงมัสกัต" } },
    { day: 8, photos: ["assets/img/stock/oman-mosque.jpg"], place: { en: "Muscat – Bangkok", th: "มัสกัต – กรุงเทพฯ" },
      items: [
        { time: "09:00", en: "Royal Opera House Muscat, the first opera house on the Arabian Peninsula.", th: "แวะ Royal Opera House Muscat โรงอุปรากรแห่งแรกในคาบสมุทรอาหรับ" },
        { time: "12:00", en: "Lunch in Muscat.", th: "รับประทานอาหารกลางวันที่มัสกัต" },
        { time: "13:00", en: "Last shopping at Mall of Oman and Oman Avenues Mall.", th: "แวะห้างสรรพสินค้าช้อปปิ้งส่งท้ายก่อนกลับประเทศไทย: Mall of Oman และ Oman Avenues Mall" },
        { time: "17:30", en: "Dinner before the airport.", th: "รับประทานอาหารเย็นก่อนเดินทางกลับสนามบิน" },
        { time: "19:30", en: "Transfer to Muscat International Airport (MCT) for your flight home.", th: "ส่งสนามบินนานาชาติมัสกัต (MCT) ก่อนเดินทางกลับสู่ประเทศไทยโดยสวัสดิภาพ" }
      ],
      stay: null }
  ],

  priceNote: { en: "Per person, twin share. Minimum 4 travellers. International flights not included.",
               th: "ราคาต่อท่าน พักห้องละ 2 คน เดินทางขั้นต่ำ 4 คน ไม่รวมตั๋วเครื่องบินไป-กลับระหว่างประเทศ" },
  included: [
    { en: "4-star hotels with breakfast, twin share", th: "ที่พักระดับ 4 ดาว พร้อมอาหารเช้า พักห้องละ 2 คน" },
    { en: "One dinner at the desert camp", th: "มื้ออาหารเย็น 1 มื้อ ณ แคมป์กลางทะเลทราย" },
    { en: "4WD with a Thai guide throughout", th: "รถ 4WD พร้อมไกด์คนไทย ตลอดการเดินทาง" },
    { en: "Fuel, parking and tolls", th: "ค่าน้ำมัน ค่าจอดรถและค่าทางด่วนตลอดการเดินทาง" },
    { en: "Desert activities in the program: camel ride, dune bashing and sandboarding", th: "ค่ากิจกรรมบนทะเลทรายที่ระบุในโปรแกรม ได้แก่ ขี่อูฐ นั่งรถลุยทะเลทราย (Dune Bashing) และ Sandboard" },
    { en: "Entry fees to sites and museums in the program", th: "ค่าเข้าชมสถานที่และพิพิธภัณฑ์ที่ระบุในโปรแกรม" },
    { en: "Boat crossing at Wadi Shab, with life jacket", th: "บริการเรือข้ามฟากที่ Wadi Shab พร้อมเสื้อชูชีพ" },
    { en: "Travel accident insurance, cover up to ฿1,000,000", th: "ประกันภัยอุบัติเหตุเดินทางสำหรับบริษัทนำเที่ยว ในวงเงินสูงสุด 1 ล้านบาท" }
  ],
  excluded: [
    { en: "Return international flights", th: "ตั๋วเครื่องบินไป-กลับระหว่างประเทศ" },
    { en: "Lunches and dinners (except at the desert camp)", th: "อาหารมื้อกลางวัน และมื้อเย็น (ยกเว้นวันที่นอนแคมป์ทะเลทราย)" },
    { en: "Activities not listed in the program", th: "ค่ากิจกรรมอื่นที่ไม่ได้ระบุในโปรแกรม" }
  ],

  difference: [
    { topic: { en: "Group size", th: "ขนาดของกลุ่ม" },
      us: { en: "Small: no more than 5 per vehicle", th: "เล็ก (จำกัดไม่เกิน 5 คนต่อคัน)" },
      them: { en: "Large groups on a coach", th: "รถบัส กลุ่มใหญ่" } },
    { topic: { en: "Timing", th: "เวลา" },
      us: { en: "Flexible, adjusted when something comes up", th: "ยืดหยุ่น ปรับเปลี่ยนได้ เมื่อมีปัญหา" },
      them: { en: "Fixed early starts", th: "บังคับตื่นเช้าตามเวลา" } },
    { topic: { en: "Your guide", th: "ผู้นำเที่ยว" },
      us: { en: "Joins you in the water and on every walk", th: "พร้อมลงน้ำ พร้อมพาเดินด้วยทุกที่" },
      them: { en: "Waits at the entrance", th: "ไม่พาลงน้ำ จอดรอทางเข้า" } },
    { topic: { en: "Price", th: "ราคา" },
      us: { en: "No compulsory tips", th: "ไม่มีทิปเสริม (ตามความสมัครใจ)" },
      them: { en: "Extra charges may apply", th: "อาจมีการเก็บเพิ่มเติม" } },
    { topic: { en: "Food", th: "อาหาร" },
      us: { en: "Your choice, change it whenever you like", th: "อิสระ สามารถเปลี่ยนอาหารได้ หากเบื่ออาหารเดิม ๆ" },
      them: { en: "Set menus, no choice", th: "ตามโปรแกรม เลือกไม่ได้" } }
  ],

  suits: [
    { en: "Everyday travellers", th: "นักท่องเที่ยวทั่วไป" },
    { en: "Photographers, especially of architecture", th: "ผู้ชื่นชอบการถ่ายรูป (สถาปัตยกรรม)" },
    { en: "Nature lovers", th: "ผู้ที่ชื่นชอบธรรมชาติ" },
    { en: "Shoppers", th: "ผู้ที่ชอบช้อปปิ้ง" }
  ],
  packing: [
    { en: "One suitcase, 26 inches or smaller", th: "กระเป๋าลากไม่เกิน 26 นิ้ว 1 ใบ" },
    { en: "A warm or windproof jacket (10–18 °C)", th: "เสื้อกันหนาวหรือกันลมในอุณหภูมิ 10–18 องศา" },
    { en: "Swimwear or clothes that can get wet", th: "ชุดว่ายน้ำหรือเสื้อผ้าที่เปียกได้" },
    { en: "Universal plug adapter", th: "อุปกรณ์แปลงปลั๊กไฟอเนกประสงค์" },
    { en: "Trainers and strap sandals", th: "รองเท้าผ้าใบ และรองเท้าแตะรัดส้น" },
    { en: "Neck pillow", th: "หมอนรองคอ" },
    { en: "Dry bag", th: "ซองกันน้ำ" },
    { en: "Travel debit card", th: "บัตรเดบิต Travel Card" }
  ],
  goodToKnow: [
    { en: "Drones of every kind must be registered before entering Oman.", th: "ประเทศโอมานจำเป็นต้องลงทะเบียนก่อนนำโดรนทุกชนิดเข้าประเทศ" },
    { en: "Cards are used more than cash. Bring no more than about ฿8,000 in cash per person.", th: "แนะนำพกเงินสดไปไม่เกินคนละ 8,000 บาท เนื่องจากโอมานทำธุรกรรมด้วยบัตรมากกว่าเงินสด" },
    { en: "Currency: Omani Rial (OMR). 1 OMR ≈ 88 THB.", th: "สกุลเงินโอมานี เรียล (OMR) 1 OMR ≈ 88 บาท" },
    { en: "Oman is a Muslim country, so there is no pork. Chicken, fish and prawns are easy to find.", th: "โอมานเป็นประเทศมุสลิม จึงไม่มีเนื้อหมู อย่างไรก็ตาม มีไก่ หรืออาหารทะเลอย่างปลา หรือกุ้ง" },
    { en: "Your passport must be valid for more than 6 months on travel dates, with at least 2 blank pages.", th: "หนังสือเดินทางต้องมีอายุคงเหลือมากกว่า 6 เดือน ณ วันเดินทาง และมีหน้าว่างอย่างน้อย 2 หน้า" }
  ]
};
