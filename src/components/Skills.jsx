import {
  GraduationCap,
  FileText,
  Code2,
  Wrench,
  User,
} from "lucide-react";

function Skills() {
  const technicalSkills = [
    { name: "n8n", level: 90 },
    { name: "OpenAI / GPT", level: 90 },
    { name: "API Integrations", level: 90 },
    { name: "JavaScript (ES6+)", level: 80 },
    { name: "React.js", level: 80 },
    { name: "Python", level: 75 },
    { name: "MySQL", level: 80 },
  ];

  const tools = [
    { name: "Google Sheets", level: 90 },
    { name: "Supabase", level: 85 },
    { name: "Vercel", level: 85 },
    { name: "Git & GitHub", level: 90 },
    { name: "VS Code", level: 90 },
  ];

  const softSkills = [
    "Problem Solving",
    "Automation Thinking",
    "Communication",
    "Project Management",
    "Adaptability",
    "Continuous Learning",
    "Team Collaboration",
    "Time Management",
  ];

  return (
    <section id="skills" className="py-28">
      <div className="w-[90%] max-w-7xl mx-auto">

        {/* Heading */}

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white">
            Education & <span className="text-cyan-400">Skills</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">

          {/* ================= Education ================= */}

          <div className="space-y-5">

            {/* B.Tech */}

            <div className="bg-[#141c2b] rounded-2xl p-6 border border-white/10 flex gap-4">

              <GraduationCap className="text-cyan-400 mt-1" size={34} />

              <div>

                <h3 className="text-white font-bold text-xl">
                  B.Tech
                </h3>

                <p className="text-cyan-400 mt-2">
                  2021 — 2025
                </p>

                <p className="text-white mt-4">
                  Computer Science
                </p>

                <p className="text-gray-400 text-sm mt-3 leading-6">
                  Focus on ML, IoT, and Software Engineering.
                </p>

              </div>

            </div>

            {/* Intermediate */}

            <div className="bg-[#141c2b] rounded-2xl p-6 border border-white/10 flex gap-4">

              <GraduationCap className="text-cyan-400 mt-1" size={34} />

              <div>

                <h3 className="text-white font-bold text-xl">
                  Intermediate (MPC)
                </h3>

                <p className="text-cyan-400 mt-2">
                  2019 — 2021
                </p>

                <p className="text-white mt-4">
                  Mathematics, Physics, Chemistry
                </p>

                <p className="text-gray-400 text-sm mt-3 leading-6">
                  Foundations in analytical and scientific thinking.
                </p>

              </div>

            </div>

            {/* SSC */}

            <div className="bg-[#141c2b] rounded-2xl p-6 border border-white/10 flex gap-4">

              <FileText className="text-cyan-400 mt-1" size={34} />

              <div>

                <h3 className="text-white font-bold text-xl">
                  SSC
                </h3>

                <p className="text-cyan-400 mt-2">
                  2018 — 2019
                </p>

                <p className="text-white mt-4">
                  State Board
                </p>

                <p className="text-gray-400 text-sm mt-3 leading-6">
                  Distinction in Sciences.
                </p>

              </div>

            </div>

          </div>

          {/* ================= Technical Skills ================= */}

          <div className="bg-[#141c2b] rounded-2xl p-6 border border-white/10">

            <div className="flex items-center gap-3 mb-8">

              <Code2 className="text-cyan-400" size={28} />

              <h3 className="text-white text-3xl font-bold">
                Technical Skills
              </h3>

            </div>

            {technicalSkills.map((skill, index) => (

              <div key={index} className="mb-6">

                <div className="flex justify-between mb-2">

                  <span className="text-gray-300">
                    {skill.name}
                  </span>

                  <span className="text-white">
                    {skill.level}%
                  </span>

                </div>

                <div className="w-full h-2 bg-gray-700 rounded-full">

                  <div
                    className="h-2 rounded-full bg-cyan-400"
                    style={{ width: `${skill.level}%` }}
                  />

                </div>

              </div>

            ))}

          </div>

          {/* ================= Tools ================= */}

          <div className="bg-[#141c2b] rounded-2xl p-6 border border-white/10">

            <div className="flex items-center gap-3 mb-8">

              <Wrench className="text-cyan-400" size={28} />

              <h3 className="text-white text-3xl font-bold">
                Tools & Platforms
              </h3>

            </div>

            {tools.map((tool, index) => (

              <div key={index} className="mb-6">

                <div className="flex justify-between mb-2">

                  <span className="text-gray-300">
                    {tool.name}
                  </span>

                  <span className="text-white">
                    {tool.level}%
                  </span>

                </div>

                <div className="w-full h-2 bg-gray-700 rounded-full">

                  <div
                    className="h-2 rounded-full bg-cyan-400"
                    style={{ width: `${tool.level}%` }}
                  />

                </div>

              </div>

            ))}

          </div>

          {/* ================= Soft Skills ================= */}

          <div className="bg-[#141c2b] rounded-2xl p-6 border border-white/10">

            <div className="flex items-center gap-3 mb-8">

              <User className="text-cyan-400" size={28} />

              <h3 className="text-white text-3xl font-bold">
                Soft Skills
              </h3>

            </div>

            <ul className="space-y-5">

              {softSkills.map((skill, index) => (

                <li
                  key={index}
                  className="flex items-center gap-3 text-gray-300"
                >

                  <span className="w-2.5 h-2.5 rounded-full bg-cyan-400"></span>

                  {skill}

                </li>

              ))}

            </ul>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Skills;