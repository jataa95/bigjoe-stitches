import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap page-head" style={{ minHeight: "70vh", alignContent: "center" }}>
      <span className="eyebrow">404</span>
      <h1 className="display">Lost a stitch</h1>
      <p className="lead">This page doesn&apos;t exist. The collection does, though.</p>
      <div>
        <Link className="btn" href="/shop">
          Go to the shop
        </Link>
      </div>
    </div>
  );
}
