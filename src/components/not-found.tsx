// NF custom: nothing has been poured here yet. The same tilting canvas as the hero, left for the visitor.
import { Link } from "@tanstack/react-router";
import { PourCanvas } from "./pour";

export function NotFound() {
  return (
    <section className="relative overflow-hidden bg-slate text-paper">
      <div className="relative min-h-[640px] max-md:min-h-[600px]">
        <div className="absolute inset-0 max-md:top-auto max-md:h-[230px]"><PourCanvas /></div>
        <div className="wrap relative grid min-h-[640px] content-center py-20 max-md:min-h-[600px] max-md:content-start max-md:pb-[250px] max-md:pt-14">
          <div className="max-w-[520px]">
            <p className="label m-0 text-cerulean">404 · Page not found</p>
            <h1 className="disp mb-0 mt-5 text-[clamp(40px,5.4vw,76px)]">This canvas is <em className="text-cerulean">still blank</em>.</h1>
            <p className="mb-0 mt-5 text-[18px] text-paper/85">The page you were looking for has moved, or was never painted. Pour something while you are here, then head back.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/" className="btn btn-cer">Back to the homepage</Link>
              <a href="/#works" className="btn btn-line-d">See selected works</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
