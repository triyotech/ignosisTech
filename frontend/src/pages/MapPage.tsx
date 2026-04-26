import React from 'react';
import MapContainer from '../components/map/MapContainer';
import FilterSidebar from '../components/sidebar/FilterSidebar';
import Header from '../components/ui/Header';
import StatsBar from '../components/ui/StatsBar';
import LoadingOverlay from '../components/ui/LoadingOverlay';
import { MapProvider } from '../contexts/MapContext';

const MapPage: React.FC = () => {
    return (
        <MapProvider>
            <div className="app-layout">
                {/* Top Loading Bar */}
                <LoadingOverlay />

                {/* Header */}
                <Header />

                {/* Main Content */}
                <main className="app-main">
                    {/* Filter Sidebar */}
                    <FilterSidebar />

                    {/* Map */}
                    <div className="map-wrapper">
                        <MapContainer />
                    </div>

                    {/* Stats Bar */}
                    <StatsBar />
                </main>
            </div>
        </MapProvider>
    );
};

export default MapPage;
