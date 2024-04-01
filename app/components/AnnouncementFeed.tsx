import React from 'react';

interface AnnouncementFeedProps {
  announcements: string[];
}

const AnnouncementFeed: React.FC<AnnouncementFeedProps> = ({ announcements }) => {
  return (
    <div className="announcement-feed">
      <h2>Announcements</h2>
      <ul>
        {announcements.map((announcement, index) => (
          <li key={index}>{announcement}</li>
        ))}
      </ul>
    </div>
  );
};

export default AnnouncementFeed;
