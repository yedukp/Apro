import { useState } from "react";
import { Chevron, Clover, Star } from "./Icons";
import TriangleMeter from "./TriangleMeter";

const TOTAL = "$ 254,783.37";

const accounts = [
  { id: 1, name: "Checking · 4421", balance: "$ 34,764.42", color: "#22343b" },
  { id: 2, name: "Checking · 8830", balance: "$ 12,480.10", color: "#22343b" },
];

function AccountRow({ account, isSelected, onSelect }) {
  return (
    <button
      className={`account-row ${isSelected ? "selected" : ""}`}
      onClick={() => onSelect(account.id)}
      aria-pressed={isSelected}
    >
      <div>
        <small>{account.name}</small>
        <strong>{account.balance}</strong>
      </div>
      <Clover size={20} color={account.color} />
    </button>
  );
}

export function CheckingVisual() {
  const [open, setOpen] = useState(true);
  const [selectedId, setSelectedId] = useState(null);

  const selected = accounts.find((a) => a.id === selectedId);

  function handleSelect(id) {
    setOpen(false);
    setSelectedId((current) => (current === id ? null : id));
  }

  return (
    <div className="checking">
      <div className="pill-tall"><Clover size={44} color="#fff" /></div>
      <div className="pill-round"><Star size={48} color="#22343b" /></div>

      <div className="accounts-panel">
        <button
          className="accounts-head"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
        >
          <div>
            <small>{selected ? selected.name : "All Accounts"}</small>
            <strong>{selected ? selected.balance : TOTAL}</strong>
          </div>
          <span className={`chevron ${open ? "" : "flipped"}`}>
            <Chevron color="#fff" />
          </span>
        </button>

        {open &&
          accounts.map((a) => (
            <AccountRow
              key={a.id}
              account={a}
              isSelected={a.id === selectedId}
              onSelect={handleSelect}
            />
          ))}
      </div>
    </div>
  );
}

export function CreditVisual() {
  return (
    <>
      <div className="credit-tile">
        <div className="oval oval-dark"><Star size={34} color="#fff" /></div>
        <div className="oval oval-light"><Clover size={40} color="#2b2118" /></div>
      </div>
      <div className="balance-panel">
        <small>Card Balance</small>
        <TriangleMeter total={8} filled={6} />
        <div className="spent-row">
          <div><strong>$ 7,880</strong><small>Spent</small></div>
          <div><strong>$ 3,430</strong><small>Remaining</small></div>
        </div>
      </div>
    </>
  );
}

export function TreasuryVisual() {
  return (
    <>
      <div className="treasury-tile"><Clover size={48} color="#e4efe0" /></div>
      <div className="treasury-balance">
        <small>Card Balance</small>
        <strong>$ 254,783.37</strong>
      </div>
    </>
  );
}