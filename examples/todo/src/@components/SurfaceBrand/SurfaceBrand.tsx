type SurfaceBrandProps = {
  compact?: boolean;
};

export function SurfaceBrand({ compact = false }: SurfaceBrandProps) {
  return (
    <span className={compact ? "surface-brand compact" : "surface-brand"}>
      <span className="brand-mark" aria-hidden="true">
        ✓
      </span>
      <span>daymark</span>
    </span>
  );
}
