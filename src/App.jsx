
import React, { useState } from 'react';
import { Toaster } from 'react-hot-toast';

import TransactionForm from './TransactionForm';
import TransactionList from './TransactionList';
import './App.css';

function App() {
    const [refresh, setRefresh] = useState(0);

    const [transactions, setTransactions] = useState([]);

    const handleTransactionAdded = () => {
        setRefresh((prev) => prev + 1);
    };

    // Calculate Dashboard Amounts
    const totalIncome = transactions
        .filter((item) => item.type === 'income')
        .reduce((sum, item) => sum + Number(item.amount || 0), 0);

    const totalExpense = transactions
        .filter((item) => item.type === 'expense')
        .reduce((sum, item) => sum + Number(item.amount || 0), 0);

    const netBalance = totalIncome - totalExpense;

    const formatAmount = (amount) =>
        `₹ ${amount.toFixed(2)}`;

    return (
        <>
            <div className="app-container">

                <h1 className="main-heading">
                    Financial Tracker
                </h1>

                {/* DASHBOARD */}
                <div className="dashboard-container">

                    <h2>Dashboard</h2>

                    <div className="dashboard-cards">

                        <div className="dashboard-card expense-card">
                            <p>Total Expense</p>
                            <h3>{formatAmount(totalExpense)}</h3>
                        </div>

                        <div className="dashboard-card income-card">
                            <p>Total Income</p>
                            <h3>{formatAmount(totalIncome)}</h3>
                        </div>

                        <div className="dashboard-card balance-card">
                            <p>Net Balance</p>
                            <h3>{formatAmount(netBalance)}</h3>
                        </div>

                    </div>
                </div>

                {/* ADD TRANSACTION */}
                <div className="form-section">
                    <TransactionForm
                        onTransactionAdded={handleTransactionAdded}
                    />
                </div>

                {/* TRANSACTION LIST */}
                <TransactionList
                    refresh={refresh}
                    onTransactionsChange={setTransactions}
                />

            </div>

            <Toaster
                position="top-right"
                toastOptions={{
                    duration: 5000,
                    removeDelay: 1000,
                    style: {
                        background: '#363636',
                        color: '#fff',
                    },
                    success: {
                        duration: 3000,
                        iconTheme: {
                            primary: 'green',
                            secondary: 'black',
                        },
                    },
                }}
            />
        </>
    );
}

export default App;
