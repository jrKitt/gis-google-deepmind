const SatelliteImageAnalyzer = require('./satellite-analyzer');
const path = require('path');
const fs = require('fs');

async function demonstrateSatelliteAnalysis() {
  try {
    console.log('🛰️ Satellite Image Analysis Demonstration');
    console.log('==========================================\n');

    const analyzer = new SatelliteImageAnalyzer();

    // สร้างตัวอย่างข้อมูลสำหรับการสาธิต
    console.log('📋 Available Analysis Types:');
    console.log('============================');
    console.log('1. 🌱 Land Cover Analysis - วิเคราะห์การใช้ประโยชน์ที่ดิน');
    console.log('2. 🌍 Environmental Change Detection - ตรวจจับการเปลี่ยนแปลงสิ่งแวดล้อม');
    console.log('3. 🌾 Agricultural Suitability - ความเหมาะสมเพื่อการเกษตร');
    console.log('4. ⚠️ Natural Disaster Detection - ตรวจจับภัยธรรมชาติ');
    console.log('5. 🏙️ Urban Expansion Analysis - วิเคราะห์การขยายตัวของเมือง');
    console.log('6. 📊 Change Detection Report - รายงานการเปลี่ยนแปลง');
    console.log('\n');

    // ตัวอย่างการใช้งานกับข้อมูลจำลอง
    console.log('💡 Example Usage (without actual satellite images):');
    console.log('===================================================\n');

    // สร้างข้อมูลตัวอย่างสำหรับการสาธิต
    console.log('📍 GPS Coordinates Analysis Example:');
    console.log('------------------------------------');
    
    // วิเคราะห์พิกัดของพื้นที่ที่น่าสนใจในประเทศไทย
    const importantLocations = [
      { lat: 14.0583, lng: 100.6014, name: 'อยุธยา - แหล่งมิราดกโลก' },
      { lat: 13.4120, lng: 103.8669, name: 'ปราสาทหินพิมาย' },
      { lat: 9.1382, lng: 99.3356, name: 'เกาะสมุย - พื้นที่ท่องเที่ยว' }
    ];

    const locationAnalysis = await analyzer.analyzeGPSCoordinates(
      importantLocations,
      'พื้นที่สำคัญทางประวัติศาสตร์และท่องเที่ยวของไทย'
    );
    console.log('Location Analysis:');
    console.log(locationAnalysis);
    console.log('\n');

    // ตัวอย่างข้อมูลสภาพอากาศสำหรับพื้นที่เกษตร
    console.log('🌦️ Climate Data Analysis for Agriculture:');
    console.log('------------------------------------------');
    
    const climateData = {
      region: "พื้นที่เกษตรกรรมภาคกลาง",
      coordinates: { lat: 14.5, lng: 100.2 },
      year: 2024,
      rainfall: {
        annual: 1200,
        wetSeason: 1050,
        drySeason: 150,
        criticalMonths: ["มีนาคม", "เมษายน", "พฤษภาคม"]
      },
      temperature: {
        average: 27.8,
        max: 39.5,
        min: 18.2,
        heatwaveDays: 45
      },
      soilMoisture: {
        wet: 85,
        moderate: 60,
        dry: 25,
        unit: "percentage"
      },
      cropYield: {
        rice: "ลดลง 15% จากปีที่แล้ว",
        sugarcane: "เพิ่มขึ้น 8%",
        corn: "คงที่"
      }
    };

    const climateAnalysis = await analyzer.analyzeWeatherData(climateData);
    console.log('Climate Analysis for Agriculture:');
    console.log(climateAnalysis);
    console.log('\n');

    // ตัวอย่างการสร้างแผนการใช้ประโยชน์ที่ดินสำหรับโครงการพัฒนา
    console.log('📋 Sustainable Development Plan Example:');
    console.log('----------------------------------------');
    
    const developmentArea = {
      location: "พื้นที่ชานเมืองนครปฐม",
      totalArea: 2500, // ไร่
      currentLandUse: {
        agriculture: 60,
        residential: 15,
        commercial: 5,
        industrial: 8,
        forest: 12
      },
      infrastructure: {
        roads: "ถนนลาดยาง 2 เลน",
        electricity: "มี",
        water: "น้ำประปาหมู่บ้าน",
        internet: "3G/4G coverage 90%"
      },
      constraints: [
        "พื้นที่ลุ่มน้ำท่วมช่วงฝน",
        "ดินเป็นดินเหนียว",
        "ใกล้เขตอนุรักษ์"
      ],
      opportunities: [
        "ใกล้กรุงเทพมหานคร",
        "มีแหล่งน้ำธรรมชาติ",
        "ชุมชนเข้มแข็ง"
      ]
    };

    const sustainableObjectives = [
      "พัฒนาเศรษฐกิจชุมชนอย่างยั่งยืน",
      "อนุรักษ์ทรัพยากรธรรมชาติ",
      "สร้างการท่องเที่ยวเชิงนิเวศ",
      "พัฒนาเกษตรกรรมสมัยใหม่",
      "สร้างชุมชนต้นแบบ"
    ];

    const developmentPlan = await analyzer.generateLandUsePlan(developmentArea, sustainableObjectives);
    console.log('Sustainable Development Plan:');
    console.log(developmentPlan);
    console.log('\n');

    // คำแนะนำสำหรับการใช้งานจริงกับรูปภาพดาวเทียม
    console.log('📸 How to Use with Actual Satellite Images:');
    console.log('==========================================');
    console.log('1. วางรูปภาพดาวเทียมในโฟลเดอร์ images/');
    console.log('2. ใช้ฟังก์ชัน analyzer.analyzeSatelliteImage("path/to/image.jpg", "landuse")');
    console.log('3. ประเภทการวิเคราะห์ที่รองรับ: landuse, environmental, urban, agriculture');
    console.log('4. สำหรับการเปรียบเทียบ ใช้ generateChangeDetectionReport()');
    console.log('\n');

    console.log('🔗 Recommended Satellite Data Sources:');
    console.log('======================================');
    console.log('• Landsat (NASA/USGS) - ฟรี, ความละเอียด 30m');
    console.log('• Sentinel-2 (ESA) - ฟรี, ความละเอียด 10m');
    console.log('• Google Earth Engine - API สำหรับการประมวลผล');
    console.log('• Planet Labs - ความละเอียดสูง, มีค่าใช้จ่าย');
    console.log('• Thai Earth Observation System (THEOS) - ข้อมูลไทย');
    console.log('\n');

    console.log('✅ Satellite Analysis Demonstration Complete!');
    console.log('Ready to analyze real satellite data when images are provided.');

  } catch (error) {
    console.error('❌ Error in satellite analysis demonstration:', error.message);
  }
}

// สร้างฟังก์ชันตัวอย่างสำหรับการใช้งานจริง
function createSampleUsage() {
  const sampleCode = `
// ตัวอย่างการใช้งานจริงกับรูปภาพดาวเทียม
const SatelliteImageAnalyzer = require('./satellite-analyzer');

async function analyzeMySatelliteData() {
  const analyzer = new SatelliteImageAnalyzer();
  
  // วิเคราะห์การใช้ประโยชน์ที่ดิน
  const landCoverResult = await analyzer.analyzeLandCover(
    './images/bangkok_landsat.jpg', 
    'กรุงเทพมหานคร'
  );
  
  // ตรวจจับการเปลี่ยนแปลงสิ่งแวดล้อม
  const envChangeResult = await analyzer.detectEnvironmentalChanges(
    './images/forest_area_2024.jpg',
    'ป่าแก่งกระจาน 2024'
  );
  
  // วิเคราะห์ความเหมาะสมเพื่อการเกษตร
  const agriSuitability = await analyzer.analyzeAgriculturalSuitability(
    './images/northeast_thailand.jpg',
    'ข้าวโพด'
  );
  
  // ตรวจจับภัยธรรมชาติ
  const disasterDetection = await analyzer.detectNaturalDisasters(
    './images/flood_area.jpg',
    'flood'
  );
  
  console.log('Analysis Results:', {
    landCoverResult,
    envChangeResult,
    agriSuitability,
    disasterDetection
  });
}
`;

  return sampleCode;
}

// เรียกใช้งานการสาธิต
if (require.main === module) {
  demonstrateSatelliteAnalysis();
}

module.exports = { 
  demonstrateSatelliteAnalysis, 
  createSampleUsage 
};
