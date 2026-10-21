const Biodata = ({ nama, nim }) => {
  return (
    <div className="flex items-center justify-center flex-col min-h-screen">
      <div className="border border-solid">
        <h1 className="">Hello World !</h1>
        <h1>Nama : {nama}</h1>
        <h1>NIM : {nim}</h1>
      </div>
    </div>
  );
};

export default Biodata;
