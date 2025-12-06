
export default function Pagedashboard() {
  return (
    <div className="flex items-center justify-between">
     <div className="w-1/4 h-screen hidden md:block bg-red-500"></div>
     <div className="w-full md:w-3/4 h-screen bg-purple-500">
     <h1 className="text-4xl ">email: {localStorage.getItem("email")}</h1></div>
    </div>
  );
}