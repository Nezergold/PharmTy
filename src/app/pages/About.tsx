import { Heart, Shield, Truck, Clock } from 'lucide-react';

export function About() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-blue-600 to-green-500 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl mb-4">About PharmTy</h1>
          <p className="text-xl text-blue-50">
            Your trusted partner in healthcare and wellness
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-3xl mx-auto mb-16 text-center">
          <h2 className="text-3xl mb-6">Our Mission</h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            PharmTy is dedicated to making healthcare accessible to everyone. We connect patients
            with trusted pharmacies, ensuring safe, fast, and reliable delivery of medicines right
            to your doorstep.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
              <Heart className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl mb-3">Patient-Centered</h3>
            <p className="text-gray-600">
              Your health and wellbeing are our top priority
            </p>
          </div>
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
              <Shield className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl mb-3">Safe & Secure</h3>
            <p className="text-gray-600">
              All medicines are verified and authenticated
            </p>
          </div>
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mb-4">
              <Truck className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-xl mb-3">Fast Delivery</h3>
            <p className="text-gray-600">
              Get your medicines delivered quickly and safely
            </p>
          </div>
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mb-4">
              <Clock className="w-8 h-8 text-amber-600" />
            </div>
            <h3 className="text-xl mb-3">24/7 Support</h3>
            <p className="text-gray-600">
              Our team is always here to help you
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
