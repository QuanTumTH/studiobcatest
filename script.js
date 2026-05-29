const initialAssets = [
    {
        "id": "212-FND14-7450-006-917/67",
        "name": "เครื่องสำรองไฟฟ้า",
        "brand": "APC",
        "model": "BV1000I-MST",
        "category": "lighting",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "hero.png",
        "status": "available",
        "uid": "E28068941000",
        "cost": "0",
        "serial": "9B2344A41501"
    },
    {
        "id": "212-FND14-7450-006-921/67",
        "name": "เครื่องสำรองไฟฟ้า",
        "brand": "APC",
        "model": "BV1000I-MST",
        "category": "lighting",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "hero.png",
        "status": "available",
        "uid": "E28068941001",
        "cost": "0",
        "serial": "9B2344A20624"
    },
    {
        "id": "212-FND14-7450-006-920/67",
        "name": "เครื่องสำรองไฟฟ้า",
        "brand": "APC",
        "model": "BV1000I-MST",
        "category": "lighting",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "hero.png",
        "status": "available",
        "uid": "E28068941002",
        "cost": "0",
        "serial": "9B2344A20622"
    },
    {
        "id": "212-FND14-7450-014-220/62",
        "name": "จอคอมพิวเตอร์",
        "brand": "ACER",
        "model": "รุ่นทั่วไป",
        "category": "accessories",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941003",
        "cost": "0",
        "serial": "LXLSS0045430B2EE4202"
    },
    {
        "id": "212-FND14-7450-001-222/62",
        "name": "เครื่องคอมพิวเตอร์",
        "brand": "ACER",
        "model": "Veriton M2630G",
        "category": "accessories",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941004",
        "cost": "4990",
        "serial": "VJTST436D00151134052"
    },
    {
        "id": "212-IMM01-9992-001-023/64",
        "name": "ปรับปรุงห้องและตกแต่งภายใน",
        "brand": "ทั่วไป",
        "model": "รุ่นทั่วไป",
        "category": "accessories",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941005",
        "cost": "1037388.96",
        "serial": "N/A"
    },
    {
        "id": "212-IMM04-9991-013-001/64",
        "name": "ระบบสายสัญญาณสำหรับระบบเครือข่ายคอมพิวเตอร์",
        "brand": "ทั่วไป",
        "model": "รุ่นทั่วไป",
        "category": "accessories",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941006",
        "cost": "77000",
        "serial": "N/A"
    },
    {
        "id": "212-IMM04-9991-013-002/64",
        "name": "ระบบสายสัญญาณใยแก้วนำแสงเชื่อมต่อศูนย์กลางระบบเครือข่าย",
        "brand": "ทั่วไป",
        "model": "รุ่นทั่วไป",
        "category": "accessories",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941007",
        "cost": "85000",
        "serial": "N/A"
    },
    {
        "id": "212-IMM07-9991-005-003/64",
        "name": "ปรับปรุงระบบไฟฟ้าแสงสว่าง",
        "brand": "ทั่วไป",
        "model": "รุ่นทั่วไป",
        "category": "lighting",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "hero.png",
        "status": "available",
        "uid": "E28068941008",
        "cost": "553925.74",
        "serial": "N/A"
    },
    {
        "id": "212-IMM07-9991-005-012/64",
        "name": "ติดตั้งระบบปลั๊กไฟ",
        "brand": "ทั่วไป",
        "model": "รุ่นทั่วไป",
        "category": "lighting",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "hero.png",
        "status": "available",
        "uid": "E28068941009",
        "cost": "31400",
        "serial": "N/A"
    },
    {
        "id": "พย7670-004-069",
        "name": "เครื่องพิมพ์เลเซอร์",
        "brand": "Brother",
        "model": "HL-5250DN",
        "category": "accessories",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 1",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941010",
        "cost": "14990",
        "serial": "E68659C6J388436"
    },
    {
        "id": "พย5820-015-029",
        "name": "เครื่องผสมสัณญาณเสียง",
        "brand": "YAMAHA",
        "model": "01V96",
        "category": "audio",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941011",
        "cost": "120000",
        "serial": "JY01353"
    },
    {
        "id": "พย7105-001-001-181(1)",
        "name": "เก้าอี้",
        "brand": "ทั่วไป",
        "model": "รุ่นทั่วไป",
        "category": "accessories",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941012",
        "cost": "0",
        "serial": "N/A"
    },
    {
        "id": "พย7105-001-001-183(1)",
        "name": "เก้าอี้",
        "brand": "ทั่วไป",
        "model": "รุ่นทั่วไป",
        "category": "accessories",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941013",
        "cost": "0",
        "serial": "N/A"
    },
    {
        "id": "พย7105-001-001-193(1)",
        "name": "เก้าอี้",
        "brand": "ทั่วไป",
        "model": "รุ่นทั่วไป",
        "category": "accessories",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941014",
        "cost": "0",
        "serial": "N/A"
    },
    {
        "id": "พย7105-001-001-199(1)",
        "name": "เก้าอี้",
        "brand": "ทั่วไป",
        "model": "รุ่นทั่วไป",
        "category": "accessories",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941015",
        "cost": "0",
        "serial": "N/A"
    },
    {
        "id": "พย7105-001-001-203(1)",
        "name": "เก้าอี้",
        "brand": "ทั่วไป",
        "model": "รุ่นทั่วไป",
        "category": "accessories",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941016",
        "cost": "0",
        "serial": "N/A"
    },
    {
        "id": "พย7105-001-001-205(1)",
        "name": "เก้าอี้อาจารย์ผู้อสน",
        "brand": "ทั่วไป",
        "model": "รุ่นทั่วไป",
        "category": "accessories",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941017",
        "cost": "0",
        "serial": "N/A"
    },
    {
        "id": "พย7105-001-001-208(1)",
        "name": "เก้าอี้",
        "brand": "ทั่วไป",
        "model": "รุ่นทั่วไป",
        "category": "accessories",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941018",
        "cost": "0",
        "serial": "N/A"
    },
    {
        "id": "พย7105-001-001-209(1)",
        "name": "เก้าอี้",
        "brand": "ทั่วไป",
        "model": "รุ่นทั่วไป",
        "category": "accessories",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941019",
        "cost": "0",
        "serial": "N/A"
    },
    {
        "id": "พย7105-001-001-210(1)",
        "name": "เก้าอี้",
        "brand": "ทั่วไป",
        "model": "รุ่นทั่วไป",
        "category": "accessories",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941020",
        "cost": "0",
        "serial": "N/A"
    },
    {
        "id": "พย7105-005-008-050",
        "name": "เก้าอี้ทำงานพนักพิงกลาง มีท้าวแขน",
        "brand": "ทั่วไป",
        "model": "รุ่นทั่วไป",
        "category": "accessories",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941021",
        "cost": "6933.6",
        "serial": "N/A"
    },
    {
        "id": "212-ZFA01-4120-001-357/64",
        "name": "เครื่องปรับอากาศแบบติดผนัง (Wall Type) (Fan coil)",
        "brand": "Carrier",
        "model": "42TSGS010-703",
        "category": "accessories",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 1",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941022",
        "cost": "35642.3",
        "serial": "03200115"
    },
    {
        "id": "217-ZFA01-7110-004-112/61",
        "name": "โต๊ะประชุมกลุ่ม (พร้อมเก้าอี้ 12 ตัว) (จำหน่ายตรวจงบปี62 เฉพาะโต๊ะ)  ยังมีเก้าอี้ 12 ตัว",
        "brand": "ทั่วไป",
        "model": "รุ่นทั่วไป",
        "category": "accessories",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941023",
        "cost": "23000",
        "serial": "N/A"
    },
    {
        "id": "212-ZFA01-7110-005-087/64",
        "name": "โต๊ะควบคุมการออกอากาศ",
        "brand": "ทั่วไป",
        "model": "รุ่นทั่วไป",
        "category": "accessories",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941024",
        "cost": "15000",
        "serial": "N/A"
    },
    {
        "id": "212-ZFA01-7110-005-089/64",
        "name": "โต๊ะสำหรับดำเนินรายการ",
        "brand": "ITK",
        "model": "LK1800-80",
        "category": "accessories",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941025",
        "cost": "40000",
        "serial": "N/A"
    },
    {
        "id": "103-ZFA01-7110-005-108/61",
        "name": "โต๊ะทำงานเจ้าหน้าที่  DT-1615R (รับโอนจากกองกลาง)",
        "brand": "ทั่วไป",
        "model": "รุ่นทั่วไป",
        "category": "accessories",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941026",
        "cost": "25700",
        "serial": "N/A"
    },
    {
        "id": "103-ZFA01-7110-007-160/61",
        "name": "ตู้เก็บเอกสาร  CB-41012 (รับโอนจากกองกลาง)",
        "brand": "ทั่วไป",
        "model": "รุ่นทั่วไป",
        "category": "accessories",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941027",
        "cost": "15420",
        "serial": "N/A"
    },
    {
        "id": "103-ZFA01-7110-005-103/61",
        "name": "โต๊ะทำงานเจ้าหน้าที่  DT-1615L (รับโอนจากกองกลาง)",
        "brand": "ทั่วไป",
        "model": "รุ่นทั่วไป",
        "category": "accessories",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941028",
        "cost": "25700",
        "serial": "N/A"
    },
    {
        "id": "103-ZFA01-7110-005-110/61",
        "name": "โต๊ะทำงานเจ้าหน้าที่  DT-1615R (รับโอนจากกองกลาง)",
        "brand": "ทั่วไป",
        "model": "รุ่นทั่วไป",
        "category": "accessories",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941029",
        "cost": "25700",
        "serial": "N/A"
    },
    {
        "id": "103-ZFA01-7110-005-102/61",
        "name": "โต๊ะทำงานเจ้าหน้าที่  DT-1615L (รับโอนจากกองกลาง)",
        "brand": "ทั่วไป",
        "model": "รุ่นทั่วไป",
        "category": "accessories",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941030",
        "cost": "25700",
        "serial": "N/A"
    },
    {
        "id": "212-ZFA01-7110-030-010/64",
        "name": "เวทียกพื้น",
        "brand": "ทั่วไป",
        "model": "รุ่นทั่วไป",
        "category": "accessories",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941031",
        "cost": "67870",
        "serial": "N/A"
    },
    {
        "id": "212-ZFA01-7110-073-001/64",
        "name": "ม่านกั้นห้อง",
        "brand": "ทั่วไป",
        "model": "รุ่นทั่วไป",
        "category": "accessories",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941032",
        "cost": "80660",
        "serial": "N/A"
    },
    {
        "id": "103-ZFA01-7110-007-155/61",
        "name": "ตู้เก็บเอกสาร  CB-41012 (รับโอนจากกองกลาง)",
        "brand": "ทั่วไป",
        "model": "รุ่นทั่วไป",
        "category": "accessories",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941033",
        "cost": "15420",
        "serial": "N/A"
    },
    {
        "id": "212-ZFA01-4120-001-358/64",
        "name": "เครื่องปรับอากาศแบบติดผนัง (Wall Type) (Condenser)",
        "brand": "Carrier",
        "model": "38TSGS010-703 ขนาดไม่น้อยกว่า 9,000 BTU",
        "category": "accessories",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941034",
        "cost": "0",
        "serial": "03200027"
    },
    {
        "id": "212-ZFA03-5930-033-001/64",
        "name": "ชุดควบคุมภาพและอุปกรณ์แปลงสัญญาณภาพ",
        "brand": "DATA Video",
        "model": "SE-650",
        "category": "accessories",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941035",
        "cost": "50000",
        "serial": "00691439"
    },
    {
        "id": "212-ZFA03-5930-001-147/67",
        "name": "อุปกรณ์บันทึกภาพผ่านเครือข่าย (Network Video Recorder) แบบ 8 ช่อง พร้อมอุปกรณ์ติดตั้ง",
        "brand": "HIKVISION",
        "model": "DS-7608NXI-K2/8P",
        "category": "accessories",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941036",
        "cost": "28000",
        "serial": "AX7709019"
    },
    {
        "id": "217-ZFA03-6760-004-015/61",
        "name": "ไฟถ่ายภาพยนต์แบบ LED (พร้อมขาตั้ง)",
        "brand": "ELECTRA",
        "model": "รุ่น MLL3440A",
        "category": "lighting",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "hero.png",
        "status": "available",
        "uid": "E28068941037",
        "cost": "56500",
        "serial": "81604003"
    },
    {
        "id": "217-ZFA03-6760-004-016/61",
        "name": "ไฟถ่ายภาพยนต์แบบ LED (พร้อมขาตั้ง)",
        "brand": "ELECTRA",
        "model": "รุ่น MLL3440A",
        "category": "lighting",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "hero.png",
        "status": "available",
        "uid": "E28068941038",
        "cost": "56500",
        "serial": "81604004"
    },
    {
        "id": "217-ZFA03-6760-004-002/61",
        "name": "ฟลูออเรสเซนต์ ซอฟท์ ไลท์ (พร้อมขาตั้งไฟและกระเป๋า)",
        "brand": "ELECTRA",
        "model": "รุ่น DLL1776A",
        "category": "lighting",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "hero.png",
        "status": "available",
        "uid": "E28068941039",
        "cost": "33000",
        "serial": "41705203"
    },
    {
        "id": "217-ZFA03-6760-004-003/61",
        "name": "ฟลูออเรสเซนต์ ซอฟท์ ไลท์ (พร้อมขาตั้งไฟและกระเป๋า)",
        "brand": "ELECTRA",
        "model": "รุ่น DLL1776A",
        "category": "lighting",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "hero.png",
        "status": "available",
        "uid": "E28068941040",
        "cost": "33000",
        "serial": "41705204"
    },
    {
        "id": "217-ZFA03-6760-004-001/61",
        "name": "ฟลูออเรสเซนต์ ซอฟท์ ไลท์ (พร้อมขาตั้งไฟและกระเป๋า)",
        "brand": "ELECTRA",
        "model": "รุ่น DLL1776A",
        "category": "lighting",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "hero.png",
        "status": "available",
        "uid": "E28068941041",
        "cost": "33000",
        "serial": "41705202"
    },
    {
        "id": "217-ZFA03-6760-004-004/61",
        "name": "ฟลูออเรสเซนต์ ซอฟท์ ไลท์ (พร้อมขาตั้งไฟและกระเป๋า)",
        "brand": "ELECTRA",
        "model": "รุ่น DLL1776A",
        "category": "lighting",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "hero.png",
        "status": "available",
        "uid": "E28068941042",
        "cost": "33000",
        "serial": "41705205"
    },
    {
        "id": "217-ZFA03-6760-004-013/61",
        "name": "ไฟถ่ายภาพยนต์แบบ LED (พร้อมขาตั้ง)",
        "brand": "ELECTRA",
        "model": "รุ่น MLL3440A",
        "category": "lighting",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "hero.png",
        "status": "available",
        "uid": "E28068941043",
        "cost": "56500",
        "serial": "81604001"
    },
    {
        "id": "217-ZFA03-6760-004-005/61",
        "name": "ฟลูออเรสเซนต์ ซอฟท์ ไลท์ (พร้อมขาตั้งไฟและกระเป๋า)",
        "brand": "ELECTRA",
        "model": "รุ่น DLL1776A",
        "category": "lighting",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "hero.png",
        "status": "available",
        "uid": "E28068941044",
        "cost": "33000",
        "serial": "41705206"
    },
    {
        "id": "217-ZFA03-6760-004-006/61",
        "name": "ฟลูออเรสเซนต์ ซอฟท์ ไลท์ (พร้อมขาตั้งไฟและกระเป๋า)",
        "brand": "ELECTRA",
        "model": "รุ่น DLL1776A",
        "category": "lighting",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "hero.png",
        "status": "available",
        "uid": "E28068941045",
        "cost": "33000",
        "serial": "41705207"
    },
    {
        "id": "217-ZFA03-6760-004-007/61",
        "name": "ไฟถ่ายภาพยนต์ (พร้อมขาตั้ง)",
        "brand": "Aputure",
        "model": "รุ่น LSC120d",
        "category": "lighting",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 1",
        "image": "hero.png",
        "status": "available",
        "uid": "E28068941046",
        "cost": "86000",
        "serial": "6BE01H59459"
    },
    {
        "id": "217-ZFA03-6760-004-009/61",
        "name": "ไฟถ่ายภาพยนต์ (พร้อมขาตั้ง)",
        "brand": "Aputure",
        "model": "รุ่น LSC120d",
        "category": "lighting",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 1",
        "image": "hero.png",
        "status": "available",
        "uid": "E28068941047",
        "cost": "86000",
        "serial": "6BE01X59532"
    },
    {
        "id": "217-ZFA03-6760-004-008/61",
        "name": "ไฟถ่ายภาพยนต์ (พร้อมขาตั้ง)",
        "brand": "Aputure",
        "model": "รุ่น LSC120d",
        "category": "lighting",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 1",
        "image": "hero.png",
        "status": "available",
        "uid": "E28068941048",
        "cost": "86000",
        "serial": "6BE01B59548"
    },
    {
        "id": "217-ZFA03-6760-004-011/61",
        "name": "ไฟถ่ายภาพยนต์ (พร้อมขาตั้ง)",
        "brand": "Aputure",
        "model": "รุ่น LSC120d",
        "category": "lighting",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 1",
        "image": "hero.png",
        "status": "available",
        "uid": "E28068941049",
        "cost": "86000",
        "serial": "6BE01T59427"
    },
    {
        "id": "217-ZFA03-6760-004-018/61",
        "name": "ไฟถ่ายภาพยนต์แบบ LED (พร้อมขาตั้ง)",
        "brand": "ELECTRA",
        "model": "รุ่น MLL3440A",
        "category": "lighting",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "hero.png",
        "status": "available",
        "uid": "E28068941050",
        "cost": "56500",
        "serial": "81604007"
    },
    {
        "id": "217-ZFA03-6760-004-020/61",
        "name": "ไฟถ่ายภาพยนต์แบบ LED (พร้อมขาตั้ง)",
        "brand": "ELECTRA",
        "model": "รุ่น MLL3440A",
        "category": "lighting",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "hero.png",
        "status": "available",
        "uid": "E28068941051",
        "cost": "56500",
        "serial": "81604009"
    },
    {
        "id": "217-ZFA03-6760-004-017/61",
        "name": "ไฟถ่ายภาพยนต์แบบ LED (พร้อมขาตั้ง)",
        "brand": "ELECTRA",
        "model": "รุ่น MLL3440A",
        "category": "lighting",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "hero.png",
        "status": "available",
        "uid": "E28068941052",
        "cost": "56500",
        "serial": "81604006"
    },
    {
        "id": "217-ZFA03-6760-004-019/61",
        "name": "ไฟถ่ายภาพยนต์แบบ LED (พร้อมขาตั้ง)",
        "brand": "ELECTRA",
        "model": "รุ่น MLL3440A",
        "category": "lighting",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "hero.png",
        "status": "available",
        "uid": "E28068941053",
        "cost": "56500",
        "serial": "81604008"
    },
    {
        "id": "212-ZFA03-5835-006-001/67",
        "name": "อุปกรณ์บันทึกเสียงคุณภาพสูงแบบพกพา",
        "brand": "Tascam",
        "model": "Portacapture X8",
        "category": "audio",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 1",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941054",
        "cost": "18880",
        "serial": "2410942"
    },
    {
        "id": "212-ZFA03-5835-006-002/67",
        "name": "อุปกรณ์บันทึกเสียงคุณภาพสูงแบบพกพา",
        "brand": "Tascam",
        "model": "Portacapture X8",
        "category": "audio",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 1",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941055",
        "cost": "18800",
        "serial": "2410943"
    },
    {
        "id": "212-ZFA03-5930-025-005/67",
        "name": "ชุดไฟคู่ CL-600 ไฟสตูดิโอปรับแสงเปลี่ยนสีได้ 360 สี กำลังไฟ 60 วัตต์ พร้อมขาตั้ง 2 เมตร",
        "brand": "LAKRONE",
        "model": "CL-600",
        "category": "lighting",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 1",
        "image": "hero.png",
        "status": "available",
        "uid": "E28068941056",
        "cost": "17485",
        "serial": "N/A"
    },
    {
        "id": "212-ZFA03-5930-025-004/67",
        "name": "ชุดไฟคู่ CL-600 ไฟสตูดิโอปรับแสงเปลี่ยนสีได้ 360 สี กำลังไฟ 60 วัตต์ พร้อมขาตั้ง 2 เมตร",
        "brand": "LAKRONE",
        "model": "CL-600",
        "category": "lighting",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 1",
        "image": "hero.png",
        "status": "available",
        "uid": "E28068941057",
        "cost": "17485",
        "serial": "N/A"
    },
    {
        "id": "217-ZFA03-6760-004-012/61",
        "name": "ไฟถ่ายภาพยนต์ (พร้อมขาตั้ง)",
        "brand": "Aputure",
        "model": "รุ่น LSC120d",
        "category": "lighting",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 1",
        "image": "hero.png",
        "status": "available",
        "uid": "E28068941058",
        "cost": "86000",
        "serial": "6BE01C59585"
    },
    {
        "id": "212-ZFA05-6710-003-016/68",
        "name": "กล้องดิจิตอลพร้อมเลนส์",
        "brand": "Canon",
        "model": "EOS RP RF24-105mm F4-7.1 IS STM KIT",
        "category": "camera",
        "room": "สำนักงานคณะบริหารธุรกิจและนิเทศศาสตร์",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941059",
        "cost": "55000",
        "serial": "733021003352"
    },
    {
        "id": "212-ZFA05-6710-003-017/68",
        "name": "กล้องดิจิตอลพร้อมเลนส์",
        "brand": "Canon",
        "model": "EOS RP RF24-105mm F4-7.1 IS STM KIT",
        "category": "camera",
        "room": "สำนักงานคณะบริหารธุรกิจและนิเทศศาสตร์",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941060",
        "cost": "55000",
        "serial": "733021003091"
    },
    {
        "id": "212-ZFA05-6710-003-018/68",
        "name": "กล้องดิจิตอลพร้อมเลนส์",
        "brand": "Canon",
        "model": "EOS RP RF24-105mm F4-7.1 IS STM KIT",
        "category": "camera",
        "room": "สำนักงานคณะบริหารธุรกิจและนิเทศศาสตร์",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941061",
        "cost": "55000",
        "serial": "733021003080"
    },
    {
        "id": "212-ZFA05-6710-003-019/68",
        "name": "กล้องดิจิตอลพร้อมเลนส์",
        "brand": "Nikon",
        "model": "Digital Camera Z 6II BK SG",
        "category": "camera",
        "room": "สำนักงานคณะบริหารธุรกิจและนิเทศศาสตร์",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941062",
        "cost": "92000",
        "serial": "7235739"
    },
    {
        "id": "212-ZFA05-7730-008-016/66",
        "name": "ชุดกล้องผลิตสื่อมีเดียแบบสร้างสรรค์พร้อมเลนส์ซูมมาตรฐานและอุปกรณ์",
        "brand": "Canon",
        "model": "EOS 200D Mark II Kit 18-55mm. f4-5.6 IS STM",
        "category": "camera",
        "room": "ห้องตลาดหลักทรัพย์ฯ",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941063",
        "cost": "34700",
        "serial": "448075019133"
    },
    {
        "id": "212-ZFA05-7730-008-009/66",
        "name": "ชุดกล้องผลิตสื่อมีเดียแบบสร้างสรรค์พร้อมเลนส์ซูมมาตรฐานและอุปกรณ์",
        "brand": "Canon",
        "model": "EOS 200D Mark II Kit 18-55mm. f4-5.6 IS STM",
        "category": "camera",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 1",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941064",
        "cost": "34700",
        "serial": "448075019129"
    },
    {
        "id": "212-ZFA05-7730-008-010/66",
        "name": "ชุดกล้องผลิตสื่อมีเดียแบบสร้างสรรค์พร้อมเลนส์ซูมมาตรฐานและอุปกรณ์",
        "brand": "Canon",
        "model": "EOS 200D Mark II Kit 18-55mm. f4-5.6 IS STM",
        "category": "camera",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 1",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941065",
        "cost": "34700",
        "serial": "448075019127"
    },
    {
        "id": "212-ZFA05-7730-008-012/66",
        "name": "ชุดกล้องผลิตสื่อมีเดียแบบสร้างสรรค์พร้อมเลนส์ซูมมาตรฐานและอุปกรณ์",
        "brand": "Canon",
        "model": "EOS 200D Mark II Kit 18-55mm. f4-5.6 IS STM",
        "category": "camera",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 1",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941066",
        "cost": "34700",
        "serial": "448075019131"
    },
    {
        "id": "212-ZFA05-7730-008-013/66",
        "name": "ชุดกล้องผลิตสื่อมีเดียแบบสร้างสรรค์พร้อมเลนส์ซูมมาตรฐานและอุปกรณ์",
        "brand": "Canon",
        "model": "EOS 200D Mark II Kit 18-55mm. f4-5.6 IS STM",
        "category": "camera",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 1",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941067",
        "cost": "34700",
        "serial": "448075019134"
    },
    {
        "id": "212-ZFA05-7730-008-015/66",
        "name": "ชุดกล้องผลิตสื่อมีเดียแบบสร้างสรรค์พร้อมเลนส์ซูมมาตรฐานและอุปกรณ์",
        "brand": "Canon",
        "model": "EOS 200D Mark II Kit 18-55mm. f4-5.6 IS STM",
        "category": "camera",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 1",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941068",
        "cost": "34700",
        "serial": "448075019135"
    },
    {
        "id": "212-ZFA05-7730-008-017/66",
        "name": "ชุดกล้องผลิตสื่อมีเดียแบบสร้างสรรค์พร้อมเลนส์ซูมมาตรฐานและอุปกรณ์",
        "brand": "Canon",
        "model": "EOS 200D Mark II Kit 18-55mm. f4-5.6 IS STM",
        "category": "camera",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 1",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941069",
        "cost": "34700",
        "serial": "448075019136"
    },
    {
        "id": "212-ZFA05-7730-008-026/66",
        "name": "เลนส์เทเลซูม",
        "brand": "Canon",
        "model": "EF 70-200mm F4L IS II USM",
        "category": "camera",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 1",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941070",
        "cost": "62800",
        "serial": "1924000226"
    },
    {
        "id": "212-ZFA05-7730-008-011/66",
        "name": "ชุดกล้องผลิตสื่อมีเดียแบบสร้างสรรค์พร้อมเลนส์ซูมมาตรฐานและอุปกรณ์",
        "brand": "Canon",
        "model": "EOS 200D Mark II Kit 18-55mm. f4-5.6 IS STM",
        "category": "camera",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 1",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941071",
        "cost": "34700",
        "serial": "438075002399"
    },
    {
        "id": "212-ZFA05-6710-003-002/68",
        "name": "กล้องดิจิตอล DSLR พร้อมเลนส์",
        "brand": "Canon",
        "model": "EOS",
        "category": "camera",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 1",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941072",
        "cost": "34990",
        "serial": "058031002937"
    },
    {
        "id": "212-ZFA05-6710-003-005/68",
        "name": "กล้องดิจิตอล DSLR พร้อมเลนส์",
        "brand": "Canon",
        "model": "EOS",
        "category": "camera",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 1",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941073",
        "cost": "34990",
        "serial": "058031002920"
    },
    {
        "id": "212-ZFA05-6710-003-004/68",
        "name": "กล้องดิจิตอล DSLR พร้อมเลนส์",
        "brand": "Canon",
        "model": "EOS",
        "category": "camera",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 1",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941074",
        "cost": "34990",
        "serial": "058031002936"
    },
    {
        "id": "212-ZFA05-6710-003-007/68",
        "name": "กล้องดิจิตอล DSLR พร้อมเลนส์",
        "brand": "Canon",
        "model": "EOS",
        "category": "camera",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 1",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941075",
        "cost": "34990",
        "serial": "058031002938"
    },
    {
        "id": "212-ZFA05-6710-003-003/68",
        "name": "กล้องดิจิตอล DSLR พร้อมเลนส์",
        "brand": "Canon",
        "model": "EOS",
        "category": "camera",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 1",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941076",
        "cost": "34990",
        "serial": "058031002942"
    },
    {
        "id": "212-ZFA05-6710-003-006/68",
        "name": "กล้องดิจิตอล DSLR พร้อมเลนส์",
        "brand": "Canon",
        "model": "EOS",
        "category": "camera",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 1",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941077",
        "cost": "34990",
        "serial": "038031000923"
    },
    {
        "id": "212-ZFA05-6760-020-001/67",
        "name": "อุปกรณ์กันสั่นสำหรับกล้อง Gimbal",
        "brand": "DJI",
        "model": "RS 3 Combo",
        "category": "camera",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 1",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941078",
        "cost": "21000",
        "serial": "4ZZCLAJ0089YGV"
    },
    {
        "id": "212-ZFA05-6710-008-001/60",
        "name": "กล้อง 360 องศา",
        "brand": "Samsung",
        "model": "Gear360",
        "category": "camera",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 1",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941079",
        "cost": "10500",
        "serial": "N/A"
    },
    {
        "id": "212-ZFA05-6710-008-002/60",
        "name": "กล้อง 360 องศา",
        "brand": "Samsung",
        "model": "Gear360",
        "category": "camera",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 1",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941080",
        "cost": "10500",
        "serial": "N/A"
    },
    {
        "id": "212-ZFA05-6760-004-002/67",
        "name": "ไฟสตูดิโอปรับแสงเปลี่ยนสีได้ 360 สี",
        "brand": "ทั่วไป",
        "model": "CL-600",
        "category": "lighting",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 1",
        "image": "hero.png",
        "status": "available",
        "uid": "E28068941081",
        "cost": "21050",
        "serial": "N/A"
    },
    {
        "id": "212-ZFA05-6760-020-002/67",
        "name": "อุปกรณ์กันสั่นสำหรับกล้อง Gimbal",
        "brand": "DJI",
        "model": "RS 3 Combo",
        "category": "camera",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 1",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941082",
        "cost": "21000",
        "serial": "4ZZCLAH0089XH1"
    },
    {
        "id": "212-ZFA05-6760-004-001/67",
        "name": "ไฟสตูดิโอปรับแสงเปลี่ยนสีได้ 360 สี",
        "brand": "ทั่วไป",
        "model": "CL-600",
        "category": "lighting",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 1",
        "image": "hero.png",
        "status": "available",
        "uid": "E28068941083",
        "cost": "21050",
        "serial": "N/A"
    },
    {
        "id": "212-ZFA05-7730-008-003/67",
        "name": "เครื่องแปลงสัญญาณภาพ Capture Card แบบภายนอก 4K",
        "brand": "Elgato",
        "model": "HD60X",
        "category": "accessories",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 1",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941084",
        "cost": "11980",
        "serial": "A00XB3332E6H79"
    },
    {
        "id": "212-ZFA05-7730-008-004/67",
        "name": "เครื่องแปลงสัญญาณภาพ Capture Card แบบภายนอก 4K",
        "brand": "Elgato",
        "model": "HD60X",
        "category": "accessories",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 1",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941085",
        "cost": "11980",
        "serial": "A00XB3332E66TP"
    },
    {
        "id": "212-ZFA05-7730-008-014/66",
        "name": "ชุดกล้องผลิตสื่อมีเดียแบบสร้างสรรค์พร้อมเลนส์ซูมมาตรฐานและอุปกรณ์",
        "brand": "Canon",
        "model": "EOS 200D Mark II Kit 18-55mm. f4-5.6 IS STM",
        "category": "camera",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 1",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941086",
        "cost": "34700",
        "serial": "448075019132"
    },
    {
        "id": "212-ZFA05-7730-008-010/58",
        "name": "ขาตั้งกล้องวิดีโอ",
        "brand": "MANFROTTO",
        "model": "MT055*PRO3",
        "category": "camera",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941087",
        "cost": "11500",
        "serial": "N/A"
    },
    {
        "id": "212-ZFA05-7730-008-005/66",
        "name": "กล้องสำหรับงานอุตสาหกรรมภาพยนตร์  พร้อมเลนส์ซูมมาตรฐานและอุปกรณ์จ่ายไฟภายนอกพร้อมชุดอุปกรณ์ต่อพ่วง",
        "brand": "Blackmagic",
        "model": "Pocket Cinema Camera 4K",
        "category": "camera",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941088",
        "cost": "99500",
        "serial": "10440890"
    },
    {
        "id": "212-ZFA05-7730-008-024/66",
        "name": "เลนส์ซูมมุมกว้าง",
        "brand": "Canon",
        "model": "EF 16-35mm f2.8L III USM",
        "category": "camera",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 1",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941089",
        "cost": "88800",
        "serial": "1750001203"
    },
    {
        "id": "212-ZFA05-7730-008-025/66",
        "name": "เลนส์ซูมมาตรฐาน",
        "brand": "Canon",
        "model": "EF 24-70mm F2.8L II USM",
        "category": "camera",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 1",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941090",
        "cost": "74500",
        "serial": "2017000237"
    },
    {
        "id": "212-ZFA05-6710-003-014/68",
        "name": "กล้องดิจิตอลพร้อมเลนส์",
        "brand": "Canon",
        "model": "EOS RP RF24-105mm F4-7.1 IS STM KIT",
        "category": "camera",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 1",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941091",
        "cost": "55000",
        "serial": "763021003003"
    },
    {
        "id": "212-ZFA05-6710-003-015/68",
        "name": "กล้องดิจิตอลพร้อมเลนส์",
        "brand": "Canon",
        "model": "EOS RP RF24-105mm F4-7.1 IS STM KIT",
        "category": "camera",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 1",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941092",
        "cost": "55000",
        "serial": "733021003139"
    },
    {
        "id": "212-ZFA05-7730-008-030/64",
        "name": "กล้องถ่ายวิดีโอ HD",
        "brand": "Panasonic",
        "model": "AG-UX90",
        "category": "camera",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941093",
        "cost": "50000",
        "serial": "LOTRAO465"
    },
    {
        "id": "212-ZFA05-7730-008-035/64",
        "name": "ทีวีมอนิเตอร์พร้อมขาตั้ง",
        "brand": "LG",
        "model": "55UT660H",
        "category": "accessories",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941094",
        "cost": "20000",
        "serial": "102INTX2K329"
    },
    {
        "id": "212-ZFA05-7730-008-040/64",
        "name": "Green screen พร้อมอุปกรณ์",
        "brand": "Lookcamera",
        "model": "Green ProTex",
        "category": "accessories",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941095",
        "cost": "15000",
        "serial": "N/A"
    },
    {
        "id": "212-ZFA05-7730-008-031/64",
        "name": "กล้องถ่ายวิดีโอ HD",
        "brand": "Panasonic",
        "model": "AG-UX90",
        "category": "camera",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941096",
        "cost": "50000",
        "serial": "LOTRAO471"
    },
    {
        "id": "212-ZFA05-7730-008-006/66",
        "name": "ขาตั้งกล้องสำหรับงานถ่ายภาพยนตร์",
        "brand": "Manfrotto",
        "model": "MVK500AM",
        "category": "camera",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941097",
        "cost": "24500",
        "serial": "N/A"
    },
    {
        "id": "212-ZFA05-7730-008-008/66",
        "name": "ขาตั้งกล้องสำหรับงานถ่ายภาพยนตร์",
        "brand": "Manfrotto",
        "model": "MVK500AM",
        "category": "camera",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941098",
        "cost": "24500",
        "serial": "N/A"
    },
    {
        "id": "212-ZFA05-7730-008-029/64",
        "name": "กล้องถ่ายวิดีโอ HD",
        "brand": "Panasonic",
        "model": "AG-UX90",
        "category": "camera",
        "room": "ห้องปฏิบัติการนิเทศศาสตร์ 2",
        "image": "camera.png",
        "status": "available",
        "uid": "E28068941099",
        "cost": "50000",
        "serial": "LOTRAO472"
    }
];

// Persistent State
let assets = JSON.parse(localStorage.getItem("69_assets"));
if (!assets || assets.length < 50) {
    assets = initialAssets;
    localStorage.setItem("69_assets", JSON.stringify(assets));
}
let requests = JSON.parse(localStorage.getItem("69_requests")) || [];
let dbLogs = JSON.parse(localStorage.getItem("69_db_logs")) || [
    "LOG [13:00:00] -- System Database Online. Connected to NAS Database."
];

// Active State
let currentTab = "student-portal";
let activeCategory = "all";
let activeBorrowAssetId = null;
let currentModalAssets = [];
let selectedRequestForScan = null;
let borrowCart = JSON.parse(localStorage.getItem("69_cart")) || {};
let staffActiveQueue = "borrow";
let loggedInStudent = JSON.parse(localStorage.getItem("69_up_student")) || null;

window.checkRegLoginState = function() {
    const gate = document.getElementById("regLoginGate");
    const welcome = document.getElementById("upProfileWelcome");
    
    if (!gate || !welcome) return;
    
    if (loggedInStudent) {
        gate.classList.add("hidden");
        welcome.innerHTML = `
            <div class="up-profile-badge">
                <div class="profile-info">
                    <div class="profile-avatar">UP</div>
                    <div class="profile-details">
                        <strong>นิสิต: ${loggedInStudent.studentName}</strong>
                        <span>รหัสนิสิต: ${loggedInStudent.studentId} • ยืนยันตัวตนผ่านระบบบริการการศึกษา Reg UP แล้ว ✅</span>
                    </div>
                </div>
                <button type="button" class="btn-reg-logout" onclick="handleRegLogout()">🚪 ออกจากระบบ</button>
            </div>
        `;
        welcome.style.display = "block";
    } else {
        gate.classList.remove("hidden");
        welcome.innerHTML = "";
        welcome.style.display = "none";
        
        // Clear cart if logged out
        borrowCart = {};
        localStorage.removeItem("69_cart");
        renderCartTray();
    }
};

window.handleRegLogin = function() {
    const idInput = document.getElementById("regStudentIdInput");
    const passInput = document.getElementById("regPasswordInput");
    
    if (!idInput || !passInput) return;
    
    const studentId = idInput.value.trim();
    const password = passInput.value.trim();
    
    if (!studentId) {
        showToast("⚠️ กรุณากรอกรหัสนิสิต (ชื่อผู้ใช้งาน)", "error");
        return;
    }
    
    if (!password) {
        showToast("⚠️ กรุณากรอกรหัสผ่านระบบบริการการศึกษา", "error");
        return;
    }
    
    // Assign a beautiful mock name
    let studentName = "นิสิต มหาวิทยาลัยพะเยา";
    if (studentId === "6601091234") {
        studentName = "นายวิทยา รักษ์นิเทศ";
    } else if (studentId === "6502084567") {
        studentName = "นางสาวพิมพ์ชนก รุ่งเรือง";
    } else {
        // Fallback mock naming
        studentName = `นาย/นางสาวนิสิต ม.พะเยา (รหัส ${studentId.substring(0, 2)})`;
    }
    
    loggedInStudent = { studentId, studentName };
    localStorage.setItem("69_up_student", JSON.stringify(loggedInStudent));
    
    showToast(`🔑 เข้าสู่ระบบผ่าน Reg UP SSO สำเร็จ! ยินดีต้อนรับคุณ ${studentName}`, "success");
    addDbLog(`AUTH -- Student ${studentId} (${studentName}) successfully logged in via Reg UP SSO.`);
    
    idInput.value = "";
    passInput.value = "";
    
    checkRegLoginState();
    renderStudentGrid();
    playChime("success");
};

window.quickDemoLogin = function(id, name) {
    loggedInStudent = { studentId: id, studentName: name };
    localStorage.setItem("69_up_student", JSON.stringify(loggedInStudent));
    
    showToast(`🔑 ลงชื่อเข้าใช้งาน Demo Account: ${name} สำเร็จ!`, "success");
    addDbLog(`AUTH -- Student ${id} (${name}) authenticated via Educational Services (Quick Demo).`);
    
    checkRegLoginState();
    renderStudentGrid();
    playChime("success");
};

window.handleRegLogout = function() {
    loggedInStudent = null;
    localStorage.removeItem("69_up_student");
    
    showToast("🚪 ออกจากระบบบัญชี Reg UP SSO เรียบร้อยแล้ว", "success");
    addDbLog(`AUTH -- Session terminated. Student logged out.`);
    
    checkRegLoginState();
    renderStudentGrid();
    playChime("beep");
};

// Audio Chime Synthesizer
let audioCtx = null;
function playChime(type = "success") {
    try {
        if (!audioCtx) {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
        
        const now = audioCtx.currentTime;
        if (type === "success") {
            // Happy double note beep (C6 -> E6)
            const osc1 = audioCtx.createOscillator();
            const osc2 = audioCtx.createOscillator();
            const gainNode = audioCtx.createGain();
            osc1.type = "sine";
            osc1.frequency.setValueAtTime(1046.50, now);
            osc2.type = "sine";
            osc2.frequency.setValueAtTime(1318.51, now + 0.08);
            gainNode.gain.setValueAtTime(0.12, now);
            gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
            osc1.connect(gainNode);
            osc2.connect(gainNode);
            gainNode.connect(audioCtx.destination);
            osc1.start(now);
            osc1.stop(now + 0.15);
            osc2.start(now + 0.08);
            osc2.stop(now + 0.3);
        } else if (type === "beep") {
            // RFID scan click sound
            const osc = audioCtx.createOscillator();
            const gainNode = audioCtx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(1200, now);
            gainNode.gain.setValueAtTime(0.15, now);
            gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
            osc.connect(gainNode);
            gainNode.connect(audioCtx.destination);
            osc.start(now);
            osc.stop(now + 0.08);
        } else if (type === "error") {
            // Low double buzz
            const osc = audioCtx.createOscillator();
            const gainNode = audioCtx.createGain();
            osc.type = "sawtooth";
            osc.frequency.setValueAtTime(180, now);
            gainNode.gain.setValueAtTime(0.1, now);
            gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
            osc.connect(gainNode);
            gainNode.connect(audioCtx.destination);
            osc.start(now);
            osc.stop(now + 0.2);
        }
    } catch (e) {
        console.log("Audio not allowed yet.");
    }
}

// Write logs to Simulated phpMyAdmin
function addDbLog(msg) {
    const now = new Date().toLocaleTimeString("th-TH");
    const logStr = `LOG [${now}] -- ${msg}`;
    dbLogs.unshift(logStr);
    if (dbLogs.length > 50) dbLogs.pop();
    
    localStorage.setItem("69_db_logs", JSON.stringify(dbLogs));
    renderDbLogs();
}

function renderDbLogs() {
    const dbMonitor = document.getElementById("dbMonitor");
    if (dbMonitor) {
        dbMonitor.innerHTML = dbLogs.map(log => `<div class="db-row-log">${log}</div>`).join("");
    }
}

// Router/Tab Switcher Engine
window.switchTab = function(tabId) {
    currentTab = tabId;
    
    // Update Tab Buttons
    document.querySelectorAll(".tab-btn").forEach(btn => {
        btn.classList.remove("active");
        if (btn.getAttribute("onclick").includes(tabId)) {
            btn.classList.add("active");
        }
    });
    
    // Update Content Areas
    document.querySelectorAll(".tab-content").forEach(content => {
        content.classList.remove("active");
    });
    document.getElementById(tabId).classList.add("active");
    
    // Specific Tab initializations
    if (tabId === "staff-portal") {
        renderRequestQueue();
        renderDbLogs();
    } else if (tabId === "student-portal") {
        renderStudentGrid();
    } else if (tabId === "db-portal") {
        renderCentralDatabaseTable();
    } else if (tabId === "line-portal") {
        updateLineOADashboard();
    }
    
    playChime("beep");
};

// --- Tab 1: Grouped Student Grid & Shopping Cart Engine ---
function renderStudentGrid() {
    const grid = document.getElementById("studentGrid");
    if (!grid) return;
    grid.innerHTML = "";
    
    const query = document.getElementById("studentSearch").value.toLowerCase();
    
    // Filter raw assets first
    const filteredRaw = assets.filter(asset => {
        const matchesCategory = activeCategory === "all" || asset.category === activeCategory;
        const matchesSearch = asset.name.toLowerCase().includes(query) ||
                              asset.brand.toLowerCase().includes(query) ||
                              asset.model.toLowerCase().includes(query) ||
                              asset.id.toLowerCase().includes(query);
        return matchesCategory && matchesSearch;
    });
    
    // Group assets by brand + name + model to eliminate duplicates
    const groups = {};
    filteredRaw.forEach(asset => {
        const key = `${asset.brand}::${asset.name}::${asset.model}`;
        if (!groups[key]) {
            groups[key] = {
                brand: asset.brand,
                name: asset.name,
                model: asset.model,
                category: asset.category,
                room: asset.room,
                image: asset.image,
                items: []
            };
        }
        groups[key].items.push(asset);
    });
    
    const groupKeys = Object.keys(groups);
    
    if (groupKeys.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 40px 0; color: var(--apple-text-secondary);">
                <p>🔍 ไม่พบครุภัณฑ์ที่ค้นหา</p>
            </div>
        `;
        return;
    }
    
    groupKeys.forEach(key => {
        const group = groups[key];
        // Count total available units in stock
        const availableItems = group.items.filter(item => item.status === "available");
        const stockCount = availableItems.length;
        
        // Get currently selected quantity in cart
        const cartQty = borrowCart[key] || 0;
        
        const card = document.createElement("div");
        card.className = `asset-card ${cartQty > 0 ? 'in-cart' : ''}`;
        
        // Render image badge if selected
        let badgeHtml = "";
        if (cartQty > 0) {
            badgeHtml = `<span class="qty-badge">เลือกแล้ว ${cartQty} ชิ้น</span>`;
        }
        
        // Determine stock availability text
        let stockHtml = "";
        if (stockCount > 0) {
            stockHtml = `<span style="color:var(--apple-green); font-size:11px; font-weight:600;">🟢 พร้อมใช้งาน ${stockCount} เครื่อง</span>`;
        } else {
            stockHtml = `<span style="color:var(--apple-text-secondary); font-size:11px; font-weight:600;">🔴 ถูกยืมหมดคลังชั่วคราว</span>`;
        }
        
        // Build card quantity controls directly on the card!
        let controlHtml = "";
        if (stockCount === 0 && cartQty === 0) {
            controlHtml = `
                <button class="card-btn" style="background-color: var(--apple-border); color: var(--apple-text-secondary); cursor: not-allowed;" disabled>
                    🔒 อุปกรณ์หมดชั่วคราว
                </button>
            `;
        } else if (cartQty === 0) {
            controlHtml = `
                <button class="card-btn btn-borrow" onclick="changeCartItemQty('${key}', 1)">
                    ➕ เลือกยืมครุภัณฑ์
                </button>
            `;
        } else {
            // iOS style plus/minus circular controls directly on card
            const totalInCart = Object.values(borrowCart).reduce((sum, q) => sum + q, 0);
            const plusDisabled = cartQty >= stockCount || totalInCart >= 40 ? "disabled" : "";
            controlHtml = `
                <div class="qty-container">
                    <button type="button" class="qty-btn" onclick="changeCartItemQty('${key}', -1)">−</button>
                    <span class="qty-display">${cartQty}</span>
                    <button type="button" class="qty-btn" onclick="changeCartItemQty('${key}', 1)" ${plusDisabled}>+</button>
                </div>
            `;
        }
        
        card.innerHTML = `
            <div class="card-img-box">
                ${badgeHtml}
                <img src="${group.image}" alt="${group.name}" onerror="this.src='camera.png'">
            </div>
            <div class="card-body">
                <div>
                    <h3 class="card-title">${group.name}</h3>
                    <div class="card-meta" style="margin-bottom: 6px;">
                        ยี่ห้อ: ${group.brand} • รุ่น: ${group.model}<br>
                        ${stockHtml}
                    </div>
                </div>
                ${controlHtml}
            </div>
        `;
        grid.appendChild(card);
    });
    
    // Dynamically refresh the floating cart tray
    renderCartTray();
}

window.changeCartItemQty = function(key, delta) {
    const currentQty = borrowCart[key] || 0;
    const newQty = currentQty + delta;
    
    // Group analysis to verify stock limit
    const parts = key.split("::");
    const brand = parts[0];
    const name = parts[1];
    const model = parts[2];
    
    const matchingAvailable = assets.filter(a => a.brand === brand && a.name === name && a.model === model && a.status === "available");
    const stockCount = matchingAvailable.length;
    
    // Calculate global cart size to enforce 40 cap limit
    const totalInCart = Object.values(borrowCart).reduce((sum, q) => sum + q, 0);
    
    if (newQty > stockCount) {
        showToast("⚠️ ไม่สามารถยืมเกินจำนวนที่ว่างจริงในคลัง", "error");
        return;
    }
    
    if (totalInCart + delta > 40) {
        showToast("⚠️ สามารถยื่นคำขอยืมพร้อมกันสูงสุดรวม 40 ชิ้นต่อใบอนุมัติ", "error");
        return;
    }
    
    if (newQty <= 0) {
        delete borrowCart[key];
    } else {
        borrowCart[key] = newQty;
    }
    
    localStorage.setItem("69_cart", JSON.stringify(borrowCart));
    renderStudentGrid();
    playChime("beep");
};

// Render floating cart tray dock dynamically
window.renderCartTray = function() {
    const tray = document.getElementById("borrowCartTray");
    const listContainer = document.getElementById("cartTrayItems");
    const countLabel = document.getElementById("cartCountLabel");
    if (!tray || !listContainer || !countLabel) return;
    
    const cartEntries = Object.entries(borrowCart);
    const totalCount = Object.values(borrowCart).reduce((sum, q) => sum + q, 0);
    
    if (totalCount === 0) {
        tray.classList.remove("active");
        return;
    }
    
    tray.classList.add("active");
    countLabel.textContent = `เลือกแล้ว ${totalCount} / 40 ชิ้น`;
    
    // Populate mini thumbnails list
    listContainer.innerHTML = "";
    cartEntries.forEach(([key, qty]) => {
        const parts = key.split("::");
        const brand = parts[0];
        const name = parts[1];
        const model = parts[2];
        
        const asset = assets.find(a => a.brand === brand && a.name === name && a.model === model);
        const imgUrl = asset ? asset.image : "camera.png";
        
        const container = document.createElement("div");
        container.className = "cart-thumb-container";
        container.setAttribute("title", `${qty}x ${name} (${model})`);
        
        container.innerHTML = `
            <img src="${imgUrl}" class="cart-thumb" onerror="this.src='camera.png'">
            <span class="cart-thumb-badge">${qty}</span>
        `;
        listContainer.appendChild(container);
    });
};

// Render dynamic review checklist in the modal with quantity controls
window.renderModalAssetsReview = function() {
    const listContainer = document.getElementById("borrowAssetsList");
    const badge = document.getElementById("borrowCountBadge");
    if (!listContainer || !badge) return;
    
    const resolvedAssets = [];
    const cartEntries = Object.entries(borrowCart);
    const groupedResolved = {};
    let totalCount = 0;
    
    for (let [key, qty] of cartEntries) {
        if (qty <= 0) continue;
        const parts = key.split("::");
        const brand = parts[0];
        const name = parts[1];
        const model = parts[2];
        
        const matchingAvailable = assets.filter(a => a.brand === brand && a.name === name && a.model === model && a.status === "available");
        const actualQty = Math.min(qty, matchingAvailable.length);
        
        if (actualQty > 0) {
            groupedResolved[key] = matchingAvailable.slice(0, actualQty);
            totalCount += actualQty;
            for (let i = 0; i < actualQty; i++) {
                resolvedAssets.push(matchingAvailable[i]);
            }
        }
    }
    
    // Save resolved asset IDs to modal state
    currentModalAssets = resolvedAssets.map(a => a.id);
    badge.textContent = `${totalCount} ชิ้น`;
    
    listContainer.innerHTML = "";
    
    if (totalCount === 0) {
        listContainer.innerHTML = `
            <div style="text-align:center; padding:20px; color:var(--apple-text-secondary); font-size:12px;">
                ⚠️ ไม่มีครุภัณฑ์ในรายการคำขอแล้ว
            </div>
        `;
        setTimeout(() => {
            const currentTotal = Object.values(borrowCart).reduce((sum, q) => sum + q, 0);
            if (currentTotal === 0) {
                closeBorrowModal();
            }
        }, 800);
        return;
    }
    
    let index = 1;
    Object.entries(groupedResolved).forEach(([key, items]) => {
        const parts = key.split("::");
        const brand = parts[0];
        const name = parts[1];
        const model = parts[2];
        const qty = items.length;
        
        // Find total available stock of this model
        const totalStock = assets.filter(a => a.brand === brand && a.name === name && a.model === model && a.status === "available").length;
        
        const row = document.createElement("div");
        row.className = "asset-select-row";
        row.style.animation = "fadeIn 0.25s ease-out";
        row.style.backgroundColor = "#ffffff";
        row.style.border = "1px solid rgba(0,0,0,0.04)";
        row.style.borderRadius = "12px";
        row.style.padding = "10px 14px";
        row.style.marginBottom = "8px";
        row.style.display = "flex";
        row.style.flexDirection = "column";
        row.style.gap = "6px";
        
        // Render allocated asset UIDs/IDs
        const assetIdsMarkup = items.map(item => `
            <code style="background-color:rgba(0, 102, 204, 0.05); color:var(--apple-blue); font-family:monospace; font-size:10px; padding:2px 6px; border-radius:4px; font-weight:600;">${item.id}</code>
        `).join(" ");
        
        row.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; width:100%;">
                <div style="display:flex; flex-direction:column; text-align:left; font-size:11px; flex:1; padding-right:8px;">
                    <strong style="color:var(--apple-text-primary); font-size:12px;">${index++}. ${name}</strong>
                    <span style="font-size:10px; color:var(--apple-text-secondary); margin-top:2px;">
                        ยี่ห้อ: ${brand} • รุ่น: ${model}
                    </span>
                </div>
                
                <!-- Direct Qty Controller in Modal -->
                <div class="qty-container" style="width: 80px; height: 28px; padding: 2px;">
                    <button type="button" class="qty-btn" onclick="changeCartItemQtyInModal('${key}', -1)" style="width: 24px; height: 24px; font-size: 11px;">−</button>
                    <span class="qty-display" style="font-size: 12px; width: 22px;">${qty}</span>
                    <button type="button" class="qty-btn" onclick="changeCartItemQtyInModal('${key}', 1)" ${qty >= totalStock ? 'disabled' : ''} style="width: 24px; height: 24px; font-size: 11px;">＋</button>
                </div>
            </div>
            
            <div style="display:flex; align-items:center; flex-wrap:wrap; gap:4px; padding-top:6px; border-top:1px dashed rgba(0,0,0,0.04); margin-top:2px;">
                <span style="font-size:9px; color:var(--apple-text-secondary); font-weight:600;">รหัสครุภัณฑ์:</span>
                <div style="display:flex; flex-wrap:wrap; gap:4px;">
                    ${assetIdsMarkup}
                </div>
            </div>
        `;
        
        listContainer.appendChild(row);
    });
};

// Change cart item quantity inside DMS Modal
window.changeCartItemQtyInModal = function(key, delta) {
    window.changeCartItemQty(key, delta);
    window.renderModalAssetsReview();
};

// Proceed from floating cart tray to review modal
window.proceedToBorrowForm = function() {
    const totalCount = Object.values(borrowCart).reduce((sum, q) => sum + q, 0);
    if (totalCount === 0) {
        showToast("⚠️ กรุณาเลือกครุภัณฑ์ใส่ตะกร้าก่อนดำเนินการ", "error");
        return;
    }
    
    // Check if matching assets are fully available
    const cartEntries = Object.entries(borrowCart);
    let isFullyAvailable = true;
    
    for (let [key, qty] of cartEntries) {
        const parts = key.split("::");
        const brand = parts[0];
        const name = parts[1];
        const model = parts[2];
        
        const matchingAvailable = assets.filter(a => a.brand === brand && a.name === name && a.model === model && a.status === "available");
        
        if (matchingAvailable.length < qty) {
            isFullyAvailable = false;
            break;
        }
    }
    
    if (!isFullyAvailable) {
        showToast("⚠️ อุปกรณ์บางส่วนเพิ่งถูกนิสิตคนอื่นตัดหน้ายืมไปก่อนหน้านี้ กรุณาอัปเดต", "error");
        renderStudentGrid();
        return;
    }
    
    // Render dynamic review checklist in the modal
    window.renderModalAssetsReview();
    
    // Initialize user input fields and open confirmation modal
    const sId = document.getElementById("studentId");
    const sName = document.getElementById("studentName");
    if (sId && sName) {
        if (loggedInStudent) {
            sId.value = loggedInStudent.studentId;
            sId.readOnly = true;
            sId.style.backgroundColor = "var(--apple-bg)";
            sId.style.cursor = "not-allowed";
            
            sName.value = loggedInStudent.studentName;
            sName.readOnly = true;
            sName.style.backgroundColor = "var(--apple-bg)";
            sName.style.cursor = "not-allowed";
        } else {
            sId.value = "";
            sId.readOnly = false;
            sId.style.backgroundColor = "#ffffff";
            sId.style.cursor = "text";
            
            sName.value = "";
            sName.readOnly = false;
            sName.style.backgroundColor = "#ffffff";
            sName.style.cursor = "text";
        }
    }
    
    document.getElementById("borrowModal").classList.add("active");
};

window.closeBorrowModal = function() {
    document.getElementById("borrowModal").classList.remove("active");
    currentModalAssets = [];
};

// Handle DMS submission Form
document.getElementById("borrowForm").addEventListener("submit", function(e) {
    e.preventDefault();
    if (currentModalAssets.length === 0) return;
    
    const studentId = document.getElementById("studentId").value.trim();
    const studentName = document.getElementById("studentName").value.trim();
    const advisor = document.getElementById("advisorSelect").value;
    
    // Double-verify stock availability of selected asset IDs
    const selectedAssetsData = [];
    let containsInvalid = false;
    
    for (let id of currentModalAssets) {
        const asset = assets.find(a => a.id === id);
        if (!asset || asset.status !== "available") {
            containsInvalid = true;
            break;
        }
        selectedAssetsData.push({
            id: asset.id,
            name: asset.name,
            brand: asset.brand,
            model: asset.model,
            uid: asset.uid,
            room: asset.room,
            scanned: false
        });
    }
    
    if (containsInvalid) {
        showToast("⚠️ อุปกรณ์บางส่วนมีนิสิตขอยืมตัดหน้าเรียบร้อยแล้ว กรุณาเลือกชิ้นอื่น", "error");
        return;
    }
    
    const reqId = Math.floor(100000 + Math.random() * 900000);
    
    const newRequest = {
        reqId: reqId,
        studentId: studentId,
        studentName: studentName,
        advisor: advisor,
        assets: selectedAssetsData,
        status: "pending_advisor", // DMS states: pending_advisor, pending_dean, approved_db, completed
        dmsProgress: 0,
        scanned: false,
        createdDate: new Date().toLocaleDateString("th-TH"),
        createdTime: new Date().toLocaleTimeString("th-TH")
    };
    
    requests.push(newRequest);
    localStorage.setItem("69_requests", JSON.stringify(requests));
    
    addDbLog(`DMS DOCUMENT CREATED: Req #${reqId} by student ${studentName} containing ${selectedAssetsData.length} items`);
    
    // Reset shopping cart state & localStorage!
    borrowCart = {};
    localStorage.removeItem("69_cart");
    currentModalAssets = [];
    
    closeBorrowModal();
    renderStudentGrid();
    showToast(`ยื่นใบคำขอยืม ${selectedAssetsData.length} รายการสำเร็จ! รหัสอ้างอิง #${reqId}`, "success");
    playChime("success");
    
    // Suggest switching role to sign off
    setTimeout(() => {
        showToast("💡 แนะนำ: สลับสิทธิ์ผู้ใช้ด้านบนเป็น 'อาจารย์' เพื่อลงนามอนุมัติใบยืมนี้", "info");
    }, 2500);
});

// Simulate the step-by-step document signing
function simulateDmsApproval(reqId) {
    const req = requests.find(r => r.reqId === reqId);
    if (!req) return;
    
    // Step 2: Advisor Approval
    setTimeout(() => {
        if (req.status !== "pending_advisor") return;
        req.status = "pending_dean";
        req.dmsProgress = 1;
        localStorage.setItem("69_requests", JSON.stringify(requests));
        addDbLog(`DMS UPDATE: Advisor approved Req #${reqId}`);
        renderRequestQueue();
        playChime("success");
        showToast(`อาจารย์อนุมัติใบยืม #${reqId} แล้ว! ส่งต่อให้คณบดีลงนาม`);
        
        // Step 3: Dean signature
        setTimeout(() => {
            if (req.status !== "pending_dean") return;
            req.status = "approved_db";
            req.dmsProgress = 2;
            localStorage.setItem("69_requests", JSON.stringify(requests));
            addDbLog(`DMS UPDATE: Dean signed Req #${reqId}. Syncing with NAS Database...`);
            
            // Sync Database
            setTimeout(() => {
                req.dmsProgress = 3;
                localStorage.setItem("69_requests", JSON.stringify(requests));
                addDbLog(`DATABASE SYNC COMPLETE: Req #${reqId} written to NAS tables borrow_requests & borrow_items.`);
                renderRequestQueue();
                playChime("success");
                showToast(`เอกสารอนุมัติเสร็จสิ้น #${reqId}! บันทึกฐานข้อมูล NAS DB สำเร็จ พร้อมสแกน RFID`);
            }, 1000);
            
            renderRequestQueue();
        }, 3000);
    }, 3000);
}

// --- Tab 1: Staff Portal request list & ESP32 ---
// --- Tab 1: Staff Portal request list & ESP32 Dual-Mode Engine ---
window.switchStaffQueue = function(mode) {
    staffActiveQueue = mode;
    
    // Toggle segmented control button highlights
    const btnBorrow = document.getElementById("segBtnBorrow");
    const btnReturn = document.getElementById("segBtnReturn");
    if (btnBorrow && btnReturn) {
        btnBorrow.classList.remove("active");
        btnReturn.classList.remove("active");
        if (mode === "borrow") {
            btnBorrow.classList.add("active");
        } else {
            btnReturn.classList.add("active");
        }
    }
    
    // De-select current request to prevent scanner bugs
    selectedRequestForScan = null;
    
    renderRequestQueue();
    selectRequestForScan(null);
    playChime("beep");
};

function renderRequestQueue() {
    const queue = document.getElementById("requestQueue");
    if (!queue) return;
    queue.innerHTML = "";
    
    if (requests.length === 0) {
        queue.innerHTML = `
            <div style="text-align: center; color: var(--apple-text-secondary); padding: 30px 0;">
                ไม่มีใบคำร้องขอในระบบในปัจจุบัน
            </div>
        `;
        return;
    }
    
    // Filter requests based on mode
    let filteredRequests = [];
    if (staffActiveQueue === "borrow") {
        // Show requests that are pending advisor, pending dean, or approved waiting for scan
        filteredRequests = requests.filter(r => r.status === "pending_advisor" || r.status === "pending_dean" || r.status === "approved_db");
    } else {
        // Show requests that are completed (actively borrowed) or already returned
        filteredRequests = requests.filter(r => r.status === "completed" || r.status === "returned");
    }
    
    if (filteredRequests.length === 0) {
        queue.innerHTML = `
            <div style="text-align: center; color: var(--apple-text-secondary); padding: 30px 0; font-size:12px;">
                ${staffActiveQueue === "borrow" ? 'ไม่มีใบคำร้องขอยืมอุปกรณ์คงค้าง' : 'ไม่มีรายการอุปกรณ์ยืมค้างส่งคืนในสตูดิโอ'}
            </div>
        `;
        return;
    }
    
    // Sort so recent requests are shown first
    const sorted = [...filteredRequests].reverse();
    
    sorted.forEach(req => {
        const item = document.createElement("div");
        item.className = `request-item ${selectedRequestForScan && selectedRequestForScan.reqId === req.reqId ? 'selected' : ''}`;
        item.setAttribute("onclick", `selectRequestForScan(${req.reqId})`);
        
        let statusText = "รออาจารย์อนุมัติ";
        let color = "var(--apple-orange)";
        if (req.status === "pending_dean") {
            statusText = "รอคณบดีลงนาม";
        } else if (req.status === "approved_db") {
            statusText = "อนุมัติแล้ว (รอสแกน RFID)";
            color = "var(--apple-blue)";
        } else if (req.status === "completed") {
            statusText = "กำลังยืม (สแกนผ่านครบ)";
            color = "var(--apple-green)";
        } else if (req.status === "returned") {
            statusText = "คืนคลังสมบูรณ์ (Returned)";
            color = "var(--apple-green)";
        }
        
        let assetSummary = "";
        if (req.assets && req.assets.length > 0) {
            if (req.assets.length === 1) {
                assetSummary = req.assets[0].name;
            } else {
                assetSummary = `${req.assets[0].name} และอื่นๆ รวม ${req.assets.length} ชิ้น`;
            }
        } else {
            assetSummary = req.assetName || "ไม่ระบุ";
        }
        
        item.innerHTML = `
            <div class="req-header">
                <span>ใบยืม #${req.reqId}</span>
                <span style="color: ${color};">${statusText}</span>
            </div>
            <div class="req-body">
                ผู้ยืม: ${req.studentName} (${req.studentId})<br>
                ครุภัณฑ์: ${assetSummary}<br>
                วันที่ส่งเรื่อง: ${req.createdDate} ${req.createdTime}
            </div>
        `;
        queue.appendChild(item);
    });
    
    // Render DMS progress bar for selected request
    renderSelectedRequestTracker();
}

window.selectRequestForScan = function(reqId) {
    selectedRequestForScan = requests.find(r => r.reqId === reqId);
    renderRequestQueue();
    
    // Initialize ESP32 LCD
    const lcd = document.getElementById("esp32LcdScreen");
    const scanButtons = document.getElementById("scanButtons");
    if (!lcd || !scanButtons) return;
    
    if (selectedRequestForScan) {
        // Fallback compatibility check
        if (!selectedRequestForScan.assets) {
            selectedRequestForScan.assets = [{
                id: selectedRequestForScan.assetId,
                name: selectedRequestForScan.assetName,
                model: selectedRequestForScan.assetModel,
                uid: selectedRequestForScan.assetUid,
                scanned: selectedRequestForScan.scanned || false,
                returned: selectedRequestForScan.status === "returned"
            }];
        }
        
        const totalCount = selectedRequestForScan.assets.length;
        
        if (staffActiveQueue === "borrow") {
            const scannedCount = selectedRequestForScan.assets.filter(a => a.scanned).length;
            
            if (selectedRequestForScan.status === "approved_db") {
                lcd.innerHTML = `
                    <span style="color:#ffffff;">DMS APPROVED</span>
                    <span style="font-size:7px; color:var(--apple-text-secondary);">SCANNING: ${scannedCount} / ${totalCount} ITEMS</span>
                `;
                
                // Build dynamic items checklist with action scan buttons
                let checklistHtml = `
                    <div class="scanner-checklist-container">
                        <div class="scanner-checklist-title">📋 ตรวจเช็คสแกน RFID (${scannedCount} / ${totalCount} ชิ้น)</div>
                        <div style="display:flex; flex-direction:column; gap:6px; max-height:150px; overflow-y:auto; padding-right:4px;">
                `;
                
                selectedRequestForScan.assets.forEach((item, idx) => {
                    const isItemScanned = item.scanned;
                    const statusBadge = isItemScanned ? 
                        `<span class="checklist-badge badge-success">✓ สแกนแล้ว</span>` : 
                        `<span class="checklist-badge badge-pending">⌛ รอสแกน</span>`;
                        
                    checklistHtml += `
                        <div class="scanner-checklist-item">
                            <div style="text-align:left; font-size:10px;">
                                <strong>${item.name}</strong><br>
                                <span style="font-size:8px; color:var(--apple-text-secondary);">รุ่น: ${item.model} • UID: ${item.uid}</span>
                            </div>
                            <div style="display:flex; align-items:center; gap:6px;">
                                ${statusBadge}
                                ${!isItemScanned ? `
                                    <button class="scan-item-btn" style="padding:4px 8px; font-size:9px; width:auto; border-radius:6px;" onclick="triggerHardwareScan('${item.id}', ${idx})">
                                        📲 สแกน
                                    </button>
                                ` : ""}
                            </div>
                        </div>
                    `;
                });
                
                checklistHtml += `
                        </div>
                    </div>
                    <button class="reset-sim-btn" style="width:100%; padding:8px; font-size:11px; margin-top:8px;" onclick="triggerInvalidScan()">
                        ❌ ทดสอบสแกนแท็กผิดชิ้น
                    </button>
                `;
                scanButtons.innerHTML = checklistHtml;
                
            } else if (selectedRequestForScan.status === "completed") {
                lcd.innerHTML = `
                    <span style="color:var(--apple-green);">STATUS: OK</span>
                    <span style="font-size:7px; color:#ffffff;">ALL ${totalCount} ITEMS SCANNED</span>
                `;
                scanButtons.innerHTML = `<span style="font-size:12px; color:var(--apple-green); font-weight:600; text-align:center; display:block;">✓ สแกนส่งมอบอุปกรณ์ในโควตานี้เรียบร้อยแล้ว</span>`;
            } else {
                lcd.innerHTML = `
                    <span style="color:var(--apple-orange);">DMS PENDING</span>
                    <span style="font-size:7px; color:var(--apple-text-secondary);">รอคิวเอกสารอนุมัติเสร็จสิ้น</span>
                `;
                scanButtons.innerHTML = `<span style="font-size:11px; color:var(--apple-text-secondary);">กรุณารอระบบ DMS อนุมัติเอกสารเสร็จสิ้น...</span>`;
            }
        } else {
            // RETURN MODE
            const returnedCount = selectedRequestForScan.assets.filter(a => a.returned).length;
            
            if (selectedRequestForScan.status === "completed") {
                lcd.innerHTML = `
                    <span style="color:var(--apple-orange);">RETURN MODE</span>
                    <span style="font-size:7px; color:#ffffff;">RETURNING: ${returnedCount} / ${totalCount} ITEMS</span>
                `;
                
                // Build dynamic return checklist with return action buttons
                let checklistHtml = `
                    <div class="scanner-checklist-container">
                        <div class="scanner-checklist-title">📤 ตรวจเช็ครับคืนคลัง (${returnedCount} / ${totalCount} ชิ้น)</div>
                        <div style="display:flex; flex-direction:column; gap:6px; max-height:150px; overflow-y:auto; padding-right:4px;">
                `;
                
                selectedRequestForScan.assets.forEach((item, idx) => {
                    const isItemReturned = item.returned || false;
                    const statusBadge = isItemReturned ? 
                        `<span class="checklist-badge badge-success">✓ คืนคลังแล้ว</span>` : 
                        `<span class="checklist-badge badge-pending">⌛ รอรับคืน</span>`;
                        
                    checklistHtml += `
                        <div class="scanner-checklist-item">
                            <div style="text-align:left; font-size:10px;">
                                <strong>${item.name}</strong><br>
                                <span style="font-size:8px; color:var(--apple-text-secondary);">รุ่น: ${item.model} • UID: ${item.uid}</span>
                            </div>
                            <div style="display:flex; align-items:center; gap:6px;">
                                ${statusBadge}
                                ${!isItemReturned ? `
                                    <button class="scan-item-btn" style="padding:4px 8px; font-size:9px; width:auto; border-radius:6px; background-color: var(--apple-green);" onclick="triggerReturnScan('${item.id}', ${idx})">
                                        📲 รับคืน
                                    </button>
                                ` : ""}
                            </div>
                        </div>
                    `;
                });
                
                checklistHtml += `
                        </div>
                    </div>
                    <button class="reset-sim-btn" style="width:100%; padding:8px; font-size:11px; margin-top:8px;" onclick="triggerInvalidScan()">
                        ❌ ทดสอบสแกนแท็กผิดชิ้น
                    </button>
                `;
                scanButtons.innerHTML = checklistHtml;
                
            } else if (selectedRequestForScan.status === "returned") {
                lcd.innerHTML = `
                    <span style="color:var(--apple-green);">RETURNED: OK</span>
                    <span style="font-size:7px; color:#ffffff;">ALL ${totalCount} ITEMS RETURNED</span>
                `;
                
                let checklistHtml = `
                    <div class="scanner-checklist-container">
                        <div class="scanner-checklist-title">📤 รายการคืนคลังสำเร็จ (เรียบร้อยครบ)</div>
                        <div style="display:flex; flex-direction:column; gap:6px; max-height:150px; overflow-y:auto;">
                `;
                
                selectedRequestForScan.assets.forEach((item) => {
                    checklistHtml += `
                        <div class="scanner-checklist-item">
                            <div style="text-align:left; font-size:10px;">
                                <strong>${item.name}</strong><br>
                                <span style="font-size:8px; color:var(--apple-text-secondary);">รุ่น: ${item.model}</span>
                            </div>
                            <span class="checklist-badge badge-success">✓ คืนเรียบร้อย</span>
                        </div>
                    `;
                });
                
                checklistHtml += `
                        </div>
                    </div>
                    <div style="font-size:11px; color:var(--apple-green); font-weight:600; text-align:center; margin-top:8px;">✓ รับคืนและซิงค์ข้อมูลสต็อกเรียบร้อยแล้ว</div>
                `;
                scanButtons.innerHTML = checklistHtml;
            }
        }
    } else {
        lcd.innerHTML = `
            <span>ESP32 RFID SCANNER</span>
            <span style="font-size:7px; color:var(--apple-text-secondary);">รอสัญญาณคิวใบยืม...</span>
        `;
        scanButtons.innerHTML = `<span style="font-size:11px; color:var(--apple-text-secondary);">เลือกคิวใบยืมในระบบด้านซ้ายเพื่อทดสอบสแกน</span>`;
    }
};

function renderSelectedRequestTracker() {
    const tracker = document.getElementById("selectedDmsVisualizer");
    if (!tracker) return;
    
    if (!selectedRequestForScan) {
        tracker.innerHTML = `
            <div style="text-align: center; color: var(--apple-text-secondary); font-size: 13px; padding: 20px 0;">
                เลือกรายการใบคำร้องด้านซ้าย เพื่อดูสถานะการอนุมัติ DMS ในระบบ
            </div>
        `;
        return;
    }
    
    const progressPercent = (selectedRequestForScan.dmsProgress / 3) * 100;
    
    tracker.innerHTML = `
        <div style="font-size: 13px; font-weight: 700; margin-bottom: 12px; display: flex; justify-content: space-between;">
            <span>ข้อมูลการอนุมัติใบยืม #${selectedRequestForScan.reqId}</span>
            <span style="color: var(--apple-blue); font-size: 11px;">อาจารย์ผู้ตรวจ: ${selectedRequestForScan.advisor}</span>
        </div>
        <div class="dms-tracker">
            <div class="dms-line">
                <div class="dms-progress" style="width: ${progressPercent}%;"></div>
            </div>
            
            <div class="dms-node ${selectedRequestForScan.dmsProgress >= 0 ? 'completed' : ''} ${selectedRequestForScan.dmsProgress === 0 ? 'active' : ''}">
                <div class="dms-circle">📝</div>
                <div class="dms-lbl">คำร้อง</div>
            </div>
            
            <div class="dms-node ${selectedRequestForScan.dmsProgress >= 1 ? 'completed' : ''} ${selectedRequestForScan.dmsProgress === 1 ? 'active' : ''}">
                <div class="dms-circle">👨‍🏫</div>
                <div class="dms-lbl">ที่ปรึกษา</div>
            </div>
            
            <div class="dms-node ${selectedRequestForScan.dmsProgress >= 2 ? 'completed' : ''} ${selectedRequestForScan.dmsProgress === 2 ? 'active' : ''}">
                <div class="dms-circle">🎓</div>
                <div class="dms-lbl">คณบดี</div>
            </div>
            
            <div class="dms-node ${selectedRequestForScan.dmsProgress >= 3 ? 'completed' : ''} ${selectedRequestForScan.dmsProgress === 3 ? 'active' : ''}">
                <div class="dms-circle">💾</div>
                <div class="dms-lbl">บันทึก NAS</div>
            </div>
        </div>
    `;
}

// Simulating ESP32 Physical Scans for Borrowing
window.triggerHardwareScan = function(assetId, itemIndex) {
    if (!selectedRequestForScan) return;
    
    // Compatibility check
    if (!selectedRequestForScan.assets) {
        selectedRequestForScan.assets = [{
            id: selectedRequestForScan.assetId,
            name: selectedRequestForScan.assetName,
            model: selectedRequestForScan.assetModel,
            uid: selectedRequestForScan.assetUid,
            scanned: false
        }];
    }
    
    const item = selectedRequestForScan.assets[itemIndex];
    if (!item) return;
    
    const asset = assets.find(a => a.id === assetId);
    if (!asset) return;
    
    // 1. ESP32 Visual & audio beep chimes
    playChime("beep");
    const led = document.getElementById("esp32Led");
    const ring = document.getElementById("esp32Ring");
    const lcd = document.getElementById("esp32LcdScreen");
    
    led.classList.add("active");
    ring.classList.add("active");
    
    lcd.innerHTML = `
        <span style="color:#ffffff;">UID: ${item.uid}</span>
        <span style="color:var(--apple-green);">SYNCING W/ NAS DB</span>
    `;
    
    setTimeout(() => {
        led.classList.remove("active");
        ring.classList.remove("active");
        
        // Mark item as scanned
        item.scanned = true;
        
        // Update physical asset status
        asset.status = "borrowed";
        asset.borrowerId = selectedRequestForScan.studentId;
        asset.borrowerName = selectedRequestForScan.studentName;
        asset.borrowDate = selectedRequestForScan.createdDate;
        
        addDbLog(`ESP32 ITEM SCANNED: UID ${item.uid} matched. Asset ${item.model} status set to 'borrowed'.`);
        
        // Check if all items in this request are scanned
        const allScanned = selectedRequestForScan.assets.every(a => a.scanned);
        if (allScanned) {
            selectedRequestForScan.status = "completed";
            selectedRequestForScan.scanned = true;
            
            addDbLog(`ESP32 REQUEST COMPLETED: Req #${selectedRequestForScan.reqId} all items scanned successfully.`);
            addDbLog(`LINE WEBHOOK TRIGGERED: Sending borrow Flex Message for Req #${selectedRequestForScan.reqId}`);
            
            // Send simulated LINE Flex Message
            pushLineFlexNotification(selectedRequestForScan);
            
            showToast("สแกนรับครุภัณฑ์ครบเรียบร้อย! ส่งการแจ้งเตือน LINE แล้ว");
            playChime("success");
        } else {
            showToast(`สแกนผ่านเรียบร้อย: ${item.model}`);
            playChime("success");
        }
        
        // Save state
        localStorage.setItem("69_assets", JSON.stringify(assets));
        localStorage.setItem("69_requests", JSON.stringify(requests));
        
        // Render systems
        renderRequestQueue();
        selectRequestForScan(selectedRequestForScan.reqId);
        
    }, 1200);
};

// Simulating ESP32 Physical Scans for Returning back to warehouse
window.triggerReturnScan = function(assetId, itemIndex) {
    if (!selectedRequestForScan) return;
    
    const item = selectedRequestForScan.assets[itemIndex];
    if (!item) return;
    
    const asset = assets.find(a => a.id === assetId);
    if (!asset) return;
    
    // 1. ESP32 Visual & audio beep chimes
    playChime("beep");
    const led = document.getElementById("esp32Led");
    const ring = document.getElementById("esp32Ring");
    const lcd = document.getElementById("esp32LcdScreen");
    
    led.classList.add("active");
    ring.classList.add("active");
    
    lcd.innerHTML = `
        <span style="color:#ffffff;">UID: ${item.uid}</span>
        <span style="color:var(--apple-green);">RETURNING TO NAS</span>
    `;
    
    setTimeout(() => {
        led.classList.remove("active");
        ring.classList.remove("active");
        
        // Mark item as returned
        item.returned = true;
        
        // Update physical asset status back to available!
        asset.status = "available";
        delete asset.borrowerId;
        delete asset.borrowerName;
        delete asset.borrowDate;
        
        addDbLog(`ESP32 ITEM RETURNED: UID ${item.uid} matched. Asset ${item.model} status set back to 'available'.`);
        
        // Check if all items in this request are returned
        const allReturned = selectedRequestForScan.assets.every(a => a.returned);
        if (allReturned) {
            selectedRequestForScan.status = "returned";
            
            addDbLog(`ESP32 REQUEST CLOSED: Req #${selectedRequestForScan.reqId} all items returned successfully.`);
            addDbLog(`LINE WEBHOOK TRIGGERED: Sending return Flex Message for Req #${selectedRequestForScan.reqId}`);
            
            // Send simulated LINE OA Return Flex Message
            pushLineReturnFlexNotification(selectedRequestForScan);
            
            showToast("รับคืนอุปกรณ์ครบเรียบร้อย! ส่งการแจ้งเตือน LINE เรียบร้อย");
            playChime("success");
        } else {
            showToast(`รับคืนสำเร็จ: ${item.model}`);
            playChime("success");
        }
        
        // Save state
        localStorage.setItem("69_assets", JSON.stringify(assets));
        localStorage.setItem("69_requests", JSON.stringify(requests));
        
        // Render systems
        renderRequestQueue();
        selectRequestForScan(selectedRequestForScan.reqId);
        
    }, 1200);
};

window.triggerInvalidScan = function() {
    playChime("error");
    const led = document.getElementById("esp32Led");
    const lcd = document.getElementById("esp32LcdScreen");
    
    // LED error red
    led.style.backgroundColor = "var(--apple-red)";
    led.style.boxShadow = "0 0 10px var(--apple-red)";
    
    lcd.innerHTML = `
        <span style="color:var(--apple-red);">ERR: WRONG UID</span>
        <span style="font-size: 7px; color:#ffffff;">UID NOT IN REQUEST</span>
    `;
    
    addDbLog("ESP32 SCAN WARNING: Scanned UID did not match the approved DMS document items.");
    
    setTimeout(() => {
        led.style.backgroundColor = "";
        led.style.boxShadow = "";
        selectRequestForScan(selectedRequestForScan ? selectedRequestForScan.reqId : null);
    }, 2500);
    
    showToast("สแกนล้มเหลว! แท็กครุภัณฑ์ไม่ตรงกับใบอนุมัติ", "error");
};

// --- Tab 3: LINE OA Notification System ---
function pushLineFlexNotification(req) {
    const chatArea = document.getElementById("lineChatArea");
    if (!chatArea) return;
    
    // Fallback compatibility check
    const items = req.assets || [{ name: req.assetName, model: req.assetModel, uid: req.assetUid, room: "ไม่ระบุ" }];
    
    let itemsListHtml = "";
    items.forEach((item, idx) => {
        itemsListHtml += `
            <div style="padding: 6px 0; border-bottom: 1px dashed rgba(0,0,0,0.05); text-align: left;">
                <div style="font-weight: 600; font-size: 11px; color: #1d1d1f;">${idx + 1}. ${item.name}</div>
                <div style="font-size: 8px; color: var(--apple-text-secondary);">รุ่น: ${item.model} • UID: ${item.uid}</div>
            </div>
        `;
    });
    
    const bubble = document.createElement("div");
    bubble.className = "flex-bubble active";
    bubble.style.width = "90%";
    bubble.style.alignSelf = "flex-start";
    bubble.style.margin = "8px 0";
    bubble.style.borderLeft = "5px solid var(--apple-green)";
    bubble.style.backgroundColor = "#ffffff";
    bubble.style.padding = "14px";
    bubble.style.borderRadius = "16px";
    bubble.style.boxShadow = "var(--shadow-medium)";
    bubble.style.fontSize = "11px";
    bubble.style.lineHeight = "1.4";
    bubble.style.boxSizing = "border-box";
    bubble.style.animation = "fadeIn 0.25s ease-out";
    bubble.style.textAlign = "left";
    
    bubble.innerHTML = `
        <div style="font-weight: 700; font-size: 13px; color: var(--apple-green); display: flex; justify-content: space-between; margin-bottom: 8px; border-bottom: 1px solid rgba(0,0,0,0.08); padding-bottom: 4px;">
            <span>🟢 ยืมสำเร็จ (DMS Verified)</span>
            <span>ใบยืม #${req.reqId}</span>
        </div>
        
        <div style="font-size: 10px; font-weight: bold; color: var(--apple-text-secondary); margin-bottom: 4px;">
            📦 อุปกรณ์ที่อนุมัติ (${items.length} รายการ):
        </div>
        
        <!-- List of items with a nice max-height/scroll styling to keep bubble neat -->
        <div style="max-height: 120px; overflow-y: auto; margin-bottom: 10px; background-color: var(--apple-bg); padding: 8px; border-radius: 8px; padding-right: 4px;">
            ${itemsListHtml}
        </div>
        
        <div class="line-flex-row" style="display:flex; justify-content:space-between; padding:4px 0; border-top:1px solid rgba(0,0,0,0.04);">
            <span style="color: var(--apple-text-secondary);">รหัสนิสิต:</span>
            <strong style="font-weight:600;">${req.studentId}</strong>
        </div>
        <div class="line-flex-row" style="display:flex; justify-content:space-between; padding:4px 0;">
            <span style="color: var(--apple-text-secondary);">ผู้ยืม:</span>
            <strong style="font-weight:600;">${req.studentName}</strong>
        </div>
        <div class="line-flex-row" style="display:flex; justify-content:space-between; padding:4px 0;">
            <span style="color: var(--apple-text-secondary);">อาจารย์อนุมัติ:</span>
            <strong style="font-weight:600; color: var(--apple-blue);">${req.advisor}</strong>
        </div>
        <div class="line-flex-row" style="display:flex; justify-content:space-between; padding:4px 0;">
            <span style="color: var(--apple-text-secondary);">วันที่ทำรายการ:</span>
            <strong style="font-weight:600;">${req.createdDate} ${req.createdTime}</strong>
        </div>
    `;
    
    chatArea.appendChild(bubble);
    chatArea.scrollTop = chatArea.scrollHeight;
    
    // Ring soft Line alert sounds (soft ding)
    setTimeout(() => {
        playChime("success");
    }, 300);
}

// Simulated LINE OA Return Flex Message
window.pushLineReturnFlexNotification = function(req) {
    const chatArea = document.getElementById("lineChatArea");
    if (!chatArea) return;
    
    const items = req.assets || [];
    let itemsListHtml = "";
    items.forEach((item, idx) => {
        itemsListHtml += `
            <div style="padding: 6px 0; border-bottom: 1px dashed rgba(0,0,0,0.05); text-align: left;">
                <div style="font-weight: 600; font-size: 11px; color:#1d1d1f;">${idx + 1}. ${item.name}</div>
                <div style="font-size: 8px; color: var(--apple-text-secondary);">รุ่น: ${item.model} • คืนเข้าตู้: ${item.room}</div>
            </div>
        `;
    });
    
    const bubble = document.createElement("div");
    bubble.className = "flex-bubble active";
    bubble.style.width = "90%";
    bubble.style.alignSelf = "flex-start";
    bubble.style.margin = "8px 0";
    bubble.style.borderLeft = "5px solid #1db446";
    bubble.style.backgroundColor = "#ffffff";
    bubble.style.padding = "14px";
    bubble.style.borderRadius = "16px";
    bubble.style.boxShadow = "var(--shadow-medium)";
    bubble.style.fontSize = "11px";
    bubble.style.lineHeight = "1.4";
    bubble.style.boxSizing = "border-box";
    bubble.style.animation = "fadeIn 0.25s ease-out";
    bubble.style.textAlign = "left";
    
    bubble.innerHTML = `
        <div style="font-weight: 700; font-size: 13px; color: #1db446; display: flex; justify-content: space-between; margin-bottom: 8px; border-bottom: 1px solid rgba(0,0,0,0.08); padding-bottom: 4px;">
            <span>🟢 คืนสำเร็จ (Return Sync)</span>
            <span>ใบยืม #${req.reqId}</span>
        </div>
        
        <div style="font-size: 10px; font-weight: bold; color: var(--apple-text-secondary); margin-bottom: 4px;">
            📤 รายการส่งคืนกลับเข้าคลัง (${items.length} รายการ):
        </div>
        
        <!-- List of items with a nice max-height/scroll styling to keep bubble neat -->
        <div style="max-height: 120px; overflow-y: auto; margin-bottom: 10px; background-color: var(--apple-bg); padding: 8px; border-radius: 8px; padding-right: 4px;">
            ${itemsListHtml}
        </div>
        
        <div class="line-flex-row" style="display:flex; justify-content:space-between; padding:4px 0; border-top:1px solid rgba(0,0,0,0.04);">
            <span style="color: var(--apple-text-secondary);">รหัสนิสิต:</span>
            <strong style="font-weight:600;">${req.studentId}</strong>
        </div>
        <div class="line-flex-row" style="display:flex; justify-content:space-between; padding:4px 0;">
            <span style="color: var(--apple-text-secondary);">ผู้ส่งคืน:</span>
            <strong style="font-weight:600;">${req.studentName}</strong>
        </div>
        <div class="line-flex-row" style="display:flex; justify-content:space-between; padding:4px 0;">
            <span style="color: var(--apple-text-secondary);">วันที่ส่งคืน:</span>
            <strong style="font-weight:600;">${new Date().toLocaleDateString("th-TH")} ${new Date().toLocaleTimeString("th-TH")}</strong>
        </div>
        <div class="line-flex-row" style="display:flex; justify-content:space-between; padding:4px 0;">
            <span style="color: var(--apple-text-secondary);">ผู้ตรวจสอบ:</span>
            <strong style="font-weight:600; color: var(--apple-blue);">เจ้าหน้าที่ห้องปฏิบัติการ</strong>
        </div>
    `;
    
    chatArea.appendChild(bubble);
    chatArea.scrollTop = chatArea.scrollHeight;
    
    setTimeout(() => {
        playChime("success");
    }, 300);
};

function updateLineOADashboard() {
    // Generate mini chart counts
    const totalCount = assets.length;
    const camerasCount = assets.filter(a => a.category === "camera").length;
    const audioCount = assets.filter(a => a.category === "audio").length;
    const lightingCount = assets.filter(a => a.category === "lighting").length;
    const accessCount = assets.filter(a => a.category === "accessories").length;
    
    // Render dynamic bar heights
    document.getElementById("barCamera").style.height = `${(camerasCount / totalCount) * 80}px`;
    document.getElementById("barAudio").style.height = `${(audioCount / totalCount) * 80}px`;
    document.getElementById("barLighting").style.height = `${(lightingCount / totalCount) * 80}px`;
    document.getElementById("barAccess").style.height = `${(accessCount / totalCount) * 80}px`;
    
    // Add text numbers
    document.getElementById("lblCamera").textContent = `กล้อง (${camerasCount})`;
    document.getElementById("lblAudio").textContent = `เสียง (${audioCount})`;
    document.getElementById("lblLighting").textContent = `ไฟ (${lightingCount})`;
    document.getElementById("lblAccess").textContent = `อุปกรณ์ (${accessCount})`;
}

// --- Tab 4: Central phpMyAdmin NAS DB Editor ---
function renderCentralDatabaseTable() {
    const tbody = document.getElementById("dbTableBody");
    tbody.innerHTML = "";
    
    assets.forEach((asset, idx) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td><strong>${asset.id}</strong></td>
            <td>
                <input type="text" class="db-input" value="${asset.uid}" onchange="updateAssetUid(${idx}, this.value)">
            </td>
            <td>
                <input type="text" class="db-input" value="${asset.name}" onchange="updateAssetName(${idx}, this.value)">
            </td>
            <td>
                <input type="text" class="db-input" value="${asset.model}" onchange="updateAssetModel(${idx}, this.value)">
            </td>
            <td>
                <input type="text" class="db-input" value="${asset.room}" onchange="updateAssetRoom(${idx}, this.value)">
            </td>
            <td>
                <span class="sync-badge">ซิงค์ NAS OK</span>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

window.updateAssetUid = function(idx, val) {
    assets[idx].uid = val.trim();
    localStorage.setItem("69_assets", JSON.stringify(assets));
    addDbLog(`DATABASE UPDATE: Updated asset UID for ${assets[idx].model} -> ${val}`);
    showToast("อัพเดทข้อมูล RFID UID ใน NAS DB เรียบร้อย");
};

window.updateAssetName = function(idx, val) {
    assets[idx].name = val.trim();
    localStorage.setItem("69_assets", JSON.stringify(assets));
    addDbLog(`DATABASE UPDATE: Updated asset Name -> ${val}`);
};

window.updateAssetModel = function(idx, val) {
    assets[idx].model = val.trim();
    localStorage.setItem("69_assets", JSON.stringify(assets));
    addDbLog(`DATABASE UPDATE: Updated asset Model -> ${val}`);
};

window.updateAssetRoom = function(idx, val) {
    assets[idx].room = val.trim();
    localStorage.setItem("69_assets", JSON.stringify(assets));
    addDbLog(`DATABASE UPDATE: Updated asset Room location -> ${val}`);
};

// Return borrowed assets logic
window.returnAssetById = function(assetId) {
    const asset = assets.find(a => a.id === assetId);
    if (!asset) return;
    
    const confirmReturn = confirm(`คุณต้องการยืนยันส่งคืน "${asset.name}" กลับคลังใช่หรือไม่?`);
    if (!confirmReturn) return;
    
    // Update asset
    asset.status = "available";
    localStorage.setItem("69_assets", JSON.stringify(assets));
    
    // Find request and mark returned
    const req = requests.find(r => r.status === "completed" && r.assets && r.assets.some(a => a.id === assetId));
    if (req) {
        // Check if all items in this request are returned
        const reqAssetsStillBorrowed = req.assets.some(ra => {
            const liveAsset = assets.find(a => a.id === ra.id);
            return liveAsset && liveAsset.status === "borrowed";
        });
        
        if (!reqAssetsStillBorrowed) {
            req.status = "returned";
            localStorage.setItem("69_requests", JSON.stringify(requests));
        }
    } else {
        // Fallback for older single asset requests
        const oldReq = requests.find(r => r.assetId === assetId && r.status === "completed");
        if (oldReq) {
            oldReq.status = "returned";
            localStorage.setItem("69_requests", JSON.stringify(requests));
        }
    }
    
    addDbLog(`ESP32 RETURN SUCCESS: Asset ${asset.model} returned. Status set to 'available'.`);
    
    playChime("success");
    renderStudentGrid();
    showToast(`คืนครุภัณฑ์เข้าระบบสำเร็จ: ${asset.brand} ${asset.model}`);
};

// Search & Filter in Student tab
document.getElementById("studentSearch").addEventListener("input", renderStudentGrid);
document.querySelectorAll(".category-pill").forEach(pill => {
    pill.addEventListener("click", function() {
        document.querySelectorAll(".category-pill").forEach(p => p.classList.remove("active"));
        this.classList.add("active");
        activeCategory = this.getAttribute("data-category");
        renderStudentGrid();
    });
});

// Toast System
let toastTimeout = null;
function showToast(text, type = "success") {
    clearTimeout(toastTimeout);
    document.getElementById("toastText").textContent = text;
    
    const dot = document.getElementById("toastDot");
    if (type === "error") {
        dot.style.backgroundColor = "var(--apple-red)";
        dot.style.boxShadow = "0 0 6px var(--apple-red)";
    } else {
        dot.style.backgroundColor = "var(--apple-green)";
        dot.style.boxShadow = "0 0 6px var(--apple-green)";
    }
    
    const toast = document.getElementById("toast");
    toast.classList.add("active");
    
    toastTimeout = setTimeout(() => {
        toast.classList.remove("active");
    }, 4500);
}

// Reset entire simulation
window.resetSimulation = function() {
    const confirmReset = confirm("คุณต้องการล้างประวัติการทำรายการเพื่อเริ่มจำลองใหม่ทั้งหมดใช่หรือไม่?");
    if (!confirmReset) return;
    
    localStorage.removeItem("69_assets");
    localStorage.removeItem("69_requests");
    localStorage.removeItem("69_db_logs");
    localStorage.removeItem("69_cart");
    localStorage.removeItem("69_up_student");
    
    assets = [...initialAssets];
    requests = [];
    dbLogs = ["LOG [13:00:00] -- System Database Online. Connected to NAS Database."];
    
    selectedRequestForScan = null;
    activeCategory = "all";
    borrowCart = {};
    staffActiveQueue = "borrow";
    loggedInStudent = null;
    
    // Reset category tabs
    document.querySelectorAll(".category-pill").forEach(p => p.classList.remove("active"));
    document.getElementById("pillAll").classList.add("active");
    document.getElementById("studentSearch").value = "";
    
    // Hide LINE Flex bubble mockup
    document.getElementById("lineFlexBubble").classList.remove("active");
    
    // Render and switch
    checkRegLoginState();
    renderCartTray();
    playChime("beep");
    switchTab("student-portal");
    showToast("รีเซ็ตระบบจำลองและล้างประวัติ LocalStorage สำเร็จ!");
};

// Webhook testing functions
window.copyWebhookUrl = function() {
    const input = document.getElementById("webhookUrlInput");
    if (!input) return;
    input.select();
    input.setSelectionRange(0, 99999);
    navigator.clipboard.writeText(input.value)
        .then(() => {
            showToast("📋 คัดลอก Webhook URL เรียบร้อยแล้ว!", "success");
            playChime("beep");
        })
        .catch(() => {
            showToast("⚠️ ไม่สามารถคัดลอกได้โดยอัตโนมัติ กรุณากดคัดลอกด้วยตนเอง", "error");
        });
};

window.triggerWebhookTest = function() {
    const urlInput = document.getElementById("webhookUrlInput");
    if (!urlInput) return;
    const url = urlInput.value.trim();
    if (!url) {
        showToast("⚠️ กรุณากรอก Webhook URL", "error");
        return;
    }
    
    // Create rich testing payload
    const payload = {
        event: "borrow_webhook_test",
        timestamp: new Date().toISOString(),
        studentId: "6601091234",
        studentName: "นายวิทยา รักษ์นิเทศ",
        advisor: "อ.อภิชาติ พรหมเทศ",
        items: [
            { id: "EQ-UPS-001", name: "UPS BV1000I-MST", brand: "APC", model: "BV1000I-MST" },
            { id: "EQ-CAM-001", name: "Canon EOS RP", brand: "Canon", model: "EOS RP" }
        ],
        dmsStatus: "approved",
        dmsApprovedAt: new Date().toISOString(),
        system: "Studio 69 Smart Borrow-Return Simulator",
        conversationId: "2c97c8ce-3beb-476b-b9d8-eec1aefd239c"
    };
    
    addDbLog(`WEBHOOK: ยิง POST Request ไปยัง URL ${url}`);
    
    showToast("⚡ กำลังทดสอบส่ง Webhook...", "info");
    
    // Fire asynchronous webhook fetch
    fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(payload),
        mode: "no-cors"
    })
    .then(() => {
        showToast("🚀 ยิง Webhook สำเร็จ! เช็คปลายทางฝั่งเซิร์ฟเวอร์ของคุณ", "success");
        addDbLog(`WEBHOOK Success: ยิงข้อมูลไปที่ ${url} สำเร็จ`);
        playChime("success");
    })
    .catch(err => {
        console.warn("Webhook fetch warning:", err);
        showToast("🚀 ยิง Webhook สำเร็จ (แบบ Asynchronous)!", "success");
        addDbLog(`WEBHOOK Sent: คำสั่งส่งเรียบร้อย (${url})`);
        playChime("success");
    });
};

// Role-Based Access Control State & Logic
let activeUserRole = localStorage.getItem("69_user_role") || "student";

window.changeUserRole = function(role) {
    activeUserRole = role;
    localStorage.setItem("69_user_role", role);
    
    // Update role pills visual
    const roles = ['student', 'advisor', 'staff'];
    roles.forEach(r => {
        const btn = document.getElementById(`roleBtn${r.charAt(0).toUpperCase() + r.slice(1)}`);
        if (btn) {
            if (r === role) {
                btn.style.backgroundColor = "#ffffff";
                btn.style.color = "var(--apple-text-primary)";
                btn.style.boxShadow = "0 1px 3px rgba(0,0,0,0.08)";
            } else {
                btn.style.backgroundColor = "transparent";
                btn.style.color = "var(--apple-text-secondary)";
                btn.style.boxShadow = "none";
            }
        }
    });
    
    // Dynamic tab bar filtering
    const tabsList = document.getElementById("navTabsList");
    if (tabsList) {
        const items = tabsList.getElementsByTagName("li");
        for (let li of items) {
            const tabRole = li.getAttribute("data-role");
            if (tabRole === role) {
                li.style.display = "block";
            } else {
                li.style.display = "none";
            }
        }
    }
    
    // Auto switch to role's primary tab
    if (role === "student") {
        switchTab("student-portal");
    } else if (role === "advisor") {
        switchTab("advisor-portal");
        renderAdvisorQueue();
    } else if (role === "staff") {
        switchTab("staff-portal");
    }
    
    showToast(`👤 สลับโหมดผู้ใช้งานเป็น: ${role === 'student' ? 'นิสิต' : role === 'advisor' ? 'อาจารย์' : 'เจ้าหน้าที่'}`, "success");
    addDbLog(`ROLE -- Switched interface to ${role.toUpperCase()} role.`);
};

window.renderAdvisorQueue = function() {
    const listContainer = document.getElementById("advisorQueueList");
    const badgeCount = document.getElementById("advisorPendingCount");
    const selectedAdvisorSelect = document.getElementById("advisorActiveUserSelect");
    if (!listContainer || !badgeCount || !selectedAdvisorSelect) return;
    
    const selectedAdvisor = selectedAdvisorSelect.value;
    
    // Filter active requests that are pending advisor signature and belong to this advisor
    const pendingReqs = requests.filter(r => r.status === "pending_advisor" && r.advisor === selectedAdvisor);
    
    badgeCount.textContent = `รอการลงนาม: ${pendingReqs.length} รายการ`;
    listContainer.innerHTML = "";
    
    if (pendingReqs.length === 0) {
        listContainer.innerHTML = `
            <div style="text-align:center; padding:30px; color:var(--apple-text-secondary); font-size:12px;">
                🎉 ไม่มีคำขอยืมครุภัณฑ์ที่ต้องพิจารณาอนุมัติของ ${selectedAdvisor} ในเวลานี้
            </div>
        `;
        return;
    }
    
    pendingReqs.forEach(req => {
        const itemRows = req.assets.map(a => `<code style="background-color:rgba(0,102,204,0.05); color:var(--apple-blue); font-family:monospace; font-size:10px; padding:2px 6px; border-radius:4px; margin-right:4px;">${a.id}</code>`).join(" ");
        
        const card = document.createElement("div");
        card.className = "asset-select-row";
        card.style.animation = "fadeIn 0.25s ease-out";
        card.style.backgroundColor = "#ffffff";
        card.style.border = "1px solid rgba(0,0,0,0.06)";
        card.style.borderRadius = "12px";
        card.style.padding = "14px";
        card.style.marginBottom = "10px";
        card.style.display = "flex";
        card.style.flexDirection = "column";
        card.style.gap = "8px";
        
        card.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; width:100%;">
                <div style="text-align:left;">
                    <span style="font-size:10px; font-weight:700; color:var(--apple-orange); text-transform:uppercase; letter-spacing:0.5px;">คำขอรอนุมัติ #${req.reqId}</span>
                    <h4 style="margin:2px 0 0 0; font-size:13px; color:var(--apple-text-primary);">ผู้ยื่น: ${req.studentName} (${req.studentId})</h4>
                    <span style="font-size:9px; color:var(--apple-text-secondary);">ยื่นเมื่อ: ${req.createdDate} เวลา ${req.createdTime}</span>
                </div>
                
                <div style="display:flex; gap:6px;">
                    <button type="button" class="btn-borrow" onclick="approveRequestByAdvisor(${req.reqId})" style="background-color:var(--apple-green); color:#ffffff; border:none; border-radius:8px; padding:6px 12px; font-size:10px; font-weight:600; cursor:pointer; transition:all var(--transition);">
                        ✅ อนุมัติยืม
                    </button>
                    <button type="button" class="btn-borrow" onclick="rejectRequestByAdvisor(${req.reqId})" style="background-color:var(--apple-red); color:#ffffff; border:none; border-radius:8px; padding:6px 12px; font-size:10px; font-weight:600; cursor:pointer; transition:all var(--transition);">
                        ❌ ปฏิเสธ
                    </button>
                </div>
            </div>
            
            <div style="padding-top:8px; border-top:1px dashed rgba(0,0,0,0.05); margin-top:2px;">
                <div style="font-size:10px; color:var(--apple-text-secondary); font-weight:600; margin-bottom:4px;">รายการอุปกรณ์ที่จะเบิก (${req.assets.length} เครื่อง):</div>
                <div style="display:flex; flex-wrap:wrap; gap:4px;">
                    ${itemRows}
                </div>
            </div>
        `;
        
        listContainer.appendChild(card);
    });
};

window.approveRequestByAdvisor = function(reqId) {
    const req = requests.find(r => r.reqId === reqId);
    if (!req) return;
    
    req.status = "pending_dean";
    req.dmsProgress = 1;
    localStorage.setItem("69_requests", JSON.stringify(requests));
    
    addDbLog(`DMS SIGN-OFF: Advisor approved Req #${reqId}`);
    renderAdvisorQueue();
    playChime("success");
    showToast(`ลงนามอนุมัติใบยืม #${reqId} สำเร็จ! เรื่องถูกส่งต่อให้คณบดีอนุมัติอัตโนมัติ`);
    
    // Auto progress Stage 3 (Dean) -> Stage 4 (DB NAS Sync)
    setTimeout(() => {
        if (req.status !== "pending_dean") return;
        req.status = "approved_db";
        req.dmsProgress = 2;
        localStorage.setItem("69_requests", JSON.stringify(requests));
        addDbLog(`DMS UPDATE: Dean signed Req #${reqId}. Syncing with NAS Database...`);
        
        setTimeout(() => {
            req.dmsProgress = 3;
            localStorage.setItem("69_requests", JSON.stringify(requests));
            addDbLog(`DATABASE SYNC COMPLETE: Req #${reqId} written to NAS tables borrow_requests & borrow_items.`);
            playChime("success");
            showToast(`DMS อนุมัติเสร็จสิ้น #${reqId}! สังเกตคลังสินค้าคิวจ่ายของ ESP32 ได้แล้ว`);
        }, 1000);
    }, 2500);
};

window.rejectRequestByAdvisor = function(reqId) {
    const req = requests.find(r => r.reqId === reqId);
    if (!req) return;
    
    req.status = "rejected";
    req.dmsProgress = -1;
    localStorage.setItem("69_requests", JSON.stringify(requests));
    
    addDbLog(`DMS REJECTED: Req #${reqId} rejected by Advisor.`);
    renderAdvisorQueue();
    playChime("beep");
    showToast(`ปฏิเสธคำร้องขอเบิกครุภัณฑ์ #${reqId} แล้ว`, "error");
};

window.sendLineMessage = function() {
    const input = document.getElementById("lineChatInput");
    if (!input) return;
    
    const query = input.value.trim();
    if (!query) return;
    
    // Clear input
    input.value = "";
    
    const chatArea = document.getElementById("lineChatArea");
    if (!chatArea) return;
    
    // 1. Render User Message bubble
    const userRow = document.createElement("div");
    userRow.className = "chat-bubble user";
    userRow.textContent = query;
    chatArea.appendChild(userRow);
    chatArea.scrollTop = chatArea.scrollHeight;
    
    // 2. Play subtle chime
    playChime("beep");
    
    // 3. Render Gemini Typing Indicator bubble
    const typingRow = document.createElement("div");
    typingRow.className = "chat-avatar-container";
    typingRow.id = "geminiTypingIndicator";
    typingRow.style.display = "flex";
    typingRow.style.gap = "6px";
    typingRow.style.alignSelf = "flex-start";
    
    typingRow.innerHTML = `
        <div class="gemini-avatar">★</div>
        <div class="chat-bubble gemini-agent" style="display:flex; align-items:center; gap: 4px;">
            <div class="typing-indicator">
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
            </div>
            <span style="font-size:10px; color:var(--apple-text-secondary); margin-left:2px;">Gemini กำลังค้นฐานข้อมูล...</span>
        </div>
    `;
    chatArea.appendChild(typingRow);
    chatArea.scrollTop = chatArea.scrollHeight;
    
    // 4. Delay answer by 1.2 seconds for realistic thinking feel
    setTimeout(() => {
        // Remove typing indicator
        const indicator = document.getElementById("geminiTypingIndicator");
        if (indicator) indicator.remove();
        
        // Generate database-driven answer
        const responseText = processGeminiRAGQuery(query);
        
        // Render Gemini Response bubble
        const geminiRow = document.createElement("div");
        geminiRow.className = "chat-avatar-container";
        geminiRow.style.display = "flex";
        geminiRow.style.gap = "6px";
        geminiRow.style.alignSelf = "flex-start";
        
        geminiRow.innerHTML = `
            <div class="gemini-avatar">★</div>
            <div class="chat-bubble gemini-agent">
                ${responseText}
            </div>
        `;
        chatArea.appendChild(geminiRow);
        chatArea.scrollTop = chatArea.scrollHeight;
        
        // Play success chime
        playChime("success");
    }, 1200);
};

// Local Gemini RAG Engine
function processGeminiRAGQuery(query) {
    const q = query.toLowerCase();
    
    // Log in database logs
    addDbLog(`GEMINI AI AGENT: ค้นหาด้วย RAG: "${query}"`);
    
    const greeting = "จากการสืบค้นข้อมูลหลักของห้องปฏิบัติการสตูดิโอ 69 ในขณะนี้ พบข้อมูลดังนี้ค่ะ:<br><br>";
    
    // --- 1. SEARCH FOR STUDENTS (Checks requests & borrowed items) ---
    let matchedStudentId = null;
    let matchedStudentName = null;
    
    // Extract 10-digit ID if present
    const idMatch = q.match(/\b\d{10}\b/);
    if (idMatch) {
        matchedStudentId = idMatch[0];
    } else {
        // Scan requests to match studentName in query
        const knownStudents = [...new Set(requests.map(r => r.studentName))];
        for (let name of knownStudents) {
            const parts = name.split(" ");
            const firstName = parts[0]?.toLowerCase();
            const lastName = parts[1]?.toLowerCase();
            if (q.includes(firstName) || (lastName && q.includes(lastName))) {
                matchedStudentName = name;
                const req = requests.find(r => r.studentName === name);
                if (req) matchedStudentId = req.studentId;
                break;
            }
        }
    }
    
    if (matchedStudentId) {
        // Find their active borrows (status "completed")
        const activeRequests = requests.filter(r => r.studentId === matchedStudentId && r.status === "completed");
        const studentName = activeRequests[0]?.studentName || matchedStudentName || `นิสิตรหัส ${matchedStudentId}`;
        
        if (activeRequests.length === 0) {
            return `${greeting}นิสิต <strong>คุณ${studentName} (รหัส ${matchedStudentId})</strong> 🟢 ไม่มีรายการค้างส่งคืนครุภัณฑ์ในเวลานี้ค่ะ`;
        }
        
        let listMarkup = "";
        let index = 1;
        activeRequests.forEach(req => {
            req.assets.forEach(a => {
                listMarkup += `<br> ${index++}. <strong>${a.name}</strong> (รหัสคลัง: <code>${a.id}</code> • รุ่น: ${a.model})`;
            });
        });
        
        return `${greeting}นิสิต <strong>คุณ${studentName} (รหัส ${matchedStudentId})</strong> มีรายการครุภัณฑ์ค้างส่งคืนทั้งหมด <strong>${index - 1} เครื่อง</strong> ดังนี้ค่ะ:${listMarkup}`;
    }
    
    // --- 2. SEARCH FOR SPECIFIC ASSET ID LOOKUP ---
    const assetIdMatch = q.match(/eq-[a-z]+-\d+/);
    if (assetIdMatch) {
        const id = assetIdMatch[0].toUpperCase();
        const asset = assets.find(a => a.id === id);
        
        if (!asset) {
            return `❌ ไม่พบข้อมูลครุภัณฑ์รหัส <code>${id}</code> ในฐานข้อมูลระบบหลักค่ะ กรุณาตรวจสอบรหัสใหม่อีกครั้งนะคะ`;
        }
        
        const statusText = asset.status === "available" ? "🟢 ว่างพร้อมใช้งาน (Available)" : "🔴 ถูกยืมตัวใช้งาน (Borrowed)";
        return `
            ${greeting}ข้อมูลครุภัณฑ์รหัส <code>${asset.id}</code>:<br>
            • <strong>ชื่อครุภัณฑ์</strong>: ${asset.name}<br>
            • <strong>ยี่ห้อ/รุ่น</strong>: ${asset.brand} / ${asset.model}<br>
            • <strong>สถานที่จัดเก็บ</strong>: ${asset.room}<br>
            • <strong>สถานะปัจจุบัน</strong>: <strong>${statusText}</strong>
        `;
    }
    
    // --- 3. CHECK CATEGORY AVAILABLE INVENTORY OR STOCK ---
    if (q.includes("กล้อง") || q.includes("camera") || q.includes("เลนส์") || q.includes("canon")) {
        const cameras = assets.filter(a => a.category === "camera");
        const available = cameras.filter(a => a.status === "available");
        return generateInventoryReport("กล้องและเลนส์", cameras.length, available);
    }
    
    if (q.includes("เสียง") || q.includes("audio") || q.includes("ไมค์") || q.includes("สำรองไฟ") || q.includes("ups") || q.includes("apc")) {
        const audios = assets.filter(a => a.category === "audio");
        const available = audios.filter(a => a.status === "available");
        return generateInventoryReport("เครื่องเสียงและอุปกรณ์เสริม", audios.length, available);
    }
    
    if (q.includes("ไฟ") || q.includes("lighting") || q.includes("godox")) {
        const lights = assets.filter(a => a.category === "lighting");
        const available = lights.filter(a => a.status === "available");
        return generateInventoryReport("ไฟสตูดิโอและขาตั้ง", lights.length, available);
    }
    
    if (q.includes("ว่างกี่") || q.includes("เหลืออะไร") || q.includes("ครุภัณฑ์ทั้งหมด") || q.includes("สต็อก") || q.includes("มีอะไรว่าง") || q.includes("เช็คของ")) {
        const total = assets.length;
        const available = assets.filter(a => a.status === "available");
        return `
            ${greeting}สรุปภาพรวมจำนวนครุภัณฑ์ในสตูดิโอ 69 ทั้งหมด:<br>
            • <strong>จำนวนครุภัณฑ์ทั้งหมด</strong>: ${total} เครื่อง<br>
            • <strong>ว่างพร้อมใช้งานจริง</strong>: <strong>${available.length} เครื่อง</strong><br>
            • <strong>อยู่ระหว่างการถูกยืมขณะนี้</strong>: ${total - available.length} เครื่อง<br><br>
            *เคล็ดลับ: พิมพ์จำพวก <em>"กล้อง", "ไฟ", "เสียง"</em> เพื่อเรียกดูแยกหมวดหมู่ได้เลยค่ะ*
        `;
    }
    
    function generateInventoryReport(categoryName, total, availableList) {
        if (availableList.length === 0) {
            return `${greeting}หมวดหมู่ <strong>${categoryName}</strong> (ทั้งหมด ${total} เครื่อง) 🔴 <strong>ขณะนี้ถูกยืมหมดคลังแล้วค่ะ</strong> ไม่มีเครื่องว่างพร้อมใช้งาน`;
        }
        
        let listMarkup = "";
        const groups = {};
        availableList.forEach(a => {
            const key = `${a.brand} ${a.model}`;
            if (!groups[key]) groups[key] = [];
            groups[key].push(a.id);
        });
        
        Object.entries(groups).forEach(([model, ids]) => {
            listMarkup += `<br>• <strong>${model}</strong>: ว่าง ${ids.length} เครื่อง (รหัส: ${ids.map(id => `<code>${id}</code>`).join(", ")})`;
        });
        
        return `${greeting}หมวดหมู่ <strong>${categoryName}</strong> (ทั้งหมด ${total} เครื่อง) มีครุภัณฑ์ <strong>🟢 ว่างพร้อมใช้ ${availableList.length} เครื่อง</strong> ดังนี้ค่ะ:${listMarkup}`;
    }
    
    // --- 4. STRICT OUT-OF-CONTEXT GUARD (Strict RAG limitation) ---
    return `
        ขออภัยด้วยนะคะบอท <strong>Gemini AI Agent</strong> ได้รับการตั้งค่าความปลอดภัยให้ดึงข้อมูลความรู้ตามสลัก RAG **เฉพาะเรื่องครุภัณฑ์และการทำรายการยืม-คืนจากฐานข้อมูลสตูดิโอ 69 เท่านั้นค่ะ** 
        <br><br>
        เพื่อความปลอดภัยและความถูกต้องของคำตอบ หนูไม่สามารถตอบคำถามทั่วไปหรือให้ทักษะภายนอกระบบหลักได้ค่ะ ขออภัยในความไม่สะดวกนะคะ 🙏
    `;
}

// Initial setup
checkRegLoginState();
changeUserRole(activeUserRole);
renderStudentGrid();
