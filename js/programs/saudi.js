/* =========================================================================
   OUTERRA TRAVEL — SAUDI ARABIA PROGRAM 2027 (program page content)
   Source: [Final] Outerra_Saudi Arabia.pdf. Dates and prices live in js/data.js.
   Every text is { en, th }. Edit freely; keep the structure.
   Each day can have photos: ["assets/img/...jpg"] (up to 3) and video: "<YouTube id>".
   ========================================================================= */
window.OUTERRA_PROGRAMS = window.OUTERRA_PROGRAMS || {};

window.OUTERRA_PROGRAMS.saudi = {
  tripId: "saudi",
  facts: [ { en: "Saudi visa included", th: "รวมค่าวีซ่าซาอุฯ" }, { en: "F1 weekend in Jeddah", th: "ตรงกับสุดสัปดาห์ F1 ที่เจดดาห์" } ],
  title:   { en: "Saudi Arabia", th: "ซาอุดิอาระเบีย" },
  kicker:  { en: "Where tradition meets modernity", th: "Where tradition meets the modernity" },
  tagline: { en: "Where the sacred meets the modern.", th: "เมื่อความศักดิ์สิทธิ์ พบกับความทันสมัย" },
  headings: {
    deps:     { en: "Two groups in <em>March</em>", th: "2 กรุ๊ป ใน<em>เดือนมีนาคม</em>" },
    depsLede: { en: "Both groups are open, and both overlap the Saudi Arabian Grand Prix in Jeddah.", th: "ทั้ง 2 กรุ๊ปยังมีที่ว่าง และตรงกับช่วงการแข่งขัน F1 ที่เจดดาห์" },
    route:    { en: "From the Red Sea to <em>AlUla</em>", th: "จากทะเลแดง สู่<em>อัลอุลา</em>" },
    cta:      { en: "Reserve your place in <em>Saudi Arabia</em>", th: "จองที่นั่งทริป<em>ซาอุดิอาระเบีย</em>" }
  },
  flights: [
    { airline: { en: "Group A: Oman Air, Air Arabia, Etihad or Qatar Airways, Bangkok (BKK) – Jeddah (JED)", th: "กรุ๊ป A: โอมาน แอร์, แอร์ อาระเบีย, เอติฮัด หรือ กาตาร์ แอร์เวย์ · กรุงเทพฯ (BKK) – เจดดาห์ (JED)" } },
    { airline: { en: "Group B: Oman Air, Air Arabia or Qatar Airways", th: "กรุ๊ป B: โอมาน แอร์, แอร์ อาระเบีย หรือ กาตาร์ แอร์เวย์" } }
  ],

  special: {
    eyebrow: { en: "Special on this trip", th: "Special day of this trip" },
    title:   { en: "Formula 1 in <em>Jeddah</em>", th: "Formula 1 ที่<em>เจดดาห์</em>" },
    text:    { en: "The STC Saudi Arabian Grand Prix 2027, round 2 of the season, races on 19–21 March at the Jeddah Corniche Circuit, the fastest street circuit in the world, along the Red Sea.",
               th: "Formula 1 STC Saudi Arabian Grand Prix 2027 สนามที่ 2 ของฤดูกาล แข่งวันที่ 19–21 มีนาคม 2027 ที่ Jeddah Corniche Circuit สนามสตรีทเซอร์กิตที่เร็วที่สุดในโลก เลียบชายฝั่งทะเลแดงของเจดดาห์" },
    items: [
      { en: "Group A can watch on 19 March.", th: "กรุ๊ป A สามารถไปดูในวันที่ 19 มีนาคม" },
      { en: "Group B can watch on 20–21 March.", th: "กรุ๊ป B สามารถไปดูในวันที่ 20–21 มีนาคม" }
    ]
  },

  whyTitle: { en: "Why Saudi Arabia?", th: "ทำไมไป...ซาอุดิอาระเบีย" },
  why: [
    { en: "Its sights are not crowded yet", th: "สถานที่ท่องเที่ยวยังไม่วุ่นวาย" },
    { en: "Luxury travel is opening up with Saudi Vision 2030", th: "เปิดตัวการท่องเที่ยวระดับ Luxury ด้วยโปรเจค Saudi Vision 2030" },
    { en: "World Heritage sites and the birthplace of Islam", th: "ประเทศที่รวมแหล่งมรดกโลก และต้นกำเนิดของศาสนาอิสลาม" },
    { en: "Now a world-class centre of sport and entertainment", th: "ปัจจุบัน...กลายเป็นศูนย์รวมกีฬาและความบันเทิงระดับโลก" },
    { en: "Open to tourists for only 4 years, and the 5th largest country in Asia", th: "ซาอุเพิ่งเปิดประเทศได้เพียงแค่ 4 ปีเท่านั้น และเป็นประเทศที่ใหญ่เป็นอันดับที่ 5 ของเอเชีย" }
  ],

  highlights: [
    { img: "assets/img/stock/saudi-hegra.jpg", name: { en: "Hegra", th: "เฮกรา" },
      text: { en: "A World Heritage site of culture and archaeology on the Arabian Peninsula.", th: "แหล่งมรดกโลกทางวัฒนธรรมและโบราณคดีแห่งคาบสมุทรอาหรับ" } },
    { img: "assets/img/stock/saudi-elephant.jpg", name: { en: "Elephant Rock", th: "หินช้าง" },
      text: { en: "AlUla's landmark rock, in its desert setting.", th: "แลนด์มาร์กแห่ง AlUla" } },
    { img: "assets/img/stock/saudi-alula.jpg", name: { en: "AlUla Old Town", th: "เมืองเก่าอัลอุลา" },
      text: { en: "Mud-brick lanes beneath the sandstone cliffs.", th: "เมืองเก่าแห่งอัลอุลา ศูนย์กลางอารยธรรมโบราณ" } },
    { img: "assets/img/stock/saudi-jeddah.jpg", name: { en: "Jeddah", th: "เจดดาห์" },
      text: { en: "Old Al Balad and the Red Sea waterfront.", th: "ย่านเมืองเก่า Al Balad และ Jeddah waterfront" } },
    { img: "assets/img/stock/saudi-madinah.jpg", name: { en: "Madinah", th: "เมดินา" },
      text: { en: "The second holiest city in Islam, and the Quba Walkway.", th: "นครศักดิ์สิทธิ์เป็นอันดับสองของโลกมุสลิม และ Quba Walkway" } },
    { img: "assets/img/stock/saudi-maraya.jpg", name: { en: "Maraya", th: "มารายา" },
      text: { en: "The world's largest mirrored building.", th: "อาคารหุ้มกระจกเงาที่ใหญ่ที่สุดในโลก" } }
  ],

  activities: [
    { en: "Sunrise yoga", th: "โยคะดูพระอาทิตย์ตอนเช้า" },
    { en: "Canyon soundbath", th: "Canyon Soundbath" },
    { en: "Desert campfire and stargazing", th: "แคมป์ไฟทะเลทราย นอนดูดาว" },
    { en: "The Hegra tour", th: "Hegra Tour" },
    { en: "Wadi Al Jinn's \"gravity hill\"", th: "ปรากฏการณ์เนินเขาต้านแรงโน้มถ่วงที่ Wadi Al Jinn" }
  ],
  activitiesNote: { en: "Activities may be adjusted to suit conditions.", th: "สามารถปรับเปลี่ยนกิจกรรมได้ตามความเหมาะสม" },

  seas: [ { text: "RED SEA", x: 10, y: 50 } ],
  route: [
    { code: "1", name: "Jeddah Airport", x: 44, y: 74, drive: null,
      text: { en: "Welcome to Saudi Arabia.", th: "ยินดีต้อนรับสู่ประเทศซาอุดิอาระเบีย" } },
    { code: "2", name: "Jeddah", x: 32, y: 64, side: "left", drive: null,
      text: { en: "Days 2 & 7. The second-largest city and port of the Red Sea.", th: "วันที่ 2 และ 7 เมืองใหญ่อันดับสองของซาอุดิอาระเบีย เมืองท่าแห่งทะเลแดง" } },
    { code: "3", name: "Madinah", x: 54, y: 40, drive: { en: "4–4.5 hrs", th: "4–4.5 ชั่วโมง" },
      text: { en: "Day 3. The second holiest city in Islam, after Mecca.", th: "วันที่ 3 เมืองศักดิ์สิทธิ์อันดับ 2 ของศาสนาอิสลามรองจากเมกกะ" } },
    { code: "4", name: "Wadi Al Jinn", x: 66, y: 32, drive: null,
      text: { en: "Day 4. A valley known for its \"gravity hill\" illusion.", th: "วันที่ 4 หุบเขาโดดเด่นด้วยปรากฏการณ์ภาพลวงตา \"เนินเขาต้านแรงโน้มถ่วง\"" } },
    { code: "5", name: "AlUla", x: 38, y: 10, drive: { en: "about 4 hrs", th: "ประมาณ 4 ชั่วโมง" },
      text: { en: "Days 5 & 6. Ancient civilisations and World Heritage that linked the Arabian Peninsula for over a thousand years.", th: "วันที่ 5 และ 6 ศูนย์กลางอารยธรรมโบราณและแหล่งมรดกโลกที่เชื่อมโยงคาบสมุทรอาหรับมากกว่าพันปี" } },
    { code: "E", name: "Jeddah", x: 32, y: 64, drive: { en: "about 8 hrs", th: "ประมาณ 8 ชั่วโมง" },
      text: { en: "Back to Jeddah before flying home.", th: "กลับสู่เมืองเจดดาห์ ก่อนส่งท้ายกลับประเทศไทย" } }
  ],
  /* Map from the PDF (page 7). crop = [x, y, width, height] of the map inside the image */
  routeMap: { src: "assets/img/maps/saudi-route.png", size: [1440, 810], crop: [480, 163, 960, 647], patch: [1335, 752, 36, 32, "rgb(255,252,247)"], hideEnd: true },
  routeTotal: { en: "About 1,550 km in total", th: "ระยะทางทั้งหมดตลอดทริป 1,550 กิโลเมตร" },

  days: [
    { day: 1, photos: ["assets/img/stock/saudi-jeddah.jpg"], place: { en: "Arrival in Jeddah", th: "เดินทางถึงเจดดาห์" },
      items: [
        { time: "", en: "Airport pick-up, dinner and check in.", th: "รับรถจากสนามบิน มุ่งหน้ารับประทานอาหารเย็นและเช็คอินเข้าที่พัก" }
      ],
      stay: { en: "Jeddah", th: "เจดดาห์" } },
    { day: 2, photos: ["assets/img/stock/saudi-jeddah.jpg"], place: { en: "Jeddah & Al Balad", th: "เจดดาห์ & ย่านอัลบาลัด" },
      items: [
        { time: "", en: "A walk through **Al Balad** and **Jeddah Old Town**.", th: "เดินเล่นในย่าน **Al Balad** และ **Jeddah Old Town**" },
        { time: "", en: "**Beit Nassif Museum**, telling the local history of Saudi Arabia.", th: "**พิพิธภัณฑ์เบอิต นาซซีฟ (Beit Nassif Museum)** พิพิธภัณฑ์ที่แสดงเรื่องราวประวัติศาสตร์ท้องถิ่นของซาอุดิอาระเบีย" },
        { time: "", en: "**Al Tayebat Museum** of antiquities and Islamic art (optional).", th: "พิพิธภัณฑ์อัล ตาเยบัต **(Al Tayebat Museum)** พิพิธภัณฑ์แห่งโบราณวัตถุและศิลปะอิสลาม (ไม่บังคับเข้า)" },
        { time: "", en: "**Souq Al Alawi**, a traditional Arab market.", th: "ซูก อัล อะลาวี **(Souq Al Alawi)** ตลาดดั้งเดิมสไตล์อาหรับ" },
        { time: "", en: "**Makkah Gate**, the gateway to Mecca.", th: "**Makkah Gate** ประตูสู่นครเมกกะห์" },
        { time: "", en: "**Jaffali Mosque**, the city's landmark mosque on the lagoon.", th: "**Jaffali Mosque** มัสยิดแลนด์มาร์กประจำเมือง ตั้งอยู่ริมทะเลสาบ" },
        { time: "", en: "**teamLab Borderless**, a museum of interactive digital art (optional).", th: "**teamLab Borderless Museum** พิพิธภัณฑ์ศิลปะแบบ interactive digital art (ไม่บังคับเข้า)" },
        { time: "", en: "An evening walk on the **Jeddah Waterfront** with the **King Fahd's Fountain** show, from 18:30.", th: "เดินเล่นย่าน **Jeddah Waterfront** ในยามค่ำคืน พร้อมชมการแสดงน้ำพุ **King Fahd's Fountain** ตั้งแต่เวลา 18.30 เป็นต้นไป" }
      ],
      stay: { en: "Jeddah", th: "เจดดาห์" } },
    { day: 3, photos: ["assets/img/stock/saudi-madinah.jpg"], place: { en: "Road to Madinah", th: "เดินทางสู่เมดินา" },
      items: [
        { time: "10:00", en: "Check out and drive to Madinah (4–4.5 hours in total).", th: "เช็คเอาท์และออกจากเมือง Jeddah มุ่งหน้าไปยังเมือง Madinah ใช้ระยะเวลาเดินทางรวม 4–4.5 ชม." },
        { time: "13:00", en: "Lunch in Alyutamah.", th: "แวะพักรับประทานอาหารกลางวันที่เมืองอัลยูตามาห์ (Alyutamah)" },
        { time: "15:00", en: "Arrive in Madinah and check in.", th: "ถึงเมืองเมดินา (Madinah) และเช็คอินเข้าที่พัก" },
        { time: "16:30", en: "Quba Mosque, the first mosque of Islam, and Quba Avenue.", th: "มัสยิดกูบา (Quba) มัสยิดแห่งแรกของอิสลาม & Quba Avenue" },
        { time: "18:00", en: "Dinner.", th: "รับประทานอาหารเย็นและกลับเข้าที่พัก" }
      ],
      stay: { en: "Madinah", th: "เมดินา" } },
    { day: 4, photos: ["assets/img/stock/saudi-madinah.jpg"], place: { en: "Wadi Al Jinn – Madinah", th: "หุบเขาญิน – เมดินา" },
      items: [
        { time: "10:00", en: "Wadi Al Jinn, where cars seem to roll uphill on their own.", th: "พิสูจน์ปรากฏการณ์รถยนต์เคลื่อนที่เองโดยที่ไม่เหยียบคันเร่ง ที่หุบเขาผี (Wadi Al Jinn)" },
        { time: "12:30", en: "Lunch in Madinah.", th: "รับประทานอาหารเที่ยงที่เมดินา" },
        { time: "13:30", en: "The Quba Walkway and the Prophet's Mosque (Al-Masjid an-Nabawi), the second holiest mosque in Islam, built by the Prophet Muhammad.", th: "Quba Walkway และมัสยิดท่านศาสดา (Al Masjid an-Nabawi) มัสยิดศักดิ์สิทธิ์เป็นอันดับ 2 ในโลกมุสลิม สร้างขึ้นโดยศาสดามุฮัมหมัด" },
        { time: "17:30", en: "Sunset on Jabal Uhud, with a panoramic view of Madinah.", th: "ชมพระอาทิตย์ตกที่ยอดเขาอูฮุด (Jabal Uhud) เห็นทั้งเมืองเมดินาแบบพาโนรามา" },
        { time: "19:00", en: "Dinner.", th: "รับประทานอาหารเย็นและกลับเข้าที่พัก" }
      ],
      stay: { en: "Madinah", th: "เมดินา" } },
    { day: 5, photos: ["assets/img/stock/saudi-elephant.jpg", "assets/img/stock/saudi-alula.jpg"], place: { en: "Road to AlUla", th: "เดินทางสู่อัลอุลา" },
      items: [
        { time: "09:00", en: "Leave for AlUla, about 4 hours on the road.", th: "ออกจากที่พักเดินทางไปยัง AlUla ใช้เวลาเดินทางประมาณ 4 ชั่วโมง" },
        { time: "13:00", en: "Lunch in AlUla.", th: "รับประทานอาหารกลางวันที่ AlUla" },
        { time: "14:00", en: "Exploring **AlUla Old Town**:", th: "เที่ยวในเมือง **AlUla Old Town**",
          sub: [
            { en: "AlUla Old Town", th: "AlUla Old Town" },
            { en: "Al Jadidah Arts District", th: "Al Jadidah Arts District" },
            { en: "AlUla Public Library", th: "AlUla Public Library" },
            { en: "Rock & desert sightseeing, including Elephant Rock, AlUla's landmark", th: "Rock & Desert Sightseeing (รวมถึงชมหินช้าง แลนด์มาร์กแห่ง AlUla)" }
          ] },
        { time: "18:00", en: "Sunset at **Harrat Viewpoint**.", th: "ชมพระอาทิตย์ตกที่ **Harrat Viewpoint**" },
        { time: "19:00", en: "Check in at **Caravan by Habitas AlUla**.", th: "เช็คอินที่พัก **Caravan by Habitas AlUla**" }
      ],
      stay: { en: "Caravan by Habitas AlUla", th: "Caravan by Habitas AlUla" } },
    { day: 6, photos: ["assets/img/stock/saudi-hegra.jpg", "assets/img/stock/saudi-maraya.jpg"], place: { en: "Hegra & wellness", th: "เฮกรา & Wellness" },
      items: [
        { time: "06:30", en: "Sunrise yoga.", th: "โยคะดูพระอาทิตย์ตอนเช้า" },
        { time: "08:30", en: "Start the **Hegra Tour**, about 2–3 hours.", th: "เริ่ม **Hegra Tour** ใช้เวลาประมาณ 2–3 ชั่วโมง" },
        { time: "11:30", en: "End of the tour, then lunch.", th: "เสร็จจากทัวร์และรับประทานอาหารกลางวัน" },
        { time: "13:00", en: "**Maraya**, the world's largest mirrored building.", th: "**Maraya** อาคารหุ้มกระจกเงาที่ใหญ่ที่สุดในโลก" },
        { time: "15:00", en: "Back to the resort, with free time to enjoy its facilities.", th: "กลับสู่ที่พัก ช่วงเวลาอิสระในการใช้ facility" },
        { time: "16:30", en: "**Canyon Soundbath**, one of the resort's Our Habitas facilities.", th: "**Canyon Soundbath** 1 ใน facility จากทางที่พักเครือ Our Habitas" },
        { time: "18:30", en: "Dinner.", th: "รับประทานอาหารเย็น" },
        { time: { en: "Night", th: "กลางคืน" }, en: "A **desert campfire** and stargazing.", th: "**แคมป์ไฟทะเลทราย นอนดูดาว**ในยามค่ำคืน" }
      ],
      stay: { en: "Caravan by Habitas AlUla", th: "Caravan by Habitas AlUla" } },
    { day: 7, photos: ["assets/img/stock/saudi-hero.jpg"], place: { en: "Back to Jeddah", th: "กลับสู่เจดดาห์" },
      items: [
        { time: "", en: "Leave AlUla after lunch for the drive back to Jeddah (about 8 hours).", th: "กลับสู่เมืองเจดดาห์ โดยจะออกจากเมืองอัลอุลา (AlUla) หลังรับประทานอาหารเที่ยงเสร็จเรียบร้อย ใช้เวลาขับรถประมาณ 8 ชั่วโมง" }
      ],
      stay: { en: "Jeddah", th: "เจดดาห์" } },
    { day: 8, place: { en: "Departure", th: "เดินทางกลับ" },
      items: [
        { time: "", en: "Airport transfer and the flight home.", th: "ส่งสนามบิน และกลับประเทศไทยโดยสวัสดิภาพ" }
      ],
      stay: null }
  ],

  priceNote: { en: "Per person, twin share. Minimum 4 travellers. International flights not included.",
               th: "ราคาต่อท่าน พักห้องละ 2 ท่าน เดินทางขั้นต่ำ 4 คน ไม่รวมตั๋วเครื่องบินไป-กลับระหว่างประเทศ" },
  included: [
    { en: "4–5 star hotels with breakfast, twin share", th: "ที่พักระดับ 4–5 ดาว พร้อมอาหารเช้า พักห้องละ 2 ท่าน" },
    { en: "Our Habitas facilities at AlUla: yoga, soundbath, bike rental, stargazing and a desert campfire (depending on the day)", th: "การบริการสิ่งอำนวยความสะดวกระดับ Our Habitas ที่ AlUla พร้อมโยคะ soundbath เช่าจักรยาน ดูดาว และแคมป์ไฟทะเลทรายตอนกลางคืน (แล้วแต่วัน)" },
    { en: "The required local tour of Hegra by coach, horse carriage or Land Rover (depending on weather and availability)", th: "ทัวร์ภาคบังคับท้องถิ่นที่ Hegra ด้วยรถโค้ช รถม้าหรือรถ Land Rover (ขึ้นอยู่กับสภาพอากาศและที่ว่าง)" },
    { en: "Car with driver throughout", th: "รถพร้อมคนขับตลอดการเดินทาง" },
    { en: "Fuel, parking and tolls", th: "ค่าน้ำมัน ค่าจอดรถ และค่าทางด่วนตลอดการเดินทาง" },
    { en: "Saudi visa for Thai passport holders", th: "ค่าใช้จ่ายในการทำวีซ่าเข้าประเทศซาอุดิอาระเบีย สำหรับผู้ถือพาสปอร์ตไทย" },
    { en: "Travel accident insurance, cover up to ฿1,000,000", th: "ประกันภัยอุบัติเหตุเดินทางสำหรับบริษัทนำเที่ยว ในวงเงินสูงสุด 1 ล้านบาท" }
  ],
  excluded: [
    { en: "Return international flights", th: "ตั๋วเครื่องบินไป-กลับระหว่างประเทศ" },
    { en: "teamLab Borderless Jeddah ticket", th: "ค่าเข้าชม teamLab Borderless Jeddah" },
    { en: "Lunches and dinners", th: "อาหารมื้อกลางวัน และมื้อเย็น" },
    { en: "Activities not listed in the program", th: "ค่ากิจกรรมอื่นที่ไม่ได้ระบุในโปรแกรม" }
  ],

  difference: [
    { topic: { en: "Group size", th: "ขนาดของกลุ่ม" },
      us: { en: "Small: no more than 5 per vehicle", th: "เล็ก (จำกัดไม่เกิน 5 คนต่อคัน)" },
      them: { en: "Large groups on a coach", th: "รถบัส กลุ่มใหญ่" } },
    { topic: { en: "Timing", th: "เวลา" },
      us: { en: "Flexible, adjusted when something comes up", th: "ยืดหยุ่น ปรับเปลี่ยนได้ เมื่อมีปัญหา" },
      them: { en: "Fixed early starts", th: "บังคับตื่นเช้าตามเวลา" } },
    { topic: { en: "Where you stay", th: "ที่พัก" },
      us: { en: "A world-class 5-star resort in AlUla", th: "รีสอร์ทระดับโลก 5 ดาว ที่เมือง Al Ula" },
      them: { en: "None, or not mentioned", th: "ไม่มี / ไม่ได้กล่าวถึง" } },
    { topic: { en: "The plan", th: "โปรแกรม" },
      us: { en: "Unhurried and free, with time to shop or watch F1", th: "ใช้เวลาได้เต็มที่ อิสระ เปิดโอกาสให้ได้ช้อปปิ้งหรือดู F1" },
      them: { en: "A squeezed schedule", th: "เวลาจำกัด โปรแกรมบีบเวลา" } },
    { topic: { en: "Food", th: "อาหาร" },
      us: { en: "Your choice, change it whenever you like", th: "อิสระ สามารถเปลี่ยนอาหารได้ หากเบื่ออาหารเดิม ๆ" },
      them: { en: "Set menus, no choice", th: "ตามโปรแกรม เลือกไม่ได้" } }
  ],

  suits: [
    { en: "Everyday travellers", th: "นักท่องเที่ยวทั่วไป" },
    { en: "Lovers of a luxury lifestyle", th: "ผู้ชื่นชอบความหรูหรา (Luxury Lifestyle)" },
    { en: "History lovers", th: "ผู้ที่ชื่นชอบประวัติศาสตร์" },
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
    { en: "Drones of every kind must be registered before entering Saudi Arabia.", th: "ประเทศซาอุดิอาระเบียจำเป็นต้องลงทะเบียนก่อนนำโดรนทุกชนิดเข้าประเทศ" },
    { en: "Cards are widely accepted. Bring no more than about ฿10,000 in cash per person.", th: "แนะนำพกเงินสดไปไม่เกินคนละ 10,000 บาท เนื่องจากซาอุดิอาระเบียสามารถทำธุรกรรมผ่านบัตรได้" },
    { en: "Currency: Saudi Riyal (SAR). 1 SAR ≈ 9 THB.", th: "สกุลเงินซาอุดิ ริยาล (SAR) 1 SAR ≈ 9 บาท" },
    { en: "Saudi Arabia is a Muslim country, so there is no pork. Chicken, fish and prawns are easy to find.", th: "ซาอุดิอาระเบียเป็นประเทศมุสลิม จึงไม่มีเนื้อหมู อย่างไรก็ตาม มีไก่ หรืออาหารทะเลอย่างปลา หรือกุ้ง" },
    { en: "Your passport must be valid for more than 6 months on travel dates, with at least 2 blank pages.", th: "หนังสือเดินทางต้องมีอายุคงเหลือมากกว่า 6 เดือน ณ วันเดินทาง และมีหน้าว่างอย่างน้อย 2 หน้า" }
  ]
};
