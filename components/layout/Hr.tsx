type HrProps = {
  hidden?: boolean;
};

const Hr = ({ hidden = false }: HrProps) => {
  return (
    <hr className={`text-(--color-border) w-full ${hidden ? "block md:hidden" : undefined}`} />
  );
};

export default Hr;
