import { ArrowUpRight } from "lucide-react";

function PageHeader({
  eyebrow,
  title,
  description,
  actionLabel,
  onAction,
  actionIcon: ActionIcon = ArrowUpRight
}) {
  return (
    <div className="page-header">
      <div className="page-header-content">
        {eyebrow && (
          <span className="section-label">{eyebrow}</span>
        )}

        <h1>{title}</h1>

        {description && <p>{description}</p>}
      </div>

      {actionLabel && (
        <button
          className="primary-btn page-header-action"
          onClick={onAction}
          type="button"
        >
          {ActionIcon && <ActionIcon size={17} />}
          {actionLabel}
        </button>
      )}
    </div>
  );
}

export default PageHeader;