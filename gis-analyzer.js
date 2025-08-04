const GeminiClient = require('./gemini-client');
const fs = require('fs');
const path = require('path');

class GISAnalyzer extends GeminiClient {
  constructor() {
    super();
    this.coordinateSystem = 'WGS84'; // ระบบพิกัดมาตรฐาน
  }

  // 1. วิเคราะห์ข้อมูลพิกัด GPS
  async analyzeGPSCoordinates(coordinates, description = '') {
    try {
      console.log('Analyzing GPS coordinates...');
      
      const prompt = `
วิเคราะห์ข้อมูลพิกัด GPS นี้:
${coordinates.map(coord => `ละติจูด: ${coord.lat}, ลองจิจูด: ${coord.lng}${coord.name ? ` (${coord.name})` : ''}`).join('\n')}

${description ? `บริบทเพิ่มเติม: ${description}` : ''}

กรุณาวิเคราะห์:
1. ตำแหน่งทางภูมิศาสตร์
2. ลักษณะภูมิประเทศที่น่าจะเป็น
3. สภาพภูมิอากาศโดยทั่วไป
4. การใช้ประโยชน์ที่เหมาะสม
5. ข้อมูลทางประวัติศาสตร์หรือวัฒนธรรม (ถ้ามี)
`;

      return await this.generateText(prompt);
    } catch (error) {
      console.error('Error analyzing GPS coordinates:', error);
      throw error;
    }
  }

  // 2. วิเคราะห์รูปภาพดาวเทียม
  async analyzeSatelliteImage(imagePath, analysisType = 'general') {
    try {
      console.log('Analyzing satellite image...');
      
      const analysisPrompts = {
        general: 'วิเคราะห์ภาพดาวเทียมนี้ โดยระบุลักษณะภูมิประเทศ การใช้ที่ดิน และสิ่งที่น่าสนใจ',
        landuse: 'วิเคราะห์การใช้ประโยชน์ที่ดินจากภาพดาวเทียมนี้ แยกประเภทพื้นที่เกษตร เมือง ป่าไม้ และน้ำ',
        environmental: 'วิเคราะห์สภาพแวดล้อมจากภาพดาวเทียมนี้ ดูการเปลี่ยนแปลง มลพิษ หรือปัญหาสิ่งแวดล้อม',
        urban: 'วิเคราะห์การพัฒนาเมืองจากภาพดาวเทียมนี้ ดูโครงสร้างพื้นฐาน การขยายตัวของเมือง',
        agriculture: 'วิเคราะห์พื้นที่เกษตรกรรมจากภาพดาวเทียมนี้ ดูประเภทพืชผล สภาพการเจริญเติบโต'
      };

      const prompt = analysisPrompts[analysisType] || analysisPrompts.general;
      return await this.analyzeImage(imagePath, prompt);
    } catch (error) {
      console.error('Error analyzing satellite image:', error);
      throw error;
    }
  }

  // 3. วิเคราะห์ข้อมูล GeoJSON
  async analyzeGeoJSON(geoJsonData, analysisType = 'general') {
    try {
      console.log('Analyzing GeoJSON data...');
      
      const geoJsonString = typeof geoJsonData === 'string' ? geoJsonData : JSON.stringify(geoJsonData, null, 2);
      
      const prompt = `
วิเคราะห์ข้อมูล GeoJSON นี้:

${geoJsonString}

กรุณาวิเคราะห์:
1. ประเภทของข้อมูลทางภูมิศาสตร์
2. พื้นที่ครอบคลุม
3. ลักษณะเรขาคณิต (Point, LineString, Polygon)
4. คุณสมบัติ (Properties) ที่สำคัญ
5. การใช้งานที่เหมาะสม
6. ข้อเสนอแนะสำหรับการวิเคราะห์เพิ่มเติม
`;

      return await this.generateText(prompt);
    } catch (error) {
      console.error('Error analyzing GeoJSON:', error);
      throw error;
    }
  }

  // 4. สร้างรายงานการเปลี่ยนแปลงพื้นที่
  async generateChangeDetectionReport(beforeImagePath, afterImagePath, timeframe) {
    try {
      console.log('Generating change detection report...');
      
      const prompt = `สร้างรายงานการเปลี่ยนแปลงพื้นที่ระหว่าง ${timeframe} โดยวิเคราะห์จากภาพดาวเทียม 2 ภาพ`;
      
      // วิเคราะห์ภาพแรก
      const beforeAnalysis = await this.analyzeImage(beforeImagePath, `วิเคราะห์ภาพดาวเทียมภาพแรก (ก่อน ${timeframe})`);
      
      // วิเคราะห์ภาพหลัง
      const afterAnalysis = await this.analyzeImage(afterImagePath, `วิเคราะห์ภาพดาวเทียมภาพหลัง (หลัง ${timeframe})`);
      
      // สร้างรายงานเปปรียบเทียบ
      const comparisonPrompt = `
สร้างรายงานการเปลี่ยนแปลงพื้นที่จากการวิเคราะห์ต่อไปนี้:

ภาพก่อน (${timeframe}):
${beforeAnalysis}

ภาพหลัง (${timeframe}):
${afterAnalysis}

กรุณาสร้างรายงานที่มี:
1. สรุปการเปลี่ยนแปลงหลัก
2. พื้นที่ที่มีการเปลี่ยนแปลงมากที่สุด
3. สาเหตุที่เป็นไปได้
4. ผลกระทบต่อสิ่งแวดล้อม
5. ข้อเสนอแนะสำหรับการติดตาม
`;

      return await this.generateText(comparisonPrompt);
    } catch (error) {
      console.error('Error generating change detection report:', error);
      throw error;
    }
  }

  // 5. วิเคราะห์ข้อมูลสภาพอากาศและภูมิอากาศ
  async analyzeWeatherData(weatherData) {
    try {
      console.log('Analyzing weather/climate data...');
      
      const prompt = `
วิเคราะห์ข้อมูลสภาพอากาศ/ภูมิอากาศนี้:

${JSON.stringify(weatherData, null, 2)}

กรุณาวิเคราะห์:
1. แนวโน้มสภาพอากาศ
2. ค่าผิดปกติหรือค่าสุดขั้ว
3. ผลกระทบต่อเกษตรกรรม
4. ผลกระทบต่อทรัพยากรน้ำ
5. ความเสี่ยงจากภัยธรรมชาติ
6. ข้อเสนอแนะสำหรับการปรับตัว
`;

      return await this.generateText(prompt);
    } catch (error) {
      console.error('Error analyzing weather data:', error);
      throw error;
    }
  }

  // 6. สร้างแผนการใช้ประโยชน์ที่ดิน
  async generateLandUsePlan(areaData, objectives) {
    try {
      console.log('Generating land use plan...');
      
      const prompt = `
สร้างแผนการใช้ประโยชน์ที่ดินสำหรับพื้นที่นี้:

ข้อมูลพื้นที่:
${JSON.stringify(areaData, null, 2)}

วัตถุประสงค์:
${objectives.join('\n- ')}

กรุณาสร้างแผนที่ประกอบด้วย:
1. การแบ่งเขตการใช้ประโยชน์
2. เหตุผลของการแบ่งเขต
3. แผนการพัฒนาระยะสั้นและระยะยาว
4. มาตรการอนุรักษ์สิ่งแวดล้อม
5. การประเมินผลกระทบ
6. งบประมาณประมาณการ
`;

      return await this.generateText(prompt);
    } catch (error) {
      console.error('Error generating land use plan:', error);
      throw error;
    }
  }

  // 7. ตรวจสอบคุณภาพข้อมูล GIS
  async validateGISData(gisData) {
    try {
      console.log('Validating GIS data quality...');
      
      const prompt = `
ตรวจสอบคุณภาพข้อมูล GIS นี้:

${JSON.stringify(gisData, null, 2)}

กรุณาตรวจสอบ:
1. ความถูกต้องของพิกัด
2. ความสมบูรณ์ของข้อมูล
3. ความสอดคล้องของระบบพิกัด
4. การซ้ำซ้อนของข้อมูล
5. ข้อผิดพลาดที่พบ
6. ข้อเสนอแนะสำหรับการแก้ไข
`;

      return await this.generateText(prompt);
    } catch (error) {
      console.error('Error validating GIS data:', error);
      throw error;
    }
  }
}

module.exports = GISAnalyzer;
