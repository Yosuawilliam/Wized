import React from 'react';

const CATEGORIES = [
  'ALL',
  'COMMERCIAL',
  'CONTENT',
  'EVENT',
  'CORPORATE',
  'FILM',
  'DOCUMENTARY',
  'KOL',
];

interface CategoryFilterProps {
  activeCategory: string;
  onSelectCategory: (category: string) => void;
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({ activeCategory, onSelectCategory }) => {
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '0.5rem',
        alignItems: 'center',
      }}
    >
      {CATEGORIES.map((cat) => {
        const isActive = activeCategory === cat;
        return (
          <button
            key={cat}
            onClick={() => onSelectCategory(cat)}
            style={{
              background: isActive ? '#ffffff' : 'rgba(255, 255, 255, 0.04)',
              color: isActive ? '#09090b' : '#9ca3af',
              border: isActive ? '1px solid #ffffff' : '1px solid rgba(255, 255, 255, 0.1)',
              fontSize: '0.7rem',
              fontWeight: 700,
              letterSpacing: '0.12em',
              padding: '0.5rem 1rem',
              borderRadius: '2px',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              textTransform: 'uppercase',
            }}
            onMouseEnter={(e) => {
              if (!isActive) {
                e.currentTarget.style.color = '#ffffff';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)';
              }
            }}
            onMouseLeave={(e) => {
              if (!isActive) {
                e.currentTarget.style.color = '#9ca3af';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
              }
            }}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
};
