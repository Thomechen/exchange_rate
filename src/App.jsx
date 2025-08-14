import { useState, useEffect } from 'react';
import './App.css';

function App() {
  // 状态管理
  const [baseCurrency, setBaseCurrency] = useState('USD');
  const [targetCurrency, setTargetCurrency] = useState('HKD');
  const [amount, setAmount] = useState(1);
  const [exchangeRate, setExchangeRate] = useState(0);
  const [convertedAmount, setConvertedAmount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // 货币列表
  const currencies = [
    'USD', 'HKD', 'EUR', 'GBP', 'JPY', 'CNY', 'AUD', 'CAD', 'CHF', 'SGD', 'TWD'
  ];

  // 汇率数据获取函数
  const fetchExchangeRate = async () => {
    setLoading(true);
    setError('');

    try {
      // 模拟API调用，实际项目中替换为真实API
      const response = await fetch(`https://api.exchangerate-api.com/v4/latest/${baseCurrency}`);
      const data = await response.json();

      if (data.rates && data.rates[targetCurrency]) {
        setExchangeRate(data.rates[targetCurrency]);
        const result = amount * data.rates[targetCurrency];
        setConvertedAmount(result);
      } else {
        setError('无法获取汇率数据');
      }
    } catch (err) {
      setError('网络错误，请稍后再试');
      console.error('获取汇率失败:', err);
    } finally {
      setLoading(false);
    }
  };

  // 组件加载时获取一次汇率
  useEffect(() => {
    fetchExchangeRate();
  }, [baseCurrency, targetCurrency]);

  // 转换按钮点击事件
  const handleConvert = () => {
    fetchExchangeRate();
  };

  // 交换货币按钮点击事件
  const handleSwapCurrencies = () => {
    setBaseCurrency(targetCurrency);
    setTargetCurrency(baseCurrency);
  };

  return (
    <div className="app-container">
      <header>
        <h1>汇率查询工具</h1>
      </header>

      <main className="exchange-card">
        <div className="input-group">
          <div className="amount-input">
            <label htmlFor="amount">金额:</label>
            <input
              type="number"
              id="amount"
              value={amount}
              onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
              min="0"
              step="0.01"
            />
          </div>

          <div className="currency-selector">
            <label htmlFor="baseCurrency">基础货币:</label>
            <select
              id="baseCurrency"
              value={baseCurrency}
              onChange={(e) => setBaseCurrency(e.target.value)}
            >
              {currencies.map((currency) => (
                <option key={currency} value={currency}>{currency}</option>
              ))}
            </select>
          </div>

          <button
            className="swap-button"
            onClick={handleSwapCurrencies}
            aria-label="交换货币"
          >
            ⇄
          </button>

          <div className="currency-selector">
            <label htmlFor="targetCurrency">目标货币:</label>
            <select
              id="targetCurrency"
              value={targetCurrency}
              onChange={(e) => setTargetCurrency(e.target.value)}
            >
              {currencies.map((currency) => (
                <option key={currency} value={currency}>{currency}</option>
              ))}
            </select>
          </div>
        </div>

        <button
          className="convert-button"
          onClick={handleConvert}
          disabled={loading}
        >
          {loading ? '转换中...' : '转换'}
        </button>

        <div className="result-area">
          {error && <div className="error-message">{error}</div>}
          {!error && (
            <>
              <div className="exchange-info">
                <p>1 {baseCurrency} = {exchangeRate.toFixed(4)} {targetCurrency}</p>
                <p className="update-time">
                  更新时间: {new Date().toLocaleString()}
                </p>
              </div>
              <div className="conversion-result">
                {amount} {baseCurrency} = {convertedAmount.toFixed(2)} {targetCurrency}
              </div>
            </>
          )}
        </div>
      </main>

      <footer>
        <p>数据来源: <a href="https://hk.investing.com/currencies/single-currency-crosses" target="_blank" rel="noopener noreferrer">Investing.com</a></p>
      </footer>
    </div>
  )
}

export default App
