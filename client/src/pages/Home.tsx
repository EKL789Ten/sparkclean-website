import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sparkles, MapPin, Clock, Shield, Star, CheckCircle2, Phone, MessageCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

/**
 * SparkClean - Premium Minimalism with Precision Engineering
 * 
 * Design Philosophy:
 * - Swiss Design approach with geometric clarity and hierarchical contrast
 * - Black, white, and bold red (#E63946) accents for authority and urgency
 * - Asymmetric layouts with generous whitespace
 * - Geometric dividers (45° angles) between sections
 * - Purposeful animations and micro-interactions
 * - IBM Plex Sans for headlines and body; IBM Plex Mono for technical details
 */

export default function Home() {
  const [bookingData, setBookingData] = useState({
    name: "",
    phone: "",
    location: "",
    package: "",
  });

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingData.name || !bookingData.phone || !bookingData.location || !bookingData.package) {
      toast.error("Please fill in all fields");
      return;
    }
    toast.success(`Booking confirmed! We'll contact you at ${bookingData.phone} soon.`);
    setBookingData({ name: "", phone: "", location: "", package: "" });
  };

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white border-b border-border">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-black rounded-sm flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-red-500" />
            </div>
            <span className="text-lg font-bold">SparkClean</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm">
            <a href="#why" className="hover:text-red-500 transition-colors">Why Us</a>
            <a href="#services" className="hover:text-red-500 transition-colors">Services</a>
            <a href="#how" className="hover:text-red-500 transition-colors">How It Works</a>
            <a href="#booking" className="hover:text-red-500 transition-colors">Book Now</a>
          </div>
        </div>
      </nav>

      {/* 1. Hero Section */}
      <section className="relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 items-center min-h-screen">
          {/* Left: Text */}
          <div className="p-8 md:p-16 lg:p-20 flex flex-col justify-center order-2 lg:order-1">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
              We Come to You.
              <br />
              <span className="text-red-500">Your Car Leaves Spotless.</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8 max-w-md leading-relaxed">
              Professional car detailing delivered to your home, office, or parking lot. No travel needed. No hassle. Just pristine results.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-red-500 hover:bg-red-600 text-white font-semibold h-14 px-8 rounded-sm"
                onClick={() => document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" })}
              >
                Book a Detailing Session
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-black text-black hover:bg-black hover:text-white h-14 px-8 rounded-sm"
              >
                Learn More
              </Button>
            </div>
          </div>

          {/* Right: Image */}
          <div className="relative h-screen lg:h-auto min-h-96 order-1 lg:order-2 overflow-hidden">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663539255113/NRtmaxKhpdUgPP2pLg2u7x/sparkclean-hero-car-RnZ9SYcUFyUXZA8RPHLaCX.webp"
              alt="Pristine luxury car"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-white via-transparent to-transparent" />
          </div>
        </div>

        {/* Geometric Divider */}
        <svg className="w-full h-20 md:h-32 text-white" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <polygon points="0,0 1200,0 1200,100 0,120" fill="currentColor" />
        </svg>
      </section>

      {/* 2. Why SparkClean Section */}
      <section id="why" className="bg-gray-50 py-20 md:py-32">
        <div className="container">
          <div className="max-w-2xl mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Why SparkClean</h2>
            <div className="w-16 h-1 bg-red-500 mb-6" />
            <p className="text-lg text-gray-600">
              We understand busy professionals. That's why we bring premium car detailing to you.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Differentiator 1 */}
            <div className="group">
              <div className="mb-6 flex items-center justify-center w-16 h-16 bg-black rounded-sm group-hover:bg-red-500 transition-colors duration-300">
                <MapPin className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3">No Travel Needed</h3>
              <p className="text-gray-600 leading-relaxed">
                We come to your home, office, or parking lot. Reclaim your time while your car gets the premium treatment it deserves.
              </p>
            </div>

            {/* Differentiator 2 */}
            <div className="group">
              <div className="mb-6 flex items-center justify-center w-16 h-16 bg-black rounded-sm group-hover:bg-red-500 transition-colors duration-300">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Professional Grade Products</h3>
              <p className="text-gray-600 leading-relaxed">
                We use only premium detailing products and techniques trusted by luxury car owners across Hong Kong.
              </p>
            </div>

            {/* Differentiator 3 */}
            <div className="group">
              <div className="mb-6 flex items-center justify-center w-16 h-16 bg-black rounded-sm group-hover:bg-red-500 transition-colors duration-300">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Done in Under 2 Hours</h3>
              <p className="text-gray-600 leading-relaxed">
                Quick, efficient, and thorough. Your car is detailed and ready to shine in under 120 minutes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Services & Pricing Section */}
      <section id="services" className="py-20 md:py-32 bg-white">
        <div className="container">
          <div className="max-w-2xl mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Services & Pricing</h2>
            <div className="w-16 h-1 bg-red-500 mb-6" />
            <p className="text-lg text-gray-600">
              Choose the package that fits your needs. All services include professional-grade results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Package 1: Express Shine */}
            <div className="border border-gray-200 p-8 rounded-sm hover:shadow-lg transition-shadow duration-300">
              <h3 className="text-2xl font-bold mb-2">Express Shine</h3>
              <div className="text-4xl font-bold text-red-500 mb-6">HKD $380</div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Exterior wash & dry</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Wheel cleaning</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Quick interior vacuum</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Glass cleaning</span>
                </li>
              </ul>
              <Button className="w-full bg-red-500 hover:bg-red-600 text-white rounded-sm h-12 font-semibold">
                Select Package
              </Button>
            </div>

            {/* Package 2: Full Detail (Featured) */}
            <div className="border-2 border-red-500 p-8 rounded-sm relative bg-red-50 shadow-lg">
              <div className="absolute top-0 left-8 transform -translate-y-1/2">
                <span className="bg-red-500 text-white px-4 py-1 text-sm font-bold rounded-full">POPULAR</span>
              </div>
              <h3 className="text-2xl font-bold mb-2 mt-4">Full Detail</h3>
              <div className="text-4xl font-bold text-red-500 mb-6">HKD $780</div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Complete exterior wash & wax</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Deep wheel & tire cleaning</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Interior vacuum & wipe down</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Leather conditioning</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Premium glass treatment</span>
                </li>
              </ul>
              <Button className="w-full bg-red-500 hover:bg-red-600 text-white rounded-sm h-12 font-semibold">
                Select Package
              </Button>
            </div>

            {/* Package 3: Premium Ceramic */}
            <div className="border border-gray-200 p-8 rounded-sm hover:shadow-lg transition-shadow duration-300">
              <h3 className="text-2xl font-bold mb-2">Premium Ceramic</h3>
              <div className="text-4xl font-bold text-red-500 mb-6">HKD $1,580</div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Everything in Full Detail</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Ceramic coating application</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Paint protection (12 months)</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Hydrophobic windshield treatment</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Premium interior protection</span>
                </li>
              </ul>
              <Button className="w-full bg-red-500 hover:bg-red-600 text-white rounded-sm h-12 font-semibold">
                Select Package
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. How It Works Section */}
      <section id="how" className="py-20 md:py-32 bg-gray-50">
        <div className="container">
          <div className="max-w-2xl mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">How It Works</h2>
            <div className="w-16 h-1 bg-red-500 mb-6" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-4">
            {/* Step 1 */}
            <div className="relative">
              <div className="flex items-center justify-center w-16 h-16 bg-red-500 text-white rounded-full font-bold text-2xl mb-6">
                1
              </div>
              <h3 className="text-xl font-bold mb-3">Book Online</h3>
              <p className="text-gray-600">
                Select your package, choose a time, and confirm your location. Takes just 2 minutes.
              </p>
              {/* Connector line */}
              <div className="hidden md:block absolute top-8 left-20 w-full h-0.5 bg-gray-300 -ml-4" />
            </div>

            {/* Step 2 */}
            <div className="relative">
              <div className="flex items-center justify-center w-16 h-16 bg-red-500 text-white rounded-full font-bold text-2xl mb-6">
                2
              </div>
              <h3 className="text-xl font-bold mb-3">We Arrive</h3>
              <p className="text-gray-600">
                Our team arrives at your location with all professional equipment and premium products.
              </p>
              <div className="hidden md:block absolute top-8 left-20 w-full h-0.5 bg-gray-300 -ml-4" />
            </div>

            {/* Step 3 */}
            <div className="relative">
              <div className="flex items-center justify-center w-16 h-16 bg-red-500 text-white rounded-full font-bold text-2xl mb-6">
                3
              </div>
              <h3 className="text-xl font-bold mb-3">Detail Your Car</h3>
              <p className="text-gray-600">
                We meticulously detail your car using precision techniques and professional-grade products.
              </p>
              <div className="hidden md:block absolute top-8 left-20 w-full h-0.5 bg-gray-300 -ml-4" />
            </div>

            {/* Step 4 */}
            <div className="relative">
              <div className="flex items-center justify-center w-16 h-16 bg-red-500 text-white rounded-full font-bold text-2xl mb-6">
                4
              </div>
              <h3 className="text-xl font-bold mb-3">Drive Away Spotless</h3>
              <p className="text-gray-600">
                Your car is pristine and ready to impress. Enjoy the results for months to come.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Before & After Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container">
          <div className="max-w-2xl mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Transformation Guaranteed</h2>
            <div className="w-16 h-1 bg-red-500 mb-6" />
            <p className="text-lg text-gray-600">
              See the dramatic difference our professional detailing makes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {/* Before */}
            <div className="relative overflow-hidden rounded-sm shadow-lg">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663539255113/NRtmaxKhpdUgPP2pLg2u7x/sparkclean-before-dirty-XYqeVvkG9WGsiarVApM4S2.webp"
                alt="Before detailing - dirty car"
                className="w-full h-96 object-cover"
              />
              <div className="absolute top-4 left-4 bg-black text-white px-4 py-2 font-bold rounded-sm">
                BEFORE
              </div>
            </div>

            {/* After */}
            <div className="relative overflow-hidden rounded-sm shadow-lg">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663539255113/NRtmaxKhpdUgPP2pLg2u7x/sparkclean-after-clean-CiZUkpRRRofS4h7GtdpNJ6.webp"
                alt="After detailing - clean car"
                className="w-full h-96 object-cover"
              />
              <div className="absolute top-4 left-4 bg-red-500 text-white px-4 py-2 font-bold rounded-sm">
                AFTER
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Service Areas Section */}
      <section className="py-20 md:py-32 bg-gray-50">
        <div className="container">
          <div className="max-w-2xl mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Service Areas</h2>
            <div className="w-16 h-1 bg-red-500 mb-6" />
            <p className="text-lg text-gray-600">
              We cover all major districts across Hong Kong. If you're not sure, contact us to confirm.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {["Hong Kong Island", "Kowloon", "New Territories", "Central & Western", "Eastern", "Southern", "Yau Tsim Mong", "Sham Shui Po", "Kowloon City"].map((area) => (
              <div key={area} className="flex items-center gap-3 p-4 bg-white border border-gray-200 rounded-sm hover:border-red-500 transition-colors">
                <MapPin className="w-5 h-5 text-red-500 flex-shrink-0" />
                <span className="font-semibold">{area}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Testimonials Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container">
          <div className="max-w-2xl mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">What Our Clients Say</h2>
            <div className="w-16 h-1 bg-red-500 mb-6" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <div className="border-l-4 border-red-500 pl-6 py-4">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-red-500 text-red-500" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 leading-relaxed">
                "SparkClean saved me hours every month. My car looks showroom-ready, and they came right to my office. Highly recommend!"
              </p>
              <p className="font-bold">— David Wong, Investment Manager</p>
            </div>

            {/* Testimonial 2 */}
            <div className="border-l-4 border-red-500 pl-6 py-4">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-red-500 text-red-500" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 leading-relaxed">
                "Professional, punctual, and thorough. The ceramic coating has kept my car pristine for months. Worth every dollar."
              </p>
              <p className="font-bold">— Emily Chan, Corporate Executive</p>
            </div>

            {/* Testimonial 3 */}
            <div className="border-l-4 border-red-500 pl-6 py-4">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-red-500 text-red-500" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 leading-relaxed">
                "I was skeptical about mobile detailing, but SparkClean proved me wrong. My Mercedes looks better than it did when I bought it."
              </p>
              <p className="font-bold">— James Liu, Entrepreneur</p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Trust Signals Section */}
      <section className="py-20 md:py-32 bg-black text-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            {/* Signal 1 */}
            <div>
              <div className="text-5xl md:text-6xl font-bold text-red-500 mb-3 font-mono">500+</div>
              <p className="text-lg text-gray-300">Cars Cleaned & Counting</p>
            </div>

            {/* Signal 2 */}
            <div>
              <div className="text-5xl md:text-6xl font-bold text-red-500 mb-3 font-mono">100%</div>
              <p className="text-lg text-gray-300">Fully Insured & Licensed</p>
            </div>

            {/* Signal 3 */}
            <div>
              <div className="text-5xl md:text-6xl font-bold text-red-500 mb-3 font-mono">4.9★</div>
              <p className="text-lg text-gray-300">5-Star Rated on Google</p>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Booking CTA Section */}
      <section id="booking" className="py-20 md:py-32 bg-gray-50">
        <div className="container max-w-2xl">
          <div className="mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Book Your Slot Today</h2>
            <div className="w-16 h-1 bg-red-500 mb-6" />
            <p className="text-lg text-gray-600">
              We're in your area this week. Fill in the form below and we'll confirm your booking within 2 hours.
            </p>
          </div>

          <form onSubmit={handleBooking} className="space-y-6 bg-white p-8 border border-gray-200 rounded-sm">
            <div>
              <label className="block text-sm font-semibold mb-2">Full Name</label>
              <Input
                type="text"
                placeholder="Your name"
                value={bookingData.name}
                onChange={(e) => setBookingData({ ...bookingData, name: e.target.value })}
                className="w-full h-12 border border-gray-300 rounded-sm px-4 focus:border-red-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Phone Number</label>
              <Input
                type="tel"
                placeholder="+852 XXXX XXXX"
                value={bookingData.phone}
                onChange={(e) => setBookingData({ ...bookingData, phone: e.target.value })}
                className="w-full h-12 border border-gray-300 rounded-sm px-4 focus:border-red-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Service Location</label>
              <Input
                type="text"
                placeholder="Your address or district"
                value={bookingData.location}
                onChange={(e) => setBookingData({ ...bookingData, location: e.target.value })}
                className="w-full h-12 border border-gray-300 rounded-sm px-4 focus:border-red-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Package</label>
              <Select value={bookingData.package} onValueChange={(value) => setBookingData({ ...bookingData, package: value })}>
                <SelectTrigger className="w-full h-12 border border-gray-300 rounded-sm">
                  <SelectValue placeholder="Select a package" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="express">Express Shine - HKD $380</SelectItem>
                  <SelectItem value="full">Full Detail - HKD $780</SelectItem>
                  <SelectItem value="ceramic">Premium Ceramic - HKD $1,580</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button
              type="submit"
              className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold h-14 rounded-sm text-lg"
            >
              Confirm Booking
            </Button>

            <p className="text-sm text-gray-600 text-center">
              We'll contact you within 2 hours to confirm your booking.
            </p>
          </form>
        </div>
      </section>

      {/* 10. Footer */}
      <footer className="bg-black text-white py-16 md:py-20">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-red-500 rounded-sm flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg font-bold">SparkClean</span>
              </div>
              <p className="text-gray-400 text-sm">
                Premium mobile car detailing for busy professionals in Hong Kong.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#why" className="hover:text-red-500 transition-colors">Why Us</a></li>
                <li><a href="#services" className="hover:text-red-500 transition-colors">Services</a></li>
                <li><a href="#how" className="hover:text-red-500 transition-colors">How It Works</a></li>
                <li><a href="#booking" className="hover:text-red-500 transition-colors">Book Now</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-red-500" />
                  <span>+852 1234 5678</span>
                </li>
                <li className="flex items-center gap-2">
                  <MessageCircle className="w-4 h-4 text-red-500" />
                  <span>WhatsApp Available</span>
                </li>
              </ul>
            </div>

            {/* Social */}
            <div>
              <h4 className="font-bold mb-4">Follow Us</h4>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-sm flex items-center justify-center hover:bg-red-500 transition-colors">
                  <span className="text-white font-bold">f</span>
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-sm flex items-center justify-center hover:bg-red-500 transition-colors">
                  <span className="text-white font-bold">@</span>
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-sm flex items-center justify-center hover:bg-red-500 transition-colors">
                  <span className="text-white font-bold">in</span>
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
            <p>&copy; 2026 SparkClean. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-red-500 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-red-500 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
