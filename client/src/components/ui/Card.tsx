import { theme } from "../../styles/theme";

interface CardProps {
    title: string;
    value: string;
}

const Card = ({
    title,
    value,
}: CardProps) => {
    return (
        <div className="p-6"
            style={{
                background: theme.colors.surface,
                borderRadius: theme.radius.lg,
                border: `1px solid ${theme.colors.border}`,
                boxShadow: theme.shadow.card,
                transition: theme.transition.smooth,
            }}>

            <h3
                style={{
                    color: theme.colors.textMuted,
                }}
                className="text-sm font-medium"
            >
                {title}
            </h3>
            <p className="text-3xl font-bold mt-4">
                {value}
            </p>
        </div>
    )
}

export default Card;