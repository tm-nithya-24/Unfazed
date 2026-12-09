import {
  CalendarDays,
  Users,
  FileText,
  CreditCard,
  ArrowRight,
  Check
} from "lucide-react";

function DashboardPreview() {

  return (

    <div className="dashboard-preview">

      <div className="preview-window">

        <div className="preview-top">
          <span>unfazed / dashboard</span>
          <span className="status-dot"></span>
        </div>

        <div className="preview-layout">

          <aside className="preview-sidebar">

            <h3>unfazed</h3>

            <div className="active-link">Overview</div>
            <div><CalendarDays size={13}/> Schedule</div>
            <div><Users size={13}/> Clients</div>
            <div><FileText size={13}/> Session notes</div>
            <div><CreditCard size={13}/> Payments</div>

          </aside>

          <main className="preview-main">

            <span className="preview-date">
              Monday, 23 November
            </span>

            <h2>A little clarity for your day.</h2>

            <p>Here's what's happening in your practice.</p>

            <div className="preview-stats">

              <div>
                <strong>04</strong>
                <span>Sessions today</span>
              </div>

              <div>
                <strong>24</strong>
                <span>Active clients</span>
              </div>

              <div>
                <strong>₹18,000</strong>
                <span>This week</span>
              </div>

            </div>

            <h4>Today's sessions</h4>

            <div className="preview-session">
              <span>10:00 AM</span>
              <div>
                <strong>Individual session</strong>
                <small>50 min · Online</small>
              </div>
              <ArrowRight size={14}/>
            </div>

            <div className="preview-session">
              <span>12:30 PM</span>
              <div>
                <strong>Follow-up session</strong>
                <small>45 min · Online</small>
              </div>
              <ArrowRight size={14}/>
            </div>

          </main>

        </div>

      </div>

      <div className="payment-alert">
        <Check size={17}/>
        <div>
          <strong>Payment received</strong>
          <span>₹1,500 · Session confirmed</span>
        </div>
      </div>

    </div>

  );

}

export default DashboardPreview;