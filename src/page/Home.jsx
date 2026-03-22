import GetApiProduct from "./Api/GetApiProduct";

export default function Home() {
  return (
    <div>
      {/* Header */}
      

      {/* Danh sách sản phẩm */}
      <div className="container mt-4">
        <GetApiProduct />
      </div>
    </div>
  );
}
