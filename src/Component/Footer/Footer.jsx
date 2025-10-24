import React from "react";
import "./Footer.css"; // we’ll create this next

const Footer = () => {
  return (
    <div className="footer-container">
      {/* Top Section */}
      <div className="footer-top">
        <p>
          <strong>Mandi House</strong> offers a tantalizing array of authentic
          Mandi dishes, including Chicken &amp; Mutton Mandi, Madbee, Madfoon,
          and delightful desserts. With each bite, savor the rich flavors and
          culinary expertise that make Mandi House a go-to destination for
          lovers of Arabian cuisine.
        </p>
      </div>

      {/* Bottom Section */}
      <footer className="footer-bottom">
        <div className="footer-links">
          <span className="powered">Powered by Islam ul Haq</span> |{" "}
          <a href="#">Privacy Policy</a> | <a href="#">FAQs</a>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
