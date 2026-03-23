import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export function FAQ() {
  const faqs = [
    {
      question: "How does the skill matching algorithm work?",
      answer: "Our intelligent matching algorithm analyzes your profile skills, experience, and preferences to find the most relevant job opportunities. It uses advanced natural language processing to understand job descriptions and matches them with your professional background."
    },
    {
      question: "Is it free to create a job seeker account?",
      answer: "Yes! Creating a job seeker account on JobMatch is completely free. You can create your profile, add your skills, browse jobs, and apply to positions without any charges."
    },
    {
      question: "How do employers post jobs on the platform?",
      answer: "Employers can create an account, verify their company, and post job listings. Our platform allows you to specify required skills, experience level, salary range, and other details to attract the right candidates."
    },
    {
      question: "Can I update my profile after creating it?",
      answer: "Absolutely! You can edit your profile at any time, including updating your skills, experience, resume, and preferences. Keeping your profile updated helps our algorithm match you with better opportunities."
    },
    {
      question: "How long does it typically take to find a job?",
      answer: "The time varies depending on your skills, experience, and job market conditions. Many of our users find relevant opportunities within 2-4 weeks. The key is to keep your profile complete and apply to matching positions."
    },
    {
      question: "What makes JobMatch different from other job boards?",
      answer: "JobMatch uses AI-powered skill matching to connect candidates with jobs that align perfectly with their expertise. Unlike traditional job boards that rely on keywords, our algorithm understands skill relationships and provides more accurate matches."
    },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
          <p className="text-muted-foreground">
            Find answers to common questions about JobMatch and how it works.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left font-medium">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
