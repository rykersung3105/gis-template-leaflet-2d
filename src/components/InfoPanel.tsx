import { useState } from 'react';
import type { LegendItem } from '../config';

export type DataStatus = 'idle' | 'loading' | 'loaded' | 'error';

interface InfoPanelProps {
  title: string;
  description: string;
  legendItems: LegendItem[];
  dataStatus: DataStatus;
  errorMessage: string | null;
}

export function InfoPanel({
  title,
  description,
  legendItems,
  dataStatus,
  errorMessage,
}: InfoPanelProps) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <aside className="info-panel" aria-label="Map information and legend">
      <div className="info-panel__header">
        <h1 className="info-panel__title">{title}</h1>
        <button
          type="button"
          className="info-panel__toggle"
          aria-expanded={isOpen}
          aria-controls="info-panel-body"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          {isOpen ? 'Hide' : 'Info'}
        </button>
      </div>

      {isOpen && (
        <div id="info-panel-body" className="info-panel__body">
          {description && <p className="info-panel__description">{description}</p>}

          {dataStatus === 'loading' && (
            <p className="info-panel__status" role="status">
              Loading layer&hellip;
            </p>
          )}

          {dataStatus === 'error' && errorMessage && (
            <p className="info-panel__status info-panel__status--error" role="alert">
              {errorMessage}
            </p>
          )}

          <div className="info-panel__section">
            <h2 className="info-panel__heading">Legend</h2>
            {legendItems.length > 0 ? (
              <ul className="info-panel__legend">
                {legendItems.map((item) => (
                  <li key={item.label} className="info-panel__legend-item">
                    <span
                      className="info-panel__swatch"
                      style={{ backgroundColor: item.color }}
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="info-panel__empty">
                Add legend entries in <code>src/config.ts</code>.
              </p>
            )}
          </div>
        </div>
      )}
    </aside>
  );
}
