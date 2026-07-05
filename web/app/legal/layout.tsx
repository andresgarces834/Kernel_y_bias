export default function LegalLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="container-site max-w-3xl pt-32 pb-24 lg:pt-40">
      {children}
    </div>
  );
}
