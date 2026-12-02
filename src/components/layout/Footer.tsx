import Link from "next/link";
import { Container } from "@/components/ui/Container";

const footerGroups = [
  {
    title: "Platform",
    links: [
      { label: "Community", href: "/community" },
      { label: "Explore", href: "/explore" },
      { label: "Learn", href: "/learn" },
      { label: "Projects", href: "/projects" },
    ],
  },
  {
    title: "Get started",
    links: [
      { label: "Sign In", href: "/signin" },
      { label: "Join Community", href: "/join" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <Container>
        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="text-lg font-bold tracking-tight text-navy-900"
            >
              Dev Connect
            </Link>
            <p className="mt-3 max-w-md text-sm leading-6 text-slate-600">
              Connect. Learn. Build. Grow. A global developer ecosystem where
              beginners, intermediate and advanced developers learn, connect,
              collaborate and grow.
            </p>
          </div>

          {footerGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-semibold text-navy-900">
                {group.title}
              </h3>
              <ul className="mt-3 space-y-2">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-600 transition-colors hover:text-navy-900"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-slate-200 py-6 sm:flex-row sm:items-center">
          <p className="text-xs text-slate-500">
            © 2026 Dev Connect. All rights reserved.
          </p>
          <p className="text-xs text-slate-500">
            Built for developers, by developers.
          </p>
        </div>
      </Container>
    </footer>
  );
}
