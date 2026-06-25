export const Experience = () => {
  return (
    <section className="py-24 px-6">

      <div className="max-w-6xl mx-auto">

        <div className="mb-16 text-center">

          <p className="text-primary font-semibold mb-3">
            Skills & Technologies
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            Tools I Work With
          </h2>

          <p className="text-muted mt-4 max-w-2xl mx-auto leading-relaxed">
            Technologies and tools focused on mobile development,
            backend systems, real-time applications,
            and modern web experiences.
          </p>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Frontend & Mobile */}
          <div className="bg-card border border-border rounded-2xl p-8">

            <div className="text-4xl mb-4">
              📱
            </div>

            <h3 className="text-2xl font-bold mb-6">
              Frontend & Mobile
            </h3>

            <div className="flex flex-wrap gap-3">

              <span className="bg-surface px-3 py-2 rounded-lg text-sm">
                Flutter
              </span>

              <span className="bg-surface px-3 py-2 rounded-lg text-sm">
                Dart
              </span>

              <span className="bg-surface px-3 py-2 rounded-lg text-sm">
                React
              </span>

              <span className="bg-surface px-3 py-2 rounded-lg text-sm">
                TypeScript
              </span>

              <span className="bg-surface px-3 py-2 rounded-lg text-sm">
                TailwindCSS
              </span>

            </div>

          </div>

          {/* Backend */}
          <div className="bg-card border border-border rounded-2xl p-8">

            <div className="text-4xl mb-4">
              ⚙️
            </div>

            <h3 className="text-2xl font-bold mb-6">
              Backend & APIs
            </h3>

            <div className="flex flex-wrap gap-3">

              <span className="bg-surface px-3 py-2 rounded-lg text-sm">
                Firebase
              </span>

              <span className="bg-surface px-3 py-2 rounded-lg text-sm">
                Supabase
              </span>

              <span className="bg-surface px-3 py-2 rounded-lg text-sm">
                REST APIs
              </span>

              <span className="bg-surface px-3 py-2 rounded-lg text-sm">
                PostgreSQL
              </span>

              <span className="bg-surface px-3 py-2 rounded-lg text-sm">
                Firestore
              </span>

            </div>

          </div>

          {/* Learning */}
          <div className="bg-card border border-border rounded-2xl p-8">

            <div className="text-4xl mb-4">
              🚀
            </div>

            <h3 className="text-2xl font-bold mb-6">
              Learning & Interests
            </h3>

            <div className="flex flex-wrap gap-3">

              <span className="bg-surface px-3 py-2 rounded-lg text-sm">
                Python
              </span>

              <span className="bg-surface px-3 py-2 rounded-lg text-sm">
                Software Architecture
              </span>

              <span className="bg-surface px-3 py-2 rounded-lg text-sm">
                Real-Time Systems
              </span>

              <span className="bg-surface px-3 py-2 rounded-lg text-sm">
                Wearables
              </span>

              <span className="bg-surface px-3 py-2 rounded-lg text-sm">
                UI/UX
              </span>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};