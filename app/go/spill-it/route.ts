import { NextRequest } from "next/server";
import { redirectApp } from "../../lib/app-store-redirect";

export function GET(request: NextRequest) {
  return redirectApp(request, "spill-it");
}
