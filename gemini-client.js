const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

class GeminiClient {
  constructor() {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error('GEMINI_API_KEY is required. Please set it in your .env file');
    }
    
    this.genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    this.model = this.genAI.getGenerativeModel({ 
      model: process.env.GEMINI_MODEL || 'gemini-1.5-flash' 
    });
  }

  // 1. การสร้างข้อความธรรมดา
  async generateText(prompt) {
    try {
      console.log('Generating text...');
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error('Error generating text:', error);
      throw error;
    }
  }

  // 2. การสนทนาแบบ Chat
  async startChat(initialMessage) {
    try {
      console.log('Starting chat...');
      const chat = this.model.startChat({
        history: [],
        generationConfig: {
          maxOutputTokens: parseInt(process.env.MAX_OUTPUT_TOKENS) || 2048,
          temperature: parseFloat(process.env.TEMPERATURE) || 0.7,
        },
      });

      const result = await chat.sendMessage(initialMessage);
      const response = await result.response;
      return {
        chat,
        response: response.text()
      };
    } catch (error) {
      console.error('Error starting chat:', error);
      throw error;
    }
  }

  // 3. การวิเคราะห์รูปภาพ
  async analyzeImage(imagePath, prompt = "อธิบายรูปภาพนี้") {
    try {
      console.log('Analyzing image...');
      const fs = require('fs');
      
      if (!fs.existsSync(imagePath)) {
        throw new Error(`Image file not found: ${imagePath}`);
      }

      const imageData = fs.readFileSync(imagePath);
      const imageBase64 = imageData.toString('base64');
      
      const imagePart = {
        inlineData: {
          data: imageBase64,
          mimeType: this.getMimeType(imagePath)
        }
      };

      const result = await this.model.generateContent([prompt, imagePart]);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error('Error analyzing image:', error);
      throw error;
    }
  }

  // 4. การทำงานกับไฟล์ข้อความ
  async analyzeTextFile(filePath, prompt = "สรุปเนื้อหาในไฟล์นี้") {
    try {
      console.log('Analyzing text file...');
      const fs = require('fs');
      
      if (!fs.existsSync(filePath)) {
        throw new Error(`Text file not found: ${filePath}`);
      }

      const fileContent = fs.readFileSync(filePath, 'utf8');
      const fullPrompt = `${prompt}\n\nเนื้อหาของไฟล์:\n${fileContent}`;
      
      return await this.generateText(fullPrompt);
    } catch (error) {
      console.error('Error analyzing text file:', error);
      throw error;
    }
  }

  // Helper function สำหรับ MIME type
  getMimeType(filePath) {
    const ext = filePath.toLowerCase().split('.').pop();
    const mimeTypes = {
      jpg: 'image/jpeg',
      jpeg: 'image/jpeg',
      png: 'image/png',
      gif: 'image/gif',
      webp: 'image/webp'
    };
    return mimeTypes[ext] || 'image/jpeg';
  }

  // 5. Streaming Response
  async generateTextStream(prompt) {
    try {
      console.log('Generating streaming text...');
      const result = await this.model.generateContentStream(prompt);
      
      let fullText = '';
      for await (const chunk of result.stream) {
        const chunkText = chunk.text();
        process.stdout.write(chunkText);
        fullText += chunkText;
      }
      console.log('\n'); // New line after streaming
      return fullText;
    } catch (error) {
      console.error('Error generating streaming text:', error);
      throw error;
    }
  }
}

module.exports = GeminiClient;
