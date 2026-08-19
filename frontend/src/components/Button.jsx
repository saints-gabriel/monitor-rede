export const Button = ({ text, func }) => {
  return (
    <button onClick={func} className="text-[1.75cqw] w-[40%] h-auto p-[10px] rounded-sm bg-green-500 cursor-pointer">
      {text}
    </button>
  );
};