import { ArrowRight } from "lucide-react";
import lakshmi from "../assets/lakshmi.jpg";

function Hero() {
  return (
    <section id="home" className="min-h-screen pt-40 overflow-hidden">
      <div className="w-[90%] max-w-7xl mx-auto">

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* LEFT SIDE */}

          <div>

            {/* Available Badge */}

            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-purple-900/40 border border-purple-500/20 text-purple-200 mb-10">
              ✨ Available for new automation projects
            </div>

            {/* Greeting */}

            <p className="text-cyan-400 font-bold text-3xl mb-4">
              Hello, I'm
            </p>

            {/* Name */}

            <h1 className="text-[105px] font-black leading-none bg-gradient-to-r from-cyan-400 via-blue-500 to-green-400 bg-clip-text text-transparent">
              Lakshmi
            </h1>

            {/* Role */}

            <h2 className="mt-6 text-5xl font-bold text-cyan-400">
              AI Automation Developer 👋
            </h2>

            {/* Description */}

            <p className="mt-10 max-w-xl text-gray-400 text-2xl leading-10">
              I build AI-powered automation solutions using n8n, OpenAI,
              APIs, and custom workflows. I help businesses automate
              repetitive tasks, integrate applications, and create
              intelligent AI agents that save time and increase productivity.
            </p>

            {/* Button */}

            <div className="mt-12">

              <a
                href="#contact"
                className="inline-flex items-center gap-3 bg-cyan-500 hover:bg-cyan-400 text-black px-10 py-5 rounded-xl text-xl font-bold duration-300 shadow-[0_0_30px_#00FFFF] hover:scale-105"
              >
                Get In Touch
                <ArrowRight size={24} />
              </a>

            </div>

          </div>

          {/* RIGHT SIDE */}

          <div className="relative flex justify-center items-center">

            {/* Glow */}

            <div className="absolute w-[520px] h-[520px] rounded-full bg-cyan-400 blur-[170px] opacity-40 animate-pulse"></div>

            {/* Image */}

            <div
              className="
                relative
                z-10
                w-[340px]
                h-[460px]
                rounded-[28px]
                overflow-hidden
                border-4
                border-cyan-400
                bg-[#0b1325]
                shadow-[0_0_45px_#00F5FF]
                hover:scale-105
                duration-500
              "
            >
              <img
                src={lakshmi}
                alt="Lakshmi"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Floating Circle */}

            <div className="absolute -left-6 top-24 w-20 h-20 rounded-full bg-cyan-400/20 animate-bounce"></div>

            {/* Floating Dot */}

            <div className="absolute left-12 bottom-24 w-8 h-8 rounded-full bg-cyan-400 animate-ping"></div>

            {/* Floating Square */}

            <div className="absolute -right-8 bottom-24 w-16 h-16 rounded-2xl bg-cyan-400/20 animate-pulse"></div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;