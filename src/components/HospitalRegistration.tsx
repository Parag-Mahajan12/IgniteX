import { ArrowLeft, Building2, Eye, EyeOff, Upload, MapPin, Phone, Mail, Shield, Clock } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { Checkbox } from "./ui/checkbox";
import { Badge } from "./ui/badge";

interface HospitalRegistrationProps {
  onBack: () => void;
  onRegister: () => void;
}

export function HospitalRegistration({ onBack, onRegister }: HospitalRegistrationProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [otpSent, setOtpSent] = useState(false);

  const handleSendOTP = () => {
    setOtpSent(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center mb-8">
          <Button 
            variant="ghost" 
            onClick={onBack}
            className="mr-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Login
          </Button>
          <div className="flex items-center">
            <Building2 className="h-8 w-8 text-blue-600 mr-3" />
            <h1 className="text-3xl font-bold text-gray-900">Hospital Registration</h1>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Registration Form */}
          <div className="lg:col-span-3">
            <div className="space-y-6">
              {/* Hospital Details */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl flex items-center">
                    <Building2 className="h-5 w-5 mr-2 text-blue-600" />
                    Hospital Details
                  </CardTitle>
                  <CardDescription>
                    Provide basic information about your healthcare facility
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="hospitalName">Hospital Name *</Label>
                    <Input id="hospitalName" placeholder="General Hospital" />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="registrationNumber">Registration/License Number *</Label>
                      <Input id="registrationNumber" placeholder="HL-12345-2024" />
                      <p className="text-xs text-gray-500">Government approved license number</p>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="hospitalType">Hospital Type *</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select hospital type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="government">Government Hospital</SelectItem>
                          <SelectItem value="private">Private Hospital</SelectItem>
                          <SelectItem value="blood-bank">Blood Bank</SelectItem>
                          <SelectItem value="clinic">Clinic</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="contactPerson">Contact Person Name *</Label>
                    <Input id="contactPerson" placeholder="Dr. John Smith" />
                  </div>
                </CardContent>
              </Card>

              {/* Contact Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl flex items-center">
                    <Phone className="h-5 w-5 mr-2 text-blue-600" />
                    Contact Information
                  </CardTitle>
                  <CardDescription>
                    Contact details for verification and communication
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="phoneNumber">Phone Number *</Label>
                    <div className="flex gap-2">
                      <Input id="phoneNumber" placeholder="+1 (555) 123-4567" className="flex-1" />
                      <Button 
                        type="button" 
                        variant="outline"
                        onClick={handleSendOTP}
                        disabled={otpSent}
                      >
                        {otpSent ? "OTP Sent" : "Send OTP"}
                      </Button>
                    </div>
                    {otpSent && (
                      <div className="mt-2">
                        <Input placeholder="Enter 6-digit OTP" maxLength={6} />
                        <p className="text-xs text-green-600 mt-1">OTP sent to your phone number</p>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input id="email" type="email" placeholder="admin@hospital.com" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address">Complete Address *</Label>
                    <Textarea 
                      id="address" 
                      placeholder="Street, Area, Landmark"
                      className="min-h-20"
                    />
                  </div>

                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="city">City *</Label>
                      <Input id="city" placeholder="New York" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="state">State *</Label>
                      <Input id="state" placeholder="NY" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="pincode">Pincode *</Label>
                      <Input id="pincode" placeholder="10001" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="location">Google Maps Location</Label>
                    <div className="grid md:grid-cols-2 gap-4">
                      <Input id="latitude" placeholder="Latitude (e.g., 40.7589)" />
                      <Input id="longitude" placeholder="Longitude (e.g., -73.9851)" />
                    </div>
                    <Button variant="outline" size="sm" className="mt-2">
                      <MapPin className="h-4 w-4 mr-2" />
                      Pick Location on Map
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Login Credentials */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl flex items-center">
                    <Shield className="h-5 w-5 mr-2 text-blue-600" />
                    Login Credentials
                  </CardTitle>
                  <CardDescription>
                    Create secure login credentials for your hospital account
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="username">Username / Email *</Label>
                    <Input id="username" placeholder="admin@hospital.com or username" />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="password">Password *</Label>
                      <div className="relative">
                        <Input 
                          id="password" 
                          type={showPassword ? "text" : "password"}
                          placeholder="Create a strong password"
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? (
                            <EyeOff className="h-4 w-4 text-gray-500" />
                          ) : (
                            <Eye className="h-4 w-4 text-gray-500" />
                          )}
                        </Button>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword">Confirm Password *</Label>
                      <div className="relative">
                        <Input 
                          id="confirmPassword" 
                          type={showConfirmPassword ? "text" : "password"}
                          placeholder="Confirm your password"
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        >
                          {showConfirmPassword ? (
                            <EyeOff className="h-4 w-4 text-gray-500" />
                          ) : (
                            <Eye className="h-4 w-4 text-gray-500" />
                          )}
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div className="text-sm text-gray-600">
                    <p>Password requirements:</p>
                    <ul className="list-disc list-inside mt-1 space-y-1">
                      <li>At least 8 characters long</li>
                      <li>Include uppercase and lowercase letters</li>
                      <li>Include at least one number</li>
                      <li>Include at least one special character</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              {/* Verification Uploads */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl flex items-center">
                    <Upload className="h-5 w-5 mr-2 text-blue-600" />
                    Verification Documents
                  </CardTitle>
                  <CardDescription>
                    Upload required documents for verification
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="hospitalCertificate">Hospital Registration Certificate *</Label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                      <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                      <p className="text-sm text-gray-600 mb-2">
                        Click to upload or drag and drop
                      </p>
                      <p className="text-xs text-gray-500">
                        PDF, PNG, JPG up to 10MB
                      </p>
                      <Button variant="outline" size="sm" className="mt-2">
                        Choose File
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="idProof">ID Proof of Contact Person *</Label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                      <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                      <p className="text-sm text-gray-600 mb-2">
                        Click to upload or drag and drop
                      </p>
                      <p className="text-xs text-gray-500">
                        Government ID, License, or Passport (PDF, PNG, JPG up to 5MB)
                      </p>
                      <Button variant="outline" size="sm" className="mt-2">
                        Choose File
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Additional Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl flex items-center">
                    <Clock className="h-5 w-5 mr-2 text-blue-600" />
                    Additional Information
                  </CardTitle>
                  <CardDescription>
                    Optional details about your hospital services
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="bloodBank" />
                      <Label htmlFor="bloodBank">Available Blood Bank</Label>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Checkbox id="emergency24x7" />
                      <Label htmlFor="emergency24x7">Emergency 24×7 Service</Label>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="additionalInfo">Additional Information</Label>
                    <Textarea 
                      id="additionalInfo" 
                      placeholder="Any additional information about your hospital, specialties, or services"
                      className="min-h-20"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Terms and Submit */}
              <Card>
                <CardContent className="pt-6 space-y-4">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="terms" />
                      <Label htmlFor="terms" className="text-sm">
                        I agree to the Terms of Service and Privacy Policy *
                      </Label>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Checkbox id="dataAccuracy" />
                      <Label htmlFor="dataAccuracy" className="text-sm">
                        I confirm that all information provided is accurate and up-to-date *
                      </Label>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Checkbox id="verification" />
                      <Label htmlFor="verification" className="text-sm">
                        I understand that the hospital will be verified before approval *
                      </Label>
                    </div>
                  </div>

                  <Button 
                    onClick={onRegister}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3" 
                    size="lg"
                  >
                    Submit Registration
                  </Button>

                  <p className="text-xs text-gray-500 text-center">
                    Registration will be reviewed within 2-3 business days. You will receive confirmation via email.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Registration Steps */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Registration Steps</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center text-sm">
                  <span className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center mr-3 text-xs">1</span>
                  Complete Registration Form
                </div>
                <div className="flex items-center text-sm">
                  <span className="w-6 h-6 bg-gray-300 text-gray-600 rounded-full flex items-center justify-center mr-3 text-xs">2</span>
                  Document Verification
                </div>
                <div className="flex items-center text-sm">
                  <span className="w-6 h-6 bg-gray-300 text-gray-600 rounded-full flex items-center justify-center mr-3 text-xs">3</span>
                  Admin Approval
                </div>
                <div className="flex items-center text-sm">
                  <span className="w-6 h-6 bg-gray-300 text-gray-600 rounded-full flex items-center justify-center mr-3 text-xs">4</span>
                  Account Activation
                </div>
              </CardContent>
            </Card>

            {/* Required Documents */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Required Documents</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center text-sm">
                  <span className="w-2 h-2 bg-red-400 rounded-full mr-3"></span>
                  Hospital Registration Certificate
                </div>
                <div className="flex items-center text-sm">
                  <span className="w-2 h-2 bg-red-400 rounded-full mr-3"></span>
                  Contact Person ID Proof
                </div>
                <div className="flex items-center text-sm">
                  <span className="w-2 h-2 bg-blue-400 rounded-full mr-3"></span>
                  Phone Number Verification
                </div>
                <div className="flex items-center text-sm">
                  <span className="w-2 h-2 bg-blue-400 rounded-full mr-3"></span>
                  Government License Number
                </div>
              </CardContent>
            </Card>

            {/* Support */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Need Help?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center text-sm">
                  <Phone className="h-4 w-4 mr-2 text-gray-600" />
                  <span>1-800-HOSPITAL</span>
                </div>
                <div className="flex items-center text-sm">
                  <Mail className="h-4 w-4 mr-2 text-gray-600" />
                  <span>hospitals@bloodconnect.org</span>
                </div>
                <Badge variant="outline" className="text-xs">
                  Registration Support Available
                </Badge>
              </CardContent>
            </Card>

            {/* Verification Timeline */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Verification Process</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-sm">
                  <p className="font-medium">Typical Timeline:</p>
                  <ul className="mt-2 space-y-1 text-gray-600">
                    <li>• Document Review: 1-2 days</li>
                    <li>• Phone Verification: 1 day</li>
                    <li>• Final Approval: 1 day</li>
                  </ul>
                </div>
                <Badge className="bg-green-100 text-green-800">
                  Fast-track available for emergencies
                </Badge>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}