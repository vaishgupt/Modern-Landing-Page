import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Timer, Trophy, Target, Zap, Brain, BarChart3, Sparkles } from "lucide-react";

const features = [
  {
    icon: Timer,
    title: "Smart Focus Timer",
    description: "Customizable pomodoro sessions with intelligent break reminders to maximize your concentration.",
    color: "text-purple-600",
    bgGradient: "from-purple-50 to-blue-50",
    iconGradient: "from-purple-500 to-blue-500",
    hoverShadow: "hover:shadow-purple-200/50"
  },
  {
    icon: Trophy,
    title: "Reward System",
    description: "Earn points, unlock achievements, and level up your study game with our engaging gamification.",
    color: "text-orange-600",
    bgGradient: "from-orange-50 to-red-50",
    iconGradient: "from-orange-500 to-red-500",
    hoverShadow: "hover:shadow-orange-200/50"
  },
  {
    icon: Target,
    title: "Goal Tracking",
    description: "Set daily and weekly study goals, track your progress, and celebrate your wins.",
    color: "text-green-600",
    bgGradient: "from-green-50 to-teal-50",
    iconGradient: "from-green-500 to-teal-500",
    hoverShadow: "hover:shadow-green-200/50"
  },
  {
    icon: Brain,
    title: "Focus Analytics",
    description: "Understand your productivity patterns with detailed insights and personalized recommendations.",
    color: "text-pink-600",
    bgGradient: "from-pink-50 to-rose-50",
    iconGradient: "from-pink-500 to-rose-500",
    hoverShadow: "hover:shadow-pink-200/50"
  },
  {
    icon: Zap,
    title: "Quick Sprints",
    description: "Perfect for quick study bursts. Choose from 15, 25, or 50-minute focused sessions.",
    color: "text-yellow-600",
    bgGradient: "from-yellow-50 to-orange-50",
    iconGradient: "from-yellow-500 to-orange-500",
    hoverShadow: "hover:shadow-yellow-200/50"
  },
  {
    icon: BarChart3,
    title: "Progress Dashboard",
    description: "Beautiful charts and statistics to visualize your study journey and improvement over time.",
    color: "text-indigo-600",
    bgGradient: "from-indigo-50 to-purple-50",
    iconGradient: "from-indigo-500 to-purple-500",
    hoverShadow: "hover:shadow-indigo-200/50"
  }
];

export const Features = () => {
  return (
    <section className="py-24 bg-gradient-to-br from-slate-50 via-white to-purple-50/30 relative overflow-hidden">
      {/* Enhanced background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-20 w-72 h-72 bg-purple-200/40 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-72 h-72 bg-orange-200/40 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-200/30 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '4s' }}></div>
      </div>

      {/* Background grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:20px_20px] opacity-50"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          {/* Enhanced badge */}
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 px-6 py-3 rounded-full text-sm font-medium mb-8 shadow-lg backdrop-blur-sm border border-purple-200/50 animate-bounce">
            <Sparkles className="w-4 h-4 animate-pulse" />
            Powerful Features
          </div>

          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-foreground leading-tight">
            Everything You Need for 
            <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-purple-600 via-blue-600 to-orange-500 bg-clip-text text-transparent animate-pulse">
              Focused Learning
            </span>
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Transform your study sessions into productive, rewarding experiences with our comprehensive suite of tools designed for modern learners.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card 
                key={index} 
                className={`group hover:shadow-2xl transition-all duration-500 hover:scale-105 border-0 bg-gradient-to-br ${feature.bgGradient} backdrop-blur-sm relative overflow-hidden cursor-pointer ${feature.hoverShadow} hover:shadow-2xl`}
              >
                {/* Subtle animated background overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.iconGradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
                
                {/* Floating particles effect */}
                <div className="absolute top-4 right-4 w-2 h-2 bg-white/30 rounded-full opacity-0 group-hover:opacity-100 animate-ping transition-opacity duration-300"></div>
                <div className="absolute top-8 right-8 w-1 h-1 bg-white/50 rounded-full opacity-0 group-hover:opacity-100 animate-ping transition-opacity duration-300" style={{ animationDelay: '0.5s' }}></div>
                
                <CardHeader className="text-center relative z-10">
                  <div className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-r ${feature.iconGradient} mb-6 mx-auto group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg relative overflow-hidden`}>
                    <Icon className="w-10 h-10 text-white relative z-10" />
                    {/* Icon glow effect */}
                    <div className="absolute inset-0 bg-white/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <CardTitle className="text-2xl font-bold group-hover:text-gray-800 transition-colors duration-300">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="text-center relative z-10">
                  <CardDescription className="text-lg leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                    {feature.description}
                  </CardDescription>
                </CardContent>

                {/* Enhanced hover effect with subtle gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-white/30 via-transparent to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl"></div>
                
                {/* Border glow effect */}
                <div className={`absolute inset-0 rounded-xl border-2 border-transparent bg-gradient-to-r ${feature.iconGradient} opacity-0 group-hover:opacity-20 transition-opacity duration-500`} style={{ mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)', maskComposite: 'xor' }}></div>
              </Card>
            );
          })}
        </div>

        <div className="text-center">
          <Button 
            variant="cta" 
            size="lg" 
            className="text-lg px-10 py-6 group shadow-2xl hover:shadow-orange-200/50 relative overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-3">
              Explore All Features
              <Zap className="w-5 h-5 group-hover:rotate-12 group-hover:scale-110 transition-transform duration-300" />
            </span>
            {/* Button glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-red-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300 rounded-lg"></div>
          </Button>
        </div>
      </div>
    </section>
  );
};