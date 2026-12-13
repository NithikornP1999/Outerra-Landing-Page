/* =========================================================================
   OUTERRA TRAVEL — JORDAN PROGRAM 2027 (program page content)
   Source: [Final] Outerra_Jordan.pdf. Dates and prices live in js/data.js.
   Every text is { en, th }. Edit freely; keep the structure.
   Each day can have photos: ["assets/img/...jpg"] (up to 3) and video: "<YouTube id>".
   ========================================================================= */
window.OUTERRA_PROGRAMS = window.OUTERRA_PROGRAMS || {};

window.OUTERRA_PROGRAMS.jordan = {
  tripId: "jordan",
  facts: [ { en: "Jordan visa included", th: "รวมค่าวีซ่าจอร์แดน" } ],
  title:   { en: "Jordan", th: "จอร์แดน" },
  kicker:  { en: "Where iconic culture meets natural diversity", th: "Where iconic culture meets the natural diversity" },
  tagline: { en: "Petra, Wadi Rum and the Dead Sea in one week.", th: "เพตรา ทะเลทรายวาดิรัม และทะเลสาบเดดซี ในทริปเดียว" },
  headings: {
    deps:     { en: "Two groups in <em>February</em>", th: "2 กรุ๊ป ใน<em>เดือนกุมภาพันธ์</em>" },
    depsLede: { en: "Both groups are open.", th: "ทั้ง 2 กรุ๊ปยังมีที่ว่าง" },
    route:    { en: "From the Dead Sea to <em>Wadi Rum</em>", th: "จากเดดซี สู่<em>วาดิรัม</em>" },
    cta:      { en: "Reserve your place in <em>Jordan</em>", th: "จองที่นั่งทริป<em>จอร์แดน</em>" }
  },
  flights: [
    { airline: { en: "Air Arabia or Etihad, Bangkok (BKK) – Amman (AMM)", th: "แอร์ อาระเบีย (Air Arabia) หรือ เอติฮัด (Etihad) · กรุงเทพฯ (BKK) – อัมมาน (AMM)" } }
  ],

  whyTitle: { en: "Why Jordan?", th: "ทำไมไป...จอร์แดน?" },
  why: [
    { en: "Home to one of the New 7 Wonders of the World", th: "1 ใน 7 สิ่งมหัศจรรย์ของโลกยุคใหม่" },
    { en: "Filming location of The Martian and Dune", th: "สถานที่ถ่ายทำ Hollywood อย่าง Martian และ Dune" },
    { en: "The Dead Sea, which is slowly disappearing", th: "ทะเลสาบเดดซี...ที่กำลังจะหายไป" },
    { en: "Easy, convenient and safe to travel", th: "เที่ยวง่าย สะดวก และปลอดภัย" }
  ],

  highlights: [
    { img: "assets/img/stock/jordan-petra.jpg", name: { en: "Petra", th: "นครเพตรา" },
      text: { en: "One of the New 7 Wonders of the World, still a mystery as to who built it.", th: "1 ใน 7 สิ่งมหัศจรรย์แห่งโลกยุคใหม่ ที่ยังไม่รู้ว่าใครสร้าง" } },
    { img: "assets/img/stock/jordan-wadirum.jpg", name: { en: "Wadi Rum", th: "ทะเลทรายวาดิรัม" },
      text: { en: "A natural and cultural World Heritage site in one desert.", th: "มรดกโลกแห่งธรรมชาติและวัฒนธรรมผสมผสานไว้ในที่เดียว" } },
    { img: "assets/img/stock/jordan-camel.jpg", name: { en: "Camel riding", th: "ขี่อูฐบนทะเลทราย" },
      text: { en: "Two hours on a camel across the sands of Wadi Rum.", th: "ขี่อูฐบนทะเลทราย Wadi Rum เป็นระยะเวลา 2 ชั่วโมง" } },
    { img: "assets/img/stock/jordan-deadsea-beach.jpg", name: { en: "Floating on the Dead Sea", th: "ลอยตัวในทะเลสาบเดดซี" },
      text: { en: "The saltiest lake on earth, at the lowest point on land.", th: "ลอยตัวบนทะเลสาบที่เค็มที่สุด และอยู่จุดต่ำสุดของโลก" } },
    { img: "assets/img/stock/jordan-jerash-gate.jpg", name: { en: "Jerash", th: "นครเจราช" },
      text: { en: "A Roman city outside Italy, among the best preserved anywhere.", th: "เมืองแห่งอาณาจักรโรมันที่อยู่นอกอิตาลี" } },
    { img: "assets/img/stock/jordan-amman.jpg", name: { en: "Amman Citadel", th: "ป้อมปราการอัมมาน" },
      text: { en: "A hilltop citadel inhabited since the Iron Age.", th: "ป้อมปราการอัมมานที่มีมาตั้งแต่สมัยยุคเหล็ก" } }
  ],

  activities: [
    { en: "4WD desert tour in Wadi Rum", th: "ทัวร์ทะเลทราย 4WD ที่วาดิรัม" },
    { en: "Camel riding", th: "ขี่อูฐ" },
    { en: "Floating on the Dead Sea", th: "ลอยตัวในทะเลสาบเดดซี" },
    { en: "The full Petra hike", th: "เดินเที่ยวนครเพตราทั้งวัน" },
    { en: "Ma'in Hot Springs", th: "แช่น้ำพุร้อนมาอิน" }
  ],
  activitiesNote: { en: "Activities may be adjusted to suit conditions.", th: "สามารถปรับเปลี่ยนกิจกรรมได้ตามความเหมาะสม" },

  seas: [ { text: "MEDITERRANEAN SEA", x: 3, y: 10 } ],
  route: [
    { code: "1", name: "Queen Alia Airport", x: 56, y: 30, drive: null,
      text: { en: "Arrival in Jordan.", th: "เดินทางถึงจอร์แดน" } },
    { code: "2", name: "Dead Sea", x: 36, y: 28, side: "left", drive: { en: "≈ 55 km", th: "≈ 55 กม." },
      text: { en: "Float on the saltiest lake on earth, at its lowest point.", th: "ลอยตัวบนทะเลสาบที่เค็มที่สุด และอยู่จุดต่ำสุดของโลก" } },
    { code: "3", name: "Al Karak", x: 40, y: 42, drive: { en: "≈ 90 km", th: "≈ 90 กม." },
      text: { en: "A key stronghold of the Crusades.", th: "เมืองยุทธศาสตร์สำคัญในยุคสงครามครูเสด" } },
    { code: "4", name: "Wadi Rum", x: 46, y: 70, drive: { en: "≈ 270 km", th: "≈ 270 กม." },
      text: { en: "Natural and cultural World Heritage in one place.", th: "มรดกโลกแห่งธรรมชาติและวัฒนธรรมผสมผสานไว้ในที่เดียว" } },
    { code: "5", name: "Petra", x: 32, y: 58, side: "left", drive: { en: "≈ 110 km", th: "≈ 110 กม." },
      text: { en: "One of the New 7 Wonders, its builders still unknown.", th: "1 ใน 7 สิ่งมหัศจรรย์แห่งโลกยุคใหม่ ที่ยังไม่รู้ว่าใครสร้าง" } },
    { code: "6", name: "Jerash", x: 52, y: 8, drive: { en: "≈ 280 km", th: "≈ 280 กม." },
      text: { en: "A Roman city outside Italy.", th: "เมืองแห่งอาณาจักรโรมันที่อยู่นอกอิตาลี" } },
    { code: "7", name: "Amman", x: 54, y: 20, drive: { en: "≈ 50 km", th: "≈ 50 กม." },
      text: { en: "A last day in Jordan's capital.", th: "เก็บตกวันสุดท้ายที่เมืองหลวงแห่งจอร์แดน" } },
    { code: "E", name: "Queen Alia Airport", x: 56, y: 30, drive: null,
      text: { en: "Back to the airport.", th: "กลับสู่สนามบิน" } }
  ],
  /* Map from the PDF (page 4). crop = [x, y, width, height] of the map inside the image */
  routeMap: { src: "assets/img/maps/jordan-route.png", size: [1440, 810], crop: [480, 163, 960, 647], patch: [1335, 752, 36, 32, "rgb(234,226,213)"], hideEnd: true },
  routeTotal: { en: "7 stops across Jordan, north to south", th: "7 จุดหมาย ตลอดเส้นทางทั่วจอร์แดน" },

  days: [
    { day: 1, photos: ["assets/img/stock/jordan-amman-theatre.jpg"], place: { en: "Arrival in Amman", th: "เดินทางถึงอัมมาน" },
      items: [
        { time: "16:30", en: "Pick-up at the airport.", th: "รับรถจากสนามบิน" },
        { time: "17:15", en: "Check in to the hotel and dinner.", th: "เช็คอินเข้าที่พัก และรับประทานอาหารเย็น" }
      ],
      stay: { en: "Amman", th: "อัมมาน" } },
    { day: 2, photos: ["assets/img/stock/jordan-deadsea.jpg"], place: { en: "Amman – Mount Nebo – Dead Sea", th: "อัมมาน – เทือกเขาเนโบ – เดดซี" },
      items: [
        { time: { en: "Morning", th: "เช้า" }, en: "Amman Citadel, inhabited since the Iron Age, and the Umayyad Palace from the early Islamic period.", th: "ป้อมปราการอัมมาน (Amman Citadel) ที่มีมาตั้งแต่สมัยยุคเหล็ก และพระราชวังอุมายยัด (Umayyad Palace) สถาปัตยกรรมอาคารโบราณในยุคอิสลามตอนต้น" },
        { time: { en: "Afternoon", th: "บ่าย" }, en: "30–45 minutes to Mount Nebo, where Moses is said to have died before reaching Jerusalem. Then about an hour to the Dead Sea.", th: "เดินทางต่อไปยัง Mount Nebo ใช้เวลาประมาณ 30–45 นาที สถานที่โมเสสเสียชีวิตระหว่างเดินทางกลับไปยังเมืองเยรูซาเลม จากนั้นเดินทางต่อไปยัง Dead Sea ใช้เวลาประมาณ 1 ชั่วโมง" },
        { time: { en: "Evening", th: "เย็น" }, en: "Check in, float in the Dead Sea at sunset and try a Dead Sea mud wrap.", th: "เช็คอินเข้าที่พัก แช่ทะเลสาบเดดซีชมพระอาทิตย์ตก และพอกโคลนจากทะเลสาบเดดซี" }
      ],
      stay: { en: "Dead Sea", th: "เดดซี" } },
    { day: 3, photos: ["assets/img/stock/jordan-kerak-castle.jpg"], place: { en: "Al Karak – King's Highway – Wadi Rum", th: "เครัค – ทางหลวงแห่งกษัตริย์ – วาดิรัม" },
      items: [
        { time: "10:00", en: "Check out.", th: "เช็คเอาท์และออกจากที่พัก" },
        { time: "12:00", en: "Lunch, then Kerak Castle, a large Crusader-era fortress, and St. George Greek Orthodox Church, home of the oldest mosaic map.", th: "แวะรับประทานอาหารกลางวัน เที่ยว Kerak Castle ป้อมปราการยุคกลางขนาดใหญ่ในสมัยสงครามครูเสด และ St. George Greek Orthodox Church โบสถ์คริสต์นิกายออร์ธอดอกซ์ ที่ประดิษฐานแผนที่โมเสกที่เก่าแก่ที่สุด" },
        { time: "14:00", en: "Drive the King's Highway, an ancient trade route of the Arabian Peninsula, to Wadi Rum (3–3.5 hours).", th: "ออกเดินทางต่อไปยัง Wadi Rum ขับรถเลียบผ่านถนน King's Highway เส้นทางการค้าเก่าแก่แห่งคาบสมุทรอาหรับ ใช้เวลาเดินทาง 3–3.5 ชม." },
        { time: "17:30", en: "Check in at Wadi Rum.", th: "เช็คอินที่พักที่ Wadi Rum" },
        { time: "18:00", en: "Explore Wadi Rum and watch the stars at night.", th: "สำรวจ Wadi Rum ชมดาวตอนกลางคืน" }
      ],
      stay: { en: "Wadi Rum", th: "วาดิรัม" } },
    { day: 4, photos: ["assets/img/stock/jordan-wadirum-bridge.jpg"], place: { en: "Wadi Rum – Petra", th: "วาดิรัม – เพตรา" },
      items: [
        { time: "08:30", en: "4WD desert tour: the Nabataean Temple, film locations of Star Wars, Dune and The Martian, the Red Sand Dune and Lawrence's Spring with its ancient inscriptions, and a camel ride.", th: "เริ่มทัวร์ทะเลทราย 4WD ทะเลทรายวาดิรัม ชม Nabataean Temple ศาสนสถานดั้งเดิมของชาวนาบาเทียน ชมสถานที่ถ่ายทำภาพยนตร์ Hollywood อย่าง Star Wars, Dune และ The Martian ชม Red Sand Dune และ Lawrence's Spring ภาพขีดเขียนสมัยโบราณ และขี่อูฐ Wadi Rum" },
        { time: "12:00", en: "Lunch.", th: "รับประทานอาหารเที่ยง" },
        { time: "13:00", en: "On to Petra (2–2.5 hours).", th: "มุ่งหน้าต่อไปยัง Petra ใช้เวลาประมาณ 2–2.5 ชั่วโมง" },
        { time: "15:30", en: "Check in.", th: "ถึงที่พักและเช็คอินเข้าที่พัก" },
        { time: "17:30", en: "Petra Museum.", th: "Petra Museum" },
        { time: "19:00", en: "Dinner, then rest before a full day in Petra.", th: "รับประทานอาหารเย็นและกลับเข้าที่พัก เตรียมพร้อมสำหรับ Petra Hike ทั้งวัน" },
        { time: "20:30", en: "Optional: Petra by Night.", th: "(Optional) Petra Night" }
      ],
      stay: { en: "Petra", th: "เพตรา" } },
    { day: 5, photos: ["assets/img/stock/jordan-petra-monastery.jpg"], place: { en: "Petra – Ma'in Hot Springs – Amman", th: "เพตรา – น้ำพุร้อนมาอิน – อัมมาน" },
      items: [
        { time: "07:00", en: "Little Petra.", th: "เริ่มเที่ยวและถ่ายรูป Little Petra" },
        { time: "07:30", en: "Back Road car to the start of the walk.", th: "นั่งรถ Back Road Car ส่งไปยังจุดเดินแรก" },
        { time: "07:45", en: "Walk from the Panoramic View of Wadi Araba.", th: "เริ่มเดินจาก Panoramic View of Wadi Araba" },
        { time: "08:45", en: "The Monastery, carved into the mountain and once a church, and its best viewpoint.", th: "ถึง Monastery สิ่งก่อสร้างแกะสลักบนภูเขาหินขนาดใหญ่ ซึ่งเมื่อก่อนเคยเป็นโบสถ์คริสต์ และแวะถ่ายรูปจุดที่เป็น Best View" },
        { time: "10:00", en: "The Amphitheatre and Petra's other highlights.", th: "Amphitheater และไฮไลท์ส่วนอื่น ๆ ในนครเพตรา" },
        { time: "10:45", en: "The Treasury, Petra's landmark.", th: "The Treasury แลนด์มาร์คแห่งเพตรา" },
        { time: "11:45", en: "Through the Siq and out of Petra.", th: "ทะลุช่องเขา (Siq) และออกจากนครเพตรา" },
        { time: "13:00", en: "Lunch.", th: "แวะรับประทานอาหารกลางวัน" },
        { time: "14:30", en: "Soak in Ma'in Hot Springs.", th: "ออกเดินทางต่อไปยังน้ำพุร้อนมาอิน Ma'in Hot Spring และแช่น้ำพุร้อน" },
        { time: "17:15", en: "A short stop at the Panoramic Dead Sea view.", th: "แวะชมสั้น ๆ Panoramic Dead Sea view" },
        { time: "18:30", en: "Check in, Amman.", th: "เช็คอินที่พัก และนอนที่ Amman" }
      ],
      stay: { en: "Amman", th: "อัมมาน" } },
    { day: 6, photos: ["assets/img/stock/jordan-jerash.jpg"], place: { en: "Jerash", th: "นครเจราช" },
      items: [
        { time: "10:00", en: "Drive to Jerash.", th: "มุ่งหน้าสู่นครเจราช (Jerash)" },
        { time: "13:00", en: "The Archaeological Site of Jerash, one of the best-preserved Greco-Roman cities outside Europe: the Temple of Artemis, the South Decumanus and the Southern Theatre.", th: "เมืองโบราณแห่งนครเจราช Archaeological Site of Jerash เมืองโบราณยุคกรีก-โรมันที่ได้รับการอนุรักษ์ไว้อย่างสมบูรณ์ที่สุดแห่งหนึ่งนอกทวีปยุโรป: Temple of Artemis, South Decumanus และ Southern Theatre" },
        { time: "17:30", en: "Back to the hotel in Amman.", th: "กลับที่พัก Amman" }
      ],
      stay: { en: "Amman", th: "อัมมาน" } },
    { day: 7, photos: ["assets/img/stock/jordan-amman-downtown.jpg"], place: { en: "Departure", th: "เดินทางกลับ" },
      items: [
        { time: "12:00", en: "Lunch.", th: "รับประทานอาหารเที่ยง" },
        { time: "13:00", en: "Check in at Queen Alia International Airport for the flight home.", th: "เช็คอินที่สนามบิน เตรียมตัวกลับบ้าน" }
      ],
      stay: null },
    { day: 8, place: { en: "Arrival in Thailand", th: "ถึงประเทศไทย" },
      items: [
        { time: "", en: "Arrive home safely.", th: "ถึงประเทศไทยโดยสวัสดิภาพ" }
      ],
      stay: null }
  ],

  priceNote: { en: "Per person, twin share. Minimum 4 travellers. International flights not included.",
               th: "ราคาต่อท่าน พักห้องละ 2 ท่าน เดินทางขั้นต่ำ 4 คน ไม่รวมตั๋วเครื่องบินไป-กลับระหว่างประเทศ" },
  included: [
    { en: "4-star hotels with breakfast, twin share", th: "ที่พักระดับ 4 ดาว พร้อมอาหารเช้า พักห้องละ 2 ท่าน" },
    { en: "Wadi Rum desert tour by 4WD", th: "ทัวร์ทะเลทราย Wadi Rum พร้อมรถนำเที่ยว 4WD" },
    { en: "A 2-hour camel ride in Wadi Rum", th: "ขี่อูฐบนทะเลทราย Wadi Rum เป็นระยะเวลา 2 ชม." },
    { en: "Shared day pass at Ma'in Hot Springs", th: "ค่าแชร์น้ำพุร้อนแบบ day pass ของ Ma'in Hotspring" },
    { en: "Taxi to Little Petra and the Back Road car inside Petra", th: "ค่าบริการแท็กซี่ไป Little Petra และรถ Back Road สำหรับการเดินทางภายใน Petra" },
    { en: "Car with driver throughout", th: "รถพร้อมคนขับตลอดการเดินทาง" },
    { en: "Fuel, parking and tolls", th: "ค่าน้ำมัน ค่าจอดรถและค่าทางด่วนตลอดการเดินทาง" },
    { en: "Jordan visa for Thai passport holders", th: "ค่าใช้จ่ายในการทำวีซ่าเข้าประเทศจอร์แดน สำหรับผู้ถือพาสปอร์ตไทย" },
    { en: "Entry to Petra, Wadi Rum, Amman Citadel and Jerash", th: "ค่าเข้าสถานที่ท่องเที่ยว Petra, Wadi Rum, Amman Citadel และ Jerash" },
    { en: "Travel accident insurance, cover up to ฿1,000,000", th: "ประกันภัยอุบัติเหตุเดินทางสำหรับบริษัทนำเที่ยว ในวงเงินสูงสุด 1 ล้านบาท" }
  ],
  excluded: [
    { en: "Return international flights", th: "ตั๋วเครื่องบินไป-กลับระหว่างประเทศ" },
    { en: "Lunches and dinners", th: "อาหารมื้อกลางวัน และมื้อเย็น" },
    { en: "Donkey rides in Petra and personal shopping", th: "ค่านั่งลาใน Petra และค่าใช้จ่ายซื้อของส่วนตัว" }
  ],

  difference: [
    { topic: { en: "Group size", th: "ขนาดของกลุ่ม" },
      us: { en: "Small: no more than 5 per vehicle", th: "เล็ก (จำกัดไม่เกิน 5 คนต่อคัน)" },
      them: { en: "Large groups on a coach", th: "รถบัส กลุ่มใหญ่" } },
    { topic: { en: "Timing", th: "เวลา" },
      us: { en: "Flexible, adjusted when something comes up", th: "ยืดหยุ่น ปรับเปลี่ยนได้ เมื่อมีปัญหา" },
      them: { en: "Fixed early starts", th: "บังคับตื่นเช้าตามเวลา" } },
    { topic: { en: "Your guide", th: "ผู้นำเที่ยว" },
      us: { en: "Walks into Petra with you, all the way", th: "พาเดินเข้าไปในเพตรา เดินด้วยตลอดทาง" },
      them: { en: "Waits at the entrance to Petra", th: "ไม่พาเข้าเพตรา จอดรอทางเข้า" } },
    { topic: { en: "The plan", th: "แพลนเที่ยว" },
      us: { en: "Time to enjoy each place, including Ma'in Hot Springs", th: "ใช้เวลาได้เต็มที่ ได้แช่น้ำพุร้อน Ma'in" },
      them: { en: "Rushed, so you may not see it all", th: "เวลาจำกัด อาจเที่ยวไม่เต็มอิ่ม" } },
    { topic: { en: "Food", th: "อาหาร" },
      us: { en: "Your choice, change it whenever you like", th: "อิสระ สามารถเปลี่ยนอาหารได้ หากเบื่ออาหารเดิม ๆ" },
      them: { en: "Set menus, no choice", th: "ตามโปรแกรม เลือกไม่ได้" } }
  ],

  suits: [
    { en: "Everyday travellers", th: "นักท่องเที่ยวทั่วไป" },
    { en: "History lovers", th: "ผู้ชื่นชอบประวัติศาสตร์" },
    { en: "Nature lovers", th: "ผู้ที่ชื่นชอบธรรมชาติ" },
    { en: "Photographers", th: "ผู้ที่ชอบการถ่ายรูป" }
  ],
  packing: [
    { en: "One suitcase, 26 inches or smaller", th: "กระเป๋าลากไม่เกิน 26 นิ้ว 1 ใบ" },
    { en: "A warm or windproof jacket (10–18 °C)", th: "เสื้อกันหนาวหรือกันลมในอุณหภูมิ 10–18 องศา" },
    { en: "Swimwear or clothes that can get wet", th: "ชุดว่ายน้ำหรือเสื้อผ้าที่เปียกได้" },
    { en: "Universal plug adapter", th: "อุปกรณ์แปลงปลั๊กไฟอเนกประสงค์" },
    { en: "Trainers and strap sandals", th: "รองเท้าผ้าใบ และรองเท้าแตะรัดส้น" },
    { en: "Neck pillow", th: "หมอนรองคอ" },
    { en: "Travel debit card", th: "บัตรเดบิต Travel Card" }
  ],
  goodToKnow: [
    { en: "Drones of every kind must be registered before entering Jordan.", th: "ประเทศจอร์แดนจำเป็นต้องลงทะเบียนก่อนนำโดรนทุกชนิดเข้าประเทศ" },
    { en: "Cards are widely accepted. Bring no more than about ฿10,000 in cash per person.", th: "แนะนำพกเงินสดไปไม่เกินคนละ 10,000 บาท เนื่องจากจอร์แดนสามารถทำธุรกรรมผ่านบัตรได้" },
    { en: "Currency: Jordanian Dinar (JOD). 1 JOD ≈ 47 THB.", th: "สกุลเงินจอร์แดนเนียน ดีนาร์ (JOD) 1 JOD ≈ 47 บาท" },
    { en: "Jordan is a Muslim country, so there is no pork. Chicken, fish and prawns are easy to find.", th: "จอร์แดนเป็นประเทศมุสลิม จึงไม่มีเนื้อหมู อย่างไรก็ตาม มีไก่ หรืออาหารทะเลอย่างปลา หรือกุ้ง" },
    { en: "Your passport must be valid for more than 6 months on travel dates, with at least 2 blank pages.", th: "หนังสือเดินทางต้องมีอายุคงเหลือมากกว่า 6 เดือน ณ วันเดินทาง และมีหน้าว่างอย่างน้อย 2 หน้า" }
  ]
};
