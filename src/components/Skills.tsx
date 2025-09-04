import React, { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Skills = () => {
  const [activeTab, setActiveTab] = useState("frontend");

  const skillCategories = {
    frontend: {
      title: "Frontend",
      skills: [
        { name: "React", level: 95, color: "from-blue-500 to-cyan-500" },
        { name: "TypeScript", level: 50, color: "from-blue-600 to-blue-400" },
        { name: "Next.js", level: 65, color: "from-gray-800 to-gray-600" },
        { name: "Tailwind CSS", level: 92, color: "from-teal-500 to-teal-300" },
        { name: "Framer Motion", level: 70, color: "from-pink-500 to-purple-500" },
        { name: "Redux", level: 58, color: "from-purple-600 to-purple-400" },
      ],
    },
    backend: {
      title: "Backend",
      skills: [
        { name: "Node.js", level: 90, color: "from-green-600 to-green-400" },
        { name: "Express.js", level: 88, color: "from-gray-700 to-gray-500" },
        { name: "MongoDB", level: 85, color: "from-green-500 to-emerald-500" },
        { name: "PostgreSQL", level: 80, color: "from-blue-700 to-blue-500" },
        { name: "REST APIs", level: 92, color: "from-orange-500 to-red-500" },
        { name: "GraphQL", level: 45, color: "from-pink-600 to-purple-600" },
      ],
    },
    tools: {
      title: "Tools & Others",
      skills: [
        { name: "Git/GitHub", level: 85, color: "from-gray-800 to-gray-600" },
        { name: "Docker", level: 50, color: "from-blue-600 to-blue-400" },
        { name: "AWS", level: 65, color: "from-orange-600 to-yellow-500" },
        { name: "Figma", level: 70, color: "from-purple-500 to-pink-500" },
        { name: "VS Code", level: 98, color: "from-blue-700 to-blue-500" },
        { name: "Postman", level: 90, color: "from-orange-500 to-orange-400" },
      ],
    },
    soft: {
      title: "Soft Skills",
      skills: [
        { name: "Problem Solving", level: 85, color: "from-green-500 to-teal-500" },
        { name: "Team Work", level: 90, color: "from-blue-500 to-purple-500" },
        { name: "Communication", level: 88, color: "from-indigo-500 to-blue-500" },
        { name: "Leadership", level: 92, color: "from-yellow-500 to-orange-500" },
        { name: "Creativity", level: 90, color: "from-pink-500 to-red-500" },
        { name: "Adaptability", level: 92, color: "from-purple-500 to-pink-500" },
      ],
    },
  };

  const tabs = Object.keys(skillCategories);

  return (
    <section id="skills" className="py-20 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Technologies and tools I use to bring ideas to life
          </p>
        </motion.div>

        {/* Skill Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeTab === tab
                  ? "btn-hero"
                  : "btn-glass hover:scale-105"
              }`}
            >
              {skillCategories[tab as keyof typeof skillCategories].title}
            </button>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skillCategories[activeTab as keyof typeof skillCategories].skills.map(
            (skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <Card className="glass-card h-full">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold text-lg">{skill.name}</h3>
                      <Badge variant="secondary" className="text-xs">
                        {skill.level}%
                      </Badge>
                    </div>
                    
                    {/* Skill Bar */}
                    <div className="skill-bar mb-4">
                      <motion.div
                        className={`skill-progress bg-gradient-to-r ${skill.color}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: index * 0.1 + 0.5 }}
                      />
                    </div>

                    {/* Circular Progress */}
                    <div className="flex justify-center">
                      <div className="relative w-16 h-16">
                        <svg
                          className="w-16 h-16 transform -rotate-90"
                          viewBox="0 0 36 36"
                        >
                          <path
                            className="text-muted/20"
                            stroke="currentColor"
                            strokeWidth="3"
                            fill="none"
                            d="M18 2.0845
                              a 15.9155 15.9155 0 0 1 0 31.831
                              a 15.9155 15.9155 0 0 1 0 -31.831"
                          />
                          <motion.path
                            className="text-primary"
                            stroke="currentColor"
                            strokeWidth="3"
                            strokeLinecap="round"
                            fill="none"
                            strokeDasharray={`${skill.level}, 100`}
                            initial={{ strokeDasharray: "0, 100" }}
                            animate={{ strokeDasharray: `${skill.level}, 100` }}
                            transition={{ duration: 1, delay: index * 0.1 + 0.5 }}
                            d="M18 2.0845
                              a 15.9155 15.9155 0 0 1 0 31.831
                              a 15.9155 15.9155 0 0 1 0 -31.831"
                          />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-xs font-semibold text-primary">
                            {skill.level}%
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;