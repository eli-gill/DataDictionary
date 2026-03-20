import Link from "next/link";
import ThemeToggle from "@/app/components/ThemeToggle";

interface PageShellProps {
  back?: { href: string; label: string };
  children: React.ReactNode;
}

export default function PageShell({ back, children }: PageShellProps) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto p-8">
        <div className="flex items-center justify-between mb-6">
          {back ? (
            <Link
              href={back.href}
              className="text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
            >
              ← {back.label}
            </Link>
          ) : (
            <span />
          )}
          <ThemeToggle />
        </div>
        {children}
      </div>
    </div>
  );
}
