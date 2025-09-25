const Contact = () => {

    return (

        <div className="bg-stone-200 w-full h-full py-10">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-semibold mb-2">Contact us</h1>
                    <p className="text-gray-600">Feel free to ask any question</p>
                </div>

                {/* Form */}
                <div className="bg-white rounded-lg shadow-lg p-8">
                    <form action="" method="post" className="space-y-6">
                        {/* Name Fields */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="flex flex-col">
                                <label htmlFor="firstname" className="text-gray-700 font-medium mb-2">
                                    First Name
                                </label>
                                <input 
                                    type="text" 
                                    name="firstname" 
                                    id="firstname" 
                                    placeholder="Enter your first name"
                                    className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                                />
                            </div>
                            <div className="flex flex-col">
                                <label htmlFor="lastname" className="text-gray-700 font-medium mb-2">
                                    Last Name
                                </label>
                                <input 
                                    type="text" 
                                    name="lastname" 
                                    id="lastname" 
                                    placeholder="Enter your last name"
                                    className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                                />
                            </div>
                        </div>

                        {/* Email */}
                        <div className="flex flex-col">
                            <label htmlFor="email" className="text-gray-700 font-medium mb-2">
                                Email Address
                            </label>
                            <input 
                                type="email" 
                                name="email" 
                                id="email" 
                                placeholder="Enter your email address"
                                className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                            />
                        </div>

                        {/* Subject */}
                        <div className="flex flex-col">
                            <label htmlFor="subject" className="text-gray-700 font-medium mb-2">
                                Subject
                            </label>
                            <input 
                                type="text" 
                                name="subject" 
                                id="subject" 
                                placeholder="What is this about?"
                                className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                            />
                        </div>

                        {/* Message */}
                        <div className="flex flex-col">
                            <label htmlFor="message" className="text-gray-700 font-medium mb-2">
                                Message
                            </label>
                            <textarea 
                                name="message" 
                                id="message" 
                                placeholder="Tell us more about your inquiry..."
                                className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 resize-vertical"
                            ></textarea>
                        </div>

                        {/* Submit Button */}
                        <div className="flex justify-center pt-4">
                            <button 
                                type="submit"
                                className="bg-stone-800 hover:bg-stone-900 text-white font-semibold px-8 py-3 rounded-lg transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-stone-500 focus:ring-offset-2"
                            >
                                Send Message
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}
export default Contact;