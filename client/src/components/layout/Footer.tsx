interface FooterProps {
  isDashboard?: boolean;
}

const Footer = ({ isDashboard = false }: FooterProps) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={`w-full border-t border-white/[0.03] bg-transparent py-6 text-xs text-slate-500 font-medium ${isDashboard ? "mt-12" : "max-w-7xl mx-auto px-6 mt-auto"}`}>
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <span>&copy; {currentYear} AI Interview System Logic. All matrix data reserved.</span>
        </div>
        <div className="flex items-center gap-6 text-slate-400 font-mono tracking-tight">
          <a href="#terms" className="hover:text-violet-400 transition">TERMS_OF_SERVICE</a>
          <a href="#privacy" className="hover:text-fuchsia-400 transition">PRIVACY_POLICY</a>
          <span className="text-slate-600 text-[10px]">v1.0.4-PROD</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
