import Navbar from "@/components/shared/navbar";
import { ReactNode } from "react";

interface AuthLayoutProps {
  children: ReactNode;
}

const AuthLayout = ({ children }: AuthLayoutProps) => {
  return (
    <section>
      <Navbar />
      <div className="flex items-center justify-center h-[calc(100vh-10vh)]">
        {children}
      </div>
    </section>
  );
};

export default AuthLayout;
