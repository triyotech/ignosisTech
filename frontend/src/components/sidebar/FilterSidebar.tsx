import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppDispatch, useAppSelector } from '../../store';
import {
    toggleSidebar,
    setSidebarOpen,
    setStateFilter,
    setBrandFilter,
    setStatusFilter,
    clearFilters,
} from '../../store/filtersSlice';
import { useFilterOptions } from '../../hooks/useMapData';

const FilterSidebar: React.FC = () => {
    const dispatch = useAppDispatch();
    const { isSidebarOpen, state, brand, status } = useAppSelector((s) => s.filters);
    const { data: filterOptions } = useFilterOptions();

    const hasActiveFilters = state || brand || status;

    return (
        <>
            {/* Toggle Button */}
            <button
                className="sidebar-toggle"
                onClick={() => dispatch(toggleSidebar())}
                aria-label="Toggle Filters"
            >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
                <span>Filters</span>
                {hasActiveFilters && <span className="sidebar-toggle__badge" />}
            </button>

            {/* Backdrop */}
            <AnimatePresence>
                {isSidebarOpen && (
                    <motion.div
                        className="sidebar-backdrop"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => dispatch(setSidebarOpen(false))}
                    />
                )}
            </AnimatePresence>

            {/* Sidebar Panel */}
            <AnimatePresence>
                {isSidebarOpen && (
                    <motion.aside
                        className="filter-sidebar"
                        initial={{ x: -340, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: -340, opacity: 0 }}
                        transition={{ type: 'spring', stiffness: 280, damping: 30 }}
                    >
                        {/* Header */}
                        <div className="filter-sidebar__header">
                            <h2 className="filter-sidebar__title">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
                                </svg>
                                Filters
                            </h2>
                            <button
                                className="filter-sidebar__close"
                                onClick={() => dispatch(setSidebarOpen(false))}
                            >
                                ✕
                            </button>
                        </div>

                        {/* Filter Groups */}
                        <div className="filter-sidebar__body">
                            {/* State */}
                            <div className="filter-group">
                                <label className="filter-group__label">State</label>
                                <div className="filter-group__select-wrap">
                                    <select
                                        className="filter-group__select"
                                        value={state}
                                        onChange={(e) => dispatch(setStateFilter(e.target.value))}
                                    >
                                        <option value="">All States</option>
                                        {(filterOptions?.states || []).map((s) => (
                                            <option key={s} value={s}>{s}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            {/* Brand */}
                            <div className="filter-group">
                                <label className="filter-group__label">Brand</label>
                                <div className="filter-group__brand-grid">
                                    {(filterOptions?.brands || []).map((b) => (
                                        <button
                                            key={b}
                                            className={`filter-group__brand-btn ${brand === b ? 'active' : ''}`}
                                            onClick={() => dispatch(setBrandFilter(brand === b ? '' : b))}
                                        >
                                            {b}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Status */}
                            <div className="filter-group">
                                <label className="filter-group__label">Status</label>
                                <div className="filter-group__status-options">
                                    {['', 'Active', 'Closed', 'Planned'].map((s) => (
                                        <button
                                            key={s || 'all'}
                                            className={`filter-group__status-btn ${status === s ? 'active' : ''}`}
                                            onClick={() => dispatch(setStatusFilter(s))}
                                        >
                                            {s || 'All'}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Footer */}
                        {hasActiveFilters && (
                            <motion.div
                                className="filter-sidebar__footer"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                            >
                                <button
                                    className="filter-sidebar__clear-btn"
                                    onClick={() => dispatch(clearFilters())}
                                >
                                    Clear All Filters
                                </button>
                            </motion.div>
                        )}
                    </motion.aside>
                )}
            </AnimatePresence>
        </>
    );
};

export default FilterSidebar;
