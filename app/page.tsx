import { TileHome } from "./components/TileHome";
import { apps } from "./lib/apps";

export default function Home() {
  return <TileHome apps={apps} />;
}
