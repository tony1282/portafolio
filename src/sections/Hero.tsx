export const Hero = () => {
  return (
    <section className="min-h-screen flex items-center px-6">

      <div className="max-w-5xl mx-auto">

        <p className="text-primary font-semibold mb-4">
          Flutter Developer • Backend • IoT
        </p>

        <h1 className="text-5xl md:text-7xl font-bold leading-tight">
          Antony De la Cruz
        </h1>

        <p className="text-muted mt-6 text-lg max-w-2xl leading-relaxed">
          Building real-time mobile applications focused on
          maps, safety systems, wearable integrations,
          and modern user experiences.
        </p>

        <div className="flex flex-wrap gap-4 mt-10">

          <a
            href="#projects"
            className="bg-primary text-white px-6 py-3 rounded-xl font-medium hover:opacity-90 transition"
          >
            View Projects
          </a>

        </div>

      </div>

    </section>
  );
};