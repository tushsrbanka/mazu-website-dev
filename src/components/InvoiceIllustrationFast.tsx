export function InvoiceIllustrationFast() {
  return (
    <svg width="250" height="326" viewBox="0 0 250 326" fill="none" xmlns="http://www.w3.org/2000/svg">
      <style>
        {`
          @keyframes fadeInLeft {
            from {
              opacity: 0;
              transform: translateX(-10px);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          @keyframes slideDown {
            from {
              opacity: 0;
              transform: translateY(-10px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          @keyframes slideUp {
            from {
              opacity: 0;
              transform: translateY(10px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          @keyframes pulse {
            0%, 100% { opacity: 0.15; }
            50% { opacity: 0.25; }
          }
          @keyframes flash {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.6; }
          }
          @keyframes slideRight {
            0% { transform: translateX(0); opacity: 1; }
            100% { transform: translateX(20px); opacity: 0; }
          }
          @keyframes expand {
            from {
              opacity: 0;
              transform: scaleX(0);
            }
            to {
              opacity: 1;
              transform: scaleX(1);
            }
          }
          @keyframes scaleIn {
            from {
              opacity: 0;
              transform: scale(0.8);
            }
            to {
              opacity: 1;
              transform: scale(1);
            }
          }
          @keyframes fillBar {
            from {
              opacity: 0;
              transform: scaleX(0);
            }
            to {
              opacity: 1;
              transform: scaleX(1);
            }
          }
          .invoice-line-1 { animation: fadeInLeft 0.5s ease-out 0.2s both; }
          .invoice-line-2 { animation: fadeInLeft 0.5s ease-out 0.3s both; }
          .invoice-line-3 { animation: fadeInLeft 0.5s ease-out 0.4s both; }
          .table-header { animation: slideDown 0.5s ease-out 0.5s both; }
          .table-divider { transform-origin: center; animation: expand 0.4s ease-out 0.7s both; }
          .table-row-1 { animation: slideUp 0.4s ease-out 0.8s both; }
          .table-row-2 { animation: slideUp 0.4s ease-out 0.9s both; }
          .table-row-3 { animation: slideUp 0.4s ease-out 1s both; }
          .table-row-4 { animation: slideUp 0.4s ease-out 1.1s both; }
          .total-box { animation: scaleIn 0.5s ease-out 1.2s both; }
          .total-bar { transform-origin: left; animation: fillBar 0.6s ease-out 1.4s both; }
          .badge-bg { animation: pulse 3s ease-in-out infinite; }
          .lightning { animation: flash 2s ease-in-out infinite; }
          .speed-line-1 { animation: slideRight 1.5s ease-in-out infinite; }
          .speed-line-2 { animation: slideRight 1.5s ease-in-out 0.2s infinite; }
          .speed-line-3 { animation: slideRight 1.5s ease-in-out 0.4s infinite; }
        `}
      </style>
      {/* Invoice Document */}
      <rect x="25" y="20" width="200" height="280" rx="12" fill="white" />
      <rect x="25" y="20" width="200" height="280" rx="12" stroke="#E4D5F4" strokeWidth="2" />
      
      {/* Header Section */}
      <rect x="45" y="40" width="80" height="8" rx="4" fill="#D9C7EB" />
      <rect x="45" y="55" width="60" height="6" rx="3" fill="#EBE0F5" />
      
      {/* Invoice Lines */}
      <rect className="invoice-line-1" x="45" y="80" width="160" height="4" rx="2" fill="#F2EAF9" />
      <rect className="invoice-line-2" x="45" y="90" width="140" height="4" rx="2" fill="#F2EAF9" />
      <rect className="invoice-line-3" x="45" y="100" width="150" height="4" rx="2" fill="#F2EAF9" />
      
      {/* Table Header */}
      <rect className="table-header" x="45" y="120" width="160" height="20" rx="4" fill="#E4D5F4" />
      <line className="table-divider" x1="100" y1="120" x2="100" y2="140" stroke="#D9C7EB" strokeWidth="2" />
      <line className="table-divider" x1="155" y1="120" x2="155" y2="140" stroke="#D9C7EB" strokeWidth="2" />
      
      {/* Table Rows */}
      <rect className="table-row-1" x="45" y="145" width="160" height="15" fill="#FAF7FD" />
      <rect className="table-row-2" x="45" y="165" width="160" height="15" fill="white" />
      <rect className="table-row-3" x="45" y="185" width="160" height="15" fill="#FAF7FD" />
      <rect className="table-row-4" x="45" y="205" width="160" height="15" fill="white" />
      
      {/* Lines in rows */}
      <line className="table-divider" x1="100" y1="145" x2="100" y2="220" stroke="#EBE0F5" strokeWidth="1" />
      <line className="table-divider" x1="155" y1="145" x2="155" y2="220" stroke="#EBE0F5" strokeWidth="1" />
      
      {/* Total Section */}
      <rect className="total-box" x="130" y="240" width="75" height="30" rx="6" fill="#6A11CB" fillOpacity="0.1" />
      <rect className="total-bar" x="140" y="250" width="30" height="4" rx="2" fill="#6A11CB" />
      <rect className="total-bar" x="140" y="258" width="55" height="6" rx="3" fill="#6A11CB" />
      
      {/* Speed/Lightning Indicator */}
      <circle className="badge-bg" cx="65" cy="250" r="28" fill="#6A11CB" fillOpacity="0.15" />
      <path 
        className="lightning"
        d="M 70 235 L 55 250 L 65 250 L 60 265 L 75 250 L 65 250 Z" 
        fill="#6A11CB"
      />
      
      {/* Speed Lines */}
      <line className="speed-line-1" x1="85" y1="240" x2="95" y2="240" stroke="#6A11CB" strokeWidth="2" strokeLinecap="round" />
      <line className="speed-line-2" x1="85" y1="250" x2="100" y2="250" stroke="#6A11CB" strokeWidth="2" strokeLinecap="round" />
      <line className="speed-line-3" x1="85" y1="260" x2="95" y2="260" stroke="#6A11CB" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
