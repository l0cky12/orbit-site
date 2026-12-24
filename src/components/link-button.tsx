import Link from "next/link";

const variants = {
  primary: "border-transparent bg-ink text-bg hover:opacity-90",
  secondary: "border-line bg-glass text-ink hover:border-accent/40",
};

const sizes = {
  sm: "px-4 py-2",
  md: "px-5 py-3",
};

type LinkButtonProps = Omit<React.ComponentProps<typeof Link>, "className"> & {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
};

export function LinkButton({ variant = "primary", size = "md", ...props }: LinkButtonProps) {
  return (
    <Link
      {...props}
      className={`inline-flex rounded-full border text-sm font-medium transition ${variants[variant]} ${sizes[size]}`}
    />
  );
}
