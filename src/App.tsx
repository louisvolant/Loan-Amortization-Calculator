import LoanAmortizationCalculator from "./components/LoanAmortizationCalculator";
import ServiceWorkerRegistrar from "./components/ServiceWorkerRegistrar";
import Footer from "./app/Footer";

export default function App() {
  return (
    <div className="antialiased min-h-screen flex flex-col bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-200">
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/80 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-900/80 shadow-xs">
        <div className="container mx-auto px-4 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center p-1.5 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white shadow-sm">
              <img
                src="/logo-64.png"
                alt="Loan Amortization Calculator logo"
                width={28}
                height={28}
                className="h-7 w-7 rounded-lg"
              />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 dark:from-blue-400 dark:via-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
                Loan Amortization Calculator
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">
                Smart mortgage schedule &amp; visualization
              </p>
            </div>
          </div>
        </div>
      </header>
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          <LoanAmortizationCalculator />
        </div>
      </main>
      <Footer />
      <ServiceWorkerRegistrar />
    </div>
  );
}
