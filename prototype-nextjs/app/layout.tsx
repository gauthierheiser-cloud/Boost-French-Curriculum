import "./style.css";
export const metadata = { title: "BOOST 4ÈME" };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="fr"><body><main>{children}</main></body></html>;
}
