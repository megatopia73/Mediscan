import React from 'react';

const Disclaimer: React.FC = () => {
  return (
    <div className="mt-12 mb-8 text-center px-4">
      <p className="text-xs text-gray-400 max-w-3xl mx-auto leading-relaxed">
        MediScan AI is a demonstration tool utilizing artificial intelligence for educational purposes only. 
        It is not a substitute for professional medical advice, diagnosis, or treatment. 
        Always seek the advice of your physician or other qualified health provider with any questions 
        you may have regarding a medical condition. Never disregard professional medical advice or 
        delay in seeking it because of something you have read on this application.
      </p>
      <div className="mt-4 flex justify-center gap-4 text-gray-400 text-xs">
        <span>Privacy Policy</span>
        <span>•</span>
        <span>Terms of Service</span>
        <span>•</span>
        <span>Emergency: Call 911</span>
      </div>
    </div>
  );
};

export default Disclaimer;