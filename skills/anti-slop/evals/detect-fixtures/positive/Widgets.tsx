// expect: D-03 D-15 D-45 D-49 D-50 D-60
import { Sparkles, ArrowRight } from "lucide-react";
import CountUp from "react-countup";

export function Widgets() {
  return (
    <section className="py-16">
      <div className="rounded-lg p-4 shadow-[inset_4px_0_0_#6366f1]">Callout with an inset stripe on the left side.</div>
      <h2 className="text-5xl font-black">Numbers that matter</h2>
      <CountUp end={1200} />
      <div className="flex gap-1.5">
        <span style={{ background: "#ff5f56" }} />
        <span style={{ background: "#ffbd2e" }} />
        <span style={{ background: "#27c93f" }} />
      </div>
      <a href="#">Read the full story →</a>
      <div onClick={() => open()}>Open the settings panel for this project</div>
    </section>
  );
}
