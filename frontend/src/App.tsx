import { SiYoutube, SiInstagram, SiFacebook } from 'react-icons/si';

function App() {
  return (
    <div className="page-container">
      {/* Central content with heading and social buttons */}
      <div className="content-wrapper">
        {/* Main heading with bounce-in animation */}
        <h1 className="main-heading">AMAN RAJ</h1>
        
        {/* Social buttons with staggered slide-in animations */}
        <div className="buttons-container">
          {/* YouTube button - slides in from left */}
          <a
            href="https://youtube.com/@amanreact77?si=kKAXyrdhgQw7eZvh"
            target="_blank"
            rel="noopener noreferrer"
            className="social-button youtube-button"
          >
            <SiYoutube className="button-icon" />
            <span className="button-text">Watch My Videos</span>
          </a>

          {/* Instagram button - slides in from right */}
          <a
            href="https://www.instagram.com/ar_raj79?igsh=MngzaTZrc28yN3pq"
            target="_blank"
            rel="noopener noreferrer"
            className="social-button instagram-button"
          >
            <SiInstagram className="button-icon" />
            <span className="button-text">Follow Me</span>
          </a>

          {/* Facebook button - slides in from bottom */}
          <a
            href="https://www.facebook.com/share/1Ah1uYzyMs/"
            target="_blank"
            rel="noopener noreferrer"
            className="social-button facebook-button"
          >
            <SiFacebook className="button-icon" />
            <span className="button-text">Connect on Facebook</span>
          </a>
        </div>
      </div>
    </div>
  );
}

export default App;
