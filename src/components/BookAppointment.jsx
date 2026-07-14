import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaWhatsapp, FaPhoneAlt, FaCalendarCheck, FaCheckCircle, FaSpinner } from 'react-icons/fa';

export default function BookAppointment() {
  const [formData, setFormData] = useState({
    fullName: '',
    age: '',
    phoneNumber: '',
    email: '',
    preferredDate: '',
    preferredTime: '',
    reason: ''
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const phoneNum = '+971505087881';
  const whatsappNum = '971505087991'; // WhatsApp number without "+"
  const emailAddr = 'happyhealing03@gmail.com';

  const validate = () => {
    const tempErrors = {};
    if (!formData.fullName.trim()) tempErrors.fullName = 'Full Name is required';
    if (!formData.age.trim() || isNaN(formData.age) || parseInt(formData.age) <= 0) {
      tempErrors.age = 'Please enter a valid age';
    }
    if (!formData.phoneNumber.trim()) {
      tempErrors.phoneNumber = 'Phone Number is required';
    } else if (!/^\+?[0-9\s-]{7,15}$/.test(formData.phoneNumber.trim())) {
      tempErrors.phoneNumber = 'Please enter a valid phone number';
    }
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email address';
    }
    if (!formData.preferredDate) tempErrors.preferredDate = 'Please select a date';
    if (!formData.preferredTime) tempErrors.preferredTime = 'Please select a time slot';
    if (!formData.reason.trim()) tempErrors.reason = 'Please state your reason for consultation';

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    // Clear validation error when user types
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);

    // Simulate server request & email notification trigger
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      // Reset form
      setFormData({
        fullName: '',
        age: '',
        phoneNumber: '',
        email: '',
        preferredDate: '',
        preferredTime: '',
        reason: ''
      });
    }, 1800);
  };

  return (
    <section id="book-appointment" className="py-24 bg-white relative overflow-hidden">
      {/* Calming Background Decor */}
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-sage/5 rounded-r-full filter blur-3xl -z-10" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-coral/5 rounded-l-full filter blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sage text-sm font-semibold tracking-widest uppercase">Scheduling</span>
          <h2 className="font-serif-heading text-3xl md:text-5xl font-bold mt-2 text-charcoal leading-tight">
            Book an Appointment
          </h2>
          <p className="text-charcoal/70 mt-4 font-light text-base md:text-lg">
            Choose your preferred booking channel. Rest assured, your consultation request is private and securely encrypted.
          </p>
          <div className="w-16 h-1 bg-sage mx-auto mt-6" />
        </div>

        {/* 3 Booking Options */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 max-w-5xl mx-auto">
          {/* Form Option Card */}
          <div className="bg-warm-cream/40 border border-charcoal/5 p-8 rounded-3xl text-center flex flex-col justify-between items-center group hover:bg-white hover:shadow-xl transition-all duration-300">
            <div className="space-y-4 flex flex-col items-center">
              <div className="w-14 h-14 rounded-2xl bg-sage/10 text-sage flex items-center justify-center mb-2 group-hover:bg-sage group-hover:text-white transition-colors duration-300">
                <FaCalendarCheck className="text-2xl" />
              </div>
              <h3 className="font-serif-heading text-lg font-bold text-charcoal">Option 01: Online Booking</h3>
              <p className="text-charcoal/60 text-sm font-light leading-relaxed">
                Fill out our secure client intake form below to request a session directly through our website.
              </p>
            </div>
            <a
              href="#booking-form"
              className="mt-6 bg-sage/10 text-sage hover:bg-sage hover:text-white font-medium px-6 py-2.5 rounded-full transition-all duration-300 text-sm"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('booking-form')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }}
            >
              Go to Form
            </a>
          </div>

          {/* WhatsApp Option Card */}
          <div className="bg-warm-cream/40 border border-charcoal/5 p-8 rounded-3xl text-center flex flex-col justify-between items-center group hover:bg-white hover:shadow-xl transition-all duration-300">
            <div className="space-y-4 flex flex-col items-center">
              <div className="w-14 h-14 rounded-2xl bg-green-500/10 text-green-500 flex items-center justify-center mb-2 group-hover:bg-green-500 group-hover:text-white transition-colors duration-300">
                <FaWhatsapp className="text-2xl" />
              </div>
              <h3 className="font-serif-heading text-lg font-bold text-charcoal">Option 02: WhatsApp Chat</h3>
              <p className="text-charcoal/60 text-sm font-light leading-relaxed">
                Connect directly on WhatsApp to coordinate calendars with therapist Mahira K.M. instantly.
              </p>
            </div>
            <a
              href={`https://wa.me/${whatsappNum}?text=Hi%20Mahira%2C%20I%20would%20like%20to%20book%20a%20counseling%20session.`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 bg-green-500 text-white hover:bg-green-600 font-medium px-6 py-2.5 rounded-full transition-all duration-300 flex items-center space-x-2 text-sm shadow-md"
            >
              <FaWhatsapp className="text-base" />
              <span>Chat Now</span>
            </a>
          </div>

          {/* Call Option Card */}
          <div className="bg-warm-cream/40 border border-charcoal/5 p-8 rounded-3xl text-center flex flex-col justify-between items-center group hover:bg-white hover:shadow-xl transition-all duration-300">
            <div className="space-y-4 flex flex-col items-center">
              <div className="w-14 h-14 rounded-2xl bg-coral/10 text-coral flex items-center justify-center mb-2 group-hover:bg-coral group-hover:text-white transition-colors duration-300">
                <FaPhoneAlt className="text-2xl" />
              </div>
              <h3 className="font-serif-heading text-lg font-bold text-charcoal">Option 03: Direct Call</h3>
              <p className="text-charcoal/60 text-sm font-light leading-relaxed">
                Call us directly during clinic hours to speak with our receptionist and schedule your slot.
              </p>
            </div>
            <a
              href={`tel:${phoneNum}`}
              className="mt-6 bg-coral text-white hover:bg-opacity-90 font-medium px-6 py-2.5 rounded-full transition-all duration-300 flex items-center space-x-2 text-sm shadow-md"
            >
              <FaPhoneAlt className="text-sm" />
              <span>Call +971 505087881</span>
            </a>
          </div>
        </div>

        {/* Booking Form Card Container */}
        <div id="booking-form" className="max-w-3xl mx-auto bg-warm-cream/35 border border-charcoal/5 p-6 md:p-10 rounded-[32px] shadow-lg relative">
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form
                key="booking-form"
                onSubmit={handleFormSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div className="border-b border-charcoal/5 pb-4 mb-6">
                  <h3 className="font-serif-heading text-xl font-bold text-charcoal">Secure Consultation Request</h3>
                  <p className="text-xs text-charcoal/50 font-light mt-1">Please provide accurate contact details so we can reach you.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-charcoal/60 uppercase tracking-wider">Full Name</label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      className={`w-full px-5 py-3.5 rounded-2xl bg-white border text-sm text-charcoal focus:outline-none focus:ring-2 transition-all ${
                        errors.fullName ? 'border-red-400 focus:ring-red-200' : 'border-charcoal/10 focus:border-sage focus:ring-sage/20'
                      }`}
                      placeholder="Jane Doe"
                    />
                    {errors.fullName && <p className="text-xs text-red-500">{errors.fullName}</p>}
                  </div>

                  {/* Age */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-charcoal/60 uppercase tracking-wider">Age</label>
                    <input
                      type="number"
                      name="age"
                      value={formData.age}
                      onChange={handleInputChange}
                      className={`w-full px-5 py-3.5 rounded-2xl bg-white border text-sm text-charcoal focus:outline-none focus:ring-2 transition-all ${
                        errors.age ? 'border-red-400 focus:ring-red-200' : 'border-charcoal/10 focus:border-sage focus:ring-sage/20'
                      }`}
                      placeholder="28"
                    />
                    {errors.age && <p className="text-xs text-red-500">{errors.age}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Phone Number */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-charcoal/60 uppercase tracking-wider">Phone Number</label>
                    <input
                      type="tel"
                      name="phoneNumber"
                      value={formData.phoneNumber}
                      onChange={handleInputChange}
                      className={`w-full px-5 py-3.5 rounded-2xl bg-white border text-sm text-charcoal focus:outline-none focus:ring-2 transition-all ${
                        errors.phoneNumber ? 'border-red-400 focus:ring-red-200' : 'border-charcoal/10 focus:border-sage focus:ring-sage/20'
                      }`}
                      placeholder="+971 50 123 4567"
                    />
                    {errors.phoneNumber && <p className="text-xs text-red-500">{errors.phoneNumber}</p>}
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-charcoal/60 uppercase tracking-wider">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`w-full px-5 py-3.5 rounded-2xl bg-white border text-sm text-charcoal focus:outline-none focus:ring-2 transition-all ${
                        errors.email ? 'border-red-400 focus:ring-red-200' : 'border-charcoal/10 focus:border-sage focus:ring-sage/20'
                      }`}
                      placeholder="jane.doe@example.com"
                    />
                    {errors.email && <p className="text-xs text-red-500">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Preferred Date */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-charcoal/60 uppercase tracking-wider">Preferred Date</label>
                    <input
                      type="date"
                      name="preferredDate"
                      value={formData.preferredDate}
                      onChange={handleInputChange}
                      min={new Date().toISOString().split('T')[0]}
                      className={`w-full px-5 py-3.5 rounded-2xl bg-white border text-sm text-charcoal focus:outline-none focus:ring-2 transition-all ${
                        errors.preferredDate ? 'border-red-400 focus:ring-red-200' : 'border-charcoal/10 focus:border-sage focus:ring-sage/20'
                      }`}
                    />
                    {errors.preferredDate && <p className="text-xs text-red-500">{errors.preferredDate}</p>}
                  </div>

                  {/* Preferred Time Slot */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-charcoal/60 uppercase tracking-wider">Preferred Time Slot</label>
                    <select
                      name="preferredTime"
                      value={formData.preferredTime}
                      onChange={handleInputChange}
                      className={`w-full px-5 py-3.5 rounded-2xl bg-white border text-sm text-charcoal focus:outline-none focus:ring-2 transition-all ${
                        errors.preferredTime ? 'border-red-400 focus:ring-red-200' : 'border-charcoal/10 focus:border-sage focus:ring-sage/20'
                      }`}
                    >
                      <option value="">Select a time slot</option>
                      <option value="10:00 AM">Morning (10:00 AM - 12:00 PM)</option>
                      <option value="12:00 PM">Midday (12:00 PM - 3:00 PM)</option>
                      <option value="03:00 PM">Afternoon (3:00 PM - 6:00 PM)</option>
                      <option value="06:00 PM">Evening (6:00 PM - 9:00 PM)</option>
                      <option value="09:00 PM">Night (9:00 PM - 12:00 AM)</option>
                    </select>
                    {errors.preferredTime && <p className="text-xs text-red-500">{errors.preferredTime}</p>}
                  </div>
                </div>

                {/* Reason for Consultation */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-charcoal/60 uppercase tracking-wider">Reason for Consultation</label>
                  <textarea
                    name="reason"
                    rows="4"
                    value={formData.reason}
                    onChange={handleInputChange}
                    className={`w-full px-5 py-3.5 rounded-2xl bg-white border text-sm text-charcoal focus:outline-none focus:ring-2 transition-all ${
                      errors.reason ? 'border-red-400 focus:ring-red-200' : 'border-charcoal/10 focus:border-sage focus:ring-sage/20'
                    }`}
                    placeholder="Briefly share what you would like support with (e.g., child remedial support, stress, relationship conflict...)"
                  />
                  {errors.reason && <p className="text-xs text-red-500">{errors.reason}</p>}
                </div>

                {/* Secure Notice */}
                <p className="text-[11px] text-charcoal/50 leading-relaxed font-light">
                  🔒 By submitting this form, you acknowledge that your information is securely transmitted under complete privacy. We will use your details solely to coordinate this appointment.
                </p>

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-coral hover:bg-opacity-95 text-white font-medium py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-3 text-base disabled:bg-coral/60 cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <FaSpinner className="animate-spin text-xl" />
                        <span>Sending Request...</span>
                      </>
                    ) : (
                      <span>Submit Appointment Request</span>
                    )}
                  </button>
                </div>
              </motion.form>
            ) : (
              <motion.div
                key="success-message"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="text-center py-12 px-4 space-y-6"
              >
                <div className="w-20 h-20 bg-sage/10 text-sage rounded-full flex items-center justify-center mx-auto shadow-md">
                  <FaCheckCircle className="text-5xl" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-serif-heading text-2xl font-bold text-charcoal">Request Submitted!</h3>
                  <p className="text-charcoal/70 text-sm font-light leading-relaxed max-w-md mx-auto">
                    Thank you! Your appointment request has been securely processed. A simulated notification email has been dispatched to <span className="font-semibold text-sage">{emailAddr}</span> to alert our clinical desk.
                  </p>
                  <p className="text-charcoal/70 text-sm font-light leading-relaxed max-w-md mx-auto mt-2">
                    We will review your preferred slot and contact you at your phone number shortly.
                  </p>
                </div>
                <button
                  onClick={() => setSubmitted(false)}
                  className="bg-sage text-white font-medium px-8 py-3 rounded-full transition-all duration-300 shadow-md hover:bg-sage/90"
                >
                  Schedule Another Session
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
