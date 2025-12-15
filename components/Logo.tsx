import React from 'react';

export const Logo: React.FC<{ className?: string }> = ({ className = "h-12" }) => {
  return (
    <img 
      src="https://byeszvmgotcmoiozmrqq.supabase.co/storage/v1/object/sign/graphics/icon.ico?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9jODUxNDIyNi0xMDVmLTRhOTEtYjZmMC01NmM1MmU3N2NkMWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJncmFwaGljcy9pY29uLmljbyIsImlhdCI6MTc2NTc3NjgxNiwiZXhwIjozMzI3MDI0MDgxNn0.rTdVr228-7qv2VhqXouMZJorIZ5XA72E9a7i8WlEY5k"
      alt="AW2 Shop Logo"
      className={`${className} object-contain`}
    />
  );
};