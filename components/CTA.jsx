import { Button } from "@/components/ui/button";
import { Timer, Zap, Trophy, Play, ArrowRight, Sparkles, Users, TrendingUp } from "lucide-react";

export const CTA = () => {
  return (
    <section className="relative py-32 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 overflow-hidden">
      {/* Enhanced background elements with multiple layers */}
      <div className="absolute inset-0">
        {/* Primary gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/60 via-blue-900/40 to-orange-900/60"></div>
        
        {/* Animated gradient orbs */}
        <div className="absolute top-20 left-20 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-orange-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" style={{ animationDelay: '2s' }}></div>
        
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:20px_20px] opacity-30"></div>
      </div>

      {/* Enhanced floating icons with different animations */}
      <div className="absolute top-24 left-16 opacity-20 animate-bounce" style={{ animationDelay: '0.5s' }}>
        <div className="relative">
          <Timer className="w-20 h-20 text-purple-400" />
          <div className="absolute inset-0 bg-purple-400/20 rounded-full blur-xl animate-pulse"></div>
        </div>
      </div>
      
      <div className="absolute bottom-24 right-16 opacity-20 animate-bounce" style={{ animationDelay: '1.5s' }}>
        <div className="relative">
          <Trophy className="w-24 h-24 text-orange-400" />
          <div className="absolute inset-0 bg-orange-400/20 rounded-full blur-xl animate-pulse"></div>
        </div>
      </div>
      
      <div className="absolute top-1/3 right-1/4 opacity-20 animate-bounce" style={{ animationDelay: '2.5s' }}>
        <div className="relative">
          <Zap className="w-16 h-16 text-blue-400" />
          <div className="absolute inset-0 bg-blue-400/20 rounded-full blur-xl animate-pulse"></div>
        </div>
      </div>

      {/* Additional floating elements */}
      <div className="absolute top-1/4 left-1/3 opacity-15 animate-bounce" style={{ animationDelay: '3s' }}>
        <Users className="w-12 h-12 text-green-400" />
      </div>
      
      <div className="absolute bottom-1/3 left-1/5 opacity-15 animate-bounce" style={{ animationDelay: '4s' }}>
        <TrendingUp className="w-14 h-14 text-pink-400" />
      </div>

      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Enhanced animated badge */}
          <div className="inline-flex items-center gap-3 bg-white/10 text-white px-8 py-4 rounded-full text-lg font-medium mb-12 backdrop-blur-md border border-white/20 shadow-2xl animate-bounce">
            <div className="relative">
              <Sparkles className="w-5 h-5 text-yellow-400 animate-pulse" />
              <div className="absolute inset-0 bg-yellow-400/30 rounded-full blur-md animate-pulse"></div>
            </div>
            <span className="bg-gradient-to-r from-purple-300 to-orange-300 bg-clip-text text-transparent font-semibold">
              Join 10,000+ Focused Learners
            </span>
          </div>

          {/* Enhanced main heading with better typography */}
          <h2 className="text-6xl md:text-8xl font-bold text-white mb-8 leading-tight">
            Ready to Transform
            <br />
            <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-orange-400 bg-clip-text text-transparent animate-pulse">
              Your Mind?
            </span>
          </h2>

          {/* Enhanced subheading */}
          <p className="text-2xl text-white/80 mb-16 max-w-4xl mx-auto leading-relaxed">
            Start your focused learning journey today. Experience the power of gamified productivity and join students worldwide who are 
            <span className="text-orange-300 font-semibold"> crushing their goals</span>.
          </p>

          {/* Enhanced CTA buttons with better styling */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-20">
            <Button 
              variant="secondary" 
              size="lg" 
              className="group text-xl px-12 py-6 bg-white text-purple-600 hover:bg-gray-50 shadow-2xl hover:shadow-white/20 hover:scale-110 transition-all duration-300 relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-3">
                Start Free Trial
                <Timer className="w-6 h-6 group-hover:rotate-12 transition-transform duration-300" />
              </span>
              {/* Button glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-purple-100 to-blue-100 opacity-0 group-hover:opacity-20 transition-opacity duration-300 rounded-lg"></div>
            </Button>
            
            <Button 
              variant="outline" 
              size="lg" 
              className="group text-xl px-12 py-6 border-white/30 text-white hover:bg-white/10 backdrop-blur-sm hover:scale-105 transition-all duration-300 relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-3">
                <Play className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
                Watch Demo
                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
              </span>
              {/* Button border glow */}
              <div className="absolute inset-0 border border-white/50 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </Button>
          </div>

          {/* Enhanced social proof with animations and better design */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { 
                number: "10K+", 
                label: "Active Students", 
                icon: Users,
                gradient: "from-purple-400 to-blue-400",
                delay: "0s"
              },
              { 
                number: "1M+", 
                label: "Study Sessions", 
                icon: Timer,
                gradient: "from-blue-400 to-teal-400",
                delay: "0.5s"
              },
              { 
                number: "95%", 
                label: "Success Rate", 
                icon: TrendingUp,
                gradient: "from-orange-400 to-red-400",
                delay: "1s"
              }
            ].map((stat, index) => (
              <div 
                key={index}
                className="text-center bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 hover:bg-white/10 transition-all duration-500 group cursor-pointer relative overflow-hidden"
                style={{ animationDelay: stat.delay }}
              >
                {/* Background glow effect */}
                <div className={`absolute inset-0 bg-gradient-to-r ${stat.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl`}></div>
                
                {/* Icon */}
                <div className="relative z-10 mb-4">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r ${stat.gradient} mb-4 mx-auto group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <stat.icon className="w-8 h-8 text-white" />
                  </div>
                </div>
                
                {/* Number with enhanced styling */}
                <div className="relative z-10">
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2 group-hover:scale-110 transition-transform duration-300">
                    {stat.number}
                  </div>
                  <div className="text-white/70 text-lg font-medium group-hover:text-white transition-colors duration-300">
                    {stat.label}
                  </div>
                </div>
                
                {/* Decorative elements */}
                <div className="absolute top-4 right-4 w-2 h-2 bg-white/30 rounded-full opacity-0 group-hover:opacity-100 animate-ping transition-opacity duration-300"></div>
                <div className="absolute bottom-4 left-4 w-1 h-1 bg-white/40 rounded-full opacity-0 group-hover:opacity-100 animate-ping transition-opacity duration-300" style={{ animationDelay: '0.5s' }}></div>
              </div>
            ))}
          </div>

          {/* Trust badges or additional elements */}
          <div className="mt-16 flex justify-center items-center gap-8 opacity-60">
            <div className="flex items-center gap-2 text-white/60 text-sm">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              No Credit Card Required
            </div>
            <div className="flex items-center gap-2 text-white/60 text-sm">
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
              Free 14-Day Trial
            </div>
            <div className="flex items-center gap-2 text-white/60 text-sm">
              <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
              Cancel Anytime
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient overlay for smooth transition */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-900 to-transparent"></div>
    </section>
  );
};