// Shown when a list has no items. icon is a component from react-icons
const Empty = ({ icon: Icon, text }) => {
  return (
    <div className="empty">
      <Icon />
      {text}
    </div>
  );
};

export default Empty;
