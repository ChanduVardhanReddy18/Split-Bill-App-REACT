import React, { useState } from "react";
import Navbar from "./Navbar";

export default function SplitBillApp() {
  const [friends, setFriends] = useState([
    { id: 1, name: "Gulshan", balance: 0 },
    { id: 2, name: "Bhanu", balance: 0 },
    { id: 3, name: "Sangeetha", balance: 0 },
  ]);

  const [selectedFriend, setSelectedFriend] = useState(null);
  const [total, setTotal] = useState("");
  const [yourExpense, setYourExpense] = useState("");
  const [friendExpense, setFriendExpense] = useState("");
  const [paidBy, setPaidBy] = useState("you");
  

  // Add new friend
  const handleAddFriend = () => {
    const name = prompt("Enter friend's name:");
    if (name) {
      const newFriend = {
        id: friends.length + 1,
        name,
        balance: 0,
      };
      setFriends([...friends, newFriend]);
    }
  };

  // Split Bill Logic
  const handleSplit = () => {
    const t = Number(total);
    const y = Number(yourExpense);
    const f = Number(friendExpense);

    if (!t || !y || !f) {
      alert("Please enter all values!");
      return;
    }

    const newFriends = friends.map((fr) => {
      if (fr.id === selectedFriend.id) {
        let balanceChange = 0;
        if (paidBy === "you") balanceChange = f - y;
        else balanceChange = y - f;
        return { ...fr, balance: fr.balance + balanceChange };
      }
      return fr;
    });

    setFriends(newFriends);
    setSelectedFriend(null);
    setTotal("");
    setYourExpense("");
    setFriendExpense("");
  };

  // Clear balance
  const handleClear = (id) => {
    const updatedFriends = friends.map((fr) =>
      fr.id === id ? { ...fr, balance: 0 } : fr
    );
    setFriends(updatedFriends);
  };

  // Balance Message
  const getBalanceMsg = (bal) => {
    if (bal > 0) return `You owe ₹${bal}`;
    if (bal < 0) return `Owes you ₹${Math.abs(bal)}`;
    return `You are settled 😄`;
  };

  // Auto-calculate friend's expense
  const handleYourExpenseChange = (e) => {
    const yourVal = Number(e.target.value);
    setYourExpense(yourVal);
    if (total) {
      const remaining = total - yourVal;
      setFriendExpense(remaining >= 0 ? remaining : 0);
    }
  };

  const handleTotalChange = (e) => {
    const totalVal = Number(e.target.value);
    setTotal(totalVal);
    if (yourExpense) {
      const remaining = totalVal - yourExpense;
      setFriendExpense(remaining >= 0 ? remaining : 0);
    }
  };

  return (
    <>
    
       <Navbar/>

      {/* Main Content */}
      <div className="container mt-4">
        <div className="row">
          {/* LEFT SIDE */}
          <div className="col-6">
            <div className="card">
              <div className="card-body">
                <h4>Friends</h4>
                {friends.map((f) => (
                  <div
                    key={f.id}
                    className="d-flex justify-content-between align-items-center border-bottom py-2"
                  >
                    <div>
                      <strong>{f.name}</strong> <br />
                      <small>{getBalanceMsg(f.balance)}</small>
                    </div>
                    <div>
                      <button
                        className="btn btn-sm btn-primary me-2"
                        onClick={() => setSelectedFriend(f)}
                      >
                        Split
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleClear(f.id)}
                      >
                        Clear
                      </button>
                    </div>
                  </div>
                ))}
                <button
                  className="btn btn-success mt-3"
                  onClick={handleAddFriend}
                >
                  ➕ Add Friend
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="col-6">
            {selectedFriend ? (
              <div className="card">
                <div className="card-body">
                  <h4>Splitting Bill with {selectedFriend.name}</h4>

                  <div className="mb-2">
                    <label>Total Expense</label>
                    <input
                      type="number"
                      className="form-control"
                      value={total}
                      onChange={handleTotalChange}
                    />
                  </div>

                  <div className="mb-2">
                    <label>Your Expense</label>
                    <input
                      type="number"
                      className="form-control"
                      value={yourExpense}
                      onChange={handleYourExpenseChange}
                    />
                  </div>

                  <div className="mb-2">
                    <label>{selectedFriend.name}'s Expense</label>
                    <input
                      type="number"
                      className="form-control"
                      value={friendExpense}
                      readOnly // 👈 automatically calculated
                    />
                  </div>

                  <div className="mb-2">
                    <label>Who Paid Bill?</label> <br />
                    <div className="form-check form-check-inline">
                      <input
                        type="radio"
                        className="form-check-input"
                        checked={paidBy === "you"}
                        onChange={() => setPaidBy("you")}
                      />
                      <label className="form-check-label">You</label>
                    </div>
                    <div className="form-check form-check-inline">
                      <input
                        type="radio"
                        className="form-check-input"
                        checked={paidBy === "friend"}
                        onChange={() => setPaidBy("friend")}
                      />
                      <label className="form-check-label">
                        {selectedFriend.name}
                      </label>
                    </div>
                  </div>

                  <button className="btn btn-primary mt-3" onClick={handleSplit}>
                    Split Bill
                  </button>

                  <button
                    className="btn btn-secondary mt-3 ms-3"
                    onClick={() => setSelectedFriend(null)}
                  >
                    Back
                  </button>
                </div>
              </div>
            ) : (
              <div className="alert alert-info">
                Select a friend to split a bill.
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
