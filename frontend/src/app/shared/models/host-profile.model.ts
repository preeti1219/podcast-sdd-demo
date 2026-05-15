export interface HostProfile {
  name: string;
  role: string;
  bio: string;
  photo: string;
  socialLinks?: { label: string; url: string }[];
}
