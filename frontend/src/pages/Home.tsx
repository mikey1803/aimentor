import { Link } from 'react-router-dom';
import { Brain, Target, TrendingUp, Users, FileText, Briefcase, Sparkles, Zap } from 'lucide-react';

const Home = () => {
  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Analysis',
      description: 'Advanced machine learning models analyze your career profile with 86% accuracy',
      color: 'from-blue-500 to-purple-600',
      bgColor: 'bg-gradient-to-br from-blue-50 to-purple-50'
    },
    {
      icon: Target,
      title: 'Salary Prediction',
      description: 'Random Forest algorithm predicts your market value based on skills and experience',
      color: 'from-green-500 to-emerald-600',
      bgColor: 'bg-gradient-to-br from-green-50 to-emerald-50'
    },
    {
      icon: TrendingUp,
      title: 'Career Progression',
      description: 'Neural networks model your career advancement timeline with data-driven insights',
      color: 'from-purple-500 to-pink-600',
      bgColor: 'bg-gradient-to-br from-purple-50 to-pink-50'
    },
    {
      icon: Users,
      title: 'Job Matching',
      description: 'Gradient Boosting finds perfect job matches with confidence scores',
      color: 'from-orange-500 to-red-600',
      bgColor: 'bg-gradient-to-br from-orange-50 to-red-50'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="space-y-32 animate-fade-in-up">
        {/* Hero Section */}
        <section className="relative text-center space-y-8 py-20 overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-pink-600/10"></div>
          <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-blue-400 to-purple-600 rounded-full opacity-20 animate-float"></div>
          <div className="absolute top-40 right-20 w-24 h-24 bg-gradient-to-br from-pink-400 to-red-600 rounded-full opacity-20 animate-float" style={{animationDelay: '2s'}}></div>
          <div className="absolute bottom-20 left-20 w-28 h-28 bg-gradient-to-br from-green-400 to-blue-600 rounded-full opacity-20 animate-float" style={{animationDelay: '4s'}}></div>
          
          <div className="relative z-10 flex justify-center mb-6">
            <div className="relative">
              <Brain className="h-24 w-24 text-blue-600 animate-float" />
              <div className="absolute -top-2 -right-2">
                <Sparkles className="h-8 w-8 text-yellow-500 animate-pulse" />
              </div>
              <div className="absolute -bottom-1 -left-1">
                <Zap className="h-6 w-6 text-purple-500 animate-pulse" style={{animationDelay: '1s'}} />
              </div>
            </div>
          </div>
        
        <div className="space-y-4">
          <h1 className="heading-xl">
            CareerPath <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">AI</span>
          </h1>
          <div className="flex justify-center items-center space-x-2 mb-4">
            <Zap className="h-5 w-5 text-yellow-500" />
            <span className="text-lg font-semibold text-gray-600">Powered by Advanced Machine Learning</span>
            <Zap className="h-5 w-5 text-yellow-500" />
          </div>
        </div>
        
        <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
          Revolutionary career guidance platform powered by{' '}
          <span className="font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">Random Forest</span>,{' '}
          <span className="font-bold bg-gradient-to-r from-green-600 to-green-700 bg-clip-text text-transparent">Gradient Boosting</span>, and{' '}
          <span className="font-bold bg-gradient-to-r from-purple-600 to-purple-700 bg-clip-text text-transparent">Neural Networks</span>
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center pt-6">
          <Link
            to="/analyze"
            className="btn-primary group relative overflow-hidden px-8 py-4 text-lg font-semibold"
          >
            <span className="relative z-10 flex items-center space-x-2">
              <FileText className="h-5 w-5" />
              <span>Start Career Analysis</span>
            </span>
          </Link>
          <Link
            to="/jobs"
            className="btn-secondary group px-8 py-4 text-lg font-semibold"
          >
            <span className="flex items-center space-x-2">
              <Briefcase className="h-5 w-5" />
              <span>Explore Job Matches</span>
            </span>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="space-y-12">
        <div className="text-center space-y-4">
          <h2 className="heading-lg">
            Powered by <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Advanced Machine Learning</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Our cutting-edge ML algorithms provide unprecedented accuracy in career predictions and insights
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className={`card p-8 text-center space-y-6 group hover:scale-105 transition-all duration-300 ${feature.bgColor}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${feature.color} group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="h-8 w-8 text-white" />
              </div>
              <h3 className="heading-md text-gray-900">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Technology Stack */}
      <section className="relative py-20">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-900 via-purple-900 to-pink-900"></div>
        <div className="relative z-10 card bg-transparent text-white p-12">
          <div className="text-center space-y-12">
            <h2 className="heading-lg text-white">
              Built with <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">Cutting-Edge Technology</span>
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="card bg-gradient-to-br from-blue-600 to-blue-800 text-white p-8 group hover:scale-110 transition-all duration-300">
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-300 to-blue-500 rounded-xl flex items-center justify-center mx-auto group-hover:rotate-12 transition-transform duration-300">
                    <Brain className="h-8 w-8 text-white" />
                  </div>
                  <div className="font-bold text-xl">Python ML Engine</div>
                  <div className="text-blue-200">scikit-learn, Flask</div>
                  <div className="text-sm text-blue-300">Advanced algorithms powering predictions</div>
                </div>
              </div>
              
              <div className="card bg-gradient-to-br from-green-600 to-green-800 text-white p-8 group hover:scale-110 transition-all duration-300">
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-300 to-green-500 rounded-xl flex items-center justify-center mx-auto group-hover:rotate-12 transition-transform duration-300">
                    <Zap className="h-8 w-8 text-white" />
                  </div>
                  <div className="font-bold text-xl">Node.js Backend</div>
                  <div className="text-green-200">Express.js, Gemini AI</div>
                  <div className="text-sm text-green-300">Fast and scalable API services</div>
                </div>
              </div>
              
              <div className="card bg-gradient-to-br from-purple-600 to-purple-800 text-white p-8 group hover:scale-110 transition-all duration-300">
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-300 to-purple-500 rounded-xl flex items-center justify-center mx-auto group-hover:rotate-12 transition-transform duration-300">
                    <Sparkles className="h-8 w-8 text-white" />
                  </div>
                  <div className="font-bold text-xl">React Frontend</div>
                  <div className="text-purple-200">TypeScript, Vite</div>
                  <div className="text-sm text-purple-300">Modern and responsive interface</div>
                </div>
              </div>
              
              <div className="card bg-gradient-to-br from-orange-600 to-orange-800 text-white p-8 group hover:scale-110 transition-all duration-300">
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-300 to-orange-500 rounded-xl flex items-center justify-center mx-auto group-hover:rotate-12 transition-transform duration-300">
                    <Target className="h-8 w-8 text-white" />
                  </div>
                  <div className="font-bold text-xl">ML Algorithms</div>
                  <div className="text-orange-200">RF, GB, Neural Networks</div>
                  <div className="text-sm text-orange-300">State-of-the-art machine learning</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 bg-gradient-to-r from-cyan-50 to-blue-50">
        <div className="container mx-auto px-6">
          <div className="text-center space-y-12">
            <h2 className="heading-lg">
              <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">Trusted by Professionals</span>
            </h2>
            
            <div className="grid md:grid-cols-4 gap-8">
              <div className="text-center space-y-3">
                <div className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">1000+</div>
                <div className="text-xl font-semibold text-gray-700">Training Samples</div>
                <div className="text-gray-600">High-quality dataset</div>
              </div>
              <div className="text-center space-y-3">
                <div className="text-5xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">86%</div>
                <div className="text-xl font-semibold text-gray-700">Accuracy Rate</div>
                <div className="text-gray-600">ML model performance</div>
              </div>
              <div className="text-center space-y-3">
                <div className="text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">24/7</div>
                <div className="text-xl font-semibold text-gray-700">AI Availability</div>
                <div className="text-gray-600">Always ready to help</div>
              </div>
              <div className="text-center space-y-3">
                <div className="text-5xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">100%</div>
                <div className="text-xl font-semibold text-gray-700">Data Security</div>
                <div className="text-gray-600">Your privacy matters</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Actions with vibrant colors */}
      <section className="py-20 bg-gradient-to-br from-violet-50 to-fuchsia-50">
        <div className="container mx-auto px-6 space-y-12">
          <div className="text-center space-y-4">
            <h2 className="heading-lg">Get Started in <span className="bg-gradient-to-r from-violet-600 to-fuchsia-600 bg-clip-text text-transparent">Seconds</span></h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Choose your path to AI-powered career insights and transform your professional journey
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="card bg-gradient-to-br from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white p-10 group hover:scale-105 transition-all duration-300 relative overflow-hidden">
              <div className="space-y-6 relative z-10">
                <div className="flex items-center justify-between">
                  <FileText className="h-12 w-12 group-hover:scale-110 transition-transform duration-300" />
                  <div className="w-3 h-3 bg-white rounded-full animate-ping"></div>
                </div>
                <h3 className="heading-md text-white">Analyze Resume</h3>
                <p className="text-blue-100 leading-relaxed">Get ML-powered insights from your resume with advanced NLP processing</p>
                <div className="pt-4">
                  <div className="bg-white/20 rounded-full px-6 py-2 text-sm font-semibold">Start Analysis →</div>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 transform translate-x-full group-hover:translate-x-[-200%] transition-transform duration-700"></div>
            </div>

            <div className="card bg-gradient-to-br from-green-500 to-green-700 hover:from-green-600 hover:to-green-800 text-white p-10 group hover:scale-105 transition-all duration-300 relative overflow-hidden">
              <div className="space-y-6 relative z-10">
                <div className="flex items-center justify-between">
                  <Briefcase className="h-12 w-12 group-hover:scale-110 transition-transform duration-300" />
                  <div className="w-3 h-3 bg-white rounded-full animate-ping" style={{animationDelay: '0.5s'}}></div>
                </div>
                <h3 className="heading-md text-white">Find Jobs</h3>
                <p className="text-green-100 leading-relaxed">Discover jobs matched by AI algorithms with confidence scoring</p>
                <div className="pt-4">
                  <div className="bg-white/20 rounded-full px-6 py-2 text-sm font-semibold">Explore Jobs →</div>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 transform translate-x-full group-hover:translate-x-[-200%] transition-transform duration-700"></div>
            </div>

            <div className="card bg-gradient-to-br from-purple-500 to-purple-700 hover:from-purple-600 hover:to-purple-800 text-white p-10 group hover:scale-105 transition-all duration-300 relative overflow-hidden">
              <div className="space-y-6 relative z-10">
                <div className="flex items-center justify-between">
                  <Brain className="h-12 w-12 group-hover:scale-110 transition-transform duration-300" />
                  <div className="w-3 h-3 bg-white rounded-full animate-ping" style={{animationDelay: '1s'}}></div>
                </div>
                <h3 className="heading-md text-white">Career Chat</h3>
                <p className="text-purple-100 leading-relaxed">Ask AI about your career goals with intelligent recommendations</p>
                <div className="pt-4">
                  <div className="bg-white/20 rounded-full px-6 py-2 text-sm font-semibold">Start Chat →</div>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 transform translate-x-full group-hover:translate-x-[-200%] transition-transform duration-700"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <section className="py-16 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900">
        <div className="container mx-auto px-6">
          <div className="text-center space-y-8">
            <div className="flex justify-center items-center space-x-3">
              <Brain className="h-12 w-12 text-blue-400" />
              <span className="text-3xl font-bold text-white">CareerPath AI</span>
            </div>
            <p className="text-gray-300 max-w-2xl mx-auto text-lg">
              Empowering careers through advanced machine learning and artificial intelligence
            </p>
            <div className="flex justify-center space-x-8 text-gray-400">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span>ML Engine Active</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                <span>AI Models Ready</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                <span>Data Processing</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
    </div>
  );
};

export default Home;
