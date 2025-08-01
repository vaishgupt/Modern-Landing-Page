import { Button } from "@/components/ui/button";
import { Timer, Zap, Trophy, Play, ArrowRight, Sparkles, Star, Rocket } from "lucide-react";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Enhanced animated background grid with multiple layers */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:20px_20px] opacity-30"></div>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:60px_60px] opacity-20"></div>
      
      {/* Enhanced gradient orbs with more dynamic positioning */}
      <div className="absolute top-20 left-20 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute top-40 right-20 w-80 h-80 bg-orange-500 rounded-full mix-blend-multiply filter blur-3xl opacity-25 animate-pulse" style={{ animationDelay: '2s' }}></div>
      <div className="absolute bottom-20 left-1/4 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '4s' }}></div>
      <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-pulse" style={{ animationDelay: '6s' }}></div>

      {/* Enhanced floating icons with glow effects */}
      <div className="absolute top-20 left-10 animate-bounce opacity-20" style={{ animationDelay: '0.5s' }}>
        <div className="relative">
          <Timer className="w-16 h-16 text-purple-400" />
          <div className="absolute inset-0 bg-purple-400/30 rounded-full blur-xl animate-pulse"></div>
        </div>
      </div>
      
      <div className="absolute bottom-32 right-16 animate-bounce opacity-20" style={{ animationDelay: '1.5s' }}>
        <div className="relative">
          <Trophy className="w-20 h-20 text-orange-400" />
          <div className="absolute inset-0 bg-orange-400/30 rounded-full blur-xl animate-pulse"></div>
        </div>
      </div>
      
      <div className="absolute top-1/3 right-1/4 animate-bounce opacity-20" style={{ animationDelay: '2.5s' }}>
        <div className="relative">
          <Zap className="w-14 h-14 text-blue-400" />
          <div className="absolute inset-0 bg-blue-400/30 rounded-full blur-xl animate-pulse"></div>
        </div>
      </div>

      {/* Additional floating elements for more dynamic feel */}
      <div className="absolute top-1/4 left-1/3 animate-bounce opacity-15" style={{ animationDelay: '3s' }}>
        <Star className="w-12 h-12 text-yellow-400" />
      </div>
      
      <div className="absolute bottom-1/4 right-1/6 animate-bounce opacity-15" style={{ animationDelay: '4s' }}>
        <Rocket className="w-10 h-10 text-green-400" />
      </div>

      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Enhanced hero badge with premium styling */}
          <div className="inline-flex items-center gap-3 glass text-white px-8 py-4 rounded-full text-lg font-medium mb-12 backdrop-blur-md border border-white/30 shadow-2xl animate-bounce">
            <div className="relative">
              <Sparkles className="w-6 h-6 text-yellow-400 animate-pulse" />
              <div className="absolute inset-0 bg-yellow-400/30 rounded-full blur-md animate-pulse"></div>
            </div>
            <span className="bg-gradient-to-r from-purple-300 via-blue-300 to-orange-300 bg-clip-text text-transparent font-bold text-xl">
              Transform Your Study Sessions
            </span>
          </div>

          {/* Enhanced main heading with better typography hierarchy */}
          <h1 className="text-7xl md:text-9xl font-black mb-8 animate-fade-in-up leading-none">
            <span className="bg-gradient-to-r from-white via-purple-200 to-orange-200 bg-clip-text text-transparent drop-shadow-2xl">
              StudySprint
            </span>
          </h1>
          
          <h2 className="text-3xl md:text-5xl font-bold text-white/90 mb-8 animate-fade-in-up leading-tight" style={{ animationDelay: '0.2s' }}>
            Focus Timer + 
            <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-orange-400 bg-clip-text text-transparent animate-pulse"> Reward System</span>
          </h2>

          <p className="text-2xl md:text-3xl text-white/80 mb-16 max-w-4xl mx-auto animate-fade-in-up leading-relaxed font-light" style={{ animationDelay: '0.4s' }}>
            Boost your productivity with focused study sessions and gamified rewards. 
            <br className="hidden md:block" />
            Turn studying into an <span className="text-orange-300 font-semibold">engaging experience</span> that motivates you to achieve more every day.
          </p>

          {/* Enhanced CTA buttons with premium styling */}
          <div className="flex flex-col sm:flex-row gap-8 justify-center items-center mb-20 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <Button 
              variant="hero" 
              size="xl" 
              className="group relative overflow-hidden text-2xl px-16 py-8 shadow-2xl hover:shadow-purple-500/30"
            >
              <span className="relative z-10 flex items-center gap-4">
                Start Your Sprint
                <Timer className="w-8 h-8 group-hover:rotate-12 group-hover:scale-110 transition-transform duration-300" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-pulse"></div>
            </Button>
            
            <Button 
              variant="glass" 
              size="xl" 
              className="group text-2xl px-16 py-8 hover:scale-105 transition-all duration-300"
            >
              <Play className="w-8 h-8 group-hover:scale-125 transition-transform duration-300" />
              Watch Demo
              <ArrowRight className="w-6 h-6 group-hover:translate-x-3 transition-transform duration-300" />
            </Button>
          </div>

          {/* Enhanced hero visual with better 3D effects */}
          <div className="relative max-w-5xl mx-auto animate-scale-in" style={{ animationDelay: '0.8s' }}>
            <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-white/15 to-white/5 backdrop-blur-lg border border-white/30 aspect-video group hover:scale-105 transition-all duration-500">
              {/* Enhanced mock dashboard interface */}
              <div className="flex items-center justify-center h-full relative">
                <div className="absolute inset-6 rounded-3xl bg-gradient-to-br from-purple-500/30 to-orange-500/30 backdrop-blur-sm border border-white/20 animate-pulse"></div>
                
                {/* Enhanced central timer icon with multiple layers */}
                <div className="relative z-10 bg-gradient-to-br from-purple-500 via-blue-500 to-purple-600 rounded-full p-12 shadow-2xl group-hover:scale-110 transition-transform duration-500 animate-pulse">
                  <Timer className="w-20 h-20 text-white animate-spin" style={{ animationDuration: '10s' }} />
                  <div className="absolute inset-0 bg-white/20 rounded-full animate-ping opacity-75"></div>
                </div>
                
                {/* Enhanced floating UI elements */}
                <div className="absolute top-8 left-8 glass rounded-xl px-6 py-4 text-white text-lg shadow-xl animate-bounce" style={{ animationDelay: '1s' }}>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse shadow-lg shadow-green-400/50"></div>
                    <span className="font-semibold">Active Session</span>
                  </div>
                </div>
                
                <div className="absolute bottom-8 right-8 glass rounded-xl px-6 py-4 text-white text-lg shadow-xl animate-bounce" style={{ animationDelay: '1.5s' }}>
                  <div className="flex items-center gap-3">
                    <Trophy className="w-6 h-6 text-yellow-400 animate-pulse" />
                    <span className="font-semibold">Level 5</span>
                  </div>
                </div>

                {/* Additional UI elements for more realism */}
                <div className="absolute top-1/2 left-8 glass rounded-lg px-4 py-3 text-white text-sm animate-bounce" style={{ animationDelay: '2s' }}>
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-blue-400" />
                    <span>850 pts</span>
                  </div>
                </div>
                
                <div className="absolute top-8 right-1/4 glass rounded-lg px-4 py-3 text-white text-sm animate-bounce" style={{ animationDelay: '2.5s' }}>
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-yellow-400" />
                    <span>25:00</span>
                  </div>
                </div>
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-t from-purple-500/20 via-transparent to-blue-500/10"></div>
            </div>
            
            {/* Enhanced floating elements with better 3D positioning */}
            <div className="absolute -top-12 -left-12 bg-gradient-to-br from-purple-500 to-purple-700 rounded-3xl p-8 shadow-2xl animate-float glass border border-purple-400/50 hover:scale-110 transition-transform duration-300">
              <Timer className="w-12 h-12 text-white" />
            </div>
            
            <div className="absolute -bottom-12 -right-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-3xl p-8 shadow-2xl animate-float glass border border-orange-400/50 hover:scale-110 transition-transform duration-300" style={{ animationDelay: '0.5s' }}>
              <Trophy className="w-12 h-12 text-white" />
            </div>
            
            <div className="absolute top-1/2 -right-8 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl p-6 shadow-xl animate-float glass border border-blue-400/50 hover:scale-110 transition-transform duration-300" style={{ animationDelay: '1s' }}>
              <Zap className="w-8 h-8 text-white" />
            </div>

            {/* Additional floating elements for depth */}
            <div className="absolute -top-6 right-1/4 bg-gradient-to-br from-pink-500 to-rose-600 rounded-xl p-4 shadow-lg animate-float glass border border-pink-400/50" style={{ animationDelay: '1.5s' }}>
              <Star className="w-6 h-6 text-white" />
            </div>
            
            <div className="absolute bottom-1/4 -left-6 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl p-4 shadow-lg animate-float glass border border-green-400/50" style={{ animationDelay: '2s' }}>
              <Rocket className="w-6 h-6 text-white" />
            </div>
          </div>

          {/* Enhanced stats row with better visual hierarchy */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto mt-20 animate-fade-in-up" style={{ animationDelay: '1s' }}>
            {[
              { number: "10K+", label: "Active Students", icon: Timer, gradient: "from-purple-400 to-blue-400" },
              { number: "1M+", label: "Study Sessions", icon: Zap, gradient: "from-blue-400 to-teal-400" },
              { number: "95%", label: "Success Rate", icon: Trophy, gradient: "from-orange-400 to-red-400" }
            ].map((stat, index) => (
              <div key={index} className="text-center glass rounded-2xl p-8 backdrop-blur-md border border-white/20 hover:bg-white/10 transition-all duration-500 group cursor-pointer relative overflow-hidden">
                {/* Background glow effect */}
                <div className={`absolute inset-0 bg-gradient-to-r ${stat.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl`}></div>
                
                {/* Icon */}
                <div className="relative z-10 mb-4">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r ${stat.gradient} mb-4 mx-auto group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <stat.icon className="w-8 h-8 text-white" />
                  </div>
                </div>
                
                {/* Enhanced stats display */}
                <div className="relative z-10">
                  <div className="text-4xl md:text-5xl font-black text-white mb-2 group-hover:scale-110 transition-transform duration-300">
                    {stat.number}
                  </div>
                  <div className="text-white/80 text-lg font-medium group-hover:text-white transition-colors duration-300">
                    {stat.label}
                  </div>
                </div>
                
                {/* Decorative particles */}
                <div className="absolute top-4 right-4 w-2 h-2 bg-white/40 rounded-full opacity-0 group-hover:opacity-100 animate-ping transition-opacity duration-300"></div>
                <div className="absolute bottom-4 left-4 w-1.5 h-1.5 bg-white/50 rounded-full opacity-0 group-hover:opacity-100 animate-ping transition-opacity duration-300" style={{ animationDelay: '0.5s' }}></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};