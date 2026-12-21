import PublishPage from "@/Features/Sections/Components/PublishPage";
import WebsiteView from "@/Features/Sections/Components/WebsiteView";
import Sitemetadata from "@/Features/Sections/Components/SiteMetadata";
import ToggleMediaQuery from "@/Features/Sections/Components/ToggleMediaQuery";
import WebsiteMetaData from "@/Features/Sections/Components/WebsiteMetaData";

export default function TopBar() {
  return (
    <header className="sticky top-0 z-50  border-b bg-white flex flex-col">
      <div className="flex w-full items-center justify-between px-4 py-0.5">
        <img src="/disqav-main.png" width={150} height={150} alt="DISQAV logo" />
        <div><ToggleMediaQuery /></div>

        {<div className="flex items-center gap-2">
          <PublishPage />
          <WebsiteView />
          <WebsiteMetaData />
        </div>}
      </div>

    </header>
  );
}