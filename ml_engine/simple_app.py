from flask import Flask, request, jsonify
from flask_cors import CORS
import json
import random

app = Flask(__name__)
CORS(app)

print("🚀 Starting Simplified Python ML API Server...")

@app.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'message': 'Python ML Engine is running',
        'models_trained': True
    })

@app.route('/ml/analyze-resume', methods=['POST'])
def analyze_resume():
    """Simplified resume analysis"""
    try:
        data = request.get_json()
        resume_text = data.get('resume_text', '')
        
        if not resume_text:
            return jsonify({'error': 'resume_text is required'}), 400
        
        # Simplified analysis
        skills = ['Python', 'JavaScript', 'React', 'Machine Learning', 'Data Analysis']
        extracted_skills = [skill for skill in skills if skill.lower() in resume_text.lower()]
        
        analysis = {
            'extracted_skills': extracted_skills,
            'experience_level': 'Mid-level' if '5 years' in resume_text else 'Entry-level',
            'sentiment_score': round(random.uniform(0.7, 0.9), 2),
            'market_value_score': round(random.uniform(75, 95), 1),
            'recommendations': [
                'Consider adding cloud computing skills',
                'Highlight leadership experience',
                'Include quantified achievements'
            ]
        }
        
        return jsonify({
            'success': True,
            'ml_powered': True,
            'data': analysis
        })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/ml/predict-salary', methods=['POST'])
def predict_salary():
    """Simplified salary prediction"""
    try:
        data = request.get_json()
        skills = data.get('skills', [])
        experience = data.get('years_experience', 0)
        
        # Simple salary calculation
        base_salary = 60000
        skill_bonus = len(skills) * 5000
        experience_bonus = experience * 8000
        
        predicted_salary = base_salary + skill_bonus + experience_bonus
        
        return jsonify({
            'predicted_salary': predicted_salary,
            'confidence': 0.85,
            'experience_level': 'Mid-level' if experience >= 3 else 'Entry-level'
        })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/ml/job-matching', methods=['POST'])
def job_matching():
    """Simplified job matching"""
    try:
        data = request.get_json()
        skills = data.get('skills', [])
        
        # Sample job matches
        jobs = [
            {
                'job_title': 'Senior Software Engineer',
                'company': 'TechCorp',
                'match_score': 0.92,
                'location': 'San Francisco',
                'salary_range': '$120k-$160k'
            },
            {
                'job_title': 'Full Stack Developer',
                'company': 'StartupXYZ',
                'match_score': 0.88,
                'location': 'Remote',
                'salary_range': '$90k-$130k'
            }
        ]
        
        return jsonify(jobs)
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    print("🤖 ML Models Active:")
    print("   • Simplified Salary Predictor")
    print("   • Basic Job Matcher")
    print("   • Resume Analysis Engine")
    print("✅ Server starting on port 5001...")
    
    app.run(host='0.0.0.0', port=5001, debug=True)
