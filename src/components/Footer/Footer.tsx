import "./Footer.css";

export default function Footer() {
  const currentYear: number = new Date().getFullYear();
  return (
    <footer>
      <div className="container">
        <ul className="social-menu p-3">
          <li>
            <a href="https://www.facebook.com/pdscorg">
              <i className="fab fa-facebook"></i>
            </a>
          </li>
          <li>
            <a href="https://github.com/pdscorg">
              <i className="fab fa-github"></i>
            </a>
          </li>
          <li>
            <a href="https://www.linkedin.com/company/pdscorgnp/">
              <i className="fab fa-linkedin"></i>
            </a>
          </li>
          <li>
            <a href="https://www.instagram.com/pdscorg/">
              <i className="fab fa-instagram"></i>
            </a>
          </li>
          <li>
            <a href="https://www.youtube.com/channel/UCtBAL5IGsN6Hyk_deE2BQOw">
              <i className="fab fa-youtube"></i>
            </a>
          </li>
        </ul>

        <div className="row">
          <div className="col-md-12">
            <p>
              <i className="fa fa-copyright"></i> {currentYear} PDSC Nepal. All Rights Reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
