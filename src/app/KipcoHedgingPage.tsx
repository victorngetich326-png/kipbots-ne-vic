import React from 'react';

const KipcoHedgingPage = () => (
    <main style={{ width: '100%', height: '100vh', minHeight: '600px', overflow: 'hidden' }}>
        <iframe
            title='Kipco Hedging'
            src='./kipco.html'
            style={{ display: 'block', width: '100%', height: '100%', border: 0 }}
            allow='clipboard-read; clipboard-write'
        />
    </main>
);

export default KipcoHedgingPage;
