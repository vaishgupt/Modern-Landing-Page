import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Timer, Target, Trophy, Zap, ArrowRight, Sparkles } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: Target,
    title: "Set Your Goal",
    description: "Choose your study topic and set a focused session duration. Pick from quick 15-minute sprints to deep 50-minute sessions.",
    gradient: "from-purple-500 to-blue-500",
    bgGradient: "from-purple-50 via-blue-50 to-purple-50",
    shadowColor: "shadow-purple-200/50",
    glowColor: "shadow-purple-500/30"
  },
  {
    step: "02", 
    icon: Timer,
    title: "Start Your Sprint",
    description: "Hit start and dive into focused work. Our smart timer keeps you on track with gentle notifications and break reminders.",
    gradient: "from-blue-500 to-teal-500",
    bgGradient: "from-blue-50 via-teal-50 to-blue-50",
    shadowColor: "shadow-blue-200/50",
    glowColor: "shadow-blue-500/30"
  },
  {
    step: "03",
    icon: Trophy,
    title: "Earn Rewards",
    description: "Complete sessions to earn points, unlock achievements, and level up your study streak. Stay motivated with our gamification system.",
    gradient: "from-orange-500 to-red-500",
    bgGradient: "from-orange-50 via-red-50 to-orange-50",
    shadowColor: "shadow-orange-200/50",
    glowColor: "shadow-orange-500/30"
  },
  {
    step: "04",
    icon: Zap,
    title: "Track Progress",
    description: "Review your productivity analytics, celebrate milestones, and optimize your study habits with personalized insights.",
    gradient: "from-green-500 to-emerald-500",
    bgGradient: "from-green-50 via-emerald-50 to-green-50",
    shadowColor: "shadow-green-200/50",
    glowColor: "shadow-green-500/30"
  }
];

export const HowItWorks = () => {
  return (
    <section className="py-24 bg-gradient-to-br from-slate-50 via-white to-blue-50/30 relative overflow-hidden">
      {/* Enhanced background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-32 left-16 w-64 h-64 bg-orange-200/30 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-32 right-16 w-80 h-80 bg-purple-200/40 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-200/20 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '4s' }}></div>
      </div>

      {/* Background pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px] opacity-40"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          {/* Enhanced badge */}
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-100 to-red-100 text-orange-700 px-6 py-3 rounded-full text-sm font-medium mb-8 shadow-lg backdrop-blur-sm border border-orange-200/50 animate-bounce">
            <Sparkles className="w-4 h-4 animate-pulse" />
            Simple Process
          </div>
          
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-foreground leading-tight">
            How <span className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 bg-clip-text text-transparent animate-pulse">StudySprint</span> Works
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Transform your study routine in four simple steps. Start focusing, stay motivated, and achieve your learning goals with our proven methodology.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative">
                <Card 
                  className={`group hover:shadow-2xl transition-all duration-500 hover:scale-105 border-0 bg-gradient-to-br ${step.bgGradient} backdrop-blur-sm relative overflow-hidden cursor-pointer ${step.shadowColor} hover:shadow-2xl`}
                >
                  {/* Enhanced step number badge with 3D effect */}
                  <div className={`absolute -top-6 -left-6 w-16 h-16 bg-gradient-to-r ${step.gradient} rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-xl rotate-3 group-hover:rotate-6 group-hover:scale-110 transition-all duration-500 relative overflow-hidden`}>
                    <span className="relative z-10">{step.step}</span>
                    {/* Badge glow effect */}
                    <div className="absolute inset-0 bg-white/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  
                  {/* Floating particles effect */}
                  <div className="absolute top-4 right-4 w-2 h-2 bg-white/40 rounded-full opacity-0 group-hover:opacity-100 animate-ping transition-opacity duration-300"></div>
                  <div className="absolute top-6 right-8 w-1 h-1 bg-white/60 rounded-full opacity-0 group-hover:opacity-100 animate-ping transition-opacity duration-300" style={{ animationDelay: '0.3s' }}></div>
                  <div className="absolute top-8 right-6 w-1.5 h-1.5 bg-white/50 rounded-full opacity-0 group-hover:opacity-100 animate-ping transition-opacity duration-300" style={{ animationDelay: '0.6s' }}></div>
                  
                  <CardHeader className="text-center pt-12 relative z-10">
                    <div className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-r ${step.gradient} mb-6 mx-auto group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg relative overflow-hidden`}>
                      <Icon className="w-10 h-10 text-white relative z-10" />
                      {/* Icon glow effect */}
                      <div className="absolute inset-0 bg-white/30 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                    <CardTitle className="text-2xl font-bold group-hover:text-gray-800 transition-colors duration-300">
                      {step.title}
                    </CardTitle>
                  </CardHeader>
                  
                  <CardContent className="text-center relative z-10 pb-8">
                    <CardDescription className="text-lg leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                      {step.description}
                    </CardDescription>
                  </CardContent>

                  {/* Enhanced hover effects */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${step.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-xl`}></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-white/30 via-transparent to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl"></div>
                  
                  {/* Border glow effect */}
                  <div className={`absolute inset-0 rounded-xl border-2 border-transparent bg-gradient-to-r ${step.gradient} opacity-0 group-hover:opacity-30 transition-opacity duration-500`} style={{ mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)', maskComposite: 'xor' }}></div>
                </Card>

                {/* Enhanced connecting arrow with animation */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:flex absolute top-1/2 -right-4 transform -translate-y-1/2 z-20 items-center justify-center">
                    <div className={`w-8 h-8 rounded-full bg-gradient-to-r ${steps[index + 1].gradient} flex items-center justify-center shadow-lg animate-pulse`}>
                      <ArrowRight className="w-4 h-4 text-white" />
                    </div>
                    {/* Arrow trail effect */}
                    <div className={`absolute w-12 h-0.5 bg-gradient-to-r ${step.gradient} opacity-30 -z-10 animate-pulse`}></div>
                  </div>
                )}

                {/* Mobile connecting line */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden flex justify-center mt-8 mb-4">
                    <div className={`w-1 h-12 bg-gradient-to-b ${step.gradient} opacity-30 animate-pulse`}></div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Call to action section */}
        <div className="text-center mt-20">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-100 to-orange-100 text-purple-700 px-6 py-3 rounded-full text-sm font-medium shadow-lg backdrop-blur-sm border border-purple-200/50">
            <Timer className="w-4 h-4" />
            Ready to get started?
          </div>
        </div>
      </div>
    </section>
  );
};