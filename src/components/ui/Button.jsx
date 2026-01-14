const Button = ({ children, variant = 'primary', onClick, className = '', ...props }) => {
  const baseClasses = 'px-8 py-4 font-inter font-medium tracking-wide transition-all duration-300 ease-in-out';
  
  const variants = {
    primary: 'bg-transparent border-2 border-gold-accent text-soft-white hover:bg-gold-accent hover:text-primary-black',
    secondary: 'bg-transparent border-2 border-soft-white text-soft-white hover:bg-soft-white hover:text-primary-black',
    ghost: 'bg-transparent text-soft-white hover:text-gold-accent',
  };

  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
