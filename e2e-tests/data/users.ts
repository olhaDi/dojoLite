// Demo accounts seeded by dojo.lms.lite/scripts/e2e-server.mjs for the throwaway test database.
export type User = {
  name: string;
  email: string;
  password: string;
};

export const USERS = {
  admin: {
    name: "Адміністратор",
    email: "admin@dojo.test",
    password: "Admin-demo-2026!",
  },
  student: {
    name: "Студент",
    email: "student@dojo.test",
    password: "Student-demo-2026!",
  },
} satisfies Record<string, User>;
