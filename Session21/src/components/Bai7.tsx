import React from "react";

const Bai7: React.FC = () => {
  return (
    <div className="grid grid-cols-3 gap-4 w-[600px] mx-auto mt-10">
      {Array.from({ length: 9 }, (_, i) => (
        <div
          key={i}
          className="h-12 flex items-center justify-center rounded-md text-white font-bold bg-[rgb(217,70,239)] shadow-md"
        >
          0{i + 1}
        </div>
      ))}
    </div>
  );
};

export default Bai7;
