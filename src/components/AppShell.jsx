import React from 'react';

const AppShell = ({ children }) => {
  return (
    <div className="min-h-screen gradient-bg">
      <div className="container mx-auto max-w-4xl px-4 py-6">
        {children}
      </div>
    </div>
  );
};

export default AppShell;