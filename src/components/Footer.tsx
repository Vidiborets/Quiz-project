const Footer = () => {
  return (
    <footer className="w-full border-t border-grey-200 bg-white">
      <div className="mx-auto max-w-3xl px-4 py-3 flex items-center justify-between text-caption text-grey-500">
        <span>© {new Date().getFullYear()} Mini Quiz</span>
        <span>Built with Next + MobX</span>
      </div>
    </footer>
  );
};

export default Footer;
