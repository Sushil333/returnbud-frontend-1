// ReturnEaseLanding.tsx
"use client";

import React, { ReactElement, FC } from "react";
import {
  ArrowRight,
  Package,
  MapPin,
  Truck,
  ShieldCheck,
  Clock,
  Upload,
  CheckCircle2,
  DollarSign,
  Users,
  Star,
} from "lucide-react";

import Link from "next/link";
import { FeatureData, StatData, StepData, TestimonialData } from "@/types";
import NavigationBar from "@/components/custom/header/NavigationBar";

// Use FC (Functional Component) for a typed component
const ReturnEaseLanding: FC = () => {
  // Data arrays using defined types
  const steps: StepData[] = [
    {
      icon: <Upload />,
      title: "Upload Invoice",
      desc: "Simply upload your purchase invoice",
    },
    {
      icon: <Package />,
      title: "Schedule Pickup",
      desc: "Choose convenient time & location",
    },
    {
      icon: <Truck />,
      title: "We Handle It",
      desc: "Our driver picks up & returns item",
    },
    {
      icon: <DollarSign />,
      title: "Get Refund",
      desc: "Receive your refund hassle-free",
    },
  ];

  const features: FeatureData[] = [
    {
      icon: <ShieldCheck />,
      title: "Secure & Insured",
      desc: "Every item is tracked and insured during transit",
    },
    {
      icon: <Clock />,
      title: "Same-Day Pickup",
      desc: "Quick pickup within 24 hours of request",
    },
    {
      icon: <MapPin />,
      title: "Real-Time Tracking",
      desc: "Track your return every step of the way",
    },
    {
      icon: <CheckCircle2 />,
      title: "99% Success Rate",
      desc: "Industry-leading return completion rate",
    },
  ];

  const testimonials: TestimonialData[] = [
    {
      name: "Priya Sharma",
      role: "Mumbai",
      text: "No more waiting in long queues! ReturnEase picked up my electronics return from home. Amazing service!",
      rating: 5,
    },
    {
      name: "Rajesh Kumar",
      role: "Delhi",
      text: "I was skeptical at first, but the entire process was transparent. Got my refund in 3 days!",
      rating: 5,
    },
    {
      name: "Anjali Patel",
      role: "Bangalore",
      text: "As a working professional, this service is a lifesaver. They handled everything professionally.",
      rating: 5,
    },
  ];

  const stats: StatData[] = [
    { value: "50K+", label: "Returns Processed" },
    { value: "500+", label: "Partner Stores" },
    { value: "24hrs", label: "Avg Pickup Time" },
    { value: "4.9/5", label: "Customer Rating" },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="pt-24 pb-16 px-4 sm:px-6 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            {/* Left Side - Content */}
            <div>
              <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full mb-6 font-medium">
                <ShieldCheck className="w-4 h-4" />
                Trusted by 50,000+ Customers Across India
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Return Products Without
                <span className="text-blue-600"> Leaving Home</span>
              </h1>

              <p className="text-lg sm:text-xl text-gray-600 mb-8 leading-relaxed">
                We pick up your returns, handle the paperwork, and ensure you
                get your refund. No more store visits, no more hassle.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <Link
                  href="/pickup"
                  className="cursor-pointer group bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                >
                  Schedule a Pickup
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <button className="cursor-pointer text-gray-400 px-8 py-4 rounded-lg text-lg font-semibold border-2 border-gray-300 hover:border-blue-600 hover:text-blue-600 transition-all">
                  Watch Demo
                </button>
              </div>

              <p className="text-sm text-gray-500">
                ✓ Free for first return ✓ No hidden charges ✓ Secure & insured
              </p>
            </div>

            {/* Right Side - Visual/Stats */}
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-100 to-indigo-100 rounded-3xl p-8 relative overflow-hidden">
                {/* Decorative circles */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-blue-200 rounded-full -mr-20 -mt-20 opacity-50"></div>
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-indigo-200 rounded-full -ml-16 -mb-16 opacity-50"></div>

                {/* Main visual content */}
                <div className="relative z-10">
                  <div className="bg-white rounded-2xl p-6 shadow-xl mb-4">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
                        <Package className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Order #47283</p>
                        <p className="text-lg font-bold text-gray-900">
                          Return Scheduled
                        </p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Pickup Time</span>
                        <span className="font-semibold text-gray-900">
                          Today, 3:00 PM
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Driver</span>
                        <span className="font-semibold text-gray-900">
                          Rahul S.
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Status</span>
                        <span className="font-semibold text-green-600">
                          On the way
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white rounded-xl p-4 shadow-lg">
                      <Clock className="w-8 h-8 text-blue-600 mb-2" />
                      <p className="text-2xl font-bold text-gray-900">24hrs</p>
                      <p className="text-xs text-gray-600">Avg Pickup</p>
                    </div>
                    <div className="bg-white rounded-xl p-4 shadow-lg">
                      <CheckCircle2 className="w-8 h-8 text-green-600 mb-2" />
                      <p className="text-2xl font-bold text-gray-900">99.2%</p>
                      <p className="text-xs text-gray-600">Success Rate</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all text-center border border-gray-100"
              >
                <div className="text-3xl sm:text-4xl font-bold text-blue-600 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div id="how-it-works" className="py-20 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600">
              Four simple steps to hassle-free returns
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, idx) => (
              <div key={idx} className="relative">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 text-blue-600 rounded-full mb-4">
                    {step.icon}
                  </div>
                  <div
                    className="absolute top-8 left-1/2 w-full h-0.5 bg-blue-200 -z-10 hidden lg:block"
                    // Conditional styling based on index (hides line for the last step)
                    style={{
                      display: idx === steps.length - 1 ? "none" : "block",
                    }}
                  ></div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Visual Demo */}
          <div className="mt-12 sm:mt-16 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 sm:p-8 border border-blue-100">
            <div className="grid md:grid-cols-2 gap-6 sm:gap-8 items-center">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">
                  Real-Time Tracking
                </h3>
                <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6">
                  Know exactly where your return is at every moment. Our live
                  tracking system keeps you informed from pickup to refund.
                </p>
                <div className="space-y-2 sm:space-y-3">
                  <div className="flex items-center gap-3 bg-white rounded-lg p-3 sm:p-4 shadow-sm">
                    <div className="w-2 h-2 bg-green-500 rounded-full flex-shrink-0"></div>
                    <span className="text-sm sm:text-base text-gray-700 font-medium">
                      Pickup Scheduled
                    </span>
                  </div>
                  <div className="flex items-center gap-3 bg-white rounded-lg p-3 sm:p-4 shadow-sm">
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse flex-shrink-0"></div>
                    <span className="text-sm sm:text-base text-gray-700 font-medium">
                      Driver En Route
                    </span>
                  </div>
                  <div className="flex items-center gap-3 bg-white rounded-lg p-3 sm:p-4 shadow-sm opacity-50">
                    <div className="w-2 h-2 bg-gray-400 rounded-full flex-shrink-0"></div>
                    <span className="text-sm sm:text-base text-gray-500">
                      Item Picked Up
                    </span>
                  </div>
                  <div className="flex items-center gap-3 bg-white rounded-lg p-3 sm:p-4 shadow-sm opacity-50">
                    <div className="w-2 h-2 bg-gray-400 rounded-full flex-shrink-0"></div>
                    <span className="text-sm sm:text-base text-gray-500">
                      Returned to Store
                    </span>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 sm:p-6 shadow-lg">
                <div className="aspect-square bg-gradient-to-br from-blue-100 to-indigo-100 rounded-lg flex items-center justify-center">
                  <MapPin className="w-24 h-24 sm:w-32 sm:h-32 text-blue-600 opacity-50" />
                </div>
                <div className="mt-4 text-center">
                  <p className="text-xs sm:text-sm text-gray-500">
                    Driver Location
                  </p>
                  <p className="text-base sm:text-lg font-semibold text-gray-900">
                    2.5 km away
                  </p>
                  <p className="text-xs sm:text-sm text-gray-600">
                    ETA: 15 minutes
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div id="features" className="py-20 px-4 sm:px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Choose ReturnEase?
            </h2>
            <p className="text-xl text-gray-600">
              Built with trust, security, and convenience in mind
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl p-5 sm:p-6 shadow-md hover:shadow-xl transition-all border border-gray-100 hover:border-blue-200"
              >
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-600">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Trust Badges */}
          <div className="mt-12 sm:mt-16 bg-white rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-100">
            <div className="grid sm:grid-cols-3 gap-6 sm:gap-8 text-center">
              <div>
                <ShieldCheck className="w-10 h-10 sm:w-12 sm:h-12 text-green-600 mx-auto mb-3" />
                <h4 className="font-bold text-gray-900 mb-2 text-sm sm:text-base">
                  100% Secure
                </h4>
                <p className="text-gray-600 text-xs sm:text-sm">
                  End-to-end encrypted transactions
                </p>
              </div>
              <div>
                <CheckCircle2 className="w-10 h-10 sm:w-12 sm:h-12 text-blue-600 mx-auto mb-3" />
                <h4 className="font-bold text-gray-900 mb-2 text-sm sm:text-base">
                  Verified Drivers
                </h4>
                <p className="text-gray-600 text-xs sm:text-sm">
                  Background-checked professionals
                </p>
              </div>
              <div>
                <DollarSign className="w-10 h-10 sm:w-12 sm:h-12 text-indigo-600 mx-auto mb-3" />
                <h4 className="font-bold text-gray-900 mb-2 text-sm sm:text-base">
                  Money-Back Guarantee
                </h4>
                <p className="text-gray-600 text-xs sm:text-sm">
                  If we fail, you get compensated
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="py-20 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              What Our Customers Say
            </h2>
            <p className="text-xl text-gray-600">
              Don't just take our word for it
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:border-blue-200 transition-all"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-indigo-400 rounded-full flex items-center justify-center text-white font-bold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* For Partners Section */}
      <div className="py-20 px-4 sm:px-6 bg-gradient-to-br from-indigo-600 to-blue-600 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Join Our Network</h2>
              <p className="text-xl text-blue-100 mb-8">
                Become a delivery partner and earn flexible income, or partner
                with us as a store to provide better customer service.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <Truck className="w-6 h-6 text-blue-200 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold mb-1">For Drivers</h4>
                    <p className="text-blue-100">
                      Flexible hours, guaranteed earnings, and full support
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Users className="w-6 h-6 text-blue-200 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold mb-1">For Stores</h4>
                    <p className="text-blue-100">
                      Streamline returns and improve customer satisfaction
                    </p>
                  </div>
                </div>
              </div>
              <button className="cursor-pointer mt-8 bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-all shadow-lg">
                Partner With Us
              </button>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <h3 className="text-2xl font-bold mb-6">Quick Stats</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-white/20">
                  <span className="text-blue-100">Active Drivers</span>
                  <span className="text-2xl font-bold">1,200+</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-white/20">
                  <span className="text-blue-100">Partner Stores</span>
                  <span className="text-2xl font-bold">500+</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-white/20">
                  <span className="text-blue-100">Avg. Earnings/Driver</span>
                  <span className="text-2xl font-bold">₹25K/mo</span>
                </div>
                <div className="flex justify-between items-center py-3">
                  <span className="text-blue-100">Cities Covered</span>
                  <span className="text-2xl font-bold">12</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20 px-4 sm:px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Ready to Experience Hassle-Free Returns?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Join thousands of satisfied customers who trust ReturnEase
          </p>

          <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100">
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="tel"
                placeholder="Enter your mobile number"
                className="text-gray-400 flex-1 px-6 py-4 rounded-lg border-2 border-gray-300 focus:border-blue-600 outline-none text-lg"
              />
              <button className="cursor-pointer bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-all shadow-md whitespace-nowrap">
                Get Started
              </button>
            </div>
            <p className="text-sm text-gray-500 mt-4">
              We'll send you a link to download the app
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-blue-600 p-2 rounded-lg">
                  <Package className="w-6 h-6" />
                </div>
                <span className="text-xl font-bold">ReturnEase</span>
              </div>
              <p className="text-gray-400">
                Making returns effortless, one pickup at a time.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Press
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    FAQs
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Refund Policy
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>© 2025 ReturnEase. All rights reserved. Made with ❤️ in India</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ReturnEaseLanding;
