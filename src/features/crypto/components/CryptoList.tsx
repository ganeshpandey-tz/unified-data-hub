import React, { useState, useMemo } from 'react';
import { useCrypto } from '../hooks/useCrypto';
import { useDebounce } from '../../../hooks/useDebounce';
import Loader from '../../../components/common/Loader';
import ErrorMessage from '../../../components/common/ErrorMessage';
import './CryptoList.css';

type SortField = 'market_cap_rank' | 'current_price' | 'market_cap' | 'price_change_percentage_24h';
type SortDirection = 'asc' | 'desc';

const CryptoList: React.FC = () => {
  const { data: cryptos, isLoading, error, refetch, dataUpdatedAt } = useCrypto(100);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState<SortField>('market_cap_rank');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  
  const debouncedSearch = useDebounce(searchTerm, 300);

  const filteredAndSortedCryptos = useMemo(() => {
    if (!cryptos) return [];

    let filtered = cryptos;

    // Apply search filter
    if (debouncedSearch) {
      const term = debouncedSearch.toLowerCase();
      filtered = cryptos.filter(
        (crypto) =>
          crypto.name.toLowerCase().includes(term) ||
          crypto.symbol.toLowerCase().includes(term)
      );
    }

    // Apply sorting
    const sorted = [...filtered].sort((a, b) => {
      let aValue = a[sortField];
      let bValue = b[sortField];

      // Handle null values - treat null as lowest value
      if (aValue === null && bValue === null) return 0;
      if (aValue === null) return sortDirection === 'asc' ? 1 : -1;
      if (bValue === null) return sortDirection === 'asc' ? -1 : 1;

      if (sortDirection === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    return sorted;
  }, [cryptos, debouncedSearch, sortField, sortDirection]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const lastUpdated = new Date(dataUpdatedAt).toLocaleTimeString();

  if (isLoading) return <Loader fullScreen />;
  if (error) return <ErrorMessage message="Failed to load cryptocurrency data" retry={() => refetch()} />;

  return (
    <div className="crypto-module">
      <div className="module-header">
        <div>
          <h1 className="module-title">₿ Cryptocurrency Markets</h1>
          <p className="module-subtitle">Real-time crypto prices and market data</p>
        </div>
        <div className="header-actions">
          <span className="last-updated">Last updated: {lastUpdated}</span>
          <button className="refresh-button" onClick={() => refetch()}>
            🔄 Refresh
          </button>
        </div>
      </div>

      <div className="controls-section">
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search by name or symbol..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          {searchTerm && (
            <button className="clear-button" onClick={() => setSearchTerm('')}>
              ✕
            </button>
          )}
        </div>

        <div className="sort-controls">
          <span className="sort-label">Sort by:</span>
          <select
            value={sortField}
            onChange={(e) => setSortField(e.target.value as SortField)}
            className="sort-select"
          >
            <option value="market_cap_rank">Rank</option>
            <option value="current_price">Price</option>
            <option value="market_cap">Market Cap</option>
            <option value="price_change_percentage_24h">24h Change</option>
          </select>
          <button
            className="sort-direction-button"
            onClick={() => setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')}
          >
            {sortDirection === 'asc' ? '↑' : '↓'}
          </button>
        </div>
      </div>

      {filteredAndSortedCryptos.length === 0 ? (
        <div className="no-results">
          <span className="no-results-icon">🔍</span>
          <p>No cryptocurrencies found matching "{searchTerm}"</p>
        </div>
      ) : (
        <div className="crypto-grid">
          {filteredAndSortedCryptos.map((crypto) => (
            <div key={crypto.id} className="crypto-card">
              <div className="crypto-header">
                <img src={crypto.image} alt={crypto.name} className="crypto-logo" />
                <div className="crypto-basic-info">
                  <h3 className="crypto-name">{crypto.name}</h3>
                  <span className="crypto-symbol">{crypto.symbol.toUpperCase()}</span>
                  <span className="crypto-rank">#{crypto.market_cap_rank}</span>
                </div>
              </div>

              <div className="crypto-details">
                <div className="detail-row">
                  <span className="detail-label">Price:</span>
                  <span className="detail-value price">
                    ${crypto.current_price?.toLocaleString('en-US', {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: (crypto.current_price && crypto.current_price < 1) ? 6 : 2,
                    }) || 'N/A'}
                  </span>
                </div>

                <div className="detail-row">
                  <span className="detail-label">24h Change:</span>
                  <span
                    className={`detail-value change ${
                      (crypto.price_change_percentage_24h ?? 0) >= 0 ? 'positive' : 'negative'
                    }`}
                  >
                    {(crypto.price_change_percentage_24h ?? 0) >= 0 ? '📈' : '📉'}
                    {crypto.price_change_percentage_24h?.toFixed(2) ?? '0.00'}%
                  </span>
                </div>

                <div className="detail-row">
                  <span className="detail-label">Market Cap:</span>
                  <span className="detail-value">
                    ${crypto.market_cap ? (crypto.market_cap / 1e9).toFixed(2) : '0.00'}B
                  </span>
                </div>

                <div className="detail-row">
                  <span className="detail-label">24h Volume:</span>
                  <span className="detail-value">
                    ${crypto.total_volume ? (crypto.total_volume / 1e9).toFixed(2) : '0.00'}B
                  </span>
                </div>

                <div className="detail-row">
                  <span className="detail-label">24h Range:</span>
                  <span className="detail-value range">
                    ${crypto.low_24h?.toFixed(2) ?? 'N/A'} - ${crypto.high_24h?.toFixed(2) ?? 'N/A'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CryptoList;
