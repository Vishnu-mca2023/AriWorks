function Contact() {
  return (
    <div className="p-10 bg-white min-h-[70vh]">
      <h1 className="text-4xl font-bold text-gray-800 mb-6">Contact Us</h1>
      <form className="max-w-lg mx-auto flex flex-col gap-4">
        <input 
          type="text" 
          placeholder="Your Name" 
          className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input 
          type="email" 
          placeholder="Your Email" 
          className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <textarea 
          placeholder="Your Message" 
          className="p-3 border rounded-lg h-32 focus:outline-none focus:ring-2 focus:ring-blue-500"
        ></textarea>
        <button 
          type="submit" 
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}

export default Contact;
