import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white text-sm mt-10">
      <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col md:flex-row justify-between items-center">
        <div className="text-center md:text-left">
          <p className="font-semibold text-lg">समाधान - Government Grievance Redressal Portal</p>
          <p>© {new Date().getFullYear()} Government of Chhattisgarh. All Rights Reserved.</p>
        </div>
        <div className="mt-4 md:mt-0 flex gap-4">
          <a href="/privacy-policy" className="hover:underline">Privacy Policy</a>
          <a href="/terms" className="hover:underline">Terms of Use</a>
          <a href="/contact" className="hover:underline">Contact Us</a>
        </div>
      </div>
    </footer>
  );
}
