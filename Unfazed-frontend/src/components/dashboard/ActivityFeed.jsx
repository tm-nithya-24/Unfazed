import {
  UserPlus,
  CreditCard,
  CalendarCheck,
  FileText
} from "lucide-react";

const activityIcons = {
  client: UserPlus,
  payment: CreditCard,
  appointment: CalendarCheck,
  note: FileText
};

function ActivityFeed({ activities = [] }) {
  return (
    <div className="activity-feed">
      {activities.length === 0 ? (
        <div className="activity-empty">
          <p>No recent activity available.</p>
        </div>
      ) : (
        activities.map((activity) => {
          const Icon =
            activityIcons[activity.type] || FileText;

          return (
            <div className="activity-item" key={activity.id}>
              <div className={`activity-icon activity-icon--${activity.type}`}>
                <Icon size={17} />
              </div>

              <div className="activity-content">
                <p>{activity.message}</p>
                <span>{activity.time}</span>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}

export default ActivityFeed;