interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
}

export default function Button({
  loading,
  children,
  ...props
}: Props) {
  return (
    <button
      {...props}
      disabled={loading || props.disabled}
      className="
      w-full
      rounded-lg
      bg-blue-700
      hover:bg-blue-800
      text-white
      h-12
      transition
      disabled:opacity-60
      "
    >
      {loading ? "Alterando..." : children}
    </button>
  );
}