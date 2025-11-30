import { ReactNode } from "react";
import Header from "./Header";

interface MainLayoutProps {
  children: ReactNode;
  onSearchResult?: (result: { lng: number; lat: number; name: string }) => void;
}

const MainLayout = ({ children, onSearchResult }: MainLayoutProps) => {
  return (
    <div className="flex flex-col h-screen w-full overflow-hidden">
      <Header onSearchResult={onSearchResult} />
      <div className="flex flex-1 overflow-hidden">
        {children}
      </div>
    </div>
  );
};

export default MainLayout;
