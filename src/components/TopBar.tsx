import { Search, Globe, Bell } from "lucide-react";

const TopBar = () => {
  return (
    <header className="h-16 bg-card border-b border-border flex items-center justify-between px-6">
      {/* Search Bar */}
      <div className="flex-1 max-w-xl">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search..."
            className="w-full pl-10 pr-4 py-2 bg-muted border border-input rounded-lg text-sm
                     focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent
                     transition-all"
          />
        </div>
      </div>

      {/* Right Side Icons and Profile */}
      <div className="flex items-center gap-4 ml-8">
        {/* Language Icon */}
        <button className="p-2 hover:bg-muted rounded-lg transition-colors">
          <Globe className="w-5 h-5 text-muted-foreground" />
        </button>

        {/* Notification Icon */}
        <button className="p-2 hover:bg-muted rounded-lg transition-colors relative">
          <Bell className="w-5 h-5 text-muted-foreground" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-destructive rounded-full"></span>
        </button>

        {/* User Profile */}
        <div className="flex items-center gap-3 pl-4 border-l border-border">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-semibold">
            JC
          </div>
          <div className="text-sm">
            <p className="font-semibold text-foreground">Jocelyn Cal</p>
            <p className="text-xs text-muted-foreground">Parent</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopBar;
