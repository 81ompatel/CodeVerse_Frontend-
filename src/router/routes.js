export const roles = [
  { value: "super-admin", label: "Super Admin" },
  { value: "admin", label: "Admin / Organizer" },
  { value: "judge", label: "Judge" },
  { value: "participant", label: "Participant" },
  { value: "mentor", label: "Mentor" }
];

export const routes = [
  { path: "/", label: "Home", group: "General", roles: ["all"], page: "Home" },
  { path: "/login", label: "Login", group: "General", roles: ["all"], page: "Login" },
  { path: "/signup", label: "Sign Up", group: "General", roles: ["all"], page: "SignUp" },
  { path: "/dashboard", label: "Dashboard", group: "Core", roles: ["all"], page: "Dashboard" },
  { path: "/hackathons", label: "Hackathons", group: "Core", roles: ["all"], page: "Hackathons" },
  { path: "/problems", label: "Problem Statements", group: "Core", roles: ["all"], page: "Problem" },
  { path: "/registrations", label: "Registrations", group: "Operations", roles: ["all"], page: "Registrations" },
  { path: "/create-team", label: "Create Team", group: "Operations", roles: ["participant", "mentor", "all"], page: "CreateTeam" },
  { path: "/my-team", label: "My Team", group: "Operations", roles: ["participant", "mentor", "all"], page: "MyTeam" },
  { path: "/submission", label: "Submission", group: "Operations", roles: ["participant", "all"], page: "Submission" },
  { path: "/evaluations", label: "Evaluations", group: "Judging", roles: ["judge", "admin", "all"], page: "Evaluations" },
  { path: "/leaderboard", label: "Leaderboard", group: "Results", roles: ["all"], page: "Leaderboard" },
  { path: "/results", label: "Results", group: "Results", roles: ["all"], page: "Results" },
  { path: "/certificates", label: "Certificates", group: "Results", roles: ["all"], page: "Certificates" },
  { path: "/analytics", label: "Analytics", group: "Admin", roles: ["super-admin", "admin", "all"], page: "Analytics" },
  { path: "/users", label: "Users", group: "Admin", roles: ["super-admin", "admin", "all"], page: "Users" },
  { path: "/notifications", label: "Notifications", group: "Admin", roles: ["super-admin", "admin", "all"], page: "Notifications" },
  { path: "/profile", label: "Profile", group: "General", roles: ["all"], page: "Profile" }
];
