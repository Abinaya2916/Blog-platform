import "./App.css";
import { useState } from "react";

function App() {

  const [page, setPage] = useState("home");

  return (
    <div>

      {/* NAVBAR */}

      <nav className="navbar">

        <h1 className="logo">
          BlogSphere
        </h1>

        <ul className="nav-links">

          <li onClick={() => setPage("home")}>
            Home
          </li>

          <li onClick={() => setPage("blogs")}>
            Blogs
          </li>

          <li onClick={() => setPage("about")}>
            About
          </li>

          <li onClick={() => setPage("contact")}>
            Contact
          </li>

        </ul>

        <div className="nav-buttons">

          <button
            className="login-btn"
            onClick={() => setPage("login")}
          >
            Login
          </button>

          <button
            className="signup-btn"
            onClick={() => setPage("signup")}
          >
            Sign Up
          </button>

        </div>

      </nav>

      {/* HOME PAGE */}

      {page === "home" && (

        <div>

          {/* HERO */}

          <section className="hero">

            <div className="hero-left">

              <span className="tag">
                ✨ Modern Blogging Platform
              </span>

              <h1>
                Share Your Stories
                <br />
                With The World
              </h1>

              <p>
                Create blogs, explore articles,
                interact with readers and build
                your own blogging platform.
              </p>

              <div className="hero-buttons">

                <button
                  className="primary-btn"
                  onClick={() => setPage("blogs")}
                >
                  Start Writing
                </button>

                <button
                  className="secondary-btn"
                  onClick={() => setPage("blogs")}
                >
                  Explore Blogs
                </button>

              </div>

            </div>

            <div className="hero-right">

              <img
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3"
                alt=""
              />

            </div>

          </section>

        </div>

      )}

      {/* BLOGS PAGE */}

      {page === "blogs" && (

        <section className="blogs-page">

          <h1 className="page-title">
            Trending Blogs
          </h1>

          <div className="blog-container">

            <div className="blog-card">

              <img
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085"
                alt=""
              />

              <div className="blog-content">

                <h2>Web Development</h2>

                <p>
                  Learn frontend and backend
                  development with MERN Stack.
                </p>

                <button>
                  Read More
                </button>

              </div>

            </div>

            <div className="blog-card">

              <img
                src="https://images.unsplash.com/photo-1515879218367-8466d910aaa4"
                alt=""
              />

              <div className="blog-content">

                <h2>Programming Tips</h2>

                <p>
                  Improve your coding skills
                  with modern technologies.
                </p>

                <button>
                  Read More
                </button>

              </div>

            </div>

            <div className="blog-card">

              <img
                src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d"
                alt=""
              />

              <div className="blog-content">

                <h2>Technology News</h2>

                <p>
                  Stay updated with latest
                  trends in technology.
                </p>

                <button>
                  Read More
                </button>

              </div>

            </div>

          </div>

        </section>

      )}

      {/* ABOUT PAGE */}

      {page === "about" && (

        <section className="about-page">

          <h1>
            About BlogSphere
          </h1>

          <p>
            BlogSphere is a modern MERN Stack
            blogging platform where users can
            create blogs, comment, interact
            and share knowledge globally.
          </p>

          <div className="about-boxes">

            <div className="about-card">
              <h2>🚀 Fast</h2>
              <p>
                Optimized website performance.
              </p>
            </div>

            <div className="about-card">
              <h2>🔒 Secure</h2>
              <p>
                JWT Authentication enabled.
              </p>
            </div>

            <div className="about-card">
              <h2>📱 Responsive</h2>
              <p>
                Mobile and desktop friendly.
              </p>
            </div>

          </div>

        </section>

      )}

      {/* CONTACT PAGE */}

      {page === "contact" && (

        <section className="contact-page">

          <h1>
            Contact Us
          </h1>

          <form className="contact-form">

            <input
              type="text"
              placeholder="Enter Your Name"
            />

            <input
              type="email"
              placeholder="Enter Your Email"
            />

            <textarea
              placeholder="Enter Message"
            ></textarea>

            <button>
              Send Message
            </button>

          </form>

        </section>

      )}

      {/* LOGIN PAGE */}

      {page === "login" && (

        <section className="auth-page">

          <div className="auth-card">

            <h1>
              Login
            </h1>

            <input
              type="email"
              placeholder="Enter Email"
            />

            <input
              type="password"
              placeholder="Enter Password"
            />

            <button>
              Login
            </button>

          </div>

        </section>

      )}

      {/* SIGNUP PAGE */}

      {page === "signup" && (

        <section className="auth-page">

          <div className="auth-card">

            <h1>
              Create Account
            </h1>

            <input
              type="text"
              placeholder="Enter Username"
            />

            <input
              type="email"
              placeholder="Enter Email"
            />

            <input
              type="password"
              placeholder="Enter Password"
            />

            <button>
              Sign Up
            </button>

          </div>

        </section>

      )}

    </div>
  );
}

export default App;