// Test script for API endpoints
// Run with: node test-api.js

import axios from 'axios';

const BASE_URL = 'http://localhost:3001/api';

async function testAPI() {
  try {
    console.log('🧪 Testing API endpoints...\n');

    // Test health check
    console.log('1. Testing health check...');
    const health = await axios.get(`${BASE_URL}/health`);
    console.log('✅ Health:', health.data);

    // Test text analysis
    console.log('\n2. Testing text analysis...');
    const sampleText = `
    Artificial intelligence (AI) is transforming industries worldwide. 
    Machine learning algorithms can now process vast amounts of data, 
    enabling businesses to make better decisions. However, there are 
    concerns about job displacement and ethical implications. 
    Companies need to balance innovation with responsibility.
    `;

    const analysis = await axios.post(`${BASE_URL}/analyze`, {
      text: sampleText
    });
    console.log('✅ Analysis result:', JSON.stringify(analysis.data, null, 2));

    // Test word frequency
    console.log('\n3. Testing word frequency...');
    const frequency = await axios.post(`${BASE_URL}/word-frequency`, {
      text: sampleText
    });
    console.log('✅ Word frequency:', JSON.stringify(frequency.data, null, 2));

    // Test chat
    console.log('\n4. Testing chat...');
    const chat = await axios.post(`${BASE_URL}/chat`, {
      question: "What are the main concerns about AI?",
      context: sampleText
    });
    console.log('✅ Chat response:', JSON.stringify(chat.data, null, 2));

  } catch (error) {
    console.error('❌ Error:', error.message);
    if (error.response) {
      console.error('Response:', error.response.data);
    }
  }
}

testAPI();
