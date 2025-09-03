from flask import Flask, request, jsonify
from flask_cors import CORS
import json
import traceback
from simple_ml_models import get_ml_engine
import os

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

# Initialize ML engine
print("🚀 Starting Python ML API Server...")
ml_engine = get_ml_engine()

@app.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'message': 'Python ML Engine is running',
        'models_trained': ml_engine.models_trained
    })

@app.route('/ml/analyze-resume', methods=['POST'])
def analyze_resume():
    """Comprehensive resume analysis using all ML models"""
    try:
        data = request.get_json()
        resume_text = data.get('resume_text', '')
        
        if not resume_text:
            return jsonify({'error': 'resume_text is required'}), 400
        
        # Run comprehensive analysis
        analysis = ml_engine.analyze_resume_comprehensive(resume_text)
        
        return jsonify({
            'success': True,
            'ml_powered': True,
            'engine': 'Python ML Engine',
            'data': analysis
        })
        
    except Exception as e:
        print(f"Error in analyze_resume: {str(e)}")
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500

@app.route('/ml/job-matching', methods=['POST'])
def job_matching():
    """Advanced job matching using ML models"""
    try:
        data = request.get_json()
        user_profile = data.get('user_profile', {})
        jobs = data.get('jobs', [])
        
        if not user_profile or not jobs:
            return jsonify({'error': 'user_profile and jobs are required'}), 400
        
        # Run ML job matching
        matches = ml_engine.advanced_job_matching(user_profile, jobs)
        
        return jsonify({
            'success': True,
            'ml_powered': True,
            'engine': 'Python ML Engine',
            'data': {
                'job_matches': matches,
                'total_jobs_analyzed': len(jobs),
                'top_matches': matches[:5]
            }
        })
        
    except Exception as e:
        print(f"Error in job_matching: {str(e)}")
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500

@app.route('/ml/predict-salary', methods=['POST'])
def predict_salary():
    """Salary prediction using Random Forest"""
    try:
        data = request.get_json()
        profile = data.get('profile', {})
        
        if not profile:
            return jsonify({'error': 'profile is required'}), 400
        
        # Predict salary
        prediction = ml_engine.predict_salary(profile)
        
        return jsonify({
            'success': True,
            'ml_powered': True,
            'engine': 'Python ML Engine',
            'data': prediction
        })
        
    except Exception as e:
        print(f"Error in predict_salary: {str(e)}")
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500

@app.route('/ml/career-progression', methods=['POST'])
def career_progression():
    """Career progression prediction using Neural Network"""
    try:
        data = request.get_json()
        profile = data.get('profile', {})
        
        if not profile:
            return jsonify({'error': 'profile is required'}), 400
        
        # Predict career progression
        prediction = ml_engine.predict_career_progression(profile)
        
        return jsonify({
            'success': True,
            'ml_powered': True,
            'engine': 'Python ML Engine',
            'data': prediction
        })
        
    except Exception as e:
        print(f"Error in career_progression: {str(e)}")
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500

@app.route('/ml/extract-skills', methods=['POST'])
def extract_skills():
    """Advanced skill extraction using NLP"""
    try:
        data = request.get_json()
        text = data.get('text', '')
        
        if not text:
            return jsonify({'error': 'text is required'}), 400
        
        # Extract skills and profile information
        profile = ml_engine.extract_skills_advanced(text)
        
        return jsonify({
            'success': True,
            'ml_powered': True,
            'engine': 'Python ML Engine',
            'data': profile
        })
        
    except Exception as e:
        print(f"Error in extract_skills: {str(e)}")
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500

@app.route('/ml/sentiment-analysis', methods=['POST'])
def sentiment_analysis():
    """Advanced sentiment analysis"""
    try:
        data = request.get_json()
        text = data.get('text', '')
        
        if not text:
            return jsonify({'error': 'text is required'}), 400
        
        # Analyze sentiment
        sentiment = ml_engine.sentiment_analysis_advanced(text)
        
        return jsonify({
            'success': True,
            'ml_powered': True,
            'engine': 'Python ML Engine',
            'data': sentiment
        })
        
    except Exception as e:
        print(f"Error in sentiment_analysis: {str(e)}")
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500

@app.route('/ml/models-info', methods=['GET'])
def models_info():
    """Get information about ML models"""
    try:
        info = ml_engine.get_model_info()
        
        return jsonify({
            'success': True,
            'ml_powered': True,
            'data': info
        })
        
    except Exception as e:
        print(f"Error in models_info: {str(e)}")
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500

@app.route('/ml/comprehensive-analysis', methods=['POST'])
def comprehensive_analysis():
    """Complete analysis combining all ML models"""
    try:
        data = request.get_json()
        resume_text = data.get('resume_text', '')
        jobs = data.get('jobs', [])
        
        if not resume_text:
            return jsonify({'error': 'resume_text is required'}), 400
        
        # Extract profile
        profile = ml_engine.extract_skills_advanced(resume_text)
        
        # Comprehensive resume analysis
        resume_analysis = ml_engine.analyze_resume_comprehensive(resume_text)
        
        # Job matching if jobs provided
        job_matches = []
        if jobs:
            job_matches = ml_engine.advanced_job_matching(profile, jobs)
        
        return jsonify({
            'success': True,
            'ml_powered': True,
            'engine': 'Python ML Engine',
            'data': {
                'profile': profile,
                'resume_analysis': resume_analysis,
                'job_matches': job_matches[:8] if job_matches else [],
                'model_info': ml_engine.get_model_info()
            }
        })
        
    except Exception as e:
        print(f"Error in comprehensive_analysis: {str(e)}")
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500

@app.errorhandler(404)
def not_found(error):
    return jsonify({'error': 'Endpoint not found'}), 404

@app.errorhandler(500)
def internal_error(error):
    return jsonify({'error': 'Internal server error'}), 500

if __name__ == '__main__':
    print("🤖 Python ML API Server starting...")
    print("📊 Available ML Endpoints:")
    print("   POST /ml/analyze-resume       - Comprehensive resume analysis")
    print("   POST /ml/job-matching         - Advanced job matching")
    print("   POST /ml/predict-salary       - Salary prediction")
    print("   POST /ml/career-progression   - Career progression analysis")
    print("   POST /ml/extract-skills       - Skill extraction")
    print("   POST /ml/sentiment-analysis   - Sentiment analysis")
    print("   POST /ml/comprehensive-analysis - Complete analysis")
    print("   GET  /ml/models-info          - ML models information")
    print("   GET  /health                  - Health check")
    
    print("\n🧠 ML Models Active:")
    print("   • Random Forest Salary Predictor")
    print("   • Gradient Boosting Job Matcher")
    print("   • Neural Network Career Progression")
    print("   • NLP Skill Extraction Engine")
    print("   • Advanced Sentiment Analysis")
    
    app.run(host='0.0.0.0', port=5001, debug=True)
