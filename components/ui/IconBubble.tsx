const IconBubble = ({ children, className }: any) => {
  return (
    <div
      className={`${className} p-2 md:p-4 rounded-md bg-(--color-elevated) text-(--color-primary-light) text-lg md:text-xl h-fit w-fit`}>
      {children}
    </div>
  );
};

export default IconBubble;
