import React from 'react';
import { FaTimes, FaShieldAlt, FaFileContract } from 'react-icons/fa';

export default function LegalModals({ isOpen, type, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/60 backdrop-blur-sm animate-fadeIn">
      <div 
        className="bg-warm-cream w-full max-w-3xl max-h-[85vh] rounded-3xl overflow-hidden shadow-2xl border border-sage/10 flex flex-col animate-scaleUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 bg-sage text-white flex items-center justify-between">
          <div className="flex items-center space-x-3">
            {type === 'privacy' ? (
              <>
                <FaShieldAlt className="text-2xl text-coral" />
                <h3 className="font-serif-heading text-xl font-bold">Privacy Policy</h3>
              </>
            ) : (
              <>
                <FaFileContract className="text-2xl text-coral" />
                <h3 className="font-serif-heading text-xl font-bold">Terms & Conditions</h3>
              </>
            )}
          </div>
          <button 
            onClick={onClose}
            className="text-white/80 hover:text-white transition-colors p-2 rounded-full hover:bg-white/10"
            aria-label="Close modal"
          >
            <FaTimes className="text-lg" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8 overflow-y-auto text-charcoal/80 space-y-6 text-sm md:text-base leading-relaxed">
          {type === 'privacy' ? (
            <>
              <div>
                <h4 className="font-serif-heading text-lg font-bold text-sage mb-2">1. Client Confidentiality</h4>
                <p className="font-light">
                  Confidentiality is the cornerstone of psychological practice. Everything shared during your sessions with Mahira K.M. is kept strictly confidential. No information, including the fact that you are attending therapy, will be disclosed to anyone without your prior written permission, except as required under ethical guidelines or by law (e.g., if there is clear evidence of imminent danger to yourself or others).
                </p>
              </div>

              <div>
                <h4 className="font-serif-heading text-lg font-bold text-sage mb-2">2. Information We Collect</h4>
                <p className="font-light">
                  We collect personal details such as your name, age, phone number, email address, preferred appointment times, and a brief description of your concerns through our online booking forms. During sessions, clinical notes are recorded to track progress, coordinate treatment, and deliver evidence-based care.
                </p>
              </div>

              <div>
                <h4 className="font-serif-heading text-lg font-bold text-sage mb-2">3. Data Protection Measures</h4>
                <p className="font-light">
                  We employ rigorous organizational and technical measures to protect your personal data from unauthorized access, loss, or alteration. Online inquiry and booking forms use SSL/HTTPS secure transmission.
                </p>
              </div>

              <div>
                <h4 className="font-serif-heading text-lg font-bold text-sage mb-2">4. Secure Storage of Records</h4>
                <p className="font-light">
                  All written and digital client records, diagnostic reports, and session notes are stored securely in encrypted systems or locked storage. Records are kept for the duration required by clinical standards and safely disposed of thereafter.
                </p>
              </div>

              <div>
                <h4 className="font-serif-heading text-lg font-bold text-sage mb-2">5. Website Privacy Practices</h4>
                <p className="font-light">
                  We do not share, sell, or rent your personal information to third parties. We use analytical logs to optimize website load speeds and user experience without identifying individual users.
                </p>
              </div>
            </>
          ) : (
            <>
              <div>
                <h4 className="font-serif-heading text-lg font-bold text-sage mb-2">1. Appointment Booking Policy</h4>
                <p className="font-light">
                  Appointments can be booked directly via our online booking form, WhatsApp, or phone call. Your booking is confirmed only after the therapist approves the slot and confirmation has been sent to you.
                </p>
              </div>

              <div>
                <h4 className="font-serif-heading text-lg font-bold text-sage mb-2">2. Payment Policy</h4>
                <p className="font-light">
                  Consultation fees must be paid in full prior to the start of the scheduled session. Payment links or instructions (bank transfer/UPI/digital wallets) will be shared upon slot reservation. Unpaid bookings may be released to other clients.
                </p>
              </div>

              <div>
                <h4 className="font-serif-heading text-lg font-bold text-sage mb-2">3. Cancellation and Rescheduling Policy</h4>
                <p className="font-light">
                  We value your time and the therapist's calendar. Cancellations or requests to reschedule must be made at least 24 hours before your scheduled session. Late cancellations or missed appointments without 24 hours notice may incur a cancellation fee.
                </p>
              </div>

              <div>
                <h4 className="font-serif-heading text-lg font-bold text-sage mb-2">4. Late Arrival Policy</h4>
                <p className="font-light">
                  If you arrive late for a session, the session will still end at the scheduled time to ensure respect for subsequent clients. The full session fee will apply.
                </p>
              </div>

              <div>
                <h4 className="font-serif-heading text-lg font-bold text-sage mb-2">5. Session Duration</h4>
                <p className="font-light">
                  Standard individual and parent guidance sessions last 50 minutes. Couples and family therapy sessions typically last 75 to 90 minutes. Any extension is at the therapist’s discretion.
                </p>
              </div>

              <div>
                <h4 className="font-serif-heading text-lg font-bold text-sage mb-2">6. Emergency Situations</h4>
                <p className="font-light">
                  Happy Healing is an outpatient counseling clinic and does **not** provide emergency crisis intervention. If you are experiencing a mental health emergency or have active thoughts of self-harm, please contact local emergency medical services or visit the nearest hospital emergency room immediately.
                </p>
              </div>

              <div>
                <h4 className="font-serif-heading text-lg font-bold text-sage mb-2">7. Scope of Psychological Services</h4>
                <p className="font-light">
                  Our services include counseling, behavioral therapy, remedial therapy, and learning support. We do not prescribe medication. Recommendations for psychiatric evaluation will be provided if clinically indicated.
                </p>
              </div>

              <div>
                <h4 className="font-serif-heading text-lg font-bold text-sage mb-2">8. Website Usage Terms</h4>
                <p className="font-light">
                  By using this website, you agree to these terms. Content on this site is for educational/informative purposes and does not substitute for formal clinical psychological diagnosis or treatment.
                </p>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-charcoal/5 border-t border-charcoal/5 flex justify-end">
          <button 
            onClick={onClose}
            className="bg-sage hover:bg-sage/90 text-white font-medium px-6 py-2 rounded-full transition-all duration-300 shadow-md"
          >
            I Understand
          </button>
        </div>
      </div>
      
      {/* Styles for simple animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleUp {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out forwards;
        }
        .animate-scaleUp {
          animation: scaleUp 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </div>
  );
}
