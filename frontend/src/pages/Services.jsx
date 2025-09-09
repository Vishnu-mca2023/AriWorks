function Services() {
  return (
    <div className="p-10 bg-gray-50 min-h-[70vh]">
      <h1 className="text-4xl font-bold text-gray-800 mb-6">Our Services</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-white shadow rounded-lg hover:shadow-lg transition">
          <h2 className="text-xl font-semibold text-blue-600 mb-2">Web Development</h2>
          <p className="text-gray-600">We build fast, modern, and responsive websites.</p>
        </div>
        <div className="p-6 bg-white shadow rounded-lg hover:shadow-lg transition">
          <h2 className="text-xl font-semibold text-blue-600 mb-2">UI/UX Design</h2>
          <p className="text-gray-600">Crafting intuitive designs for better user experience.</p>
        </div>
        <div className="p-6 bg-white shadow rounded-lg hover:shadow-lg transition">
          <h2 className="text-xl font-semibold text-blue-600 mb-2">Consulting</h2>
          <p className="text-gray-600">Helping clients choose the right tech solutions.</p>
        </div>
      </div>
    </div>
  );
}

export default Services;
