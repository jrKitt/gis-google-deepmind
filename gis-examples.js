const GISAnalyzer = require('./gis-analyzer');

async function runGISExamples() {
  try {
    console.log('🌍 GIS และ Satellite Data Analysis Examples');
    console.log('===============================================\n');

    const gisAnalyzer = new GISAnalyzer();

    // ตัวอย่าง 1: วิเคราะห์พิกัด GPS
    console.log('📍 Example 1: GPS Coordinates Analysis');
    console.log('--------------------------------------');
    
    const coordinates = [
      { lat: 13.7563, lng: 100.5018, name: 'กรุงเทพมหานคร' },
      { lat: 18.7883, lng: 98.9853, name: 'เชียงใหม่' },
      { lat: 7.8804, lng: 98.3923, name: 'ภูเก็ต' }
    ];

    const gpsAnalysis = await gisAnalyzer.analyzeGPSCoordinates(
      coordinates, 
      'จุดท่องเที่ยวสำคัญของประเทศไทย'
    );
    console.log('GPS Analysis Result:');
    console.log(gpsAnalysis);
    console.log('\n');

    // ตัวอย่าง 2: วิเคราะห์ข้อมูล GeoJSON
    console.log('🗺️ Example 2: GeoJSON Data Analysis');
    console.log('-----------------------------------');
    
    const sampleGeoJSON = {
      "type": "FeatureCollection",
      "features": [
        {
          "type": "Feature",
          "properties": {
            "name": "วนอุทยานแห่งชาติเขาใหญ่",
            "area": "2168.75",
            "type": "National Park",
            "province": "นครราชสีมา"
          },
          "geometry": {
            "type": "Polygon",
            "coordinates": [[
              [101.3817, 14.4378],
              [101.4562, 14.4378],
              [101.4562, 14.5123],
              [101.3817, 14.5123],
              [101.3817, 14.4378]
            ]]
          }
        }
      ]
    };

    const geoJsonAnalysis = await gisAnalyzer.analyzeGeoJSON(sampleGeoJSON);
    console.log('GeoJSON Analysis Result:');
    console.log(geoJsonAnalysis);
    console.log('\n');

    // ตัวอย่าง 3: วิเคราะห์ข้อมูลสภาพอากาศ
    console.log('🌦️ Example 3: Weather Data Analysis');
    console.log('------------------------------------');
    
    const weatherData = {
      location: "กรุงเทพมหานคร",
      period: "2024",
      temperature: {
        average: 28.5,
        max: 38.2,
        min: 21.8,
        unit: "°C"
      },
      rainfall: {
        annual: 1435,
        wetSeason: 1290,
        drySeason: 145,
        unit: "mm"
      },
      humidity: {
        average: 73,
        unit: "%"
      },
      extremeEvents: [
        "น้ำท่วมเดือนกันยายน",
        "คลื่นความร้อนเดือนเมษายน"
      ]
    };

    const weatherAnalysis = await gisAnalyzer.analyzeWeatherData(weatherData);
    console.log('Weather Analysis Result:');
    console.log(weatherAnalysis);
    console.log('\n');

    // ตัวอย่าง 4: สร้างแผนการใช้ประโยชน์ที่ดิน
    console.log('📋 Example 4: Land Use Planning');
    console.log('--------------------------------');
    
    const areaData = {
      totalArea: 1000, // ไร่
      location: "จังหวัดนครปฐม",
      soilType: "ดินเหนียว",
      waterSource: "คลองสายหลัก",
      currentUse: "นาข้าว 60%, พื้นที่รกร้าง 40%",
      accessibility: "ติดถนนลาดยาง",
      nearbyFacilities: ["โรงเรียน", "ตลาดสด", "โรงพยาบาล"]
    };

    const objectives = [
      "เพิ่มรายได้ของเกษตรกร",
      "อนุรักษ์สิ่งแวดล้อม",
      "สร้างการท่องเที่ยวเชิงเกษตร",
      "พัฒนาอย่างยั่งยืน"
    ];

    const landUsePlan = await gisAnalyzer.generateLandUsePlan(areaData, objectives);
    console.log('Land Use Plan:');
    console.log(landUsePlan);
    console.log('\n');

    // ตัวอย่าง 5: ตรวจสอบคุณภาพข้อมูล GIS
    console.log('✅ Example 5: GIS Data Validation');
    console.log('----------------------------------');
    
    const sampleGISData = {
      coordinates: [
        { lat: 13.7563, lng: 100.5018 }, // กรุงเทพฯ
        { lat: 91.0000, lng: 181.0000 }, // พิกัดผิด
        { lat: 13.7563, lng: 100.5018 }, // ซ้ำกับอันแรก
        { lat: null, lng: 98.9853 }      // ข้อมูลไม่สมบูรณ์
      ],
      attributes: {
        complete: ["name", "type", "area"],
        incomplete: ["name", null, "area"],
        missing: []
      }
    };

    const validationResult = await gisAnalyzer.validateGISData(sampleGISData);
    console.log('GIS Data Validation Result:');
    console.log(validationResult);
    console.log('\n');

    console.log('🎉 All GIS examples completed successfully!');

  } catch (error) {
    console.error('❌ Error running GIS examples:', error.message);
  }
}

// เรียกใช้งานตัวอย่าง
if (require.main === module) {
  runGISExamples();
}

module.exports = { runGISExamples };
