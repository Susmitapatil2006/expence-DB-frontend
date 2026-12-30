
import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

function TransactionForm({ onTransactionAdded }) {
    const [formData, setFormData] = useState({
        title: "",
        amount: "",
        type: "income",
        category: "Salary",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post(
                "https://expencedb-back-end.vercel.app/transaction/create",
                {
                    ...formData,
                    amount: Number(formData.amount),
                }
            );

            if (response.data.status) {
                toast.success("Transaction Added Successfully!");

                setFormData({
                    title: "",
                    amount: "",
                    type: "income",
                    category: "Salary",
                });

                onTransactionAdded();
            } else {
                toast.error(
                    response.data.message || "Unable to add transaction"
                );
            }
        } catch (error) {
            console.log(
                "POST Error:",
                error.response?.data || error.message
            );

            toast.error("Failed to add transaction");
        }
    };

    return (
        <form className="trans-form" onSubmit={handleSubmit}>
            <h2>Add Your Transaction</h2>

            <div className="grid-container">
                <input
                    type="text"
                    name="title"
                    placeholder="Enter Title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                />

                <input
                    type="number"
                    name="amount"
                    placeholder="Enter Amount"
                    value={formData.amount}
                    onChange={handleChange}
                    min="0.01"
                    step="0.01"
                    required
                />

                <select
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                >
                    <option value="income">Income</option>
                    <option value="expense">Expense</option>
                </select>

                <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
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

                <button type="submit">
                    Add Transaction
                </button>
            </div>
        </form>
    );
}

export default TransactionForm;
