import { AppPage, appPageMetadata } from "../components/AppPage";
import { getApp } from "../lib/apps";

const app = getApp("1-minute-rule");

export const metadata = appPageMetadata(app);

export default function OneMinuteRulePage() {
  return <AppPage app={app} />;
}
