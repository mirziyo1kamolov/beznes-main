export default function NotFound() {
  return (
    <div className="min-h-dvh grid place-items-center px-6">
      <div className="max-w-md text-center space-y-3">
        <p className="text-xs uppercase tracking-widest text-muted-foreground">404</p>
        <h1 className="text-2xl font-semibold">Not found</h1>
        <p className="text-sm text-muted-foreground">
          This page doesn’t exist in the selected locale.
        </p>
        <a href="/uz" className="text-primary underline underline-offset-4">
          Go home
        </a>
      </div>
    </div>
  );
}