import React from "react";

const Bai8: React.FC = () => {
  return (
    <div className="space-y-10 p-6">
      <div className="flex border p-2 justify-start">
        <Box label="01" />
        <Box label="02" />
        <Box label="03" />
      </div>
      <p className="text-center italic">Hình 1.1. Các phần tử nằm bên trái</p>

      <div className="flex border p-2 justify-end">
        <Box label="01" />
        <Box label="02" />
        <Box label="03" />
      </div>
      <p className="text-center italic">Hình 1.2. Các phần tử nằm bên phải</p>

      <div className="flex border p-2 justify-center">
        <Box label="01" />
        <Box label="02" />
        <Box label="03" />
      </div>
      <p className="text-center italic">Hình 1.3. Các phần tử nằm ở giữa</p>

      <div className="flex border p-2 justify-between">
        <Box label="01" />
        <Box label="02" />
        <Box label="03" />
      </div>
      <p className="text-center italic">Hình 1.4. Các phần tử giãn ra hai bên</p>

      <div className="flex border p-2 justify-around">
        <Box label="01" />
        <Box label="02" />
        <Box label="03" />
      </div>
      <p className="text-center italic">Hình 1.5. Các phần tử giãn đều 2 bên</p>

      <div className="flex border p-2 justify-evenly">
        <Box label="01" />
        <Box label="02" />
        <Box label="03" />
      </div>
      <p className="text-center italic">Hình 1.6. Các phần tử giãn đều</p>
    </div>
  );
};

// Component Box
const Box: React.FC<{ label: string }> = ({ label }) => (
  <div className="bg-blue-500 text-white px-4 py-2 rounded shadow">{label}</div>
);

export default Bai8;
