import type { ReactNode } from "react";

type StatCardProps = {
    label: string;
    value: string;
    icon: ReactNode;
};

function StatCard({ label, value, icon }: StatCardProps) {
    return (
        <article className="stat-card">
            <div className="stat-icon" aria-hidden="true">{icon}</div>
            <div>
                <p className="stat-label">{label}</p>
                <p className="stat-value">{value}</p>
            </div>
        </article>
    );
}

export default StatCard;