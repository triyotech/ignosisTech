import React from 'react';
import { AdvancedMarker } from '@vis.gl/react-google-maps';
import { motion, AnimatePresence } from 'framer-motion';
import { useStateCounts } from '../../../hooks/useMapData';
import { useAppDispatch } from '../../../store';
import { setZoom, setBounds } from '../../../store/mapSlice';
import { formatCount, STATE_ABBREVIATIONS } from '../../../utils/mapUtils';
import type { StateCount } from '../../../types';

const StateMarker: React.FC<{ item: StateCount; onClick: () => void }> = ({ item, onClick }) => {
    const abbr = STATE_ABBREVIATIONS[item.state] || item.state.slice(0, 2);
    const count = formatCount(item.count);

    return (
        <AdvancedMarker
            position={{ lat: item.latitude, lng: item.longitude }}
            onClick={onClick}
        >
            <motion.div
                className="state-marker"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                whileHover={{ scale: 1.15 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
                <span className="state-marker__abbr">{abbr}</span>
                <span className="state-marker__count">{count}</span>
            </motion.div>
        </AdvancedMarker>
    );
};

const StateTierLayer: React.FC = () => {
    const { data, isLoading } = useStateCounts();

    if (isLoading || !data?.data) return null;

    const handleStateClick = (item: StateCount) => {
        // Zoom into the state when clicked
    };

    return (
        <AnimatePresence>
            {data.data.map((item) => (
                <StateMarker
                    key={item.state}
                    item={item}
                    onClick={() => handleStateClick(item)}
                />
            ))}
        </AnimatePresence>
    );
};

export default StateTierLayer;
