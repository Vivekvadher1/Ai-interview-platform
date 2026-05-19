import Button from "../ui/Button";

const Navbar = () => {
    return (
        <header className="h-16 border-b border-slate-800 bg-slate-900 flex items-center justify-between px-6 sticky top-0 z-50">
            <h1 className="text-xl font-bold tracking-wide">
                AI Interview Platform
            </h1>

            <div className="flex items-center gap-4">
                <Button>
                    Login
                </Button>
            </div>
        </header>
    );
};

export default Navbar;