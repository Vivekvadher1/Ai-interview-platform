import { ChevronLeft, ChevronRight } from "lucide-react";

type PaginationProps = {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
};

const paginationStyle = {
    // Removed massive outer margins and added structural flex centering
    wrapper: "flex items-center justify-center gap-2 sm:gap-4 w-full py-2 px-1",
    
    // Smooth transitioning, slightly more compact scaling padding to fit mobile cards safely
    buttonWrapper: "inline-flex items-center gap-1.5 px-3 py-2 sm:px-4 sm:py-2 rounded-xl border border-white/10 bg-[#111827] text-slate-300 text-xs sm:text-sm font-medium transition-all duration-200 disabled:opacity-30 disabled:hover:border-white/10 disabled:cursor-not-allowed hover:border-cyan-500/40 hover:text-white select-none cursor-pointer tracking-wide",
    
    text: "text-xs sm:text-sm text-slate-400 font-medium whitespace-nowrap px-1 text-center select-none",
}

const Pagination = ({
    currentPage,
    totalPages,
    onPageChange,
}: PaginationProps) => {
    if (totalPages <= 1) return null;

    return (
        <div className={paginationStyle.wrapper}>
            <button
                disabled={currentPage === 1}
                onClick={() => onPageChange(currentPage - 1)}
                className={paginationStyle.buttonWrapper}
                aria-label="Previous page"
            >
                <ChevronLeft size={16} />
                {/* Hidden on mobile, visible inline on small screens and up */}
                <span className="hidden sm:inline">Previous</span>
            </button>

            <span className={paginationStyle.text}>
                Page {currentPage} of {totalPages}
            </span>

            <button
                disabled={currentPage === totalPages}
                onClick={() => onPageChange(currentPage + 1)}
                className={paginationStyle.buttonWrapper}
                aria-label="Next page"
            >
                {/* Hidden on mobile, visible inline on small screens and up */}
                <span className="hidden sm:inline">Next</span>
                <ChevronRight size={16} />
            </button>
        </div>
    );
};

export default Pagination;