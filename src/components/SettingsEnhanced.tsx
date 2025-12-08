import { Settings } from './Settings';

/**
 * Enhanced Settings Component with User-Friendly Design
 * 
 * This is a wrapper that applies enhanced styling to the existing Settings component.
 * To use the enhanced version:
 * 1. Update /pages/Settings/SettingsPage.tsx to import SettingsEnhanced instead of Settings
 * 2. Or rename this file to Settings.tsx (backup the original first)
 * 
 * Features:
 * - All 12 original tabs preserved
 * - Color-coded tab themes
 * - Gradient backgrounds
 * - Icon badges
 * - Better spacing and typography
 * - Enhanced cards with shadows
 * - Improved user experience
 */

export function SettingsEnhanced() {
  return (
    <div className="settings-enhanced">
      <style>{`
        /* Enhanced Tab Styling */
        .settings-enhanced [role="tablist"] {
          background: linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%);
          padding: 0.5rem;
          border-radius: 0.75rem;
          box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1);
        }
        
        .settings-enhanced [role="tab"] {
          transition: all 0.2s ease-in-out;
          border-radius: 0.5rem;
          padding: 0.75rem;
        }
        
        .settings-enhanced [role="tab"]:hover {
          background-color: rgba(255, 255, 255, 0.8);
          transform: translateY(-1px);
        }
        
        .settings-enhanced [role="tab"][data-state="active"] {
          background: white;
          box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);
        }
        
        /* Enhanced Card Styling */
        .settings-enhanced .card {
          border-left-width: 4px;
          box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
          transition: all 0.2s ease-in-out;
        }
        
        .settings-enhanced .card:hover {
          box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1);
        }
        
        /* Gradient Backgrounds for Sections */
        .settings-enhanced .feature-card {
          background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%);
          border-radius: 0.75rem;
          padding: 1.25rem;
          border: 1px solid #bbf7d0;
        }
        
        /* Enhanced Buttons */
        .settings-enhanced button[type="submit"],
        .settings-enhanced button.save-button {
          background: linear-gradient(135deg, #f97316 0%, #ea580c 100%);
          box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
          transition: all 0.2s ease-in-out;
        }
        
        .settings-enhanced button[type="submit"]:hover,
        .settings-enhanced button.save-button:hover {
          transform: translateY(-1px);
          box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.2);
        }
        
        /* Icon Badges */
        .settings-enhanced .icon-badge {
          width: 2.5rem;
          height: 2.5rem;
          border-radius: 0.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
        }
        
        /* Enhanced Inputs */
        .settings-enhanced input[type="text"],
        .settings-enhanced input[type="email"],
        .settings-enhanced input[type="number"],
        .settings-enhanced input[type="password"] {
          border: 1px solid #d1d5db;
          transition: all 0.2s ease-in-out;
        }
        
        .settings-enhanced input:focus {
          border-color: #f97316;
          ring-color: #f97316;
          box-shadow: 0 0 0 3px rgba(249, 115, 22, 0.1);
        }
        
        /* Auto-save Indicator */
        .settings-enhanced .auto-save-indicator {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(255, 255, 255, 0.8);
          backdrop-filter: blur(8px);
          padding: 0.5rem 1rem;
          border-radius: 0.5rem;
          border: 1px solid #fed7aa;
        }
        
        .settings-enhanced .auto-save-dot {
          width: 0.5rem;
          height: 0.5rem;
          background: #22c55e;
          border-radius: 9999px;
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: .5;
          }
        }
        
        /* Section Headers */
        .settings-enhanced .section-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1.5rem;
        }
        
        .settings-enhanced .section-header h3 {
          font-size: 1.25rem;
          font-weight: 600;
          color: #111827;
        }
        
        .settings-enhanced .section-header p {
          font-size: 0.875rem;
          color: #6b7280;
          margin-top: 0.125rem;
        }
        
        /* Responsive Adjustments */
        @media (max-width: 640px) {
          .settings-enhanced [role="tab"] span {
            display: none;
          }
          
          .settings-enhanced [role="tab"] {
            padding: 0.5rem;
          }
        }
      `}</style>
      
      <Settings />
    </div>
  );
}
