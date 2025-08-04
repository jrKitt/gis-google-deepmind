const GISAnalyzer = require('./gis-analyzer');
const fs = require('fs');
const path = require('path');

async function runGISAnalysisExample() {
  try {
    console.log('GIS Analysis with Google DeepMind');
    console.log('=================================\n');

    const gisAnalyzer = new GISAnalyzer();

    // ตัวอย่าง 1: วิเคราะห์ข้อมูล GeoJSON อุทยานแห่งชาติไทย
    console.log('Example 1: Thailand National Parks GeoJSON Analysis');
    console.log('--------------------------------------------------');
    
    try {
      const geoJsonPath = path.join(__dirname, 'sample-data', 'thailand_national_parks.geojson');
      const geoJsonData = JSON.parse(fs.readFileSync(geoJsonPath, 'utf8'));
      
      const geoJsonAnalysis = await gisAnalyzer.analyzeGeoJSON(geoJsonData);
      console.log('National Parks Analysis:');
      console.log(geoJsonAnalysis);
      console.log('\n');
    } catch (error) {
      console.log('Could not read GeoJSON file:', error.message);
    }

    // ตัวอย่าง 2: วิเคราะห์ข้อมูลสภาพอากาศ
    console.log('Example 2: Climate Data Analysis');
    console.log('--------------------------------');
    
    try {
      const climatePath = path.join(__dirname, 'sample-data', 'climate_data_2024.json');
      const climateData = JSON.parse(fs.readFileSync(climatePath, 'utf8'));
      
      const climateAnalysis = await gisAnalyzer.analyzeWeatherData(climateData);
      console.log('Climate Analysis Result:');
      console.log(climateAnalysis);
      console.log('\n');
    } catch (error) {
      console.log('Could not read climate data file:', error.message);
    }

    // ตัวอย่าง 3: วิเคราะห์พิกัดสำคัญของไทย
    console.log('Example 3: Important Thai Locations Analysis');
    console.log('--------------------------------------------');
    
    const importantLocations = [
      { lat: 13.7563, lng: 100.5018, name: 'กรุงเทพมหานคร - เมืองหลวง' },
      { lat: 14.0583, lng: 100.6014, name: 'อยุธยา - เมืองประวัติศาสตร์' },
      { lat: 18.7883, lng: 98.9853, name: 'เชียงใหม่ - เมืองวัฒนธรรมล้านนา' },
      { lat: 7.8804, lng: 98.3923, name: 'ภูเก็ต - เกาะท่องเที่ยว' }
    ];

    const locationAnalysis = await gisAnalyzer.analyzeGPSCoordinates(
      importantLocations,
      'จุดสำคัญทางประวัติศาสตร์และการท่องเที่ยวของประเทศไทย'
    );
    console.log('Important Locations Analysis:');
    console.log(locationAnalysis);
    console.log('\n');

    // ตัวอย่าง 4: แผนการใช้ประโยชน์ที่ดินเพื่อการพัฒนาอย่างยั่งยืน
    console.log('Example 4: Sustainable Land Use Planning');
    console.log('----------------------------------------');
    
    const sustainableAreaData = {
      location: "พื้นที่ชานเมืองนครปฐม",
      totalArea: 5000, // ไร่
      currentLandUse: {
        agriculture: 70, // เปอร์เซ็นต์
        residential: 15,
        commercial: 5,
        industrial: 3,
        forest: 7
      },
      soilQuality: "ดินเหนียวปนทราย ความอุดมสมบูรณ์ปานกลาง",
      waterResources: [
        "คลองสายหลัก",
        "บ่อน้ำบาดาล 12 บ่อ",
        "ระบบชลประทาน"
      ],
      infrastructure: {
        roads: "ถนนลาดยาง 4 เลน เชื่อมต่อทางหลวง",
        electricity: "ระบบไฟฟ้าครอบคลุม 95%",
        internet: "4G/5G coverage 90%",
        publicTransport: "รถเมล์ประจำทาง, สถานีรถไฟใกล้"
      },
      constraints: [
        "พื้นที่ลุ่มน้ำท่วมในฤดูฝน",
        "ความหนาแน่นประชากรเพิ่มขึ้น",
        "การจราจรในช่วงเร่งด่วน"
      ],
      opportunities: [
        "ใกล้กรุงเทพมหานคร",
        "มีแหล่งน้ำธรรมชาติ",
        "ชุมชนเข้มแข็ง",
        "ศักยภาพด้านการท่องเที่ยวเชิงเกษตร"
      ]
    };

    const sustainableObjectives = [
      "สร้างเศรษฐกิจชุมชนที่ยั่งยืน",
      "อนุรักษ์ทรัพยากรธรรมชาติและสิ่งแวดล้อม",
      "พัฒนาการท่องเที่ยวเชิงนิเวศและเชิงเกษตร",
      "ส่งเสริมการเกษตรสมัยใหม่และปลอดภัย",
      "สร้างชุมชนต้นแบบแห่งการพัฒนาที่ยั่งยืน",
      "รักษาสมดุลระหว่างการพัฒนาและการอนุรักษ์"
    ];

    const landUsePlan = await gisAnalyzer.generateLandUsePlan(
      sustainableAreaData, 
      sustainableObjectives
    );
    console.log('Sustainable Land Use Plan:');
    console.log(landUsePlan);
    console.log('\n');

    // ตัวอย่าง 5: การตรวจสอบคุณภาพข้อมูล GIS
    console.log('Example 5: GIS Data Quality Validation');
    console.log('--------------------------------------');
    
    const testGISData = {
      title: "ข้อมูลตัวอย่างสำหรับการตรวจสอบ",
      coordinateSystem: "WGS84",
      dataPoints: [
        { id: 1, lat: 13.7563, lng: 100.5018, name: "กรุงเทพฯ", type: "city" },
        { id: 2, lat: 200.0000, lng: 100.0000, name: "พิกัดผิด", type: "error" }, // พิกัดผิด
        { id: 3, lat: 13.7563, lng: 100.5018, name: "กรุงเทพฯ", type: "city" }, // ซ้ำ
        { id: 4, lat: null, lng: 98.9853, name: "ข้อมูลไม่สมบูรณ์", type: "incomplete" },
        { id: 5, lat: 18.7883, lng: 98.9853, name: "เชียงใหม่", type: "city" }
      ],
      attributes: {
        required: ["id", "lat", "lng", "name", "type"],
        optional: ["elevation", "population", "area"],
        missingValues: 2,
        duplicateRecords: 1,
        invalidCoordinates: 1
      }
    };

    const validationResult = await gisAnalyzer.validateGISData(testGISData);
    console.log('GIS Data Validation Result:');
    console.log(validationResult);
    console.log('\n');

    console.log('All GIS analysis examples completed successfully!');
    console.log('This demonstrates the capabilities of AI-powered GIS analysis.');
    
  } catch (error) {
    console.error('Error running GIS analysis examples:', error.message);
    console.log('\nTroubleshooting:');
    console.log('1. Check your API key in .env file');
    console.log('2. Ensure all sample data files exist');
    console.log('3. Verify network connection');
  }
}

// เรียกใช้งานตัวอย่าง
if (require.main === module) {
  runGISAnalysisExample();
}

module.exports = { runGISAnalysisExample };
