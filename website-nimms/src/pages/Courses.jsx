export default function Courses() {
  return (
    <section className="p-8 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">Our Courses</h2>
      <ul className="grid gap-4 md:grid-cols-2">
        <li className="bg-gray-100 p-4 rounded">B.VOC - Medical Lab Technology</li>
        <li className="bg-gray-100 p-4 rounded">B.VOC - Operation Theatre Technology</li>
        <li className="bg-gray-100 p-4 rounded">B.VOC - Cardiac Care Technology</li>
        <li className="bg-gray-100 p-4 rounded">B.VOC - Optometry Technology</li>
        <li className="bg-gray-100 p-4 rounded">B.VOC - Radiology & Medical Imaging</li>
        <li className="bg-gray-100 p-4 rounded">B.VOC - Dialysis Technology</li>
        <li className="bg-gray-100 p-4 rounded">Diploma - Medical Lab Technician</li>
        <li className="bg-gray-100 p-4 rounded">Diploma - Radiology Technician</li>
        <li className="bg-gray-100 p-4 rounded">Diploma - Emergency Medical Technician</li>
      </ul>
    </section>
  );
}