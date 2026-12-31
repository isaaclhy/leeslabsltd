import { AppPage, appPageMetadata } from "../components/AppPage";
import { getApp } from "../lib/catalog";

const app = getApp("gonaughty");

export const metadata = appPageMetadata(app);

export default function GoNaughtyPage() {
  return <AppPage app={app} />;
}
