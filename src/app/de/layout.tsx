import { Document } from "../layout-shared";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Document lang="de">{children}</Document>;
}
