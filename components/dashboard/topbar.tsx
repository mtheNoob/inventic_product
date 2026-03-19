// // "use client"

// // import { Bell, Plus, Sun, Moon } from "lucide-react"
// // import { useTheme } from "@/hooks/use-theme"
// // import { cn } from "@/lib/utils"

// // interface TopbarProps {
// //   title: string
// //   subtitle?: string
// //   children?: React.ReactNode
// //   showNewCase?: boolean
// //   newCaseLabel?: string
// // }

// // export function Topbar({
// //   title,
// //   subtitle,
// //   children,
// //   showNewCase = false,
// //   newCaseLabel = "New Case",
// // }: TopbarProps) {
// //   const { theme, toggleTheme } = useTheme()

// //   return (
// //     <header className="h-[52px] bg-card border-b border-border flex items-center px-5 gap-2.5 sticky top-0 z-40 transition-colors">
// //       <div className="flex-1 min-w-0">
// //         <h1 className="text-sm font-semibold text-foreground truncate">{title}</h1>
// //         {subtitle && (
// //           <p className="text-[11.5px] text-muted-foreground truncate">{subtitle}</p>
// //         )}
// //       </div>

// //       {children}

// //       {/* Theme Toggle */}
// //       <button
// //         onClick={toggleTheme}
// //         className="w-[52px] h-7 bg-secondary border border-border rounded-full flex items-center p-0.5 cursor-pointer transition-all hover:border-primary flex-shrink-0"
// //         aria-label="Toggle theme"
// //       >
// //         <div
// //           className={cn(
// //             "size-5 rounded-full bg-primary flex items-center justify-center transition-transform duration-200",
// //             theme === "dark" && "translate-x-6"
// //           )}
// //         >
// //           {theme === "light" ? (
// //             <Sun className="size-[11px] text-primary-foreground" />
// //           ) : (
// //             <Moon className="size-[11px] text-primary-foreground" />
// //           )}
// //         </div>
// //       </button>

// //       {/* Notifications */}
// //       <button className="size-8 border border-border rounded-md flex items-center justify-center cursor-pointer bg-secondary transition-all hover:border-primary hover:bg-info-bg relative flex-shrink-0">
// //         <Bell className="size-3.5 text-muted-foreground" />
// //         <span className="absolute -top-1 -right-1 size-[15px] bg-danger rounded-full text-[9px] font-bold text-white flex items-center justify-center border-2 border-card">
// //           3
// //         </span>
// //       </button>

// //       {/* New Case Button */}
// //       {showNewCase && (
// //         <button className="h-8 px-3.5 bg-primary text-primary-foreground border-none rounded-md font-sans text-[12.5px] font-medium cursor-pointer flex items-center gap-1.5 transition-opacity hover:opacity-90 flex-shrink-0">
// //           <Plus className="size-3" />
// //           {newCaseLabel}
// //         </button>
// //       )}
// //     </header>
// //   )
// // }
// "use client"

// import { Bell, Plus, Sun, Moon } from "lucide-react"
// import { useTheme } from "@/hooks/use-theme"
// import { cn } from "@/lib/utils"

// interface TopbarProps {
//   title: string
//   subtitle?: string
//   /** Actions rendered in the right zone — selects, buttons, settings icon, etc. */
//   children?: React.ReactNode
//   /** If provided, renders a centered tab bar between the title and actions zones */
//   tabs?: string[]
//   activeTab?: string
//   onTabChange?: (tab: string) => void
//   showNewCase?: boolean
//   newCaseLabel?: string
// }

// export function Topbar({
//   title,
//   subtitle,
//   children,
//   tabs,
//   activeTab,
//   onTabChange,
//   showNewCase = false,
//   newCaseLabel = "New Case",
// }: TopbarProps) {
//   const { theme, toggleTheme } = useTheme()

//   return (
//     <header className="h-[52px] bg-card border-b border-border flex items-center px-5 sticky top-0 z-40 transition-colors">

//       {/* LEFT — title */}
//       <div className="flex-none min-w-0 mr-4">
//         <h1 className="text-sm font-semibold text-foreground leading-tight truncate whitespace-nowrap">{title}</h1>
//         {subtitle && (
//           <p className="text-[11px] text-muted-foreground truncate leading-tight">{subtitle}</p>
//         )}
//       </div>

//       {/* CENTER — tabs (absolute center when tabs prop is used) */}
//       {tabs && tabs.length > 0 && onTabChange ? (
//         <nav className="flex-1 flex items-center justify-center h-full">
//           <div className="flex items-stretch h-full">
//             {tabs.map((tab) => (
//               <button
//                 key={tab}
//                 onClick={() => onTabChange(tab)}
//                 className={cn(
//                   "relative px-5 text-[12.5px] font-medium transition-all whitespace-nowrap cursor-pointer bg-transparent border-0 h-full flex items-center",
//                   activeTab === tab
//                     ? "text-primary"
//                     : "text-muted-foreground hover:text-foreground"
//                 )}
//               >
//                 {tab}
//                 {activeTab === tab && (
//                   <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary rounded-t-full" />
//                 )}
//               </button>
//             ))}
//           </div>
//         </nav>
//       ) : (
//         /* No tabs → spacer so actions stay right-aligned */
//         <div className="flex-1" />
//       )}

//       {/* RIGHT — children (selects, settings, cta) + system controls */}
//       <div className="flex items-center gap-2 flex-none">
//         {children}

//         {/* Theme Toggle */}
//         <button
//           onClick={toggleTheme}
//           className="w-[46px] h-6 bg-secondary border border-border rounded-full flex items-center p-0.5 cursor-pointer transition-all hover:border-primary flex-shrink-0 ml-1"
//           aria-label="Toggle theme"
//         >
//           <div
//             className={cn(
//               "size-[18px] rounded-full bg-primary flex items-center justify-center transition-transform duration-200",
//               theme === "dark" && "translate-x-[20px]"
//             )}
//           >
//             {theme === "light" ? (
//               <Sun className="size-[10px] text-primary-foreground" />
//             ) : (
//               <Moon className="size-[10px] text-primary-foreground" />
//             )}
//           </div>
//         </button>

//         {/* Notifications */}
//         <button className="size-7 border border-border rounded-md flex items-center justify-center cursor-pointer bg-secondary transition-all hover:border-primary hover:bg-info-bg relative flex-shrink-0">
//           <Bell className="size-3.5 text-muted-foreground" />
//           <span className="absolute -top-1 -right-1 size-[14px] bg-danger rounded-full text-[9px] font-bold text-white flex items-center justify-center border-2 border-card">
//             3
//           </span>
//         </button>

//         {/* New Case Button */}
//         {showNewCase && (
//           <button className="h-7 px-3 bg-primary text-primary-foreground border-none rounded-md font-sans text-[12px] font-medium cursor-pointer flex items-center gap-1.5 transition-opacity hover:opacity-90 flex-shrink-0">
//             <Plus className="size-3" />
//             {newCaseLabel}
//           </button>
//         )}
//       </div>
//     </header>
//   )
// }

"use client"

import { Bell, Plus, Sun, Moon } from "lucide-react"
import { useTheme } from "@/hooks/use-theme"
import { cn } from "@/lib/utils"

interface TopbarProps {
  title: string
  subtitle?: string
  /** Actions rendered in the right zone — selects, buttons, settings icon, etc. */
  children?: React.ReactNode
  /** If provided, renders a centered tab bar between the title and actions zones */
  tabs?: string[]
  activeTab?: string
  onTabChange?: (tab: string) => void
  showNewCase?: boolean
  newCaseLabel?: string
}

export function Topbar({
  title,
  subtitle,
  children,
  tabs,
  activeTab,
  onTabChange,
  showNewCase = false,
  newCaseLabel = "New Case",
}: TopbarProps) {
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="h-[52px] bg-card border-b border-border flex items-center px-5 sticky top-0 z-40 transition-colors">

      {/* LEFT — title */}
      <div className="flex-none min-w-0 mr-4">
        <h1 className="text-sm font-semibold text-foreground leading-tight truncate whitespace-nowrap">{title}</h1>
        {subtitle && (
          <p className="text-[11px] text-muted-foreground truncate leading-tight">{subtitle}</p>
        )}
      </div>

      {/* CENTER — tabs (absolute center when tabs prop is used) */}
      {tabs && tabs.length > 0 && onTabChange ? (
        <nav className="flex-1 flex items-center justify-center h-full">
          <div className="flex items-stretch h-full">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => onTabChange(tab)}
                className={cn(
                  "relative px-5 text-[12.5px] font-medium transition-all whitespace-nowrap cursor-pointer bg-transparent border-0 h-full flex items-center",
                  activeTab === tab
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {tab}
                {activeTab === tab && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary rounded-t-full" />
                )}
              </button>
            ))}
          </div>
        </nav>
      ) : (
        /* No tabs → spacer so actions stay right-aligned */
        <div className="flex-1" />
      )}

      {/* RIGHT — children (selects, settings, cta) + system controls */}
      <div className="flex items-center gap-2 flex-none">
        {children}

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="w-[46px] h-6 bg-secondary border border-border rounded-full flex items-center p-0.5 cursor-pointer transition-all hover:border-primary flex-shrink-0 ml-1"
          aria-label="Toggle theme"
        >
          <div
            className={cn(
              "size-[18px] rounded-full bg-primary flex items-center justify-center transition-transform duration-200",
              theme === "dark" && "translate-x-[20px]"
            )}
          >
            {theme === "light" ? (
              <Sun className="size-[10px] text-primary-foreground" />
            ) : (
              <Moon className="size-[10px] text-primary-foreground" />
            )}
          </div>
        </button>

        {/* Notifications */}
        <button className="size-7 border border-border rounded-md flex items-center justify-center cursor-pointer bg-secondary transition-all hover:border-primary hover:bg-info-bg relative flex-shrink-0">
          <Bell className="size-3.5 text-muted-foreground" />
          <span className="absolute -top-1 -right-1 size-[14px] bg-danger rounded-full text-[9px] font-bold text-white flex items-center justify-center border-2 border-card">
            3
          </span>
        </button>

        {/* New Case Button */}
        {showNewCase && (
          <button className="h-7 px-3 bg-primary text-primary-foreground border-none rounded-md font-sans text-[12px] font-medium cursor-pointer flex items-center gap-1.5 transition-opacity hover:opacity-90 flex-shrink-0">
            <Plus className="size-3" />
            {newCaseLabel}
          </button>
        )}
      </div>
    </header>
  )
}