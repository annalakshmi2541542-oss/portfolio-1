import { Lightbulb, Bot, Link2 } from "lucide-react";

function About() {
  return (
    <section id="about" className="py-28">
      <div className="w-[90%] max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Side */}
          <div>
            <h2 className="text-5xl font-bold text-white">
              About <span className="text-cyan-400">Me</span>
            </h2>

            <div className="w-20 h-1 bg-cyan-400 rounded-full mt-4 mb-8"></div>

            <p className="text-gray-400 text-xl leading-10">
              I am an AI Automation Developer passionate about building
              smart and scalable automation solutions that simplify
              complex business processes.
            </p>

            <p className="text-gray-400 text-xl leading-10 mt-8">
              I specialize in workflow automation, API integrations,
              AI agents, n8n, OpenAI, and process optimization.
            </p>

            <p className="text-gray-400 text-xl leading-10 mt-8">
              I design end-to-end automation systems that improve
              efficiency, reduce manual work, and help businesses
              scale faster with intelligent AI solutions.
            </p>
          </div>

          {/* Right Side */}
          <div className="space-y-6">

            <div className="flex gap-6 p-8 rounded-2xl bg-[#141c2b] border border-white/10 hover:border-cyan-400 transition-all duration-300">
              <Lightbulb
                size={42}
                className="text-cyan-400 shrink-0"
              />

              <div>
                <h3 className="text-white text-2xl font-semibold">
                  Automation
                </h3>

                <p className="text-gray-400 mt-3 leading-8">
                  Building custom workflows and automations to streamline
                  business processes.
                </p>
              </div>
            </div>

            <div className="flex gap-6 p-8 rounded-2xl bg-[#141c2b] border border-white/10 hover:border-cyan-400 transition-all duration-300">
              <Bot
                size={42}
                className="text-cyan-400 shrink-0"
              />

              <div>
                <h3 className="text-white text-2xl font-semibold">
                  AI Integration
                </h3>

                <p className="text-gray-400 mt-3 leading-8">
                  Integrating OpenAI and AI models to create intelligent
                  AI agents and assistants.
                </p>
              </div>
            </div>

            <div className="flex gap-6 p-8 rounded-2xl bg-[#141c2b] border border-white/10 hover:border-cyan-400 transition-all duration-300">
              <Link2
                size={42}
                className="text-cyan-400 shrink-0"
              />

              <div>
                <h3 className="text-white text-2xl font-semibold">
                  Integrations
                </h3>

                <p className="text-gray-400 mt-3 leading-8">
                  Connecting APIs, databases, cloud platforms, and tools
                  to build seamless automated systems.
                </p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default About;