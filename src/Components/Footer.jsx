import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-blue-600 text-white">
      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Grid layout */}
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
          {/* Brand / About */}
          <div>
            <h2 className="text-2xl font-bold">MyShop</h2>
            <p className="mt-3 text-sm text-gray-200">
              Your one-stop destination for the best products online. Shop with
              confidence and style.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/Home" className="hover:text-gray-300">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-gray-300">
                  About
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-gray-300">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/shop" className="hover:text-gray-300">
                  Shop
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Support</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/faq" className="hover:text-gray-300">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-gray-300">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-gray-300">
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Subscribe</h3>
            <p className="text-sm text-gray-200 mb-3">
              Get the latest updates & offers.
            </p>
            <form className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="w-full px-3 py-2 rounded-l-md text-black focus:outline-none"
              />
              <button
                type="submit"
                className="px-4 bg-white text-blue-600 font-semibold rounded-r-md hover:bg-gray-200 transition"
              >
                Go
              </button>
            </form>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-blue-400 mt-8 pt-6 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-200">
          <p>© {new Date().getFullYear()} MyShop. All rights reserved.</p>
          <div className="flex gap-4 mt-3 sm:mt-0">
            <a href="#" className="hover:text-gray-300">
              Facebook
            </a>
            <a href="#" className="hover:text-gray-300">
              Twitter
            </a>
            <a href="#" className="hover:text-gray-300">
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
