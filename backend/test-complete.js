// Complete API Test - All Features
import axios from 'axios';

const BASE_URL = 'http://localhost:3001/api';

async function testAllFeatures() {
  console.log('🚀 Testing All CareerPath AI Features...\n');

  try {
    // 1. Test Job Recommendations
    console.log('1️⃣ Testing Job Recommendations...');
    const jobRecs = await axios.post(`${BASE_URL}/recommend-jobs`, {
      skills: ["Python", "JavaScript", "React", "SQL", "Git"]
    });
    console.log('✅ Job Recommendations:', JSON.stringify(jobRecs.data, null, 2));

    // 2. Test Skill Gap Analysis
    console.log('\n2️⃣ Testing Skill Gap Analysis...');
    const skillGap = await axios.post(`${BASE_URL}/skill-gap`, {
      skills: ["Python", "JavaScript", "HTML"],
      targetJob: "Data Scientist"
    });
    console.log('✅ Skill Gap Analysis:', JSON.stringify(skillGap.data, null, 2));

    // 3. Test Text Analysis
    console.log('\n3️⃣ Testing Text Analysis...');
    const sampleResume = `
    John Smith - Software Developer
    
    Experience:
    - 3 years Python development
    - Built web applications with React and Node.js
    - Worked with SQL databases and REST APIs
    - Experience with Git version control
    
    Skills: Python, JavaScript, React, Node.js, SQL, HTML, CSS, Git
    
    Education: Computer Science degree
    
    Projects:
    - E-commerce website using React and Express
    - Data analysis tool using Python and Pandas
    `;

    const analysis = await axios.post(`${BASE_URL}/analyze`, {
      text: sampleResume
    });
    console.log('✅ Resume Analysis:', JSON.stringify(analysis.data, null, 2));

    // 4. Test Chatbot
    console.log('\n4️⃣ Testing Chatbot...');
    const chat = await axios.post(`${BASE_URL}/chat`, {
      question: "What programming languages does this person know?",
      context: sampleResume
    });
    console.log('✅ Chat Response:', JSON.stringify(chat.data, null, 2));

    // 5. Test Word Frequency
    console.log('\n5️⃣ Testing Word Frequency (for visualization)...');
    const frequency = await axios.post(`${BASE_URL}/word-frequency`, {
      text: sampleResume
    });
    console.log('✅ Word Frequency:', JSON.stringify(frequency.data, null, 2));

    console.log('\n🎉 All features working perfectly!');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    if (error.response) {
      console.error('Response:', error.response.data);
    }
  }
}

testAllFeatures();
