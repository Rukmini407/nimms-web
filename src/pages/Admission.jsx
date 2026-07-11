const Admission = () => {
  return (
    <div className="p-6 max-w-xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-center">Admission Form</h2>
      <form className="space-y-4">
        <input type="text" placeholder="Full Name" className="w-full p-2 border rounded" />
        <input type="email" placeholder="Email" className="w-full p-2 border rounded" />
        <input type="tel" placeholder="Phone Number" className="w-full p-2 border rounded" />
        <select className="w-full p-2 border rounded">
          <option>Select Course</option>
          <option>MLT</option>
          <option>OTT</option>
          <option>CCT</option>
          <option>RT</option>
        </select>
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Submit</button>
      </form>
    </div>
  );
};

export default Admission;
