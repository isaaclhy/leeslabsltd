import { AppPage, appPageMetadata } from "../components/AppPage";
import { getApp } from "../lib/catalog";

const app = getApp("spill-it");

export const metadata = appPageMetadata(app);

export default function SpillItPage() {
  return <AppPage app={app} />;
}
