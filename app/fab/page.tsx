import { AppPage, appPageMetadata } from "../components/AppPage";
import { getApp } from "../lib/catalog";

const app = getApp("fab");

export const metadata = appPageMetadata(app);

export default function FabPage() {
  return <AppPage app={app} />;
}
