import React from 'react';

export default function ScreenerLayout({
  header,
  statusBar,
  stats,
  alerts,
  children,
  gate,
  disclaimer = null,
}) {
  return (
    <div className="page sc-layout">
      {header}
      {statusBar}
      {alerts}
      {stats}
      {children}
      {gate}
      {disclaimer}
    </div>
  );
}
