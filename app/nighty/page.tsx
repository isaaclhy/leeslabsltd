import { AppPage, appPageMetadata } from "../components/AppPage";
import { getApp } from "../lib/catalog";

const app = getApp("nighty");

export const metadata = appPageMetadata(app);

export default function NightyPage() {
  return <AppPage app={app} />;
}
