# การเริ่มต้นใช้งาน Google DeepMind (Gemini API)

## ขั้นตอนการติดตั้ง

### 1. ติดตั้ง Dependencies
```bash
npm install
```

### 2. ตั้งค่า API Key
1. คัดลอกไฟล์ `.env.example` เป็น `.env`:
```bash
cp .env.example .env
```

2. ไปที่ [Google AI Studio](https://aistudio.google.com/app/apikey) เพื่อขอ API Key

3. เพิ่ม API Key ในไฟล์ `.env`:
```env
GEMINI_API_KEY=your_actual_api_key_here
```

### 3. ทดสอบการทำงาน
```bash
npm test
```

### 4. รันตัวอย่าง
```bash
npm start
```

## ตัวอย่างการใช้งาน

### การใช้งานพื้นฐาน
```javascript
const GeminiClient = require('./gemini-client');

const gemini = new GeminiClient();

// สร้างข้อความ
const response = await gemini.generateText("สวัสดี");

// สนทนา
const chat = await gemini.startChat("เริ่มการสนทนา");

// วิเคราะห์รูปภาพ
const imageAnalysis = await gemini.analyzeImage("path/to/image.jpg");
```

### การใช้งานขั้นสูง
```bash
node advanced-examples.js
```

## คุณสมบัติ

- การสร้างข้อความ (Text Generation)
- การสนทนา (Chat)
- การวิเคราะห์รูปภาพ (Vision)
- การทำงานกับไฟล์ (File Analysis)
- Streaming Response
- การแปลภาษา
- การสร้างโค้ด
- การวิเคราะห์ความรู้สึก

## ข้อมูลอ้างอิง

- [Google AI Studio](https://aistudio.google.com/)
- [Gemini API Documentation](https://ai.google.dev/docs)
- [Google GenerativeAI SDK](https://www.npmjs.com/package/@google/generative-ai)
