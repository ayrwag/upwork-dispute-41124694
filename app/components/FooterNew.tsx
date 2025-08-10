import React from "react";

const FooterNew: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const startYear = 2024;
  const yearRange =
    currentYear > startYear ? `${startYear} - ${currentYear}` : currentYear;

  return (
    <footer
      className="text-primary-dark font-noto relative bottom-0 left-1/2 flex h-40 z-30 backdrop-blur-sm -translate-x-1/2 transform items-end whitespace-nowrap px-4 py-4 text-xs font-normal border-t border-blue-200/50"
      style={{ background: "linear-gradient(105deg, rgb(57, 98, 191, 0.2) 0%, rgb(25, 69, 151, 0.2) 100%)" }}
    >
      <p className="text-[var(--primary-color)] w-full text-center">
        &copy; {yearRange} ZeminiBlue Technologies, LLC. All rights reserved.
      </p>
    </footer>
  );
};

export default FooterNew;
