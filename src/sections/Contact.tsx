export const Contact = () => (
  <section id="contact" className="py-24 px-6">
    <div className="max-w-6xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

  {/* Email Card */}
  <div className="bg-card border border-border rounded-2xl p-8">

    <div className="text-4xl mb-4">
      📧
    </div>

    <h3 className="text-2xl font-bold mb-3">
      Email
    </h3>

    <p className="text-muted mb-6 leading-relaxed">
      Contact me directly through email for collaborations,
      projects, or professional opportunities.
    </p>

    <a
      href="mailto:antonydelacruzramos@gmail.com"
      className="text-primary font-medium break-all hover:underline"
    >
      antonydelacruzramos@gmail.com
    </a>

  </div>

  {/* LinkedIn Card */}
  <div className="bg-card border border-border rounded-2xl p-8">

    <div className="text-4xl mb-4">
      💼
    </div>

    <h3 className="text-2xl font-bold mb-3">
      LinkedIn
    </h3>

    <p className="text-muted mb-6 leading-relaxed">
      Connect with me professionally and follow my
      development journey and projects.
    </p>

    <a
      href="https://www.linkedin.com/in/antony-de-la-cruz-ramos-a36121317"
      target="_blank"
      rel="noopener noreferrer"
      className="text-primary font-medium hover:underline"
    >
      View LinkedIn Profile
    </a>

  </div>

  {/* GitHub Card */}
  <div className="bg-card border border-border rounded-2xl p-8">

    <div className="text-4xl mb-4">
      💻
    </div>

    <h3 className="text-2xl font-bold mb-3">
      GitHub
    </h3>

    <p className="text-muted mb-6 leading-relaxed">
      Explore my repositories, projects,
      experiments, and development work.
    </p>

    <a
      href="https://github.com/tony1282"
      target="_blank"
      rel="noopener noreferrer"
      className="text-primary font-medium hover:underline"
    >
      View GitHub Profile
    </a>

  </div>

      </div>
    </div>
  </section>
);