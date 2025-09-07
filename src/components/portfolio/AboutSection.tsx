const AboutSection = () => {
  return (
    <section className="py-24 bg-background-secondary">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl lg:text-5xl font-bold mb-12 text-center">
            About My Design Journey
          </h2>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg text-foreground-muted leading-relaxed">
                I transform ideas into reality through bold, strategic design.
                With over five years of experience in brand identity and visual storytelling,
                I don't just create graphics, I craft experiences that connect, inspire, and endure.
              </p>
              
              <p className="text-lg text-foreground-muted leading-relaxed">
                Every project is more than a design challenge, it's an opportunity to uncover the heart of your story and translate it into visuals that spark genuine emotion. 
                Whether building a brand from the ground up or reimagining an existing identity, 
                I combine creative vision with strategic thinking to deliver work that doesn't just look good, it performs.
              </p>
              
              <p className="text-lg text-foreground-muted leading-relaxed">
                The result? Design that doesn't whisper, it resonates.
              </p>
            </div>
            
            <div className="bg-gradient-card rounded-2xl p-8 shadow-card">
              <h3 className="text-2xl font-semibold mb-6">Why Choose Me?</h3>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-3" />
                  <div>
                    <h4 className="font-semibold mb-1">Strategic Approach</h4>
                    <p className="text-foreground-muted">Every design decision is backed by research and strategy</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-3" />
                  <div>
                    <h4 className="font-semibold mb-1">Collaborative Process</h4>
                    <p className="text-foreground-muted">Close partnership to ensure your vision comes to life</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-3" />
                  <div>
                    <h4 className="font-semibold mb-1">Results-Driven</h4>
                    <p className="text-foreground-muted">Designs that not only look great but perform exceptionally</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;