
import { Briefcase, User, Code } from "lucide-react";
export const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          About <span className="text-primary"> Me</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
                <h3 className="text-2xl font-semibold">Passionate Web Developer</h3>

                <p className="text-muted-foreground">
                    I'm a Third-year student studying Informatics at the University of Washington! I am dedicated to creating and utilizing computational tools to generate positive social change and solve intricate problems. 
                    I am passionate about the convergence of technology and design, and I have hands-on expertise with data visualization, workflow automation, and full-stack development. Proficient in C, Java, Python, and several project management technologies.
                    
                </p>


                <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center"> 
                    <a href="#contact" className="cosmic-button" > 
                        {""}
                        Get In Touch
                        </a> 

                   <a href="" className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300" 
                   > 
                        Download Resume
                        </a> 
                </div>
            </div>

            <div className="grid gird-cols-1 gap-6">
                <div className="gradient-border p-6 card-hover">
                    <div className="flex items-start gap-4"> 
                        <div className="p-3 rounded-full bg-primary/10"> 
                            <Code className = "h-6 w-6 text-primary" /> 
                        </div>
                        <div className="text-left">
                            <h4 className="fond-semibold text-lg"> Web Development </h4>
                            <p className="text-muted-foreground"> 
                                My field of interest is developing new web technologies and products. Passionate in investigating current frameworks, performance optimization, and cutting-edge design methods to produce scalable, impactful solutions.
                                </p>
                        </div>
                    </div>
                </div>
                <div className="gradient-border p-6 card-hover">
                     <div className="flex items-start gap-4"> 
                        <div className="p-3 rounded-full bg-primary/10"> 
                            <User className = "h-6 w-6 text-primary" /> 
                        </div>
                             <div className="text-left">
                            <h4 className="fond-semibold text-lg"> UI/UX Design </h4>
                            <p className="text-muted-foreground"> 
                                Creating intuitive and engaging user experiences with smart UI/UX design. My goal is to design interfaces that are not only visually appealing, but also extremely functional, accessible, and user-centered.                                
                                </p>
                        </div>
                    </div>
                </div>
                <div className="gradient-border p-6 card-hover">
                     <div className="flex items-start gap-4"> 
                        <div className="p-3 rounded-full bg-primary/10"> 
                            <Briefcase className = "h-6 w-6 text-primary" />                              
                        </div>
                        <div className="text-left">
                            <h4 className="text-muted-foreground"> Project Management </h4> 
                            <p className="text-muted-foreground">
                                 Skilled in agile methodologies, task prioritization, and efficient communication, and I seek to establish an environment that promotes collaboration. Passionate about project management as it helps to structure, clarify, and streamline the development process. 
                                 </p> 
                        </div>
                    </div>
                </div>
             </div>
           </div>
        </div>
    </section>
  );
};