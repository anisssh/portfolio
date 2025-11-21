import Image from "next/image";
import { ExperienceItem } from "@/components/ExperienceItem";
import { ProjectItem } from "@/components/ProjectItem";

export default function Home() {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="flex flex-col-reverse md:flex-row items-start justify-between gap-8">
        <div className="space-y-4 flex-1">
          <h1 className="text-6xl font-bold tracking-tight text-black">
            Hi, I&apos;m Anish <span className="inline-block animate-wave">👋</span>
          </h1>
          <p className="text-lg text-black-600 leading-relaxed">
            Aspiring Software Developer. I create impactful ML and Full stack web applications.
          </p>
        </div>
        <div className="relative w-24 h-24 md:w-32 md:h-32 flex-shrink-0">
          <div className="rounded-full overflow-hidden border-2 border-gray-100 shadow-sm w-full h-full">
            <Image
              src="/profile.jpg"
              alt="Anish"
              width={128}
              height={128}
              className="object-cover w-full h-full"
              priority
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section>
        <h2 className="text-xl font-bold mb-4 text-black">About</h2>
        <p className="text-gray-600 leading-relaxed">
          I’m a developer with a strong interest in backend engineering and applied machine learning. I enjoy working at the intersection of software systems and AI—whether it’s building efficient backend workflows, deploying models, or experimenting with deep learning techniques.
        </p>
      </section>

      {/* Projects Section */}
      <section>
        <h2 className="text-xl font-bold mb-6 text-black">Projects</h2>
        <div className="space-y-6">
          <ProjectItem
            title="ProCareer – AI-Powered Resume Builder"
            description={[
              "Developed a full-stack platform that generates interview questions, evaluates responses, and analyzes resumes using Google Gemini API.",
              "Built secure REST APIs with Express.js for file uploads, resume parsing, and ML-based feedback workflows.",
              "Implemented a scikit-learn recommendation system to match user profiles with suitable job roles, improving alignment by 40%.",
              "Designed a responsive React.js interface enabling real-time candidate assessment and feedback."
            ]}
            techStack={["React.js", "Node.js", "Google Gemini API", "Express.js", "Scikit-learn"]}
            githubLink="https://github.com/anisssh"
          />
          <ProjectItem
            title="ACE – AI Music Generator (2025)"
            description={[
              "Built an end-to-end music generation system using an ACE-step pipeline and Qwen2-7B to produce 180-second audio tracks from text prompts.",
              "Deployed low-latency GPU inference on Modal (L40S), delivering full tracks in under 2 minutes per request.",
              "Integrated SDXL-Turbo for album artwork creation and AWS S3 for reliable media storage.",
              "Added automated genre classification with 90% accuracy to enhance metadata quality.",
              "Developed production-ready FastAPI endpoints for audio generation, metadata packaging, and storage workflows."
            ]}
            techStack={["Python", "PyTorch", "FastAPI", "Modal", "AWS S3"]}
            githubLink="https://github.com/anisssh"
          />
          <ProjectItem
            title="Audio Classification CNN (2025)"
            description={[
              "Built a ResNet-style CNN for environmental sound classification on the ESC-50 dataset.",
              "Implemented Mel Spectrogram preprocessing with SpecAugment and Mixup, achieving 83% validation accuracy.",
              "Integrated frontend for user interaction: developed a Vite + React UI and configured CORS and environment variables for local/dev deployments.",
              "Built end-to-end inference pipeline: saved best model checkpoint, exposed a production-ready FastAPI endpoint that loads the checkpoint, preprocesses audio, and returns JSON predictions."
            ]}
            techStack={["Python", "PyTorch", "React", "Modal", "FastAPI"]}
            githubLink="https://github.com/anisssh"
          />
        </div>
      </section>

      {/* Education Section */}
      <section>
        <h2 className="text-xl font-bold mb-6 text-black">Education</h2>
        <div className="space-y-6">
          <ExperienceItem
            logo="/logo.avif"
            company="MIT WPU, Pune"
            title="B.Tech Computer Science Engineering"
            date="2026"
          />
        </div>
      </section>

      {/* Skills Section */}
      <section>
        <h2 className="text-xl font-bold mb-6 text-black">Skills</h2>
        <div className="flex flex-wrap gap-2">
          {["React", "Next.js", "TypeScript", "Node.js", "Python", "SQL", "AWS", "Docker"].map((skill) => (
            <span
              key={skill}
              className="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-sm font-medium border border-gray-200"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
