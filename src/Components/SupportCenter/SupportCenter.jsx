import React from 'react';
import AccordionItem from './AccordionItem';
import ContactForm from './ContactForm';

const SupportCenter = () => {
 const servicesData = [
  {
    id: 1,
    question: "What is the bid process for infrastructure projects?",
    answer: `Genesis has developed a sophisticated bid process system that considers all job costs, including quotes from local job site suppliers and contractors. Our administrative staff, experienced in construction documentation, track and compare all job costs against the budget.

With respect to competition, Genesis has largely operated under the radar and has developed a loyal customer base, building strong brand identification within its market segment. Genesis focuses on its core competencies that are manageable and within the scope of its resources. A bid success ratio of nearly 1 out of 3 indicates strong relationship-building, a solid competitive position, and the ability to win contracts based on factors beyond just price.`
  },
  {
    id: 2,
    question: "Does Genesis provide equipment and materials for installation and maintenance?",
    answer: `Genesis is capable of providing all equipment and materials needed to complete any product system installation. By utilizing a vast network of manufacturers and distributors, our clients are provided with the latest equipment and methods to maintain their operating systems in accordance with federal, state, and local requirements.`
  },
  {
    id: 3,
    question: "How does Genesis manage permits and inspections for job sites?",
    answer: `At Genesis, we expertly manage the permitting and inspection process for your construction project, from commencement permits to project completion. Our experienced team collaborates with local authorities to ensure timely and efficient permit acquisition and inspections.

We prioritize safety, quality, and compliance at every stage, adhering to all regulatory requirements. Trust Genesis as your general contractor for a seamless permitting and inspection process, ensuring project success and peace of mind.`
  },
  {
    id: 4,
    question: "What are the different project delivery methods Genesis works with?",
    answer: `Whether your project is pre-engineered or design-build, Genesis can accommodate your needs. We work closely with you to provide a full quote, including a budgetary estimate to get your project started.

Since each project in this industry is custom, Genesis prefers to meet at the job site to fully assess the requirements and gather detailed information. Shortly after, you will receive an in-depth project quote, including a comprehensive description of the project, a cost estimate, and our terms and conditions.

Once an agreement is reached and all pre-project submittals are approved, our project team mobilizes to the site and works diligently to meet and exceed your expectations.`
  },
  {
    id: 5,
    question: "What is Genesis' financing approach to projects?",
    answer: `Our company manages projects using its own cash flow, avoiding interest costs and the risks associated with debt. This approach provides financial flexibility and independence, allowing us to focus on delivering high-quality projects.

By eliminating the need for a line of credit, we maintain a responsible and proactive financial strategy, ensuring stable operations even during economic uncertainty. With this reliable approach, we help clients achieve their infrastructure goals without compromising financial stability.`
  }
];

  return (
    <section className="bg-white py-10 px-0 font-sans">

        <hr className='text-gray-300 mb-8' />
      <div className="max-w-7xl mx-auto">
        
        {/* TOP SECTION: MODERN ARCHITECTURAL LAYOUT */}
       
        {/* FAQ & FORM GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          
          {/* FAQ Column */}
          <div className="lg:col-span-7">
            <div className="mb-12">
              <h2 className="text-slate-900 text-4xl font-black tracking-tighter mb-4">
                Common Inquiries
              </h2>
              <p className="text-slate-500 font-medium max-w-lg">
                Understanding the technicalities behind our infrastructure delivery and financial models.
              </p>
            </div>

            <div className="space-y-2">
              {servicesData.map((item) => (
                <AccordionItem 
                  key={item.id} 
                  question={item.question} 
                  answer={item.answer} 
                />
              ))}
            </div>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-5 relative">
            <ContactForm />
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default SupportCenter;