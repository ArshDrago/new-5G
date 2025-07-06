import Link from "next/link";

export default async function Home() {

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-gray-1 via-white to-blue-light-5">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-4 -right-4 h-72 w-72 rounded-full bg-primary/5 blur-3xl"></div>
        <div className="absolute top-1/3 -left-8 h-64 w-64 rounded-full bg-blue-light-4/30 blur-2xl"></div>
        <div className="absolute bottom-1/4 right-1/3 h-48 w-48 rounded-full bg-green-light-6/40 blur-xl"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 flex min-h-screen items-center justify-center px-6 py-20">
        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <div className="mb-8 inline-flex items-center rounded-full bg-primary/10 px-6 py-2 text-sm font-medium text-primary ring-1 ring-primary/20">
            <svg
              className="mr-2 h-4 w-4"
              fill="currentColor"
              viewBox="0 0 20 20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z"
                clipRule="evenodd"
              />
            </svg>
            Next-Generation Testing Platform
          </div>

          {/* Main Title */}
          <h1 className="mb-6 text-heading-1 font-bold leading-tight text-dark lg:text-[72px] lg:leading-[84px]">
            <span className="bg-gradient-to-r from-primary via-blue-DEFAULT to-green-DEFAULT bg-clip-text text-transparent">
              5G Testbed
            </span>
            <br />
            Simulator
          </h1>

          {/* Subtitle */}
          <p className="mb-12 max-w-3xl text-body-2xlg leading-relaxed text-dark-5 lg:text-xl lg:leading-8">
            Experience the power of 5G network simulation with our comprehensive
            testbed platform. Design, deploy, and test network configurations in
            a controlled environment that mirrors real-world 5G infrastructure
            and performance characteristics.
          </p>

          {/* Feature highlights */}
          <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-xl bg-white/80 p-6 shadow-card backdrop-blur-sm">
              <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h3 className="mb-2 text-lg font-semibold text-dark">
                High-Speed Testing
              </h3>
              <p className="text-sm text-dark-5">
                Simulate 5G speeds and latency conditions
              </p>
            </div>

            <div className="rounded-xl bg-white/80 p-6 shadow-card backdrop-blur-sm">
              <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-green-light-6 text-green-DEFAULT">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="mb-2 text-lg font-semibold text-dark">
                Real-World Scenarios
              </h3>
              <p className="text-sm text-dark-5">
                Test against realistic network conditions
              </p>
            </div>

            <div className="rounded-xl bg-white/80 p-6 shadow-card backdrop-blur-sm">
              <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-blue-light-5 text-blue-DEFAULT">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
              </div>
              <h3 className="mb-2 text-lg font-semibold text-dark">
                Detailed Analytics
              </h3>
              <p className="text-sm text-dark-5">
                Comprehensive performance monitoring
              </p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/sharedCore"
              className="group inline-flex items-center rounded-xl bg-primary px-8 py-4 text-lg font-semibold text-white shadow-lg transition-all duration-200 hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/25 hover:-translate-y-1"
            >
              Get Started
              <svg
                className="ml-2 h-5 w-5 transition-transform duration-200 group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </Link>

            <Link
              href="/deployCore"
              className="inline-flex items-center rounded-xl border-2 border-dark-3/20 bg-white/80 px-8 py-4 text-lg font-semibold text-dark backdrop-blur-sm transition-all duration-200 hover:border-primary/30 hover:bg-white hover:shadow-lg hover:-translate-y-1"
            >
              <svg
                className="mr-2 h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h1m4 0h1"
                />
              </svg>
              Explore Features
            </Link>
          </div>

          {/* Scroll indicator */}
          <div className="mt-16 flex justify-center">
            <div className="animate-bounce">
              <svg
                className="h-6 w-6 text-dark-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent"></div>
    </div>
  );
}

