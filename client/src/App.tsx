import { useEffect, useState } from "react";
import AppRoutes from "./routes/AppRoutes";
import { Toaster } from "sonner";

function App() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkViewport = () => setIsMobile(window.innerWidth < 768);
    checkViewport(); // Run an initial check on mount

    window.addEventListener("resize", checkViewport);
    return () => window.removeEventListener("resize", checkViewport);
  }, []);

  return (
    <>
      <AppRoutes />
      <Toaster
        // Safely updates position based on screen width
        position={isMobile ? "bottom-center" : "top-right"}
        richColors
        closeButton
        theme="dark"
        toastOptions={{
          style: {
            background: "rgba(9, 15, 36, 0.7)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            border: "1px solid rgba(255, 255, 255, 0.06)",
            borderRadius: "16px",
            color: "#f1f5f9",
            boxShadow: "0 20px 40px rgba(0, 0, 0, 0.5)",
            padding: "14px 16px",
          },
          // Custom widths ensure it scales dynamically on small mobile devices
          className: "group font-sans antialiased text-xs sm:text-sm tracking-tight !w-full max-w-[calc(100vw-32px)] sm:!w-[360px]",
        }}
      />
    </>
  );
}

export default App;