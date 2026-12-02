import { redirect } from "next/navigation";

export default function RootPage() {
  // opening http://localhost:3000 sends you straight to the registration home page
  redirect("/registration");
}
