import { TileHome } from "./components/TileHome";
import { apps } from "./lib/catalog";

export default function Home() {
  return <TileHome apps={apps} />;
}
