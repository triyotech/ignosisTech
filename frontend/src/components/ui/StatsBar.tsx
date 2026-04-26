import React from 'react';
import { motion } from 'framer-motion';
import { useAppSelector } from '../../store';
import { useStateCounts, useClusters, useStores } from '../../hooks/useMapData';
import { formatCount } from '../../utils/mapUtils';

const TIER_INFO = [
    { tier: 1, label: 'Country', icon: '🗺️', desc: 'State-level counts' },
    { tier: 2, label: 'Regional', icon: '🔵', desc: 'Clustered markers' },
    { tier: 3, label: 'Street', icon: '📍', desc: 'Individual stores' },
];

const StatsBar: React.FC = () => {
    const { tier, zoom } = useAppSelector((s) => s.map);
    const stateData = useStateCounts();
    const clusterData = useClusters();
    const storeData = useStores();

    let displayedCount = 0;
    let totalCount = 0;

    if (tier === 1 && stateData.data) {
        displayedCount = stateData.data.data.length;
        totalCount = stateData.data.total;
    } else if (tier === 2 && clusterData.data) {
        displayedCount = clusterData.data.data.length;
        totalCount = clusterData.data.total;
    } else if (tier === 3 && storeData.data) {
        displayedCount = storeData.data.data.length;
        totalCount = storeData.data.total;
    }

    return (
        <div className="stats-bar">
            {/* Tier Indicators */}
            <div className="stats-bar__tiers">
                {TIER_INFO.map(({ tier: t, label, icon }) => (
                    <div
                        key={t}
                        className={`stats-bar__tier ${tier === t ? 'stats-bar__tier--active' : ''}`}
                    >
                        <span>{icon}</span>
                        <span>{label}</span>
                    </div>
                ))}
            </div>

            {/* Live Stats */}
            <div className="stats-bar__divider" />
            <motion.div
                key={`${tier}-${displayedCount}`}
                className="stats-bar__count"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <span className="stats-bar__count-value">{formatCount(displayedCount)}</span>
                <span className="stats-bar__count-label">
                    {tier === 1 ? 'states' : tier === 2 ? 'clusters' : 'stores'} shown
                </span>
                {totalCount > 0 && (
                    <span className="stats-bar__total">of {formatCount(totalCount)}</span>
                )}
            </motion.div>
        </div>
    );
};

export default StatsBar;
