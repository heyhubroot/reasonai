import { Button } from "@/components/outbound/ui";

export default function NotFound() {
  return (
    <section className="rs-sec">
      <div className="rs-wrap" style={{ textAlign: "center", display: "grid", gap: 24, justifyItems: "center" }}>
        <h1 className="rs-h2">This page doesn’t exist.</h1>
        <p>No signal here. The prospects are back on the homepage.</p>
        <Button href="/">Back to Reason</Button>
      </div>
    </section>
  );
}
