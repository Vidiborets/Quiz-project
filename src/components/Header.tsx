const Header = () => {
  return (
    <header className="w-full border-b border-grey-200 bg-white">
      <div className="mx-auto max-w-3xl px-4 py-4 flex items-center justify-between">
        <div className="h-8 w-20 rounded-md bg-brand-500/10 flex items-center justify-center text-sm font-semibold text-brand-600">
          Quiz
        </div>
        <span className="text-caption text-grey-600">Mini JS Quiz</span>
      </div>
    </header>
  );
};

export default Header;
