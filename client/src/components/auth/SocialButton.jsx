const SocialButton = ({ children }) => {
  return (
    <button className="w-14 h-14 bg-white rounded-xl shadow border border-gray-200 flex items-center justify-center hover:scale-105 transition">

      {children}

    </button>
  );
};

export default SocialButton;