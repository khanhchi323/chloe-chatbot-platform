"use client"

import * as React from "react"
import {
  Heart,
  Wallet,
  BarChart3,
  Settings2,
  Users,
  History,
  Receipt,
  LayoutDashboard,
  UserCircle,
} from "lucide-react"

import { NavMain } from "@/components/nav-main"
import { NavProjects } from "@/components/nav-projects"
import { NavUser } from "@/components/nav-user"
import { TeamSwitcher } from "@/components/team-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"

const data = {
  user: {
    name: "Chloe",
    email: "chloe@raisechloe.com",
    avatar: "/avatars/chloe.jpg",
  },
  teams: [
    {
      name: "Raise Chloe",
      logo: Heart,
      plan: "Premium",
    },
  ],
  navMain: [
    {
      title: "About",
      url: "/#about",
      icon: UserCircle,
      isActive: false,
      items: [
        {
          title: "Chloe's Profile",
          url: "/#about",
        },
      ],
    },
    {
      title: "Donate",
      url: "/donate",
      icon: Heart,
      isActive: true,
      items: [
        {
          title: "Quick Donate",
          url: "/donate",
        },
        {
          title: "Monthly Giving",
          url: "/donate/monthly",
        },
        {
          title: "One-Time Gift",
          url: "/donate/onetime",
        },
      ],
    },
    {
      title: "Transactions",
      url: "/transactions",
      icon: Receipt,
      items: [
        {
          title: "All Donations",
          url: "/transactions",
        },
        {
          title: "My Donations",
          url: "/transactions/my",
        },
        {
          title: "Transparency Log",
          url: "/transactions/log",
        },
      ],
    },
    {
      title: "Dashboard",
      url: "/dashboard",
      icon: LayoutDashboard,
      items: [
        {
          title: "Overview",
          url: "/dashboard",
        },
        {
          title: "Analytics",
          url: "/dashboard/analytics",
        },
        {
          title: "Reports",
          url: "/dashboard/reports",
        },
      ],
    },
    {
      title: "Settings",
      url: "#",
      icon: Settings2,
      items: [
        {
          title: "Profile",
          url: "#",
        },
        {
          title: "Payment Methods",
          url: "#",
        },
        {
          title: "Notifications",
          url: "#",
        },
      ],
    },
  ],
  projects: [
    {
      name: "Donors",
      url: "/transactions",
      icon: Users,
    },
    {
      name: "Analytics",
      url: "/dashboard/analytics",
      icon: BarChart3,
    },
    {
      name: "Wallet",
      url: "#",
      icon: Wallet,
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavProjects projects={data.projects} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
