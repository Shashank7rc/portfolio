import {
  FaGithub,
  FaExternalLinkAlt,
} from "react-icons/fa";

const projects = [
  {
    title: "RTChat",
    subtitle: "Real-Time Chat Application",
    description:
      "A modern chat application with authentication, Socket.IO, image sharing, typing indicators, and online presence.",
    tech: ["React", "Node.js", "MongoDB", "Socket.IO"],
    github: "#",
    live: "#",
    color: "from-indigo-500 to-violet-600",
  },
  {
    title: "AskDocs AI",
    subtitle: "RAG Document Assistant",
    description:
      "Upload documents and chat with them using Retrieval-Augmented Generation powered by LangChain and ChromaDB.",
    tech: ["LangChain", "FastAPI", "ChromaDB", "OpenAI"],
    github: "#",
    live: "#",
    color: "from-emerald-500 to-teal-600",
  },
  {
    title: "Coedit",
    subtitle: "Collaborative Code Editor",
    description:
      "Real-time collaborative code editor with live cursors, syntax highlighting, and WebSocket communication.",
    tech: ["React", "Node.js", "Monaco", "WebSocket"],
    github: "#",
    live: "#",
    color: "from-amber-500 to-orange-600",
  },
  {
    title: "TradeIQ",
    subtitle: "Paper Trading Platform",
    description:
      "Stock trading simulator featuring watchlists, portfolio analytics, order execution, and market tracking.",
    tech: ["Next.js", "PostgreSQL", "Tailwind", "TypeScript"],
    github: "#",
    live: "#",
    color: "from-orange-500 to-red-600",
  },
  {
    title: "AI PDF Chat",
    subtitle: "Semantic Search",
    description:
      "Upload PDFs and receive accurate AI-generated answers using vector embeddings and semantic search.",
    tech: ["Python", "FAISS", "LangChain", "Streamlit"],
    github: "#",
    live: "#",
    color: "from-purple-500 to-fuchsia-600",
  },
  {
    title: "Pneumonia Detection",
    subtitle: "Deep Learning",
    description:
      "CNN model trained on chest X-rays for Pneumonia and COVID-19 detection with high classification accuracy.",
    tech: ["Python", "TensorFlow", "Keras", "OpenCV"],
    github: "#",
    live: "#",
    color: "from-blue-500 to-cyan-600",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="min-h-screen  px-6 md:px-12 py-10"
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}

        <div className="mb-10">

          <h2 className="text-5xl md:text-6xl font-bold mt-3">
            Featured Projects
          </h2>

          <p className="text-neutral-400 max-w-2xl mt-6 text-lg leading-relaxed">
            A collection of AI systems, full-stack applications and developer
            tools built with performance, scalability and clean user
            experiences in mind.
          </p>
        </div>

        {/* Grid */}

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group rounded-3xl border border-white/10 bg-white/[0.03]
              backdrop-blur-xl p-7 transition duration-300
              hover:border-white/20 hover:-translate-y-2"
            >
              {/* Icon */}

              

              <h3 className="text-2xl font-semibold">{project.title}</h3>

              <p className="text-neutral-400 mt-1">
                {project.subtitle}
              </p>

              <p className="mt-6 leading-7 text-neutral-300">
                {project.description}
              </p>

              {/* Tech */}

              <div className="flex flex-wrap gap-2 mt-6">
                {project.tech.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1 rounded-full text-sm
                    bg-white/5 border border-white/10
                    text-neutral-300"
                  >
                    {item}
                  </span>
                ))}
              </div>

              {/* Buttons */}

              <div className="flex justify-between mt-8 pt-6 border-t border-white/10">
                <a
                  href={project.live}
                  className="flex items-center gap-2 text-neutral-300 hover:text-white transition"
                >
                  <FaExternalLinkAlt size={14} />
                  Live Demo
                </a>

                <a
                  href={project.github}
                  className="flex items-center gap-2 text-neutral-300 hover:text-white transition"
                >
                  <FaGithub size={18} />
                  GitHub
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}

        <div className="mt-28 text-center">
          <h3 className="text-3xl font-semibold">
            Have an idea?
          </h3>

          <p className="text-neutral-400 mt-4">
            I'm always interested in building ambitious AI and web products.
          </p>

          <button
            className="mt-8 px-8 py-4 rounded-2xl bg-white text-black
            font-medium hover:scale-105 transition"
          >
            Get In Touch
          </button>
        </div>
      </div>
    </section>
  );
}