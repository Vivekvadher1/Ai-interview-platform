export const footerStyles = {
    footer: (isDashboard: boolean) =>
        `w-full border-t border-white/[0.03] bg-transparent py-6 text-xs text-slate-500 font-medium ${isDashboard
            ? "mt-12"
            : "max-w-7xl mx-auto px-6 mt-auto"
        }`,

    container:
        "flex flex-col sm:flex-row items-center justify-between gap-4",

    copyright: "",

    links:
        "flex items-center gap-6 text-slate-400 font-mono tracking-tight",

    termsLink:
        "hover:text-violet-400 transition",

    privacyLink:
        "hover:text-fuchsia-400 transition",

    version:
        "text-slate-600 text-[10px]",
};