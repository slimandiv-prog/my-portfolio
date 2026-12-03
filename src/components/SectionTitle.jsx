function SectionTitle({ icon: Icon, children }) {
  return (
    <h2 className="section-title">
      <Icon size={22} />
      {children}
    </h2>
  );
}
export default SectionTitle;