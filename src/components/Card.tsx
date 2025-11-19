export const Card = ({ children }: { children: React.ReactNode }) => (
  <section className="animate-fade-in-up w-full max-w-xl rounded-2xl bg-white shadow-md border border-grey-200 p-6 md:p-8">
    {children}
  </section>
);
