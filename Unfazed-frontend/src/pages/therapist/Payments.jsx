import { useMemo, useState } from "react";

import {
  Wallet,
  TrendingUp,
  Clock,
  CircleDollarSign,
  Search,
  Download,
  Eye,
  X,
  CalendarDays,
  CreditCard,
  ArrowUpRight,
  ArrowDownRight,
  Receipt,
  CheckCircle2,
  AlertCircle,
  FileText,
  Crown,
  ShieldCheck,
  ChevronDown
} from "lucide-react";

import PageHeader from "../../components/dashboard/PageHeader";
import StatCard from "../../components/dashboard/StatCard";

/*
  FICTIONAL DEMONSTRATION DATA

  This page currently uses local state.

  No real payment is processed.
  No actual invoice is issued.
  No payment gateway is connected.

  Replace this data with paymentService API responses
  after the backend and payment gateway are implemented.
*/

const initialTransactions = [
  {
    id: "PAY-2026-001",
    client: "Ananya Sharma",
    email: "ananya@example.com",
    service: "Individual Therapy",
    date: "2026-11-23",
    amount: 2500,
    method: "UPI",
    status: "Paid"
  },
  {
    id: "PAY-2026-002",
    client: "Rahul Mehta",
    email: "rahul@example.com",
    service: "Follow-up Session",
    date: "2026-11-22",
    amount: 1800,
    method: "Card",
    status: "Pending"
  },
  {
    id: "PAY-2026-003",
    client: "Priya Nair",
    email: "priya@example.com",
    service: "Initial Consultation",
    date: "2026-11-21",
    amount: 3000,
    method: "UPI",
    status: "Paid"
  },
  {
    id: "PAY-2026-004",
    client: "Arjun Kumar",
    email: "arjun@example.com",
    service: "Individual Therapy",
    date: "2026-11-20",
    amount: 2500,
    method: "Bank Transfer",
    status: "Paid"
  },
  {
    id: "PAY-2026-005",
    client: "Meera Reddy",
    email: "meera@example.com",
    service: "Follow-up Session",
    date: "2026-11-19",
    amount: 1800,
    method: "UPI",
    status: "Overdue"
  },
  {
    id: "PAY-2026-006",
    client: "Karan Shah",
    email: "karan@example.com",
    service: "Individual Therapy",
    date: "2026-11-18",
    amount: 2500,
    method: "Card",
    status: "Paid"
  }
];

const formatCurrency = (amount) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(amount);
};

const formatDate = (date) => {
  return new Date(`${date}T00:00:00`).toLocaleDateString(
    "en-IN",
    {
      day: "numeric",
      month: "short",
      year: "numeric"
    }
  );
};

const getInitials = (name) => {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
};

function Payments() {
  const [transactions] = useState(initialTransactions);

  const [searchTerm, setSearchTerm] = useState("");

  const [statusFilter, setStatusFilter] = useState("All");

  const [selectedTransaction, setSelectedTransaction] =
    useState(null);

  const [showSubscription, setShowSubscription] =
    useState(false);

  // Financial calculations

  const totalCollected = transactions
    .filter((item) => item.status === "Paid")
    .reduce((total, item) => total + item.amount, 0);

  const pendingAmount = transactions
    .filter((item) => item.status === "Pending")
    .reduce((total, item) => total + item.amount, 0);

  const overdueAmount = transactions
    .filter((item) => item.status === "Overdue")
    .reduce((total, item) => total + item.amount, 0);

  const totalRevenue = totalCollected + pendingAmount + overdueAmount;

  const filteredTransactions = useMemo(() => {
    const search = searchTerm.toLowerCase().trim();

    return transactions
      .filter((transaction) => {
        const matchesSearch =
          transaction.client.toLowerCase().includes(search) ||
          transaction.id.toLowerCase().includes(search) ||
          transaction.service.toLowerCase().includes(search);

        const matchesStatus =
          statusFilter === "All" ||
          transaction.status === statusFilter;

        return matchesSearch && matchesStatus;
      })
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [transactions, searchTerm, statusFilter]);

  const paidCount = transactions.filter(
    (item) => item.status === "Paid"
  ).length;

  const pendingCount = transactions.filter(
    (item) => item.status === "Pending"
  ).length;

  const overdueCount = transactions.filter(
    (item) => item.status === "Overdue"
  ).length;

  // Invoice preview

  const handleViewInvoice = (transaction) => {
    setSelectedTransaction(transaction);
  };

  // Download / print invoice

  const handlePrintInvoice = () => {
    if (!selectedTransaction) return;

    window.print();
  };

  // CSV export

  const handleExport = () => {
    const headers = [
      "Transaction ID",
      "Client",
      "Service",
      "Date",
      "Amount",
      "Method",
      "Status"
    ];

    const rows = filteredTransactions.map((item) => [
      item.id,
      item.client,
      item.service,
      item.date,
      item.amount,
      item.method,
      item.status
    ]);

    const csvContent = [
      headers,
      ...rows
    ]
      .map((row) =>
        row
          .map((value) =>
            `"${String(value).replace(/"/g, '""')}"`
          )
          .join(",")
      )
      .join("\n");

    const blob = new Blob(
      [csvContent],
      { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "unfazed-payment-transactions.csv";

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  return (
    <div className="payments-page">

      {/* Header */}

      <PageHeader
        eyebrow="FINANCIAL MANAGEMENT"
        title="Payments & revenue"
        description="Monitor your practice revenue, payment activity, and outstanding balances."
        actionLabel="Export transactions"
        actionIcon={Download}
        onAction={handleExport}
      />

      {/* Financial Overview */}

      <section className="payments-stats">

        <StatCard
          title="Total collected"
          value={formatCurrency(totalCollected)}
          change="Verified paid records"
          description={`${paidCount} completed transactions`}
          icon={Wallet}
          accent="green"
        />

        <StatCard
          title="Pending payments"
          value={formatCurrency(pendingAmount)}
          change="Awaiting payment"
          description={`${pendingCount} pending transactions`}
          icon={Clock}
          accent="peach"
        />

        <StatCard
          title="Overdue payments"
          value={formatCurrency(overdueAmount)}
          change="Requires follow-up"
          description={`${overdueCount} overdue transactions`}
          icon={AlertCircle}
          accent="blue"
        />

        <StatCard
          title="Total billed"
          value={formatCurrency(totalRevenue)}
          change="Paid + outstanding"
          description={`${transactions.length} total records`}
          icon={TrendingUp}
          accent="purple"
        />

      </section>

      {/* Financial Content */}

      <div className="payments-main-grid">

        {/* Transactions */}

        <section className="payments-transactions">

          <div className="payments-section-header">

            <div>
              <span className="section-label">
                PAYMENT ACTIVITY
              </span>

              <h2>Recent transactions</h2>

              <p>
                Review and manage your payment records.
              </p>
            </div>

            <span className="payments-record-count">
              {filteredTransactions.length} records
            </span>

          </div>

          {/* Toolbar */}

          <div className="payments-toolbar">

            <div className="payments-search">
              <Search size={17} />

              <input
                type="search"
                placeholder="Search client or transaction..."
                value={searchTerm}
                onChange={(event) =>
                  setSearchTerm(event.target.value)
                }
                aria-label="Search transactions"
              />
            </div>

            <div className="payments-filter">
              <select
                value={statusFilter}
                onChange={(event) =>
                  setStatusFilter(event.target.value)
                }
                aria-label="Filter payment status"
              >
                <option value="All">All statuses</option>
                <option value="Paid">Paid</option>
                <option value="Pending">Pending</option>
                <option value="Overdue">Overdue</option>
              </select>

              <ChevronDown size={14} />
            </div>

          </div>

          {/* Transactions Table */}

          <div className="payments-table-wrapper">

            <table className="payments-table">

              <thead>
                <tr>
                  <th>CLIENT</th>
                  <th>TRANSACTION</th>
                  <th>DATE</th>
                  <th>AMOUNT</th>
                  <th>STATUS</th>
                  <th>ACTION</th>
                </tr>
              </thead>

              <tbody>

                {filteredTransactions.length === 0 ? (
                  <tr>
                    <td
                      colSpan="6"
                      className="payments-empty"
                    >
                      No transactions found.
                    </td>
                  </tr>
                ) : (
                  filteredTransactions.map((transaction) => (
                    <tr key={transaction.id}>

                      <td>
                        <div className="payment-client-cell">

                          <div className="payment-avatar">
                            {getInitials(transaction.client)}
                          </div>

                          <div>
                            <strong>
                              {transaction.client}
                            </strong>

                            <span>
                              {transaction.service}
                            </span>
                          </div>

                        </div>
                      </td>

                      <td>
                        <span className="payment-transaction-id">
                          {transaction.id}
                        </span>

                        <span className="payment-method">
                          {transaction.method}
                        </span>
                      </td>

                      <td className="payment-date">
                        {formatDate(transaction.date)}
                      </td>

                      <td className="payment-amount">
                        {formatCurrency(transaction.amount)}
                      </td>

                      <td>
                        <span
                          className={`payment-status payment-${transaction.status.toLowerCase()}`}
                        >
                          {transaction.status === "Paid" && (
                            <CheckCircle2 size={12} />
                          )}

                          {transaction.status === "Pending" && (
                            <Clock size={12} />
                          )}

                          {transaction.status === "Overdue" && (
                            <AlertCircle size={12} />
                          )}

                          {transaction.status}
                        </span>
                      </td>

                      <td>
                        <button
                          className="payment-view-button"
                          onClick={() =>
                            handleViewInvoice(transaction)
                          }
                          aria-label={`View invoice ${transaction.id}`}
                        >
                          <Eye size={16} />
                        </button>
                      </td>

                    </tr>
                  ))
                )}

              </tbody>

            </table>

          </div>

        </section>

        {/* Subscription Panel */}

        <aside className="payments-sidebar">

          <div className="subscription-card">

            <div className="subscription-card-header">

              <div className="subscription-icon">
                <Crown size={21} />
              </div>

              <span className="subscription-active">
                DEMO PLAN
              </span>

            </div>

            <span className="subscription-label">
              CURRENT SUBSCRIPTION
            </span>

            <h2>Professional</h2>

            <p>
              A demonstration subscription overview.
            </p>

            <div className="subscription-price">
              ₹999 <span>/ month</span>
            </div>

            <div className="subscription-divider" />

            <div className="subscription-detail">
              <span>Billing cycle</span>
              <strong>Monthly</strong>
            </div>

            <div className="subscription-detail">
              <span>Next billing date</span>
              <strong>Not configured</strong>
            </div>

            <div className="subscription-detail">
              <span>Subscription status</span>
              <strong className="subscription-status-text">
                Demo only
              </strong>
            </div>

            <button
              className="subscription-manage-button"
              onClick={() => setShowSubscription(true)}
            >
              View subscription details
              <ArrowUpRight size={15} />
            </button>

          </div>

          {/* Payment Summary */}

          <div className="payment-summary-card">

            <div className="payment-summary-heading">
              <div className="payment-summary-icon">
                <CircleDollarSign size={19} />
              </div>

              <h3>Payment summary</h3>
            </div>

            <div className="payment-summary-total">
              <span>Total billed</span>

              <strong>
                {formatCurrency(totalRevenue)}
              </strong>
            </div>

            <div className="payment-progress-track">

              <div
                className="payment-progress-paid"
                style={{
                  width: totalRevenue
                    ? `${(totalCollected / totalRevenue) * 100}%`
                    : "0%"
                }}
              />

            </div>

            <div className="payment-summary-legend">

              <div>
                <span className="legend-dot paid-dot" />
                <span>Collected</span>

                <strong>
                  {formatCurrency(totalCollected)}
                </strong>
              </div>

              <div>
                <span className="legend-dot pending-dot" />
                <span>Outstanding</span>

                <strong>
                  {formatCurrency(pendingAmount + overdueAmount)}
                </strong>
              </div>

            </div>

          </div>

          {/* Security Notice */}

          <div className="payment-security-card">

            <ShieldCheck size={19} />

            <div>
              <h3>Payment security</h3>

              <p>
                Production payments should be processed through
                a verified payment gateway.
              </p>
            </div>

          </div>

        </aside>

      </div>

      {/* Invoice Preview Modal */}

      {selectedTransaction && (
        <div
          className="payment-modal-backdrop"
          onClick={() => setSelectedTransaction(null)}
        >
          <div
            className="invoice-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="invoice-title"
            onClick={(event) => event.stopPropagation()}
          >

            <div className="invoice-modal-toolbar">

              <span>TRANSACTION DETAILS</span>

              <button
                onClick={() => setSelectedTransaction(null)}
                aria-label="Close invoice"
              >
                <X size={19} />
              </button>

            </div>

            <div className="invoice-document">

              <div className="invoice-brand">

                <div className="invoice-brand-mark">
                  <Heart size={20} />
                </div>

                <div>
                  <h2>UNFAZED</h2>
                  <span>Therapist Practice Management</span>
                </div>

              </div>

              <div className="invoice-heading">

                <div>
                  <span>PAYMENT RECORD</span>
                  <h1 id="invoice-title">Invoice</h1>
                </div>

                <span
                  className={`payment-status payment-${selectedTransaction.status.toLowerCase()}`}
                >
                  {selectedTransaction.status}
                </span>

              </div>

              <div className="invoice-number-grid">

                <div>
                  <span>Transaction ID</span>
                  <strong>{selectedTransaction.id}</strong>
                </div>

                <div>
                  <span>Transaction date</span>
                  <strong>
                    {formatDate(selectedTransaction.date)}
                  </strong>
                </div>

              </div>

              <div className="invoice-divider" />

              <div className="invoice-parties">

                <div>
                  <span>CLIENT</span>

                  <h3>
                    {selectedTransaction.client}
                  </h3>

                  <p>
                    {selectedTransaction.email}
                  </p>
                </div>

                <div>
                  <span>PAYMENT METHOD</span>

                  <h3>
                    {selectedTransaction.method}
                  </h3>

                  <p>
                    {selectedTransaction.service}
                  </p>
                </div>

              </div>

              <div className="invoice-items">

                <div className="invoice-item-header">
                  <span>DESCRIPTION</span>
                  <span>AMOUNT</span>
                </div>

                <div className="invoice-item-row">
                  <span>{selectedTransaction.service}</span>

                  <strong>
                    {formatCurrency(selectedTransaction.amount)}
                  </strong>
                </div>

              </div>

              <div className="invoice-total">

                <span>Total amount</span>

                <strong>
                  {formatCurrency(selectedTransaction.amount)}
                </strong>

              </div>

              <div className="invoice-footer-note">
                This is a demonstration transaction record,
                not a legally issued tax invoice or payment receipt.
                Configure your business identity, tax details,
                invoice numbering, and gateway records before
                issuing real invoices.
              </div>

            </div>

            <div className="invoice-modal-actions">

              <button
                className="invoice-close-button"
                onClick={() => setSelectedTransaction(null)}
              >
                Close
              </button>

              <button
                className="invoice-print-button"
                onClick={handlePrintInvoice}
              >
                <Download size={15} />
                Print / Save as PDF
              </button>

            </div>

          </div>
        </div>
      )}

      {/* Subscription Details Modal */}

      {showSubscription && (
        <div
          className="payment-modal-backdrop"
          onClick={() => setShowSubscription(false)}
        >
          <div
            className="subscription-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="subscription-modal-title"
            onClick={(event) => event.stopPropagation()}
          >

            <div className="subscription-modal-header">

              <div className="subscription-icon">
                <Crown size={22} />
              </div>

              <button
                onClick={() => setShowSubscription(false)}
                aria-label="Close subscription details"
              >
                <X size={18} />
              </button>

            </div>

            <span className="section-label">
              SUBSCRIPTION OVERVIEW
            </span>

            <h2 id="subscription-modal-title">
              Professional plan
            </h2>

            <p>
              This is a sample subscription interface.
              No actual subscription or recurring billing
              is configured.
            </p>

            <div className="subscription-modal-price">
              ₹999 <span>/ month</span>
            </div>

            <div className="subscription-modal-features">

              <div>
                <CheckCircle2 size={16} />
                Therapist dashboard
              </div>

              <div>
                <CheckCircle2 size={16} />
                Client management
              </div>

              <div>
                <CheckCircle2 size={16} />
                Appointment management
              </div>

              <div>
                <CheckCircle2 size={16} />
                Financial overview
              </div>

              <div>
                <CheckCircle2 size={16} />
                Clinical documentation interface
              </div>

            </div>

            <button
              className="subscription-modal-close"
              onClick={() => setShowSubscription(false)}
            >
              Close
            </button>

          </div>
        </div>
      )}

    </div>
  );
}

export default Payments;