import { redirect } from "next/navigation";

/** Short alias: /refund -> /refund-policy */
export default function RefundAliasPage() {
  redirect("/refund-policy");
}
