export default function About() {
  return (
    <div className="bg-gray-50 min-h-screen px-6 py-12 flex items-center justify-center">
      <div className="max-w-6xl w-full space-y-12">
        {/* Header Section */}
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
            About <span className="text-blue-600">MyShop</span>
          </h1>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            We are dedicated to bringing you the best online shopping experience
            with top-quality products, fast delivery, and excellent support.
          </p>
        </div>

        {/* Image + Text Section */}
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <img
            src='https://framerusercontent.com/images/N0xefN2fE6CCF4G2YhAg5exTHX8.png'
            alt="About MyShop"
            className="rounded-2xl shadow-lg w-full object-cover h-80"
          />

          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-3">
              Who We Are
            </h2>
            <p className="text-gray-600 leading-relaxed">
              At <span className="font-semibold">MyShop</span>, we believe in
              making shopping simple, accessible, and enjoyable for everyone.
              Our team carefully curates products from trusted brands and
              suppliers to ensure quality and affordability.
            </p>
            <p className="mt-4 text-gray-600 leading-relaxed">
              Whether you’re looking for the latest trends, home essentials, or
              tech gadgets, we’ve got you covered. Customer satisfaction is our
              top priority, and we work hard to provide a seamless shopping
              journey from browsing to delivery.
            </p>
          </div>
        </div>

        {/* Mission / Vision Section */}
        <div className="grid md:grid-cols-2 gap-10">
          <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-blue-600 mb-3">
              Our Mission
            </h3>
            <p className="text-gray-600">
              To provide high-quality products at affordable prices while
              delivering outstanding customer service and creating a shopping
              experience that customers love and trust.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-blue-600 mb-3">
              Our Vision
            </h3>
            <p className="text-gray-600">
              To be the leading e-commerce platform that inspires people to shop
              smarter, live better, and connect through technology-driven
              solutions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
