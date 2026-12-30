
import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

export default function TransactionList({
    refresh,
    onTransactionsChange
}) {
    const [transactions, setTransactions] = useState([]);
    const [filter, setFilter] = useState("all");
    const [loading, setLoading] = useState(false);

    const [editingId, setEditingId] = useState(null);

    const [editData, setEditData] = useState({
        title: "",
        amount: "",
        type: "income",
        category: "Salary"
    });

    // FETCH TRANSACTIONS
    const fetchTransactions = async () => {
        try {
            setLoading(true);

            const response = await axios.get(
                "https://expencedb-back-end.vercel.app/transaction/get"
            );

            if (response.data.status) {
                const data = response.data.data || [];

                setTransactions(data);

                // SEND DATA TO DASHBOARD
                if (onTransactionsChange) {
                    onTransactionsChange(data);
                }
            }
        } catch (error) {
            console.log("Fetch Error:", error.message);
            toast.error("Unable to fetch transactions");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTransactions();
    }, [refresh]);

    // EDIT BUTTON
    const handleEdit = (item) => {
        setEditingId(item._id);

        setEditData({
            title: item.title,
            amount: item.amount,
            type: item.type,
            category: item.category
        });
    };

    // HANDLE EDIT INPUTS
    const handleEditChange = (e) => {
        setEditData({
            ...editData,
            [e.target.name]: e.target.value
        });
    };

    // UPDATE TRANSACTION
    const handleUpdate = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.put(
                `https://expencedb-back-end.vercel.app/transaction/update/${editingId}`,
                {
                    ...editData,
                    amount: Number(editData.amount)
                }
            );

            if (response.data.status) {
                toast.success("Transaction Updated Successfully!");

                setEditingId(null);

                fetchTransactions();
            } else {
                toast.error(response.data.message || "Update failed");
            }
        } catch (error) {
            console.log(
                "Update Error:",
                error.response?.data || error.message
            );

            toast.error("Failed to update transaction");
        }
    };

    // DELETE TRANSACTION
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this transaction?"
        );

        if (!confirmDelete) return;

        try {
            const response = await axios.delete(
                `https://expencedb-back-end.vercel.app/transaction/delete/${id}`
            );

            if (response.data.status) {
                toast.success("Transaction Deleted Successfully!");

                fetchTransactions();
            } else {
                toast.error(response.data.message || "Delete failed");
            }
        } catch (error) {
            console.log("Delete Error:", error.message);
            toast.error("Failed to delete transaction");
        }
    };

    // FILTER TRANSACTIONS
    const filteredTransactions =
        filter === "all"
            ? transactions
            : transactions.filter(
                (item) => item.type === filter
            );

    return (
        <div className="table-container">

            {/* TABLE HEADER */}
            <div className="filter">
                <div>
                    <h2>Transactions</h2>
                    <p>
                        Total Transactions: {transactions.length}
                    </p>
                </div>

                <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                >
                    <option value="all">All Transactions</option>
                    <option value="income">Income</option>
                    <option value="expense">Expense</option>
                </select>
            </div>

            {/* EDIT FORM */}
            {editingId && (
                <form
                    className="edit-form"
                    onSubmit={handleUpdate}
                >
                    <h3>Edit Transaction</h3>

                    <div className="edit-grid">

                        <input
                            type="text"
                            name="title"
                            placeholder="Enter Title"
                            value={editData.title}
                            onChange={handleEditChange}
                            required
                        />

                        <input
                            type="number"
                            name="amount"
                            placeholder="Enter Amount"
                            value={editData.amount}
                            onChange={handleEditChange}
                            min="0.01"
                            step="0.01"
                            required
                        />

                        <select
                            name="type"
                            value={editData.type}
                            onChange={handleEditChange}
                        >
                            <option value="income">Income</option>
                            <option value="expense">Expense</option>
                        </select>

                        <select
                            name="category"
                            value={editData.category}
                            onChange={handleEditChange}
                        >
                            <option value="Salary">Salary</option>
                            <option value="Freelance">Freelance</option>
                            <option value="Business">Business</option>
                            <option value="Investment">Investment</option>
                            <option value="Rent">Rent</option>
                            <option value="Utilities">Utilities</option>
                            <option value="Food">Food</option>
                            <option value="Shopping">Shopping</option>
                            <option value="Travel">Travel</option>
                            <option value="Education">Education</option>
                            <option value="Health">Health</option>
                            <option value="Tech">Tech</option>
                            <option value="Others">Others</option>
                        </select>

                    </div>

                    <div className="edit-actions">

                        <button
                            type="submit"
                            className="save-btn"
                        >
                            Update Transaction
                        </button>

                        <button
                            type="button"
                            className="cancel-btn"
                            onClick={() => setEditingId(null)}
                        >
                            Cancel
                        </button>

                    </div>
                </form>
            )}

            {/* TRANSACTION TABLE */}
            {loading ? (
                <p>Loading transactions...</p>
            ) : (
                <div className="table-responsive">

                    <table>

                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Details</th>
                                <th>Type</th>
                                <th>Amount</th>
                                <th>Category</th>
                                <th>Date</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>

                            {filteredTransactions.length === 0 ? (
                                <tr>
                                    <td colSpan="7">
                                        No transactions found
                                    </td>
                                </tr>
                            ) : (
                                filteredTransactions.map(
                                    (item, index) => (
                                        <tr key={item._id}>

                                            <td>{index + 1}</td>

                                            <td>{item.title}</td>

                                            <td>
                                                <span
                                                    className={
                                                        item.type === "income"
                                                            ? "income-badge"
                                                            : "expense-badge"
                                                    }
                                                >
                                                    {item.type}
                                                </span>
                                            </td>

                                            <td
                                                className={
                                                    item.type === "income"
                                                        ? "income-amount"
                                                        : "expense-amount"
                                                }
                                            >
                                                {item.type === "income"
                                                    ? "+"
                                                    : "-"}
                                                ₹{Number(item.amount).toFixed(2)}
                                            </td>

                                            <td>{item.category}</td>

                                            <td>
                                                {new Date(
                                                    item.date
                                                ).toLocaleDateString()}
                                            </td>

                                            <td>
                                                <div className="action-btns">

                                                    <button
                                                        type="button"
                                                        className="edit-btn"
                                                        onClick={() =>
                                                            handleEdit(item)
                                                        }
                                                    >
                                                        Edit
                                                    </button>

                                                    <button
                                                        type="button"
                                                        className="delete-btn"
                                                        onClick={() =>
                                                            handleDelete(item._id)
                                                        }
                                                    >
                                                        Delete
                                                    </button>

                                                </div>
                                            </td>

                                        </tr>
                                    )
                                )
                            )}

                        </tbody>

                    </table>

                </div>
            )}

        </div>
    );
}
