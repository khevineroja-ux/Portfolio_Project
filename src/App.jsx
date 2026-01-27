import React, { useEffect, useState } from "react";

const App = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const navbar = document.getElementById("navbar");

    const handleScroll = () => {
      const currentY = window.scrollY;

      if (navbar) {
        if (currentY > lastScrollY && currentY > 50) {
          navbar.style.transform = "translateY(-100%)";
        } else {
          navbar.style.transform = "translateY(0)";
        }
      }

      setLastScrollY(currentY);
      setShowBackToTop(currentY > 500);
    };

    window.addEventListener("scroll", handleScroll);

    const observerOptions = {
      root: null,
      rootMargin: "0px",
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-fade-in-up");
          obs.unobserve(entry.target);
        }
      });
    }, observerOptions);

    document.querySelectorAll("section").forEach((section) => {
      observer.observe(section);
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, [lastScrollY]);

  const toggleMobileMenu = () => {
    setMobileOpen((prev) => !prev);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="antialiased selection:bg-primary selection:text-bg">
      {/* Navigation */}
      <nav
        className="fixed w-full z-50 transition-all duration-300 nav-glass border-b border-white/5"
        id="navbar"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex-shrink-0">
              <a
                href="#"
                className="font-mono text-primary text-xl font-bold tracking-tighter border-2 border-primary p-1 rounded hover:bg-primary/10 transition-colors"
              >
                &lt;Dev/&gt;
              </a>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <a
                  href="#about"
                  className="font-mono text-sm hover:text-primary transition-colors hover:-translate-y-1 inline-block duration-200"
                >
                  <span className="text-primary">01.</span> About
                </a>
                <a
                  href="#projects"
                  className="font-mono text-sm hover:text-primary transition-colors hover:-translate-y-1 inline-block duration-200"
                >
                  <span className="text-primary">02.</span> Projects
                </a>
                <a
                  href="#skills"
                  className="font-mono text-sm hover:text-primary transition-colors hover:-translate-y-1 inline-block duration-200"
                >
                  <span className="text-primary">03.</span> Skills
                </a>
                <a
                  href="#contact"
                  className="font-mono text-sm hover:text-primary transition-colors hover:-translate-y-1 inline-block duration-200"
                >
                  <span className="text-primary">04.</span> Contact
                </a>
                <a
                  href="#"
                  className="border border-primary text-primary px-4 py-2 rounded font-mono text-sm hover:bg-primary/10 transition-colors"
                >
                  Resume
                </a>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <div className="-mr-2 flex md:hidden">
              <button
                type="button"
                onClick={toggleMobileMenu}
                className="inline-flex items-center justify-center p-2 rounded-md text-primary hover:text-white hover:bg-gray-700 focus:outline-none"
                aria-controls="mobile-menu"
                aria-expanded={mobileOpen}
              >
                <span className="sr-only">Open main menu</span>
                <i className="fas fa-bars text-xl" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden bg-card absolute w-full shadow-xl ${
            mobileOpen ? "" : "hidden"
          }`}
          id="mobile-menu"
        >
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 text-center border-b border-white/5">
            <a
              href="#about"
              className="block px-3 py-4 rounded-md text-base font-medium hover:text-primary font-mono"
              onClick={toggleMobileMenu}
            >
              01. About
            </a>
            <a
              href="#projects"
              className="block px-3 py-4 rounded-md text-base font-medium hover:text-primary font-mono"
              onClick={toggleMobileMenu}
            >
              02. Projects
            </a>
            <a
              href="#skills"
              className="block px-3 py-4 rounded-md text-base font-medium hover:text-primary font-mono"
              onClick={toggleMobileMenu}
            >
              03. Skills
            </a>
            <a
              href="#contact"
              className="block px-3 py-4 rounded-md text-base font-medium hover:text-primary font-mono"
              onClick={toggleMobileMenu}
            >
              04. Contact
            </a>
            <a
              href="#"
              className="block px-3 py-4 rounded-md text-base font-medium text-primary border border-primary mx-4 my-2"
              onClick={toggleMobileMenu}
            >
              Resume
            </a>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <section className="min-h-screen flex items-center justify-center pt-16 px-4">
          <div className="max-w-5xl w-full space-y-6">
            <p className="font-mono text-primary">Hi, my name is</p>

            <h1 className="text-5xl md:text-7xl font-bold text-gray-100 tracking-tight leading-tight">
              Khevin Jhon Eroja.
            </h1>

            <h2 className="text-4xl md:text-6xl font-bold text-secondary tracking-tight leading-tight">
              I build things for the web.
            </h2>

            <p className="max-w-xl text-secondary text-lg leading-relaxed mt-6">
              I&apos;m a software engineer specializing in building (and
              occasionally designing) exceptional digital experiences.
              Currently, I&apos;m focused on building accessible, human-centered
              products at <span className="text-primary">TechCorp</span>.
            </p>

            <div className="pt-10 flex gap-4">
              <a
                href="#projects"
                className="border border-primary text-primary px-8 py-4 rounded hover:bg-primary/10 transition-all duration-300 font-mono text-sm"
              >
                Check out my work!
              </a>
              <a
                href="#contact"
                className="bg-primary text-bg px-8 py-4 rounded hover:bg-primary/90 transition-all duration-300 font-mono text-sm font-bold"
              >
                Contact Me
              </a>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 px-4 max-w-5xl mx-auto">
          <div className="flex items-center gap-4 mb-10">
            <span className="font-mono text-primary text-xl">01.</span>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-100">
              About Me
            </h2>
            <div className="h-px bg-gray-700 flex-grow max-w-xs" />
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            <div className="md:col-span-2 text-secondary space-y-4 text-lg">
              <p>
                Hello! My name is Khevin Jhon Eroja and I enjoy creating things
                that live on the internet. My interest in web development
                started back in 2020 when I decided to try editing custom
                Tumblr themes — turns out hacking together HTML &amp; CSS
                taught me a lot about how the web works!
              </p>
              <p>
                Fast-forward to today, and I&apos;ve had the privilege of
                working at an{" "}
                <span className="text-primary">advertising agency</span>, a{" "}
                <span className="text-primary">start-up</span>, and a huge{" "}
                <span className="text-primary">corporation</span>. My main focus
                these days is building accessible, inclusive products and
                digital experiences.
              </p>
            </div>

            <div className="relative group mx-auto md:mx-0">
              <div className="w-64 h-64 relative rounded z-10 overflow-hidden">
                <div className="absolute inset-0 bg-primary/40 group-hover:bg-transparent transition-colors duration-300 z-20" />
                <img
                  src="/cat-profile.png"
                  alt="Khevin Jhon Eroja profile cat"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
                />
              </div>
              <div className="absolute w-64 h-64 border-2 border-primary rounded top-5 left-5 -z-0 transition-transform duration-300 group-hover:top-3 group-hover:left-3" />
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-24 px-4 max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-16">
            <span className="font-mono text-primary text-xl">02.</span>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-100">
              Some Things I&apos;ve Built
            </h2>
            <div className="h-px bg-gray-700 flex-grow max-w-xs" />
          </div>

          {/* Project 1 */}
          <div className="relative grid md:grid-cols-12 gap-8 mb-24 items-center">
            <div className="md:col-span-7 relative group">
              <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-300 z-10 rounded" />
              <img
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="Project Screenshot"
                className="rounded shadow-xl w-full h-full object-cover border border-white/5"
              />
            </div>

            <div className="md:col-span-5 md:text-right z-20 relative md:-ml-12 mt-4 md:mt-0">
              <p className="font-mono text-primary text-sm mb-2">
                Featured Project
              </p>
              <h3 className="text-2xl font-bold text-gray-100 mb-4 hover:text-primary transition-colors cursor-pointer">
                Crypto Dashboard
              </h3>

              <div className="bg-card p-6 rounded shadow-xl text-secondary text-sm md:text-base mb-4 border border-white/5">
                <p>
                  A minimal, dark blue theme for VS Code, Sublime Text, Atom,
                  iTerm, and more. Available on Visual Studio Marketplace,
                  Package Control, Atom Package Manager, and npm.
                </p>
              </div>

              <ul className="flex flex-wrap gap-4 text-secondary font-mono text-xs md:justify-end mb-6">
                <li>VS Code</li>
                <li>Sublime Text</li>
                <li>Atom</li>
                <li>iTerm2</li>
              </ul>

              <div className="flex gap-4 md:justify-end text-gray-300">
                <a href="#" className="hover:text-primary transition-colors">
                  <i className="fab fa-github text-xl" />
                </a>
                <a href="#" className="hover:text-primary transition-colors">
                  <i className="fas fa-external-link-alt text-xl" />
                </a>
              </div>
            </div>
          </div>

          {/* Project 2 */}
          <div className="relative grid md:grid-cols-12 gap-8 mb-24 items-center">
            <div className="md:col-span-5 z-20 relative order-2 md:order-1 mt-4 md:mt-0">
              <p className="font-mono text-primary text-sm mb-2">
                Featured Project
              </p>
              <h3 className="text-2xl font-bold text-gray-100 mb-4 hover:text-primary transition-colors cursor-pointer">
                Spotify Profile
              </h3>

              <div className="bg-card p-6 rounded shadow-xl text-secondary text-sm md:text-base mb-4 border border-white/5">
                <p>
                  A web app for visualizing personalized Spotify data. View your
                  top artists, top tracks, recently played tracks, and detailed
                  audio information of each track.
                </p>
              </div>

              <ul className="flex flex-wrap gap-4 text-secondary font-mono text-xs mb-6">
                <li>React</li>
                <li>Styled Components</li>
                <li>Express</li>
                <li>Spotify API</li>
              </ul>

              <div className="flex gap-4 text-gray-300">
                <a href="#" className="hover:text-primary transition-colors">
                  <i className="fab fa-github text-xl" />
                </a>
                <a href="#" className="hover:text-primary transition-colors">
                  <i className="fas fa-external-link-alt text-xl" />
                </a>
              </div>
            </div>

            <div className="md:col-span-7 relative group order-1 md:order-2 md:-ml-12">
              <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-300 z-10 rounded" />
              <img
                src="https://images.unsplash.com/photo-1611339555312-e607c8352fd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="Project Screenshot"
                className="rounded shadow-xl w-full h-full object-cover border border-white/5"
              />
            </div>
          </div>

          {/* Other Projects Grid */}
          <h3 className="text-2xl font-bold text-gray-100 mb-10 text-center">
            Other Noteworthy Projects
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {/* Mini Card 1 */}
            <div className="bg-card p-8 rounded hover:-translate-y-2 transition-transform duration-300 group cursor-pointer border border-white/5">
              <div className="flex justify-between items-center mb-6">
                <i className="far fa-folder text-4xl text-primary" />
                <div className="flex gap-4 text-gray-400">
                  <a href="#" className="hover:text-primary">
                    <i className="fab fa-github" />
                  </a>
                  <a href="#" className="hover:text-primary">
                    <i className="fas fa-external-link-alt" />
                  </a>
                </div>
              </div>
              <h4 className="text-xl font-bold text-gray-200 group-hover:text-primary transition-colors mb-2">
                Time to Have More Fun
              </h4>
              <p className="text-secondary text-sm mb-4">
                A single page web app for helping me choose where to travel,
                built with Next.js, Firebase, and Tailwind CSS.
              </p>
              <ul className="flex gap-3 text-xs font-mono text-secondary/60">
                <li>Next.js</li>
                <li>Tailwind</li>
                <li>Firebase</li>
              </ul>
            </div>

            {/* Mini Card 2 */}
            <div className="bg-card p-8 rounded hover:-translate-y-2 transition-transform duration-300 group cursor-pointer border border-white/5">
              <div className="flex justify-between items-center mb-6">
                <i className="far fa-folder text-4xl text-primary" />
                <div className="flex gap-4 text-gray-400">
                  <a href="#" className="hover:text-primary">
                    <i className="fab fa-github" />
                  </a>
                  <a href="#" className="hover:text-primary">
                    <i className="fas fa-external-link-alt" />
                  </a>
                </div>
              </div>
              <h4 className="text-xl font-bold text-gray-200 group-hover:text-primary transition-colors mb-2">
                Google Keep Clone
              </h4>
              <p className="text-secondary text-sm mb-4">
                A simple Google Keep clone built with Vue.js and Firebase.
              </p>
              <ul className="flex gap-3 text-xs font-mono text-secondary/60">
                <li>Vue</li>
                <li>Firebase</li>
              </ul>
            </div>

            {/* Mini Card 3 */}
            <div className="bg-card p-8 rounded hover:-translate-y-2 transition-transform duration-300 group cursor-pointer border border-white/5">
              <div className="flex justify-between items-center mb-6">
                <i className="far fa-folder text-4xl text-primary" />
                <div className="flex gap-4 text-gray-400">
                  <a href="#" className="hover:text-primary">
                    <i className="fab fa-github" />
                  </a>
                  <a href="#" className="hover:text-primary">
                    <i className="fas fa-external-link-alt" />
                  </a>
                </div>
              </div>
              <h4 className="text-xl font-bold text-gray-200 group-hover:text-primary transition-colors mb-2">
                Apple Music Embed
              </h4>
              <p className="text-secondary text-sm mb-4">
                A web app for visualizing personalized Spotify data. View your
                top artists, top tracks, recently played tracks.
              </p>
              <ul className="flex gap-3 text-xs font-mono text-secondary/60">
                <li>Next.js</li>
                <li>MusicKit JS</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section
          id="skills"
          className="py-24 px-4 max-w-4xl mx-auto text-center"
        >
          <div className="flex items-center gap-4 mb-10 justify-center">
            <span className="font-mono text-primary text-xl">03.</span>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-100">
              Skills &amp; Technologies
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-card p-4 rounded border border-white/5 hover:border-primary/50 transition-colors flex items-center justify-center gap-2 text-secondary">
              <i className="fab fa-js text-yellow-400" /> JavaScript
            </div>
            <div className="bg-card p-4 rounded border border-white/5 hover:border-primary/50 transition-colors flex items-center justify-center gap-2 text-secondary">
              <i className="fab fa-react text-cyan-400" /> React
            </div>
            <div className="bg-card p-4 rounded border border-white/5 hover:border-primary/50 transition-colors flex items-center justify-center gap-2 text-secondary">
              <i className="fab fa-node text-green-500" /> Node.js
            </div>
            <div className="bg-card p-4 rounded border border-white/5 hover:border-primary/50 transition-colors flex items-center justify-center gap-2 text-secondary">
              <i className="fab fa-python text-blue-400" /> Python
            </div>
            <div className="bg-card p-4 rounded border border-white/5 hover:border-primary/50 transition-colors flex items-center justify-center gap-2 text-secondary">
              <i className="fab fa-html5 text-orange-500" /> HTML5
            </div>
            <div className="bg-card p-4 rounded border border-white/5 hover:border-primary/50 transition-colors flex items-center justify-center gap-2 text-secondary">
              <i className="fab fa-css3-alt text-blue-500" /> CSS3
            </div>
            <div className="bg-card p-4 rounded border border-white/5 hover:border-primary/50 transition-colors flex items-center justify-center gap-2 text-secondary">
              <i className="fas fa-database text-teal-400" /> SQL
            </div>
            <div className="bg-card p-4 rounded border border-white/5 hover:border-primary/50 transition-colors flex items-center justify-center gap-2 text-secondary">
              <i className="fab fa-git-alt text-red-500" /> Git
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          className="py-24 px-4 max-w-2xl mx-auto text-center mb-20"
        >
          <span className="font-mono text-primary text-base block mb-4">
            04. What&apos;s Next?
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-100 mb-6">
            Get In Touch
          </h2>
          <p className="text-secondary text-lg mb-12">
            Although I&apos;m not currently looking for any new opportunities,
            my inbox is always open. Whether you have a question or just want to
            say hi, I&apos;ll try my best to get back to you!
          </p>
          <a
            href="mailto:khevinjhonvillaber@gmail.com"
            className="border border-primary text-primary px-8 py-4 rounded hover:bg-primary/10 transition-all duration-300 font-mono inline-block"
          >
            Say Hello
          </a>
        </section>

        {/* Footer */}
        <footer className="text-center pb-8 text-secondary text-sm font-mono hover:text-primary transition-colors cursor-default">
          <p>Designed &amp; Built by Khevin Jhon Eroja</p>
          <div className="flex justify-center gap-6 mt-4 md:hidden">
            <a href="#" className="hover:text-primary">
              <i className="fab fa-github" />
            </a>
            <a href="#" className="hover:text-primary">
              <i className="fab fa-instagram" />
            </a>
            <a href="#" className="hover:text-primary">
              <i className="fab fa-twitter" />
            </a>
            <a href="#" className="hover:text-primary">
              <i className="fab fa-linkedin" />
            </a>
          </div>
        </footer>

        {/* Social Sidebars */}
        <div className="hidden md:block fixed bottom-0 left-10 w-10">
          <div className="flex flex-col items-center gap-6 text-secondary">
            <a
              href="#"
              className="hover:text-primary hover:-translate-y-1 transition-all"
            >
              <i className="fab fa-github text-xl" />
            </a>
            <a
              href="#"
              className="hover:text-primary hover:-translate-y-1 transition-all"
            >
              <i className="fab fa-instagram text-xl" />
            </a>
            <a
              href="#"
              className="hover:text-primary hover:-translate-y-1 transition-all"
            >
              <i className="fab fa-twitter text-xl" />
            </a>
            <a
              href="#"
              className="hover:text-primary hover:-translate-y-1 transition-all"
            >
              <i className="fab fa-linkedin text-xl" />
            </a>
            <div className="w-px h-24 bg-secondary mt-4" />
          </div>
        </div>

        <div className="hidden md:block fixed bottom-0 right-10 w-10">
          <div className="flex flex-col items-center gap-6 text-secondary">
            <a
              href="mailto:khevinjhonvillaber@gmail.com"
              className="font-mono text-xs tracking-widest hover:text-primary hover:-translate-y-1 transition-all"
              style={{ writingMode: "vertical-rl" }}
            >
              khevinjhonvillaber@gmail.com
            </a>
            <div className="w-px h-24 bg-secondary mt-4" />
          </div>
        </div>

        {/* Back to Top Button */}
        <button
          id="backToTop"
          onClick={scrollToTop}
          className={`fixed bottom-8 right-8 bg-primary/10 text-primary border border-primary p-3 rounded hover:bg-primary/20 transition-all z-50 ${
            showBackToTop ? "" : "opacity-0 translate-y-10"
          }`}
        >
          <i className="fas fa-arrow-up" />
        </button>
      </main>
    </div>
  );
};

export default App;

