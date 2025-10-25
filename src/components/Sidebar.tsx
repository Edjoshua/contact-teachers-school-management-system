import { 
  LayoutDashboard, 
  FileText, 
  Users, 
  BookOpen, 
  BookMarked, 
  FileIcon, 
  Umbrella, 
  ClipboardList, 
  Calendar, 
  Clock, 
  Newspaper, 
  Settings, 
  Lock 
} from "lucide-react";
import { useState } from "react";

interface SidebarProps {
  activeItem: string;
  onItemClick: (item: string) => void;
}

const menuItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "results", label: "Results", icon: FileText },
  { id: "teachers", label: "Teachers", icon: Users },
  { id: "homework", label: "Homework", icon: BookOpen },
  { id: "subjects", label: "Subjects", icon: BookMarked },
  { id: "invoices", label: "Invoices", icon: FileIcon },
  { id: "holiday", label: "Holiday", icon: Umbrella },
  { id: "exam-list", label: "Exam List", icon: ClipboardList },
  { id: "events", label: "Events", icon: Calendar },
  { id: "time-table", label: "Time Table", icon: Clock },
  { id: "blogs", label: "Blogs", icon: Newspaper },
  { id: "settings", label: "Settings", icon: Settings },
];

const Sidebar = ({ activeItem, onItemClick }: SidebarProps) => {
  return (
    <aside className="w-52 bg-card border-r border-border flex flex-col h-screen">
      {/* Logo/Brand */}
      <div className="p-6 border-b border-border">
        <h1 className="text-xl font-bold text-primary">DASHBOARD</h1>
      </div>

      {/* Main Menu */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-4">
          <p className="text-xs font-semibold text-muted-foreground mb-3 px-3">Main Menu</p>
          <nav className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeItem === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onItemClick(item.id)}
                  className={`
                    w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium
                    transition-all duration-200
                    ${
                      isActive
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "text-foreground hover:bg-muted"
                    }
                  `}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Pages Section */}
        <div className="p-4 border-t border-border">
          <p className="text-xs font-semibold text-muted-foreground mb-3 px-3">Pages</p>
          <button
            onClick={() => onItemClick("authentication")}
            className={`
              w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium
              transition-all duration-200
              ${
                activeItem === "authentication"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-foreground hover:bg-muted"
              }
            `}
          >
            <Lock className="w-4 h-4" />
            <span>Authentication</span>
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
