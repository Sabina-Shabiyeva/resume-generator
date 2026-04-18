import PropTypes from "prop-types";

const Card = ({ title, icon, children }) => (
  <div className="bg-[#1e2532] p-6 rounded-2xl border border-slate-800 shadow-xl mb-6">
    <div className="flex items-center gap-3 mb-6 text-slate-100 font-semibold">
      <span className="text-xl">{icon}</span>
      <h3 className="text-lg tracking-tight">{title}</h3>
    </div>
    {children}
  </div>
);

Card.propTypes = {
  title: PropTypes.string.isRequired,
  icon: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.element,
    PropTypes.node,
  ]), 
  children: PropTypes.node.isRequired, 
};

Card.defaultProps = {
  icon: "📄", 
};

export default Card;
