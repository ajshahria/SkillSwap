export const metadata = { robots: { index: false, follow: false } };

export default function AuthLayout({ children }) {
  return <main className="mx-auto w-full max-w-lg space-y-5 px-4 py-10 sm:py-14">{children}</main>;
}
