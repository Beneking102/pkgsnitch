import { SiteFrame } from "@/components/SiteFrame";

export function NotFound() {
  return (
    <SiteFrame>
    <div className="py-24 sm:py-32">
      <h1 className="text-5xl font-semibold tracking-tight">This page does not exist</h1>
      <p className="mt-5 text-lg text-soft">The address may contain a typo, or the page has moved.</p>
      <a href="/" className="action action-main mt-9">Go to the start page</a>
    </div>
    </SiteFrame>
  );
}
