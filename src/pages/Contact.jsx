const Contact = () => {
  return (
    <div className="p-6 text-center">
      <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
      <p className="mb-2">📍 NIMMS Paramedical Institute, Hyderabad</p>
      <p className="mb-2">📞 95059 08234, 95059 08288</p>
      <p className="mb-2">📧 nimms.edu@gmail.com</p>
      <iframe
        className="w-full h-64 mt-4 rounded"
        src="https://www.google.com/maps/embed?..." // replace with real map link
        allowFullScreen=""
        loading="lazy"
        title="NIMMS Location"
      ></iframe>
    </div>
  );
};

export default Contact;
