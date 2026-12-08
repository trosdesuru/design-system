import { redirect } from "next/navigation";
import { DEFAULT_LOCALE } from "@/shared/i18n";

export default function IntroductionRedirectPage() {
  redirect(`/${DEFAULT_LOCALE}/introduction`);
}
