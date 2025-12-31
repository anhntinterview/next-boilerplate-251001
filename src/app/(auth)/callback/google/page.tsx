import { redirect } from "next/navigation";

export default function GoogleCallback() {
  redirect("/");
}
