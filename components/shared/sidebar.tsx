import { PlusIcon, SparklesIcon } from "lucide-react";
import { Button } from "../ui/button";
import { nav_links } from "@/constants";
import NavLinkItem from "./nav-link-item";
import { Progress } from "../ui/progress";

const Sidebar = () => {
  return (
    <aside className="w-72 fixed inset-0 z-20 bg-[#f6f9fc] dark:bg-[#1f1f1f] p-4 top-[7vh]">
      <Button className="w-full py-6 rounded-full" variant="secondary">
        <PlusIcon className="h-5 w-5" /> Create
      </Button>

      <div className="flex flex-col space-y-6 mt-8">
        {nav_links.map((link) => (
          <NavLinkItem key={link.label} {...link} />
        ))}

        <div className="flex flex-col space-y-2 mx-2">
          <Progress className="h-2" value={20} />
          <span>20 MB of 1.5 GB used</span>

          <Button className="py-4 cursor-pointer" variant="outline">
            Get more storage{" "}
            <SparklesIcon className="w-5 h-5 text-violet-500" />
          </Button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
