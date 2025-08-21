import Tooltip from "./Ui/Tooltip";

const Footer = () => {
  return (
    <div className=" flex justify-end pb-8">
      <Tooltip text="Add Task">
        <button className=" text-6xl font-light cursor-pointer">
          <span className=" bg-brand-700 rounded-full py-2 px-6 ">+</span>
        </button>
      </Tooltip>
    </div>
  );
};

export default Footer;
