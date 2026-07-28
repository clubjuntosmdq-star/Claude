// components/common/Spinner.tsx

export function Spinner() {
  return (
    <div className="flex items-center justify-center">
      <div className="w-8 h-8 border-4 border-dark-border border-t-primary rounded-full animate-spin" />
    </div>
  );
}
