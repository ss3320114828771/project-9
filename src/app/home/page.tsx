import React from 'react'

const page = () => {
  return (
    <div>
        <figure className="md:flex bg-slate-100 rounded-xl p-8 md:p-0 dark:bg-slate-800">
  <img className="w-24 h-24 md:w-48 md:h-auto md:rounded-none rounded-full mx-auto" src="/n8n.jpeg" alt="" width="384" height="512"/><section className="bg-gray-50 py-16">
  <div className="max-w-6xl mx-auto px-6 text-center">
    
    <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
      n8n Workflow Automation ai tool 
      it link between various app and make work easy 
    </h2>

    <p className="text-gray-600 max-w-3xl mx-auto mb-12">
      n8n is a powerful workflow automation tool that helps you connect apps,
      automate tasks, and build complex workflows with ease.
    </p>

    <div className="grid md:grid-cols-3 gap-8">
      
      {/* Feature 1 */}
      <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
        <h3 className="text-xl font-semibold mb-2">Task Automation</h3>
        <p className="text-gray-600">
          Automate repetitive tasks and save time by connecting multiple services.
        </p>
      </div>

      {/* Feature 2 */}
      <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
        <h3 className="text-xl font-semibold mb-2">Low-Code Platform</h3>
        <p className="text-gray-600">
          Build workflows using a visual editor with minimal coding required.
        </p>
      </div>

      {/* Feature 3 */}
      <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
        <h3 className="text-xl font-semibold mb-2">API Integrations</h3>
        <p className="text-gray-600">
          Connect APIs, databases, and popular tools like Slack, Gmail, and Google Sheets.
        </p>
      </div>

    </div>
  </div>
</section>
  <div className="pt-6 md:p-8 text-center md:text-left space-y-4">
    <blockquote>
      <p className="text-lg font-medium">
        N8N is workflow automation ai tool which help to 
        
        
      </p>
    </blockquote>
    <figcaption className="font-medium">
      <div className="text-sky-500 dark:text-sky-400">
        Sajid syed
      </div>
      <div className="text-slate-700 dark:text-slate-500">
        Staff Engineer,
      </div>
    </figcaption>
  </div>
</figure>
    </div>
  )
}

export default page