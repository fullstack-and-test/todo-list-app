import "./EmptyState.css";

export default function EmptyState({ filter }) {
  const getMessage = () => {
    switch (filter) {
      case "completed":
        return {
          title: "Немає виконаних завдань",
          description: "Позначайте завдання як виконані, щоб побачити їх тут",
          icon: "check-square",
        };
      case "active":
        return {
          title: "Немає активних завдань",
          description: "Усі завдання виконані! Чудова робота!",
          icon: "check-square",
        };
      default:
        return {
          title: "Ще немає завдань",
          description: "Додайте перше завдання, щоб розпочати",
          icon: "filter",
        };
    }
  };

  const { title, description, icon } = getMessage();

  const renderIcon = () => {
    if (icon === "check-square") {
      return (
        <svg className="empty-state__icon" viewBox="0 0 24 24">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
          <polyline points="6 12 10 16 18 8" />
        </svg>
      );
    } else if (icon === "filter") {
      return (
        <svg className="empty-state__icon" viewBox="0 0 24 24">
          <polygon points="3,5 21,5 14,12 14,19 10,21 10,12" />
        </svg>
      );
    }
    return null;
  };

  return (
    <div className="empty-state">
      <div className="empty-state__icon-wrapper">{renderIcon()}</div>
      <h3 className="empty-state__title">{title}</h3>
      <p className="empty-state__description">{description}</p>
    </div>
  );
}
