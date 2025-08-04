const GISAnalyzer = require('./gis-analyzer');

class SatelliteImageAnalyzer extends GISAnalyzer {
  constructor() {
    super();
    this.supportedFormats = ['.jpg', '.jpeg', '.png', '.tiff', '.geotiff'];
  }

  // วิเคราะห์การใช้ประโยชน์ที่ดินจากภาพดาวเทียม
  async analyzeLandCover(imagePath, region = '') {
    try {
      console.log('Analyzing land cover from satellite image...');
      
      const prompt = `
วิเคราะห์การใช้ประโยชน์ที่ดิน (Land Cover) จากภาพดาวเทียมนี้${region ? ` ในพื้นที่ ${region}` : ''}:

กรุณาระบุ:
1. ประเภทการใช้ที่ดิน:
   - พื้นที่เกษตรกรรม (ประเภทพืช)
   - พื้นที่ป่าไม้ (ความหนาแน่น)
   - พื้นที่เมือง/ชุมชน
   - แหล่งน้ำ (แม่น้ำ, ทะเลสาบ, บึง)
   - พื้นที่เปล่า/รกร้าง

2. เปอร์เซ็นต์ของแต่ละประเภท (ถ้าประมาณได้)

3. สภาพพื้นที่:
   - ความชุ่มชื้น
   - ความเป็นเมือง
   - การเข้าถึง

4. การเปลี่ยนแปลงที่สังเกตได้:
   - การขยายตัวของเมือง
   - การตัดไม้ทำลายป่า
   - การเปลี่ยนแปลงพื้นที่เกษตร

5. ข้อเสนอแนะสำหรับการจัดการ
`;

      return await this.analyzeImage(imagePath, prompt);
    } catch (error) {
      console.error('Error analyzing land cover:', error);
      throw error;
    }
  }

  // ตรวจจับการเปลี่ยนแปลงสิ่งแวดล้อม
  async detectEnvironmentalChanges(imagePath, timeReference = '') {
    try {
      console.log('Detecting environmental changes...');
      
      const prompt = `
ตรวจจับการเปลี่ยนแปลงสิ่งแวดล้อมจากภาพดาวเทียมนี้${timeReference ? ` (${timeReference})` : ''}:

มองหา:
1. การตัดไม้ทำลายป่า:
   - พื้นที่ที่มีการตัดไม้
   - ระดับความรุนแรง
   - พื้นที่ที่ได้รับผลกระทบ

2. การขยายตัวของเมือง:
   - พื้นที่ใหม่ที่มีการพัฒนา
   - ทิศทางการขยายตัว
   - ผลกระทบต่อพื้นที่เกษตร

3. การเปลี่ยนแปลงแหล่งน้ำ:
   - การเปลี่ยนแปลงเส้นทางน้ำ
   - การแห้งแล้งหรือน้ำท่วม
   - คุณภาพน้ำ (จากสี)

4. ภัยธรรมชาติ:
   - ไฟป่า
   - น้ำท่วม
   - ดินถล่ม

5. มลพิษ:
   - มลพิษทางน้ำ
   - มลพิษทางอากาศ
   - ขยะหรือของเสีย

6. ระดับความเร่งด่วนในการแก้ไข
`;

      return await this.analyzeImage(imagePath, prompt);
    } catch (error) {
      console.error('Error detecting environmental changes:', error);
      throw error;
    }
  }

  // วิเคราะห์ความเหมาะสมของพื้นที่เกษตร
  async analyzeAgriculturalSuitability(imagePath, cropType = '') {
    try {
      console.log('Analyzing agricultural suitability...');
      
      const prompt = `
วิเคราะห์ความเหมาะสมของพื้นที่เกษตรจากภาพดาวเทียมนี้${cropType ? ` สำหรับการปลูก${cropType}` : ''}:

ประเมิน:
1. ลักษณะภูมิประเทศ:
   - ความลาดชัน
   - ความเรียบของพื้นที่
   - การระบายน้ำ

2. แหล่งน้ำ:
   - ความใกล้ชิดกับแหล่งน้ำ
   - ระบบชลประทาน
   - ความชุ่มชื้นของดิน

3. สภาพพืชปัจจุบัน:
   - ความหนาแน่นของพืชพรรณ
   - สีของดิน (บ่งบอกความอุดมสมบูรณ์)
   - ลักษณะการปลูกพืชที่มีอยู่

4. โครงสร้างพื้นฐาน:
   - การเข้าถึงโดยถนน
   - ความใกล้ชิดกับตลาด
   - โรงเก็บหรือสิ่งอำนวยความสะดวก

5. คะแนนความเหมาะสม (1-10)
6. ข้อเสนอแนะสำหรับการปรับปรุง
`;

      return await this.analyzeImage(imagePath, prompt);
    } catch (error) {
      console.error('Error analyzing agricultural suitability:', error);
      throw error;
    }
  }

  // ตรวจจับภัยธรรมชาติ
  async detectNaturalDisasters(imagePath, disasterType = 'all') {
    try {
      console.log('Detecting natural disasters...');
      
      const disasterPrompts = {
        flood: 'ตรวจจับการน้ำท่วมจากภาพดาวเทียม มองหาพื้นที่ที่มีน้ำท่วมขัง การเปลี่ยนแปลงเส้นทางน้ำ',
        fire: 'ตรวจจับไฟป่าหรือการเผาไหม้ มองหาควันไฟ พื้นที่ที่เผาไหม้ หรือการเปลี่ยนแปลงสีของพื้นที่',
        drought: 'ตรวจจับความแห้งแล้ง มองหาการเปลี่ยนแปลงสีของพืชพรรณ การลดลงของแหล่งน้ำ',
        landslide: 'ตรวจจับดินถล่ม มองหาการเปลี่ยนแปลงของลักษณะภูมิประเทศ พื้นที่ที่ถูกทำลาย',
        all: 'ตรวจจับภัยธรรมชาติทุกประเภทจากภาพดาวเทียม รวมถึงน้ำท่วม ไฟป่า ความแห้งแล้ง และดินถล่ม'
      };

      const basePrompt = disasterPrompts[disasterType] || disasterPrompts.all;
      
      const fullPrompt = `
${basePrompt}

กรุณาวิเคราะห์:
1. ประเภทของภัยธรรมชาติที่พบ
2. ขอบเขตพื้นที่ที่ได้รับผลกระทบ
3. ระดับความรุนแรง (เล็กน้อย/ปานกลาง/รุนแรง)
4. ผลกระทบต่อ:
   - ชุมชน/ที่อยู่อาศัย
   - พื้นที่เกษตรกรรม
   - โครงสร้างพื้นฐาน
   - ทรัพยากรธรรมชาติ
5. ข้อเสนอแนะสำหรับการฟื้นฟู
6. มาตรการป้องกันในอนาคต
`;

      return await this.analyzeImage(imagePath, fullPrompt);
    } catch (error) {
      console.error('Error detecting natural disasters:', error);
      throw error;
    }
  }

  // วิเคราะห์การขยายตัวของเมือง
  async analyzeUrbanExpansion(imagePath, cityName = '') {
    try {
      console.log('Analyzing urban expansion...');
      
      const prompt = `
วิเคราะห์การขยายตัวของเมืองจากภาพดาวเทียมนี้${cityName ? ` ของ${cityName}` : ''}:

วิเคราะห์:
1. รูปแบบการขยายตัว:
   - การขยายแบบกระจาย
   - การขยายตามแนวถนนหลัก
   - การขยายแบบกระชับ

2. พื้นที่ที่มีการพัฒนาใหม่:
   - โครงการที่อยู่อาศัย
   - พื้นที่อุตสาหกรรม
   - ศูนย์การค้า

3. ผลกระทบต่อพื้นที่เดิม:
   - การเปลี่ยนแปลงพื้นที่เกษตร
   - การลดลงของพื้นที่สีเขียว
   - การเปลี่ยนแปลงแหล่งน้ำ

4. โครงสร้างพื้นฐาน:
   - ถนนใหม่
   - ระบบขนส่งสาธารณะ
   - สาธารณูปโภค

5. ความยั่งยืนของการพัฒนา:
   - การวางผังเมือง
   - การจัดการสิ่งแวดล้อม
   - การรักษาพื้นที่สีเขียว

6. ข้อเสนอแนะสำหรับการพัฒนาที่ยั่งยืน
`;

      return await this.analyzeImage(imagePath, fullPrompt);
    } catch (error) {
      console.error('Error analyzing urban expansion:', error);
      throw error;
    }
  }
}

module.exports = SatelliteImageAnalyzer;
