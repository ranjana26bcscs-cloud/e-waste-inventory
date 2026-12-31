import Icon from "./Icon.jsx";

function TopBar({ activePage, onOpenSidebar }) {
  return (
    <header className="topbar">
      <button
        className="mobile-menu"
        aria-label="Open navigation"
        onClick={onOpenSidebar}
      >
        <Icon name="menu" />
      </button>
      <div className="breadcrumbs">
        Workspace <span>/</span> <b>{activePage}</b>
      </div>
      <div className="topbar-actions">
        <div className="today-label"><span className="today-dot" /> Facility open</div>
        <button className="icon-button notification-button" aria-label="Notifications">
          <Icon name="bell" />
          <span className="notification-dot" />
        </button>
        <span className="topbar-avatar">AM</span>
      </div>
    </header>
  );
}

export default TopBar;
