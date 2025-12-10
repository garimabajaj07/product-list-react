function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="footer-container">

          <div className="footer-section">
            <h2>Ecommerce</h2>
            <p>Your one-stop shop for modern fashion and lifestyle products.  
            Quality you trust, prices you love.</p>
          </div>

          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul>
              <li>Home</li>
              <li>Men</li>
              <li>Women</li>
              <li>Wishlist</li>
              <li>Cart</li>
            </ul>
          </div>

         
          <div className="footer-section">
            <h3>Contact Us</h3>
            <p>Email: support@ecommerce.com</p>
            <p>Phone: +91 98765 43210</p>
            <p>Location: Jaipur, Rajasthan</p>
          </div>

        </div>

        <div className="footer-bottom">
          © {new Date().getFullYear()} Ecommerce. All Rights Reserved.
        </div>
      </footer>
    </>
  );
}

export default Footer;
