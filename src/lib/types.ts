export type AppRole = "ADMIN" | "STAFF" | "USER";

export type SessionUser = {
  id: string;
  email: string;
  name: string;
  phone: string;
  shelfNote: string;
  notifyOnFile: boolean;
  role: AppRole;
  permissions: string[];
};

export type Query = Record<string, string | string[] | undefined>;

export type FiledLine = {
  title: string;
  author: string;
};
