import { Button } from "@/components/ui/button";
import designerHero from "@/assets/adam-hero.jpeg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-hero overflow-hidden">
      <div className="absolute inset-0 bg-gradient-glow opacity-30" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-accent/5 rounded-full blur-2xl animate-pulse delay-1000" />
      
      <div className="container mx-auto px-6 relative z-10 mt-20 md:mt-0">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="flex-1 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/20 mb-6 animate-fade-in">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span className="text-sm font-medium text-primary">Brand Alchemist & Visual Strategist</span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
              <span className="block animate-slide-up">I don't just design</span>
              <span className="block text-primary-glow animate-slide-up delay-200">
                I forge experiences
              </span>
              <span className="block text-2xl lg:text-3xl font-normal text-foreground-muted mt-4 animate-slide-up delay-400">
                that captivate, communicate & convert
              </span>
            </h1>
            
            <p className="text-xl text-foreground-muted mb-8 leading-relaxed animate-fade-in delay-600">
              Transforming brands into unforgettable experiences through strategic design 
              that speaks directly to your audience's soul. <strong>Every pixel has purpose. 
              Every color tells a story. Every brand deserves to be iconic.</strong>
            </p>
            
            {/* Enhanced CTA section */}
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in delay-800">
              <Button 
                size="lg"
                className="bg-primary text-primary-foreground hover:shadow-button transition-all duration-300 hover:scale-105 hover:shadow-xl group"
              >
                <span className="mr-2"></span>
                View My Work
                <div className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">→</div>
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-105 group"
              >
                Let's Create Magic
                <div className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">✨</div>
              </Button>
            </div>
            
            <div className="mt-8 flex items-center gap-6 text-sm text-foreground-muted animate-fade-in delay-1000">
              <div className="flex items-center gap-2">
                <div className="w-1 h-1 bg-primary rounded-full" />
                <span>50+ Brands Transformed</span>
              </div>  
              <div className="flex items-center gap-2">
                <div className="w-1 h-1 bg-primary rounded-full" />
                <span>Brands Built to Dominate</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1 h-1 bg-primary rounded-full" />
                <span>Ready to Make Your Competition Irrelevant?</span>
              </div>
            </div>
          </div>

          <div className="flex-1 flex justify-center">
            <div className="relative group">
              <div className="absolute inset-0 bg-primary-glow/20 rounded-full blur-3xl scale-150 animate-pulse" />
              <div className="absolute inset-0 bg-accent/10 rounded-full blur-2xl scale-125 animate-pulse delay-500" />
              
              <div className="absolute -top-6 -left-6 w-12 h-12 bg-primary/20 rounded-lg rotate-12 animate-float" />
              <div className="absolute -bottom-8 -right-8 w-16 h-16 bg-accent/20 rounded-full animate-float delay-1000" />
              <div className="absolute top-1/4 -right-12 w-8 h-8 bg-primary/30 rounded-full animate-bounce delay-2000" />
              
              <div className="relative rounded-2xl overflow-hidden shadow-glow group-hover:shadow-2xl transition-all duration-500 group-hover:scale-105">
                <img 
                  src={designerHero}
                  alt="Adam Alameh - Professional Brand Designer & Visual Strategist"
                  className="w-full max-w-md lg:max-w-lg h-auto object-cover filter group-hover:brightness-110 transition-all duration-500"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent group-hover:from-primary/10 transition-all duration-500" />
                
                <div className="absolute bottom-6 left-6 px-4 py-2 bg-background/90 backdrop-blur-sm rounded-lg border border-primary/20">
                  <p className="text-sm font-medium">Ready to transform your brand?</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        
        .animate-fade-in { animation: fade-in 0.8s ease-out forwards; opacity: 0; }
        .animate-slide-up { animation: slide-up 0.8s ease-out forwards; opacity: 0; }
        .animate-float { animation: float 6s ease-in-out infinite; }
        
        .delay-200 { animation-delay: 0.2s; }
        .delay-400 { animation-delay: 0.4s; }
        .delay-600 { animation-delay: 0.6s; }
        .delay-800 { animation-delay: 0.8s; }
        .delay-1000 { animation-delay: 1s; }
        .delay-2000 { animation-delay: 2s; }
      `}</style>
    </section>
  );
};

export default HeroSection;