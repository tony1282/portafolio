export const Projects = () => (
  <section id="projects" className="py-24 px-6">

    <div className="max-w-6xl mx-auto">

      <div className="mb-16">
        <p className="text-primary font-semibold mb-3">
          Projects
        </p>

        <h2 className="text-4xl md:text-5xl font-bold">
          Featured Projects
        </h2>

        <p className="text-muted mt-4 max-w-2xl leading-relaxed">
          Real-world applications focused on real-time systems,
          safety solutions, backend integrations, and operational management.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

        {/* Project 1 */}
        <div className="bg-card border border-border rounded-2xl p-6 hover:translate-y-[-4px] transition-all duration-300">

          <div className="flex items-center gap-3 mb-4">
            <span className="text-3xl">📍</span>

            <div>
              <h3 className="text-2xl font-bold">
                Family SOS App
              </h3>

              <p className="text-muted text-sm">
                Real-time family safety application
              </p>
            </div>
          </div>

          <p className="text-muted leading-relaxed mb-6">
            Mobile application focused on family safety,
            real-time location tracking, SOS alerts,
            wearable integration, and emergency notifications.
          </p>

          <div className="flex flex-wrap gap-3">

            <span className="bg-surface px-3 py-1 rounded-lg text-sm">
              Flutter
            </span>

            <span className="bg-surface px-3 py-1 rounded-lg text-sm">
              Firebase
            </span>

            <span className="bg-surface px-3 py-1 rounded-lg text-sm">
              Mapbox
            </span>

            <span className="bg-surface px-3 py-1 rounded-lg text-sm">
              Real-Time Tracking
            </span>

          </div>

          <div className="flex gap-4 mt-6">

            <a
              href="https://github.com/tony1282/amsp.git"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-white px-4 py-2 rounded-xl text-sm font-medium"
            >
              GitHub
            </a>


          </div>

        </div>

        {/* Project 2 */}
        <div className="bg-card border border-border rounded-2xl p-6 hover:translate-y-[-4px] transition-all duration-300">

          <div className="flex items-center gap-3 mb-4">
            <span className="text-3xl">🥛</span>

            <div>
              <h3 className="text-2xl font-bold">
                Milk Management System
              </h3>

              <p className="text-muted text-sm">
                Production and inventory management
              </p>
            </div>
          </div>

          <p className="text-muted leading-relaxed mb-6">
            System designed to manage milk production,
            inventory organization, daily records,
            and operational data for future analysis.
          </p>

          <div className="flex flex-wrap gap-3">

            <span className="bg-surface px-3 py-1 rounded-lg text-sm">
              Flutter
            </span>

            <span className="bg-surface px-3 py-1 rounded-lg text-sm">
              Firebase
            </span>

            <span className="bg-surface px-3 py-1 rounded-lg text-sm">
              NoSQL
            </span>

            <span className="bg-surface px-3 py-1 rounded-lg text-sm">
              Inventory
            </span>

          </div>

          <div className="flex gap-4 mt-6">

            <a
              href="https://github.com/tony1282/milkApp.git"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-white px-4 py-2 rounded-xl text-sm font-medium"
            >
              GitHub
            </a>


          </div>

        </div>

        {/* Project 3 */}
        <div className="bg-card border border-border rounded-2xl p-6 hover:translate-y-[-4px] transition-all duration-300">

          <div className="flex items-center gap-3 mb-4">
            <span className="text-3xl">☕</span>

            <div>
              <h3 className="text-2xl font-bold">
                Coffee Shop System
              </h3>

              <p className="text-muted text-sm">
                Fast operational management system
              </p>
            </div>
          </div>

          <p className="text-muted leading-relaxed mb-6">
            Management platform for products,
            inventory, sales tracking,
            and order registration focused on fast operation.
          </p>

          <div className="flex flex-wrap gap-3">

            <span className="bg-surface px-3 py-1 rounded-lg text-sm">
              Flutter
            </span>

            <span className="bg-surface px-3 py-1 rounded-lg text-sm">
              Firebase
            </span>

            <span className="bg-surface px-3 py-1 rounded-lg text-sm">
              SupaBase
            </span>

            <span className="bg-surface px-3 py-1 rounded-lg text-sm">
              POS System
            </span>

            <span className="bg-surface px-3 py-1 rounded-lg text-sm">
              Inventory
            </span>

          </div>

          <div className="flex gap-4 mt-6">

            <a
              href="https://github.com/tony1282/coffeAppXD.git"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-white px-4 py-2 rounded-xl text-sm font-medium"
            >
              GitHub
            </a>


          </div>

        </div>

        

        </div>

      </div>

  </section>
);