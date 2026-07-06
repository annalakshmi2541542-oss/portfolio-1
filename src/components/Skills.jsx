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
    { name: "Make.com", level: 85 },
    { name: "OpenAI / GPT", level: 90 },
    { name: "API Integrations", level: 90 },
    { name: "JavaScript (Basic)", level: 70 },
    { name: "PostgreSQL", level: 75 },
  ];

  const tools = [
    { name: "Google Sheets", level: 90 },
    { name: "Airtable", level: 85 },
    { name: "Zapier", level: 80 },
    { name: "Slack", level: 75 },
    { name: "Notion", level: 80 },
    { name: "Git & GitHub", level: 70 },
  ];

  const softSkills = [
    "Problem Solving",
    "Automation Thinking",
    "Communication",
    "Project Management",
    "Continuous Learning",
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

          {/* Education */}

          <div className="space-y-5">

            <div className="bg-[#141c2b] rounded-2xl p-6 border border-white/10 flex gap-4">
              <GraduationCap className="text-cyan-400" size={34} />

              <div>
                <h3 className="text-white font-semibold">
                  B.Tech (ECE)
                </h3>

                <p className="text-gray-400 text-sm mt-1">
                  JNTUH University
                </p>

                <p className="text-gray-500 text-sm mt-2">
                  2021 - 2025
                </p>
              </div>
            </div>

            <div className="bg-[#141c2b] rounded-2xl p-6 border border-white/10 flex gap-4">
              <GraduationCap className="text-cyan-400" size={34} />

              <div>
                <h3 className="text-white font-semibold">
                  Intermediate (MPC)
                </h3>

                <p className="text-gray-400 text-sm mt-1">
                  Narayana Junior College
                </p>

                <p className="text-gray-500 text-sm mt-2">
                  2019 - 2021
                </p>
              </div>
            </div>

            <div className="bg-[#141c2b] rounded-2xl p-6 border border-white/10 flex gap-4">
              <FileText className="text-cyan-400" size={34} />

              <div>
                <h3 className="text-white font-semibold">
                  SSC
                </h3>

                <p className="text-gray-400 text-sm mt-1">
                  ZP High School
                </p>

                <p className="text-gray-500 text-sm mt-2">
                  2018 - 2019
                </p>
              </div>
            </div>

          </div>

          {/* Technical Skills */}

          <div className="bg-[#141c2b] rounded-2xl p-6 border border-white/10">

            <div className="flex items-center gap-3 mb-6">
              <Code2 className="text-cyan-400" />
              <h3 className="text-white text-xl font-bold">
                Technical Skills
              </h3>
            </div>

            {technicalSkills.map((skill, index) => (
              <div key={index} className="mb-5">

                <div className="flex justify-between text-sm mb-2">

                  <span className="text-gray-300">
                    {skill.name}
                  </span>

                  <span className="text-white">
                    {skill.level}%
                  </span>

                </div>

                <div className="w-full bg-gray-700 rounded-full h-2">

                  <div
                    className="bg-cyan-400 h-2 rounded-full"
                    style={{ width: `${skill.level}%` }}
                  ></div>

                </div>

              </div>
            ))}

          </div>

          {/* Tools */}

          <div className="bg-[#141c2b] rounded-2xl p-6 border border-white/10">

            <div className="flex items-center gap-3 mb-6">
              <Wrench className="text-cyan-400" />
              <h3 className="text-white text-xl font-bold">
                Tools & Platforms
              </h3>
            </div>

            {tools.map((tool, index) => (
              <div key={index} className="mb-5">

                <div className="flex justify-between text-sm mb-2">

                  <span className="text-gray-300">
                    {tool.name}
                  </span>

                  <span className="text-white">
                    {tool.level}%
                  </span>

                </div>

                <div className="w-full bg-gray-700 rounded-full h-2">

                  <div
                    className="bg-cyan-400 h-2 rounded-full"
                    style={{ width: `${tool.level}%` }}
                  ></div>

                </div>

              </div>
            ))}

          </div>

          {/* Soft Skills */}

          <div className="bg-[#141c2b] rounded-2xl p-6 border border-white/10">

            <div className="flex items-center gap-3 mb-6">
              <User className="text-cyan-400" />
              <h3 className="text-white text-xl font-bold">
                Soft Skills
              </h3>
            </div>

            <ul className="space-y-4">

              {softSkills.map((skill, index) => (
                <li
                  key={index}
                  className="flex items-center gap-3 text-gray-300"
                >
                  <span className="w-2 h-2 rounded-full bg-cyan-400"></span>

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