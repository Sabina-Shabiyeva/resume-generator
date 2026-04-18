const Container = ({ form, preview, table }) => {
  return (
    <div className="min-h-screen bg-[#131D2A] p-8 flex flex-col gap-8">
      <div className="flex flex-row gap-6 h-[80vh]">
        <div className="w-1/2 bg-[#1e293b]/30 border border-[#1e293b] rounded-xl shadow-sm overflow-y-auto p-6 scrollbar-hide">
          {form}
        </div>

        <div className="w-1/2 bg-[#1e293b]/30 border-[#1e293b] rounded-xl shadow-lg overflow-y-auto scrollbar-hide">
          {preview}
        </div>
      </div>

      {/* <div className="w-full bg-emerald-50/40 rounded-xl shadow-lg p-6 min-h-[300px] max-h-[500px] overflow-y-auto">
        {table}
      </div> */}
    </div>
  );
};

export default Container;
