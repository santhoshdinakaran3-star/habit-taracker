import { CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function Header() {
    return (
        <header style={{
            borderBottom: "1px solid hsl(var(--border))",
            padding: "1rem 0",
            position: "sticky",
            top: 0,
            backgroundColor: "hsla(var(--background), 0.8)",
            backdropFilter: "blur(8px)",
            zIndex: 10
        }}>
            <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <Link href="/" style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontWeight: "bold", fontSize: "1.25rem" }}>
                    <CheckCircle2 style={{ color: "hsl(var(--primary))" }} />
                    <span>HabitTracker</span>
                </Link>
                <nav style={{ display: "flex", gap: "1rem" }}>
                    <Link href="/" style={{ fontSize: "0.875rem", color: "hsl(var(--foreground))" }}>Tasks</Link>
                    <Link href="/analytics/monthly" style={{ fontSize: "0.875rem", color: "hsl(var(--foreground))" }}>Monthly</Link>
                    <Link href="/analytics/year" style={{ fontSize: "0.875rem", color: "hsl(var(--foreground))" }}>Yearly</Link>
                </nav>
            </div>
        </header>
    );
}
