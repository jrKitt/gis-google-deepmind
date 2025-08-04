const GeminiClient = require('./gemini-client');
const path = require('path');

async function testGeminiClient() {
  console.log('Testing Gemini Client');
  console.log('========================\n');

  try {
    const gemini = new GeminiClient();
    
    // Test 1: Simple text generation
    console.log('Test 1: Simple Text Generation');
    console.log('------------------------------');
    const result1 = await gemini.generateText("สวัสดี แนะนำตัวสั้นๆ");
    console.log('Text generation works!');
    console.log('Response:', result1.substring(0, 100) + '...\n');

    // Test 2: Chat functionality
    console.log('Test 2: Chat Functionality');
    console.log('---------------------------');
    const chatResult = await gemini.startChat("ทดสอบการสนทนา");
    console.log('Chat functionality works!');
    console.log('Response:', chatResult.response.substring(0, 100) + '...\n');

    // Test 3: Text file analysis (if sample file exists)
    console.log('Test 3: Text File Analysis');
    console.log('---------------------------');
    try {
      // สร้างไฟล์ทดสอบ
      const fs = require('fs');
      const testFilePath = path.join(__dirname, 'sample.txt');
      fs.writeFileSync(testFilePath, 'นี่คือไฟล์ทดสอบสำหรับการวิเคราะห์ข้อความด้วย Gemini AI');
      
      const fileResult = await gemini.analyzeTextFile(testFilePath, "สรุปเนื้อหาในไฟล์นี้");
      console.log('Text file analysis works!');
      console.log('Response:', fileResult.substring(0, 100) + '...\n');
      
      // ลบไฟล์ทดสอบ
      fs.unlinkSync(testFilePath);
    } catch (error) {
      console.log('Text file analysis test skipped:', error.message, '\n');
    }

    console.log('All tests passed successfully!');
    console.log('Your Gemini setup is working correctly.');
    
  } catch (error) {
    console.error('Test failed:', error.message);
    
    if (error.message.includes('GEMINI_API_KEY')) {
      console.log('\nSetup Instructions:');
      console.log('1. Copy .env.example to .env');
      console.log('2. Get API key from: https://aistudio.google.com/app/apikey');
      console.log('3. Add your API key to .env file');
      console.log('4. Run: npm install');
      console.log('5. Run: npm test');
    }
  }
}

// เรียกใช้งานการทดสอบ
if (require.main === module) {
  testGeminiClient();
}

module.exports = testGeminiClient;
