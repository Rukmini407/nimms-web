const Courses = () => {
  const courses = ["MLT - Medical Lab Technician", "OTT - Operation Theatre Technology", "CCT - Critical Care Technology", "RT - Radiology Technology"];
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4 text-center">Our Courses</h2>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {courses.map((course, index) => (
          <div key={index} className="bg-white rounded-lg shadow p-4 hover:bg-blue-50">
            <h3 className="font-semibold text-lg text-blue-700">{course}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Courses;