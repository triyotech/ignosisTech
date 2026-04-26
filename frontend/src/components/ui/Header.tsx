import React from 'react';
import { motion } from 'framer-motion';
import { useAppSelector } from '../../store';

const TIER_LABELS: Record<number, string> = {
    1: 'Country View',
    2: 'Regional View',
    3: 'Street View',
};

const Header: React.FC = () => {
    const { tier, zoom } = useAppSelector((s) => s.map);
    const { state, brand, status } = useAppSelector((s) => s.filters);

    const activeFiltersCount = [state, brand, status].filter(Boolean).length;

    return (
        <header className="app-header">
            <div className="app-header__left">
                <motion.div
                    className="app-header__logo"
                    whileHover={{ scale: 1.05 }}
                >
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="10" r="3" />
                        <path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z" />
                    </svg>
                    <span className="app-header__brand">RetailMap</span>
                    <span className="app-header__tagline">US Store Locator</span>
                </motion.div>
            </div>

            <div className="app-header__center">
                <motion.div
                    key={tier}
                    className="app-header__tier-badge"
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                >
                    <span className="app-header__tier-dot" data-tier={tier} />
                    <span>Tier {tier} — {TIER_LABELS[tier]}</span>
                    <span className="app-header__zoom">zoom {zoom}</span>
                </motion.div>
            </div>

            <div className="app-header__right">
                {activeFiltersCount > 0 && (
                    <motion.div
                        className="app-header__filter-indicator"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                    >
                        {activeFiltersCount} filter{activeFiltersCount > 1 ? 's' : ''} active
                    </motion.div>
                )}
                <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="app-header__link"
                >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                </a>
            </div>
        </header>
    );
};

export default Header;
