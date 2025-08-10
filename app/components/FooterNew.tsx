import React from "react";

const FooterNew: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const startYear = 2024;
  const yearRange =
    currentYear > startYear ? `${startYear} - ${currentYear}` : currentYear;

  return (
    <footer
      className="text-primary-dark font-noto relative bottom-0 left-1/2 flex h-40 z-00 backdrop-blur-sm -translate-x-1/2 transform items-end whitespace-nowrap px-4 py-4 text-xs font-normal"
      style={{ background: "linear-gradient(105deg, rgba(76, 115, 167, 0.7) 0%, rgba(44, 86, 157, 0.7) 100%)" }}
    >
      <p className="text-light w-full text-center">
        &copy; {yearRange} ZeminiBlue Technologies, LLC. All rights reserved.
      </p>
    </footer>
  );
};

export default FooterNew;
