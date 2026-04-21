"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
// 1. Import the icons you need

import { 
  LayoutDashboard, 
  Users, 
  ShieldCheck, 
  UserCog, 
  Gavel, 
  Bell, 
  MessageSquare, 
  LogOut 
} from 'lucide-react';
interface NavItem {
  label: string;
  path: string;
  icon: React.ElementType; // 2. Add icon type
}

export const Drawer: React.FC = () => {
  const pathname = usePathname();

  // 3. Assign icons to your navigation items


const navigation: NavItem[] = [
  { label: 'Dashboard', path: '/Pages/Dashboard', icon: LayoutDashboard }, 
  
  
  { label: 'Users Directory', path: '/Pages/Users_Directory', icon: Users },
  
  
  { label: 'Moderating Log', path: '/Pages/Moderating_Log', icon: ShieldCheck },
  
  
  { label: 'Role Management', path: '/Pages/Role_Management', icon: UserCog },

  { label: 'Disputes', path: '/Pages/Disputes', icon: Gavel },
  
 
  { label: 'Notifications', path: '/Pages/Notifications', icon: Bell },
  
  { label: 'Messages', path: '/Pages/Messages', icon: MessageSquare },
  

  { label: 'LogOut', path: '/Pages/Analytics', icon: LogOut },
];

  return (
    <aside className="w-64 h-screen bg-white border-r border-gray-200 sticky top-0 flex-shrink-0">
      <div className="flex flex-col h-full">
        

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navigation.map((item) => {
            const isActive = pathname === item.path;
            const Icon = item.icon; // Rename to Capitalized for rendering
            
            return (
              <Link
                key={item.path}
                href={item.path}
                className="relative flex items-center px-4 py-3 rounded-xl transition-colors group"
              >
                {isActive && (
                  <motion.div
                    layoutId="active-pill"
                    className="absolute inset-0 bg-blue-50 rounded-xl z-0"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}

                {/* 4. Render the Icon */}
                <Icon className={`relative z-10 w-5 h-5 mr-3 transition-colors ${
                  isActive ? 'text-blue-600' : 'text-gray-400 group-hover:text-gray-600'
                }`} />

                <span className={`relative z-10 transition-colors ${
                  isActive ? 'text-blue-700 font-semibold' : 'text-gray-600 group-hover:text-gray-900'
                }`}>
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t bg-gray-50 text-center text-[10px] text-gray-400 font-mono italic">
          V 1.0.4
        </div>
      </div>
    </aside>
  );
};

export default Drawer;