const GeminiClient = require('./gemini-client');

async function main() {
  try {
    // สร้าง Gemini client
    const gemini = new GeminiClient();
    
    console.log('Welcome to Google DeepMind (Gemini) Tutorial!');
    console.log('=====================================\n');

    // ตัวอย่างที่ 1: การสร้างข้อความธรรมดา
    console.log('Example 1: Text Generation');
    console.log('------------------------------');
    const textPrompt = "อธิบายเกี่ยวกับ Artificial Intelligence ในประเทศไทย";
    const textResponse = await gemini.generateText(textPrompt);
    console.log('Prompt:', textPrompt);
    console.log('Response:', textResponse);
    console.log('\n');

    // ตัวอย่างที่ 2: การสนทนา
    console.log('Example 2: Chat Conversation');
    console.log('--------------------------------');
    const chatResult = await gemini.startChat("สวัสดีครับ ผมอยากเรียนรู้เกี่ยวกับ AI");
    console.log('User: สวัสดีครับ ผมอยากเรียนรู้เกี่ยวกับ AI');
    console.log('AI:', chatResult.response);
    
    // ต่อการสนทนา
    const followUp = await chatResult.chat.sendMessage("AI มีประโยชน์อย่างไรในชีวิตประจำวัน");
    console.log('User: AI มีประโยชน์อย่างไรในชีวิตประจำวัน');
    console.log('AI:', (await followUp.response).text());
    console.log('\n');

    // ตัวอย่างที่ 3: Streaming Response
    console.log('Example 3: Streaming Response');
    console.log('---------------------------------');
    console.log('Prompt: เขียนเรื่องสั้นเกี่ยวกับหุ่นยนต์ที่ช่วยเหลือมนุษย์');
    console.log('Streaming Response:');
    await gemini.generateTextStream("เขียนเรื่องสั้นเกี่ยวกับหุ่นยนต์ที่ช่วยเหลือมนุษย์");
    console.log('\n');

    console.log('Tutorial completed successfully!');
    
  } catch (error) {
    console.error('Error running tutorial:', error.message);
    console.log('\nQuick Setup Guide:');
    console.log('1. Copy .env.example to .env');
    console.log('2. Get your API key from: https://aistudio.google.com/app/apikey');
    console.log('3. Add your API key to .env file');
    console.log('4. Run: npm install');
    console.log('5. Run: npm start');
  }
}

// เรียกใช้งานหลัก
if (require.main === module) {
  main();
}
