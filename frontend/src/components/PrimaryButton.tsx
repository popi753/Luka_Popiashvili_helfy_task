import "../styles/button.css"

type PrimaryButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    children: React.ReactNode;
};

export default function PrimaryButton({ children, className, ...props }: PrimaryButtonProps) {
    return (
        <button
            {...props}
            className={`primary-btn ${className}`}>
            {children}
        </button>
    );
}