export default function Loading() {
  return (
    <div className="w-full h-screen flex items-center justify-center">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 border-4 border-gray-300 border-t-transparent rounded-full animate-spin"></div>
        <span className="text-[40px] font-medium">Loading...</span>
      </div>
    </div>
  );
}
