export function InvoiceIllustrationUnlimited() {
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
          @keyframes slideStack {
            0% { transform: translate(0, 0); opacity: 0.3; }
            50% { transform: translate(2px, 2px); opacity: 0.5; }
            100% { transform: translate(0, 0); opacity: 0.3; }
          }
          @keyframes drawInfinity {
            0% { stroke-dashoffset: 150; }
            100% { stroke-dashoffset: 0; }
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
          .stack-back { animation: slideStack 4s ease-in-out infinite; }
          .infinity { 
            stroke-dasharray: 150; 
            stroke-dashoffset: 150;
            animation: drawInfinity 2s ease-in-out 1s forwards, pulse 3s ease-in-out 3s infinite;
          }
        `}
      </style>
      {/* Stack of Invoices - Back */}
      <rect className="stack-back" x="35" y="30" width="200" height="280" rx="12" fill="#F9D7E5" fillOpacity="0.3" />
      <rect x="30" y="25" width="200" height="280" rx="12" fill="#F9D7E5" fillOpacity="0.5" />
      
      {/* Invoice Document - Front */}
      <rect x="25" y="20" width="200" height="280" rx="12" fill="white" />
      <rect x="25" y="20" width="200" height="280" rx="12" stroke="#F9D7E5" strokeWidth="2" />
      
      {/* Header Section */}
      <rect x="45" y="40" width="80" height="8" rx="4" fill="#F4C4D6" />
      <rect x="45" y="55" width="60" height="6" rx="3" fill="#FCE8F0" />
      
      {/* Invoice Lines */}
      <rect className="invoice-line-1" x="45" y="80" width="160" height="4" rx="2" fill="#FDF4F8" />
      <rect className="invoice-line-2" x="45" y="90" width="140" height="4" rx="2" fill="#FDF4F8" />
      <rect className="invoice-line-3" x="45" y="100" width="150" height="4" rx="2" fill="#FDF4F8" />
      
      {/* Table Header */}
      <rect className="table-header" x="45" y="120" width="160" height="20" rx="4" fill="#F9D7E5" />
      <line className="table-divider" x1="100" y1="120" x2="100" y2="140" stroke="#F4C4D6" strokeWidth="2" />
      <line className="table-divider" x1="155" y1="120" x2="155" y2="140" stroke="#F4C4D6" strokeWidth="2" />
      
      {/* Table Rows */}
      <rect className="table-row-1" x="45" y="145" width="160" height="15" fill="#FEFBFC" />
      <rect className="table-row-2" x="45" y="165" width="160" height="15" fill="white" />
      <rect className="table-row-3" x="45" y="185" width="160" height="15" fill="#FEFBFC" />
      <rect className="table-row-4" x="45" y="205" width="160" height="15" fill="white" />
      
      {/* Lines in rows */}
      <line className="table-divider" x1="100" y1="145" x2="100" y2="220" stroke="#FCE8F0" strokeWidth="1" />
      <line className="table-divider" x1="155" y1="145" x2="155" y2="220" stroke="#FCE8F0" strokeWidth="1" />
      
      {/* Total Section */}
      <rect className="total-box" x="130" y="240" width="75" height="30" rx="6" fill="#EE609C" fillOpacity="0.1" />
      <rect className="total-bar" x="140" y="250" width="30" height="4" rx="2" fill="#EE609C" />
      <rect className="total-bar" x="140" y="258" width="55" height="6" rx="3" fill="#EE609C" />
      
      {/* Infinity Symbol */}
      <circle className="badge-bg" cx="65" cy="250" r="28" fill="#EE609C" fillOpacity="0.15" />
      <path 
        className="infinity"
        d="M 50 250 C 50 243 53 240 58 240 C 63 240 67 243 72 250 C 77 257 81 260 86 260 C 91 260 94 257 94 250 C 94 243 91 240 86 240 C 81 240 77 243 72 250 C 67 257 63 260 58 260 C 53 260 50 257 50 250 Z" 
        fill="none"
        stroke="#EE609C" 
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
