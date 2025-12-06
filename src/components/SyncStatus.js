import React from 'react';

function SyncStatus() {
  const isOnline = navigator.onLine;

  return (
    <div className="text-sm">
      Status: {isOnline ? 
        <span className="text-green-500">Online</span> : 
        <span className="text-gray-500">Offline</span>
      }
    </div>
  );
}

export default SyncStatus;
