import React from 'react';
import './TeamAvatars.css';

const teamMembers = [
  { id: 1, img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&crop=face', size: 'large' },
  { id: 2, img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop&crop=face', size: 'medium', badge: 'P' },
  { id: 3, img: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=120&h=120&fit=crop&crop=face', size: 'large' },
  { id: 4, img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop&crop=face', size: 'xlarge', badge: 'S' },
  { id: 5, img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&h=120&fit=crop&crop=face', size: 'medium' },
  { id: 6, img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&h=120&fit=crop&crop=face', size: 'medium' },
  { id: 7, img: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=120&h=120&fit=crop&crop=face', size: 'large' },
  { id: 8, img: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=120&h=120&fit=crop&crop=face', size: 'medium' },
];

const TeamAvatars = () => {
  return (
    <section className="team-avatars">
      <div className="team-container">
        <div className="avatars-row">
          {teamMembers.map((member) => (
            <div 
              key={member.id} 
              className={`avatar-wrapper size-${member.size}`}
              style={{ 
                animationDelay: `${member.id * 0.1}s` 
              }}
            >
              <img src={member.img} alt="Team member" className="avatar-img" />
              {member.badge && (
                <span className={`avatar-badge ${member.badge === 'P' ? 'green' : 'blue'}`}>
                  {member.badge}
                </span>
              )}
              {member.badge === 'S' && (
                <span className="avatar-badge-icon">🌙</span>
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="divider-line"></div>
    </section>
  );
};

export default TeamAvatars;
