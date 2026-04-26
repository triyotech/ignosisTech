import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppSelector } from '../../store';
import { useIsFetching } from '@tanstack/react-query';

const LoadingOverlay: React.FC = () => {
    const isFetching = useIsFetching();

    return (
        <AnimatePresence>
            {isFetching > 0 && (
                <motion.div
                    className="loading-overlay"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                >
                    <div className="loading-overlay__bar" />
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default LoadingOverlay;
