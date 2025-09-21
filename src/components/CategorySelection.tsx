import React from "react";
import { Heart, Building2, Users, Shield, Clock, Award, ArrowRight, Zap } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface CategorySelectionProps {
  onSelectCategory: (category: 'donor' | 'hospital') => void;
}

export function CategorySelection({ onSelectCategory }: CategorySelectionProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-center">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-red-600 rounded-lg">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">Life Link</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 md:py-12">
        {/* Welcome Section */}
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Welcome to Life Link
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto px-4">
            Choose your role to access the platform and start making a difference in healthcare
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-7xl mx-auto">
          
          {/* Blood Donor Section */}
          <div className="group relative">
            {/* Card with enhanced styling */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 overflow-hidden">
              {/* Gradient header */}
              <div className="bg-gradient-to-r from-red-500 to-pink-500 p-4 md:p-6 text-white">
                <div className="flex items-center justify-center mb-4">
                  <div className="p-3 bg-white/20 rounded-full backdrop-blur-sm">
                    <Heart className="h-8 w-8 text-white" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-center mb-2">Blood Donor</h3>
                <p className="text-center text-red-100 text-sm">
                  Join our community of life-savers
                </p>
              </div>

              <div className="p-6 md:p-8">
                {/* Features Section */}
                <div className="mb-8">
                  <h4 className="font-semibold text-gray-900 mb-6 text-lg flex items-center">
                    <div className="w-1 h-6 bg-gradient-to-b from-red-500 to-pink-500 rounded-full mr-3"></div>
                    What you can do:
                  </h4>
                  <div className="space-y-4">
                    <div className="flex items-start group/item">
                      <div className="flex-shrink-0 w-8 h-8 bg-red-100 rounded-full flex items-center justify-center mr-4 group-hover/item:bg-red-200 transition-colors">
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 leading-relaxed">Register your blood type and contact details</span>
                    </div>
                    <div className="flex items-start group/item">
                      <div className="flex-shrink-0 w-8 h-8 bg-red-100 rounded-full flex items-center justify-center mr-4 group-hover/item:bg-red-200 transition-colors">
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 leading-relaxed">Get notified when your blood type is needed</span>
                    </div>
                    <div className="flex items-start group/item">
                      <div className="flex-shrink-0 w-8 h-8 bg-red-100 rounded-full flex items-center justify-center mr-4 group-hover/item:bg-red-200 transition-colors">
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 leading-relaxed">Track your donation history and impact</span>
                    </div>
                    <div className="flex items-start group/item">
                      <div className="flex-shrink-0 w-8 h-8 bg-red-100 rounded-full flex items-center justify-center mr-4 group-hover/item:bg-red-200 transition-colors">
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 leading-relaxed">Find nearby donation centers</span>
                    </div>
                  </div>
                </div>

                {/* Action Section */}
                <div className="space-y-4">
                  <Button 
                    onClick={() => onSelectCategory('donor')}
                    className="w-full bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
                    size="lg"
                  >
                    <Heart className="mr-2 h-5 w-5" />
                    Login as Donor
                  </Button>
                  <div className="bg-gray-50 rounded-lg p-4 text-center">
                    <p className="text-sm text-gray-600">
                      <span className="font-medium">New donor?</span> You can register after logging in
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Hospital Partner Section */}
          <div className="group relative">
            {/* Card with enhanced styling */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 overflow-hidden">
              {/* Gradient header */}
              <div className="bg-gradient-to-r from-blue-500 to-indigo-500 p-4 md:p-6 text-white">
                <div className="flex items-center justify-center mb-4">
                  <div className="p-3 bg-white/20 rounded-full backdrop-blur-sm">
                    <Building2 className="h-8 w-8 text-white" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-center mb-2">Hospital Partner</h3>
                <p className="text-center text-blue-100 text-sm">
                  Streamline your blood management
                </p>
              </div>

              <div className="p-6 md:p-8">
                {/* Features Section */}
                <div className="mb-8">
                  <h4 className="font-semibold text-gray-900 mb-6 text-lg flex items-center">
                    <div className="w-1 h-6 bg-gradient-to-b from-blue-500 to-indigo-500 rounded-full mr-3"></div>
                    What you can do:
                  </h4>
                  <div className="space-y-4">
                    <div className="flex items-start group/item">
                      <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-4 group-hover/item:bg-blue-200 transition-colors">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 leading-relaxed">Submit urgent blood requests</span>
                    </div>
                    <div className="flex items-start group/item">
                      <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-4 group-hover/item:bg-blue-200 transition-colors">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 leading-relaxed">Manage blood inventory levels</span>
                    </div>
                    <div className="flex items-start group/item">
                      <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-4 group-hover/item:bg-blue-200 transition-colors">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 leading-relaxed">Connect with nearby donors</span>
                    </div>
                    <div className="flex items-start group/item">
                      <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-4 group-hover/item:bg-blue-200 transition-colors">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 leading-relaxed">Track donation campaigns</span>
                    </div>
                  </div>
                </div>

                {/* Action Section */}
                <div className="space-y-4">
                  <Button 
                    onClick={() => onSelectCategory('hospital')}
                    className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
                    size="lg"
                  >
                    <Building2 className="mr-2 h-5 w-5" />
                    Login as Hospital
                  </Button>
                  <div className="bg-gray-50 rounded-lg p-4 text-center">
                    <p className="text-sm text-gray-600">
                      <span className="font-medium">New hospital?</span> You can register after logging in
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Info */}
        <div className="mt-12 md:mt-16 text-center">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 md:p-8 max-w-4xl mx-auto">
            <h4 className="font-semibold text-gray-900 mb-6 text-lg">Why Choose Life Link?</h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 text-sm text-gray-600">
              <div className="flex items-center justify-center space-x-2 p-3 bg-gray-50 rounded-lg">
                <Shield className="h-5 w-5 text-green-600 flex-shrink-0" />
                <span className="font-medium">Secure & HIPAA Compliant</span>
              </div>
              <div className="flex items-center justify-center space-x-2 p-3 bg-gray-50 rounded-lg">
                <Clock className="h-5 w-5 text-blue-600 flex-shrink-0" />
                <span className="font-medium">24/7 Emergency Support</span>
              </div>
              <div className="flex items-center justify-center space-x-2 p-3 bg-gray-50 rounded-lg">
                <Users className="h-5 w-5 text-purple-600 flex-shrink-0" />
                <span className="font-medium">Verified Network</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}