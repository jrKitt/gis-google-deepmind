const GeminiClient = require('./gemini-client');

// ตัวอย่างการใช้งานขั้นสูง
class AdvancedGeminiExamples {
  constructor() {
    this.gemini = new GeminiClient();
  }

  // ตัวอย่าง: การแปลภาษา
  async translateText(text, fromLang, toLang) {
    const prompt = `แปลข้อความนี้จาก${fromLang}เป็น${toLang}: "${text}"`;
    return await this.gemini.generateText(prompt);
  }

  // ตัวอย่าง: การสร้างโค้ด
  async generateCode(description, language) {
    const prompt = `เขียนโค้ด${language}สำหรับ: ${description}. ให้คำอธิบายด้วย`;
    return await this.gemini.generateText(prompt);
  }

  // ตัวอย่าง: การวิเคราะห์ความรู้สึก
  async analyzeSentiment(text) {
    const prompt = `วิเคราะห์ความรู้สึกของข้อความนี้ (บวก/ลบ/เป็นกลาง) และให้เหตุผล: "${text}"`;
    return await this.gemini.generateText(prompt);
  }

  // ตัวอย่าง: การสร้างเนื้อหาการตลาด
  async generateMarketingContent(product, audience, tone) {
    const prompt = `สร้างเนื้อหาการตลาดสำหรับ ${product} เป็นเป้าหมาย ${audience} ด้วยน้ำเสียง ${tone}`;
    return await this.gemini.generateText(prompt);
  }

  // ตัวอย่าง: การแก้ไขไวยากรณ์
  async correctGrammar(text) {
    const prompt = `แก้ไขไวยากรณ์และปรับปรุงข้อความนี้: "${text}"`;
    return await this.gemini.generateText(prompt);
  }

  // รันตัวอย่างทั้งหมด
  async runAllExamples() {
    console.log('Advanced Gemini Examples');
    console.log('============================\n');

    try {
      // 1. การแปลภาษา
      console.log('1. Translation Example:');
      const translation = await this.translateText("Hello, how are you?", "อังกฤษ", "ไทย");
      console.log('Translation:', translation);
      console.log();

      // 2. การสร้างโค้ด
      console.log('2. Code Generation Example:');
      const code = await this.generateCode("ฟังก์ชันคำนวณเลขฟิโบนาชชี", "JavaScript");
      console.log('Code:', code);
      console.log();

      // 3. การวิเคราะห์ความรู้สึก
      console.log('3. Sentiment Analysis Example:');
      const sentiment = await this.analyzeSentiment("วันนี้เป็นวันที่ยอดเยี่ยมมาก ผมรู้สึกมีความสุขมาก!");
      console.log('Sentiment:', sentiment);
      console.log();

      // 4. การสร้างเนื้อหาการตลาด
      console.log('4. Marketing Content Example:');
      const marketing = await this.generateMarketingContent("แอพสำหรับเรียนภาษา", "วัยรุ่น", "สนุกสนาน");
      console.log('Marketing Content:', marketing);
      console.log();

      // 5. การแก้ไขไวยากรณ์
      console.log('5. Grammar Correction Example:');
      const corrected = await this.correctGrammar("ผมไปโรงเรียนเมื่อวาน แล้วได้เจอเพื่อนเก่า");
      console.log('Corrected Text:', corrected);
      console.log();

      console.log('All advanced examples completed!');

    } catch (error) {
      console.error('Error in advanced examples:', error);
    }
  }
}

// เรียกใช้งาน
async function runAdvancedExamples() {
  const examples = new AdvancedGeminiExamples();
  await examples.runAllExamples();
}

module.exports = { AdvancedGeminiExamples, runAdvancedExamples };

// เรียกใช้งานถ้ารันไฟล์นี้โดยตรง
if (require.main === module) {
  runAdvancedExamples();
}
