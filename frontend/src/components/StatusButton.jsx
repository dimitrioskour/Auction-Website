import { useState, useRef, useEffect } from 'react';

const statusOptions = ['All', 'Active', 'Upcoming', 'Ended'];

function StatusButton({ onStatusChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState('Active');
  const menuRef = useRef(null);

  const handleStatusClick = (status) => {
    setSelectedStatus(status);
    setIsOpen(false);
    onStatusChange?.(status);
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative">
      <button
        className="px-4 py-2 bg-primary text-white rounded hover:bg-hover transition"
        onClick={() => setIsOpen(!isOpen)}
      >
        {selectedStatus}
      </button>

      {isOpen && (
        <div
          ref={menuRef}
          className="absolute right-0 mt-2 w-40 bg-white border rounded shadow-lg z-10"
        >
          {statusOptions.map((status) => (
            <div
              key={status}
              className="px-4 py-2 cursor-pointer hover:bg-gray-100"
              onClick={() => handleStatusClick(status)}
            >
              {status}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default StatusButton;
