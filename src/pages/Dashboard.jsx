import React from "react";

const Dashboard = () => {
  return (
    <div className="dashboard">
      <h1 className="page-title">Welcome, Admin</h1>

      {/* Quick Stats Cards */}
      <div className="card-grid">
        <div className="card">
          <h3>RBT Balance</h3>
          <p>12,345 RBT</p>
        </div>
        <div className="card">
          <h3>RAAS Price</h3>
          <p>$1,234.56</p>
        </div>
        <div className="card">
          <h3>Pending Payments</h3>
          <p>5 payments</p>
        </div>
        <div className="card">
          <h3>Arbitrage Signals</h3>
          <p>3 new signals</p>
        </div>
      </div>

      {/* Analytics Section */}
      <div className="analytics-section">
        <div className="card full-width">
          <h3>Market Analytics</h3>
          <div className="chart-placeholder">Chart will be here</div>
        </div>
        <div className="card full-width">
          <h3>Recent Transactions</h3>
          <div className="table-placeholder">Transactions table will be here</div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
