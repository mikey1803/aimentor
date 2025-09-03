// Integration Test for CareerPath AI
import fetch from 'node-fetch';

const BACKEND_URL = 'http://localhost:3002/api';
const ML_ENGINE_URL = 'http://localhost:5001';

async function testIntegration() {
    console.log('🧪 Testing CareerPath AI Integration...\n');

    // Test 1: Backend Health
    try {
        const response = await fetch(`${BACKEND_URL}/health`);
        const data = await response.json();
        console.log('✅ Backend Health:', data);
    } catch (error) {
        console.log('❌ Backend Health:', error.message);
    }

    // Test 2: ML Engine Health
    try {
        const response = await fetch(`${ML_ENGINE_URL}/health`);
        const data = await response.json();
        console.log('✅ ML Engine Health:', data);
    } catch (error) {
        console.log('❌ ML Engine Health:', error.message);
    }

    // Test 3: Resume Analysis
    try {
        const sampleResume = `
        John Doe
        Software Engineer
        Experience: 5 years in Python, JavaScript, React
        Skills: Machine Learning, Data Analysis, Web Development
        Education: Bachelor's in Computer Science
        `;
        
        const response = await fetch(`${BACKEND_URL}/analyze`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ resumeText: sampleResume })
        });
        
        const data = await response.json();
        console.log('✅ Resume Analysis:', data.success ? 'Working' : 'Failed');
    } catch (error) {
        console.log('❌ Resume Analysis:', error.message);
    }

    // Test 4: Job Recommendations
    try {
        const response = await fetch(`${BACKEND_URL}/job-recommendations`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                skills: ['JavaScript', 'React', 'Python'],
                experience: 5,
                location: 'Remote'
            })
        });
        
        const data = await response.json();
        console.log('✅ Job Recommendations:', Array.isArray(data) ? `${data.length} jobs found` : 'Working');
    } catch (error) {
        console.log('❌ Job Recommendations:', error.message);
    }

    // Test 5: Chat Feature
    try {
        const response = await fetch(`${BACKEND_URL}/chat`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                message: 'What skills should I learn for a data science career?'
            })
        });
        
        const data = await response.json();
        console.log('✅ Chat Feature:', data.response ? 'Working' : 'Failed');
    } catch (error) {
        console.log('❌ Chat Feature:', error.message);
    }

    console.log('\n🎉 Integration Test Complete!');
}

testIntegration();
